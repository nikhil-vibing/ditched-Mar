import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "~/components/ui/card";
import { Icon } from "@iconify/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { QueryMemberMe, QueryOnboardingStatus } from "~/services/queries/member";
import { OnboardingMember } from "~/services/mutations/member";
import { QueryTiersWithMembership } from "~/services/queries/tiers";
import { query_client } from "~/lib/query_client";
import { useDropzone } from "react-dropzone";
import { ScrollArea } from "~/components/ui/scroll-area";
import { redirect, replace, useNavigate } from "react-router";
import { Info, Loader2 } from "lucide-react";
import { Textarea } from "~/components/ui/textarea";
import { Asset } from "~/lib/assets";
import { useAuthStore } from "~/lib/stores/auth";
import ReactCrop, { centerCrop, makeAspectCrop, type Crop, type PixelCrop } from "react-image-crop";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "~/components/ui/dialog";

import "react-image-crop/dist/ReactCrop.css";

export async function clientLoader() {
      const { onboardingCompleted } = await query_client.fetchQuery(QueryOnboardingStatus());
      if (onboardingCompleted) return redirect("/app");
}

export default function Component() {
      const MemberQuery = useQuery(QueryMemberMe());
      const member = MemberQuery.data?.member;
      const init = useAuthStore((s) => s.init);

      const tiersQueryOptions = QueryTiersWithMembership();
      const tiersQuery = useQuery(tiersQueryOptions);

      const [name, setName] = useState("");
      const [phone, setPhone] = useState("");
      const [bio, setBio] = useState("");
      const [profilePic, setProfilePic] = useState("");
      const [selectedTiers, setSelectedTiers] = useState<string[]>([]);

      const [preview, setPreview] = useState<string | null>(null);
      const [uploadedPic, setUploadedPic] = useState<File | null>(null);
      const [cropOpen, setCropOpen] = useState(false);

      useEffect(() => {
            if (member) {
                  setName(member.name ?? "");
                  setPhone(member.phone ?? "");
                  setProfilePic(member.profile_key ? Asset.get_member_avatar(member.profile_key, member.id, { ratio: "square", size: "lg", format: "avif" }) : "");
                  setBio(member.bio ?? "");
            }
            if (MemberQuery.data?.tiers) {
                  setSelectedTiers(MemberQuery.data.tiers.map((t) => t.id));
            }
      }, [member]);

      const onboarding = useMutation({
            mutationFn: (input: FormData) => OnboardingMember(input),
            onSuccess: () => {
                  init(true);
                  window.location.reload();
            },
      });

      async function handleFileSelect(file: File) {
            setUploadedPic(file);
            setPreview(URL.createObjectURL(file));
            setCropOpen(true);
      }

      const { getRootProps, getInputProps, isDragActive } = useDropzone({
            onDrop: (accepted) => accepted.length && handleFileSelect(accepted[0]),
            accept: { "image/*": [] },
            multiple: false,
      });

      function toggleTier(id: string) {
            if (onboarding.isPending) return;
            setSelectedTiers((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
      }

      async function handleSubmit() {
            if (!member) return;

            const formData = new FormData();
            formData.append("name", name);
            formData.append("phone", phone);
            formData.append("bio", bio);
            formData.append("tiers", JSON.stringify(selectedTiers));
            if (uploadedPic) formData.append("image", uploadedPic);

            onboarding.mutate(formData);
      }

      const isLoading = onboarding.isPending;
      const isDisabled = isLoading || !selectedTiers.length || !name?.trim() || !phone?.trim();

      function ImageCropper({
            src,
            aspect,
            fileName,
            onCancel,
            onConfirm,
            circularCrop,
      }: {
            src: string;
            aspect: number;
            fileName: string;
            onCancel: () => void;
            onConfirm: (file: File, preview: string) => void;
            circularCrop: boolean;
      }) {
            const imgRef = useRef<HTMLImageElement>(null);
            const [crop, setCrop] = useState<Crop>();
            const [done, setDone] = useState<PixelCrop>();

            const onLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
                  const { width, height } = e.currentTarget;
                  setCrop(centerCrop(makeAspectCrop({ unit: "%", width: 100 }, aspect, width, height), width, height));
            };

            const save = () => {
                  if (!done || !imgRef.current) return;
                  const img = imgRef.current;
                  const canvas = document.createElement("canvas");
                  const scaleX = img.naturalWidth / img.width;
                  const scaleY = img.naturalHeight / img.height;

                  const pixelWidth = Math.round(done.width * scaleX);
                  const pixelHeight = Math.round(done.height * scaleY);

                  canvas.width = pixelWidth;
                  canvas.height = pixelHeight;

                  const ctx = canvas.getContext("2d");
                  if (!ctx) return;

                  ctx.imageSmoothingEnabled = false;

                  ctx.drawImage(img, Math.round(done.x * scaleX), Math.round(done.y * scaleY), pixelWidth, pixelHeight, 0, 0, pixelWidth, pixelHeight);

                  canvas.toBlob((b) => {
                        if (!b) return;
                        onConfirm(new File([b], fileName, { type: "image/webp" }), URL.createObjectURL(b));
                  }, "image/webp");
            };

            return (
                  <>
                        <div className="flex justify-center overflow-hidden">
                              <ReactCrop crop={crop} aspect={aspect} keepSelection onChange={(_, c) => setCrop(c)} onComplete={setDone} circularCrop={circularCrop}>
                                    <img ref={imgRef} src={src} onLoad={onLoad} className="max-w-full h-auto" />
                              </ReactCrop>
                        </div>

                        <DialogFooter className="mt-4">
                              <Button variant="outline" onClick={onCancel}>
                                    Cancel
                              </Button>
                              <Button onClick={save}>Save</Button>
                        </DialogFooter>
                  </>
            );
      }

      return (
            <ScrollArea className="h-screen bg-background w-full">
                  <div className="max-w-xl mx-auto my-10 space-y-6">
                        <div className="text-center space-y-1">
                              <h1 className="text-2xl font-bold">Welcome!</h1>
                              <p className="text-muted-foreground">Complete your profile to continue</p>
                        </div>
                        <Card>
                              <CardHeader>
                                    <CardTitle className="flex justify-between items-center">
                                          Profile Picture
                                          {(uploadedPic || profilePic) && (
                                                <Button
                                                      variant="ghost"
                                                      size="sm"
                                                      className="text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors"
                                                      onClick={() => {
                                                            setPreview(null);
                                                            setUploadedPic(null);
                                                            setProfilePic("");
                                                      }}
                                                >
                                                      <Icon icon="lucide:trash-2" className="size-4 mr-2" />
                                                </Button>
                                          )}
                                    </CardTitle>
                                    <CardDescription>Upload a profile photo</CardDescription>
                              </CardHeader>

                              <CardContent className="space-y-4">
                                    <div className="flex justify-center items-center py-4">
                                          <div
                                                {...getRootProps()}
                                                className="relative group w-35 h-35 rounded-full flex items-center justify-center transition-all duration-300 border-2 border-dashed cursor-pointer overflow-hidden border-border hover:border-primary/60 bg-muted/30 outline-none focus:outline-none"
                                          >
                                                <input disabled={onboarding.isPending} {...getInputProps()} />

                                                {preview || profilePic ? (
                                                      <>
                                                            <Avatar className="size-full border-none">
                                                                  <AvatarImage src={preview ?? profilePic} className="object-cover" />
                                                                  <AvatarFallback>
                                                                        <Icon icon="lucide:user" className="size-16 text-muted-foreground" />
                                                                  </AvatarFallback>
                                                            </Avatar>

                                                            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center transition-opacity">
                                                                  <Icon icon="lucide:pencil" className="size-6 text-white mb-1" />
                                                                  <span className="text-[10px] text-white font-medium uppercase tracking-wider">Change</span>
                                                            </div>
                                                      </>
                                                ) : (
                                                      <div className="flex flex-col items-center">
                                                            <Icon icon="lucide:upload" className="size-10 text-muted-foreground mb-2" />
                                                            <p className="text-sm text-muted-foreground text-center px-4">{isDragActive ? "Drop here" : "Click or drag profile photo"}</p>
                                                      </div>
                                                )}
                                          </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                          <Info size={14} className="opacity-70" />
                                          <span>
                                                Maximum file size: <b className="font-semibold text-muted-foreground">10MB</b>
                                          </span>
                                    </div>
                              </CardContent>
                        </Card>

                        <Card>
                              <CardHeader>
                                    <CardTitle>Basic Info</CardTitle>
                                    <CardDescription>Tell us about yourself</CardDescription>
                              </CardHeader>

                              <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                          <Label>Name</Label>
                                          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" disabled={onboarding.isPending} />
                                    </div>

                                    <div className="space-y-2">
                                          <Label>Phone</Label>
                                          <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" disabled={onboarding.isPending} />
                                    </div>

                                    <div className="space-y-2">
                                          <Label>Bio</Label>
                                          <Textarea
                                                value={bio}
                                                onChange={(e) => setBio(e.target.value)}
                                                className="resize-none"
                                                placeholder="Tell us something about yourself..."
                                                disabled={onboarding.isPending}
                                          />
                                    </div>
                              </CardContent>
                        </Card>

                        <Card>
                              <CardHeader>
                                    <CardTitle>Choose a Plan</CardTitle>
                                    <CardDescription>Select a membership tier</CardDescription>
                              </CardHeader>

                              <CardContent className="space-y-3">
                                    {tiersQuery.data?.tiers?.map((tier) => {
                                          const isSelected = selectedTiers.includes(tier.id);

                                          return (
                                                <div
                                                      key={tier.id}
                                                      onClick={() => toggleTier(tier.id)}
                                                      className={`flex justify-between items-center p-4 border rounded-lg cursor-pointer transition ${
                                                            isSelected ? "border-primary bg-accent" : "border-border hover:bg-accent/40"
                                                      }`}
                                                >
                                                      <div>
                                                            <p className="font-medium">{tier.name}</p>
                                                            <p className="text-sm text-muted-foreground">₹{tier.inr_price}</p>
                                                      </div>

                                                      {isSelected && <Icon icon="lucide:check-circle" className="text-primary size-5" />}
                                                </div>
                                          );
                                    })}
                              </CardContent>
                        </Card>

                        <Button className="w-full h-12 text-base" disabled={isDisabled} onClick={handleSubmit}>
                              {isLoading ? (
                                    <div className="flex items-center gap-2">
                                          <Loader2 className="h-5 w-5 animate-spin" />
                                          Loading...
                                    </div>
                              ) : (
                                    "Complete Onboarding"
                              )}
                        </Button>
                  </div>
                  <Dialog
                        open={cropOpen}
                        onOpenChange={(o) => {
                              setCropOpen(o);
                        }}
                  >
                        <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                    <DialogTitle> "Crop Profile Picture"</DialogTitle>
                              </DialogHeader>

                              <ImageCropper
                                    src={preview}
                                    aspect={1}
                                    fileName={"profile.webp"}
                                    onCancel={() => {
                                          setCropOpen(false);
                                    }}
                                    onConfirm={(file, preview) => {
                                          setPreview(preview);
                                          setUploadedPic(file);
                                          setCropOpen(false);
                                    }}
                                    circularCrop={true}
                              />
                        </DialogContent>
                  </Dialog>
            </ScrollArea>
      );
}
