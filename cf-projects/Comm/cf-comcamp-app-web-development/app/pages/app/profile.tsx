import { useEffect, useState, useRef } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "~/components/ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Icon } from "@iconify/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { QueryMemberMe } from "~/services/queries/member";
import {
      EmailSendOtp,
      EmailVerifyOtp,
      RemoveBanner,
      RemoveProfile,
      UpdateMemberDetails,
      UpdatePhoneSendOtp,
      UpdatePhoneVerifyOtp,
      UpdateProfileImage,
      UploadBanner,
} from "~/services/mutations/member";
import { useDropzone } from "react-dropzone";
import { QueryTiersWithMembership } from "~/services/queries/tiers";
import { query_client } from "~/lib/query_client";
import { subscribeTier } from "~/services/mutations/tiers";
import { Crown, Info, Pencil } from "lucide-react";
import { ScrollArea } from "~/components/ui/scroll-area";
import { Textarea } from "~/components/ui/textarea";
import { useAuthStore } from "~/lib/stores/auth";
import ReactCrop, { type Crop, type PixelCrop, centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { Asset } from "~/lib/assets";
import { checkPermissionStateAndAct, notificationUnsupported } from "~/lib/notification_subscription";
import { Switch } from "~/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { EnumVoiceControleMode, useVoiceControleStore } from "~/lib/stores/voice-sidebar";

interface ProfileState {
      name: string;
      email: string;
      phone: string;
      bio: string;
      profile_image: string;
      banner: string;
      accent_color: string;
}

interface State {
      step: "idle" | "input" | "otp";
      token: string | null;
      newId: string;
      otp: string;
      open: boolean;
}

export default function ProfilePage() {
      const MemberQuery = useQuery(QueryMemberMe());
      const member = MemberQuery.data?.member;
      const voice_controle_mode = useVoiceControleStore((s) => s.mode);
      const set_voice_controle_mode = useVoiceControleStore((s) => s.set_mode);

      const tiersQueryOptions = QueryTiersWithMembership();
      const tiersQuery = useQuery(tiersQueryOptions);

      const [profile, setProfile] = useState<ProfileState>({
            name: "",
            phone: "",
            email: "",
            bio: "",
            profile_image: "",
            banner: "",
            accent_color: "",
      });
      const [editingName, setEditingName] = useState(false);
      const [editingBio, setEditingBio] = useState(false);
      const [emailState, setEmailState] = useState<State>({
            step: "idle",
            token: null,
            newId: "",
            otp: "",
            open: false,
      });
      const [phoneState, setPhoneState] = useState<State>({
            step: "idle",
            token: null,
            newId: "",
            otp: "",
            open: false,
      });

      const [preview, setPreview] = useState<string | null>(null);
      const [bannerPreview, setBannerPreview] = useState<string | null>(null);
      const [uploadedBanner, setUploadedBanner] = useState<File | null>(null);
      const [uploadedProfile, setUploadedProfile] = useState<File | null>(null);
      const [dialogs, setDialogs] = useState({
            profile: false,
            banner: false,
            crop: false,
      });
      const [cropState, setCropState] = useState<{
            src?: string;
            file?: File;
            preview?: string;
            type?: "profile" | "banner";
      }>({});

      const [notification, setNotifications] = useState(false);

      useEffect(() => {
            async function checkNotification() {
                  const isUnsupported = notificationUnsupported();
                  if (isUnsupported) {
                        setNotifications(false);
                        return;
                  }

                  const reg = await navigator.serviceWorker.ready;
                  const sub = await reg.pushManager.getSubscription();

                  setNotifications(!!sub);
            }
            if (member) {
                  setProfile((s) => ({
                        ...s,
                        name: member.name ?? "",
                        phone: member.phone ?? "",
                        email: member.email ?? "",
                        bio: member.bio ?? "",
                        profile_image: member.profile_key ? Asset.get_member_avatar(member.profile_key, member.id, { ratio: "square", size: "lg", format: "avif" }) : "",
                        banner: member.banner_key ? Asset.get_member_banner(member.banner_key, member.id, { ratio: "thumbnail", size: "lg", format: "avif" }) : "",
                        accent_color: member.accent_color ?? "",
                  }));

                  checkNotification();
            }
      }, [member]);

      const sendEmailOtp = useMutation({
            mutationFn: async (input: { newEmail: string }) => await EmailSendOtp(input),
            onSuccess: (data) => {
                  setEmailState((s) => ({ ...s, step: "otp", token: data.token }));
            },
      });

      const verifyEmailOtp = useMutation({
            mutationFn: async (input: { otp: string; token: string }) => await EmailVerifyOtp(input),
            onSuccess: (_, variables) => {
                  setProfile((s) => ({ ...s, email: emailState.newId }));
                  setEmailState({
                        step: "idle",
                        token: null,
                        newId: "",
                        otp: "",
                        open: false,
                  });
            },
      });

      const sendPhoneOtp = useMutation({
            mutationFn: async (input: { newPhone: string }) => await UpdatePhoneSendOtp(input),
            onSuccess: (data) => {
                  setPhoneState((s) => ({ ...s, step: "otp", token: data.token }));
            },
      });

      const verifyPhoneOtp = useMutation({
            mutationFn: async (input: { otp: string; token: string }) => await UpdatePhoneVerifyOtp(input),
            onSuccess: (_, variables) => {
                  setProfile((s) => ({ ...s, email: phoneState.newId }));
                  setPhoneState({
                        step: "idle",
                        token: null,
                        newId: "",
                        otp: "",
                        open: false,
                  });
                  query_client.invalidateQueries({ queryKey: QueryMemberMe().queryKey });
            },
      });

      const updateMemberDetails = useMutation({
            mutationFn: async (input: { name?: string; bio?: string }) => await UpdateMemberDetails(input),
            onSuccess: () => {
                  query_client.invalidateQueries({ queryKey: QueryMemberMe().queryKey });
            },
      });

      const updateProfileImage = useMutation({
            mutationFn: (input: { formData: FormData }) => UpdateProfileImage(input),
            onSuccess: () => {
                  setDialogs((s) => ({ ...s, profile: false }));
                  setPreview(null);
                  query_client.invalidateQueries({ queryKey: QueryMemberMe().queryKey });
            },
            onError: (err) => {
                  console.debug("Error uploading profile image:", err);
            },
      });

      const uploadBanner = useMutation({
            mutationFn: (input: { formData: FormData }) => UploadBanner(input),
            onSuccess: () => {
                  setDialogs((s) => ({ ...s, banner: false }));
                  setBannerPreview(null);
                  setUploadedBanner(null);
                  query_client.invalidateQueries({ queryKey: QueryMemberMe().queryKey });
            },
            onError: (err) => {
                  console.debug("Error uploading profile image:", err);
            },
      });

      const removeProfile = useMutation({
            mutationFn: () => RemoveProfile(),
            onSuccess: () => {
                  setDialogs((s) => ({ ...s, profile: false }));
                  setPreview(null);
                  query_client.invalidateQueries({ queryKey: QueryMemberMe().queryKey });
            },
      });

      const removeBanner = useMutation({
            mutationFn: () => RemoveBanner(),
            onSuccess: () => {
                  setDialogs((s) => ({ ...s, banner: false }));
                  setBannerPreview(null);
                  query_client.invalidateQueries({ queryKey: QueryMemberMe().queryKey });
            },
      });

      const subscribeMutation = useMutation({
            mutationFn: subscribeTier,
            onSuccess: async () => {
                  query_client.invalidateQueries({ queryKey: tiersQueryOptions.queryKey });

                  // force auth store to re-init
                  try {
                        await useAuthStore.getState().init(true);
                  } catch (err) {
                        console.warn("Failed to refresh auth store after subscribing:", err);
                  }
            },
      });

      const profileDropzone = useDropzone({
            accept: { "image/*": [] },
            multiple: false,
            onDrop: (files) => {
                  const file = files[0];
                  if (!file) return;
                  setCropState({
                        src: URL.createObjectURL(file),
                        type: "profile",
                  });
                  setDialogs((s) => ({ ...s, crop: true }));
            },
      });

      const bannerDropzone = useDropzone({
            accept: { "image/*": [] },
            multiple: false,
            onDrop: ([file]) => {
                  if (!file) return;
                  setCropState({
                        src: URL.createObjectURL(file),
                        type: "banner",
                  });
                  setDialogs((d) => ({ ...d, crop: true }));
            },
      });

      function handleUpdateImage() {
            if (!uploadedProfile || !member) return;
            const formData = new FormData();
            formData.append("image", uploadedProfile);
            updateProfileImage.mutate({ formData });
      }

      function handleUploadBanner() {
            if (!uploadedBanner || !member) return;
            const formData = new FormData();
            formData.append("image", uploadedBanner);
            uploadBanner.mutate({ formData });
      }

      function handleSendEmailOtp() {
            if (!member || !emailState.newId) return;
            sendEmailOtp.mutate({ newEmail: emailState.newId });
      }

      function handleVerifyEmailOtp() {
            if (!member || !emailState.token || emailState.otp.length < 6) return;
            verifyEmailOtp.mutate({ otp: emailState.otp, token: emailState.token });
      }

      function handleSendPhoneOtp() {
            if (!member || !phoneState.newId) return;
            sendPhoneOtp.mutate({ newPhone: phoneState.newId });
      }

      function handleVerifyPhoneOtp() {
            if (!member || !phoneState.token || phoneState.otp.length < 6) return;
            verifyPhoneOtp.mutate({ otp: phoneState.otp, token: phoneState.token });
      }

      function handleUpdateName() {
            if (!profile.name.trim() || !member) return;
            updateMemberDetails.mutate({ name: profile.name });
            setEditingName(false);
      }

      function handleUpdateBio() {
            if (!profile.bio.trim() || !member) return;
            updateMemberDetails.mutate({ bio: profile.bio });
            setEditingBio(false);
      }

      function handleRemoveProfile() {
            if (!member || !member.profile_key) {
                  setDialogs((s) => ({ ...s, profile: false }));
                  return;
            }
            removeProfile.mutate();
      }

      function handleRemoveBanner() {
            if (!member || !member.banner_key) {
                  setDialogs((s) => ({ ...s, banner: false }));
                  return;
            }
            removeBanner.mutate();
      }

      async function enableNotifications() {
            await checkPermissionStateAndAct();

            const reg = await navigator.serviceWorker.ready;
            const sub = await reg.pushManager.getSubscription();

            setNotifications(!!sub);
      }

      async function disableNotifications() {
            if ("serviceWorker" in navigator) {
                  const reg = await navigator.serviceWorker.ready;
                  const sub = await reg.pushManager.getSubscription();

                  if (sub) {
                        await sub.unsubscribe();
                  }
            }
            setNotifications(false);
      }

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
            <ScrollArea className="bg-background flex-1 overflow-y-auto">
                  <div className="max-w-2xl mx-auto space-y-6 my-12">
                        {/* Profile Card */}
                        <Card>
                              <CardHeader className="text-center pb-4 relative">
                                    <div className="group w-full h-32 rounded-t-xl overflow-hidden relative cursor-pointer" onClick={() => setDialogs((d) => ({ ...d, banner: true }))}>
                                          {profile.banner ? (
                                                <img src={profile.banner} className="w-full h-full object-cover" />
                                          ) : (
                                                <div className="w-full h-full" style={{ backgroundColor: profile.accent_color || "#3b82f6" }} />
                                          )}

                                          <div className="absolute top-2 right-2 p-2 bg-black/40 rounded-full text-white transition-opacity">
                                                <Pencil size={18} />
                                          </div>
                                    </div>
                                    <div className="flex justify-center">
                                          <div className="relative -mt-12 cursor-pointer group" onClick={() => setDialogs((s) => ({ ...s, profile: true }))}>
                                                {" "}
                                                <Avatar className="size-24 border-4 border-background shadow">
                                                      <AvatarImage src={profile.profile_image} />
                                                      <AvatarFallback>
                                                            <Icon icon="lucide:user" className="size-10" />
                                                      </AvatarFallback>
                                                </Avatar>
                                                {!updateProfileImage.isPending && (
                                                      <div
                                                            className="absolute inset-0 flex items-center justify-center rounded-full
                                                                    bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                                                      >
                                                            <Icon icon="lucide:pencil" className="size-6" />
                                                      </div>
                                                )}
                                                {updateProfileImage.isPending && (
                                                      <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-full">
                                                            <Icon icon="lucide:loader-2" className="size-6 animate-spin" />
                                                      </div>
                                                )}
                                          </div>
                                    </div>
                                    <CardTitle>Profile Settings</CardTitle>
                                    <CardDescription>Manage your personal information</CardDescription>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                    {/* Name */}
                                    <div className="space-y-2">
                                          <Label htmlFor="name" className="flex items-center gap-2 text-sm font-medium">
                                                <Icon icon="lucide:user" className="size-4 text-muted-foreground" />
                                                Name
                                          </Label>
                                          <div className="flex gap-2">
                                                <Input
                                                      id="name"
                                                      value={profile.name}
                                                      onChange={(e) => setProfile((s) => ({ ...s, name: e.target.value }))}
                                                      disabled={!editingName}
                                                      className="flex-1"
                                                />
                                                <Button variant="outline" size="icon" onClick={() => (editingName ? handleUpdateName() : setEditingName(true))}>
                                                      <Icon icon={editingName ? "lucide:check" : "lucide:pencil"} className="size-4" />
                                                </Button>
                                          </div>
                                    </div>

                                    {/* Email */}
                                    <div className="space-y-2">
                                          <Label className="flex items-center gap-2 text-sm font-medium">
                                                <Icon icon="lucide:mail" className="size-4 text-muted-foreground" />
                                                Email
                                          </Label>
                                          <div className="flex gap-2">
                                                <Input value={profile.email} disabled readOnly className="flex-1" />
                                                <Button variant="outline" size="icon" onClick={() => setEmailState((s) => ({ ...s, open: true, step: "input" }))}>
                                                      <Icon icon="lucide:pencil" className="size-4" />
                                                </Button>
                                          </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="space-y-2">
                                          <Label className="flex items-center gap-2 text-sm font-medium">
                                                <Icon icon="lucide:phone" className="size-4 text-muted-foreground" />
                                                Phone
                                          </Label>
                                          <div className="flex gap-2">
                                                <Input value={profile.phone} disabled readOnly className="flex-1" />
                                                <Button variant="outline" size="icon" onClick={() => setPhoneState((s) => ({ ...s, open: true, step: "input" }))}>
                                                      <Icon icon="lucide:pencil" className="size-4" />
                                                </Button>
                                          </div>
                                    </div>

                                    <div className="space-y-2">
                                          <Label className="flex items-center gap-2 text-sm font-medium">
                                                <Icon icon="lucide:pen-line" className="size-4 text-muted-foreground" />
                                                Bio
                                          </Label>
                                          <div className="flex gap-2">
                                                <Textarea
                                                      value={profile.bio}
                                                      disabled={!editingBio}
                                                      onChange={(e) => setProfile((s) => ({ ...s, bio: e.target.value }))}
                                                      className="flex-1 resize-none"
                                                />
                                                <Button variant="outline" size="icon" onClick={() => (editingBio ? handleUpdateBio() : setEditingBio(true))}>
                                                      <Icon icon={editingBio ? "lucide:check" : "lucide:pencil"} className="size-4" />
                                                </Button>
                                          </div>
                                    </div>
                              </CardContent>
                        </Card>

                        <Card>
                              <CardHeader>
                                    <CardTitle>Other Settings</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-6">
                                    <div className="flex justify-between">
                                          <Label>Notifications</Label>
                                          <Switch
                                                id="notification"
                                                checked={notification}
                                                className="cursor-pointer"
                                                onCheckedChange={() => {
                                                      notification ? disableNotifications() : enableNotifications();
                                                }}
                                          />
                                    </div>
                                    <div className="flex justify-between">
                                          <Label>Voice Room Controle Center Style</Label>

                                          <Select value={voice_controle_mode.toString()} onValueChange={(val) => set_voice_controle_mode(val)}>
                                                <SelectTrigger className="w-[40%]">
                                                      <SelectValue placeholder="Select Style" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                      <SelectItem value={EnumVoiceControleMode.modern.toString()}>Modern</SelectItem>
                                                      <SelectItem value={EnumVoiceControleMode.classic.toString()}>Classic</SelectItem>
                                                </SelectContent>
                                          </Select>
                                    </div>
                              </CardContent>
                        </Card>

                        {/* Membership Tiers Section */}
                        <Card>
                              <CardHeader>
                                    <div className="flex items-center gap-2">
                                          <Icon icon="lucide:crown" className="size-5 text-muted-foreground" />
                                          <CardTitle>Membership Tiers</CardTitle>
                                    </div>
                                    <CardDescription>Choose a plan that works for you</CardDescription>
                              </CardHeader>
                              <CardContent>
                                    <div className="space-y-3">
                                          {tiersQuery.isLoading ? (
                                                <div className="flex items-center justify-center py-8 text-muted-foreground">
                                                      <Icon icon="lucide:loader-2" className="size-5 mr-2 animate-spin" />
                                                      Loading tiers...
                                                </div>
                                          ) : tiersQuery.isError ? (
                                                <div className="flex items-center justify-center py-8 text-destructive">
                                                      <Icon icon="lucide:alert-circle" className="size-5 mr-2" />
                                                      Failed to load tiers
                                                </div>
                                          ) : (
                                                tiersQuery.data?.tiers.map((tier) => (
                                                      <div
                                                            key={tier.id}
                                                            className={`flex flex-col gap-2 border rounded-lg px-4 py-3 transition-colors ${
                                                                  tier.membership ? "border-primary bg-accent" : "border-border hover:border-primary/50 hover:bg-accent/50"
                                                            }`}
                                                      >
                                                            <div className="flex items-center justify-between gap-3">
                                                                  <div className="flex items-center gap-3">
                                                                        <div
                                                                              className={`size-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                                                                                    tier.membership ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                                                              }`}
                                                                        >
                                                                              {tier.name.substring(0, 1)}
                                                                        </div>
                                                                        <div>
                                                                              <div className="font-medium flex items-center gap-1">
                                                                                    {tier.name}
                                                                                    {tier.membership && <Crown className="size-4 text-primary" />}
                                                                              </div>
                                                                              <div className="text-sm text-muted-foreground">₹{tier.inr_price}</div>
                                                                        </div>
                                                                  </div>
                                                                  <Button
                                                                        variant={tier.membership ? "default" : "outline"}
                                                                        size="sm"
                                                                        disabled={tier.membership || subscribeMutation.isPending}
                                                                        onClick={() => subscribeMutation.mutate(tier.id)}
                                                                  >
                                                                        {tier.membership ? (
                                                                              <>
                                                                                    <Icon icon="lucide:check" className="size-4 mr-1" />
                                                                                    Subscribed
                                                                              </>
                                                                        ) : (
                                                                              "Subscribe"
                                                                        )}
                                                                  </Button>
                                                            </div>

                                                            {/* Feed titles list */}
                                                            {tier.feeds && tier.feeds.length > 0 && (
                                                                  <div className="mt-2">
                                                                        <div className="text-xs font-medium text-muted-foreground mb-1">Includes access to:</div>
                                                                        <ul className="text-xs text-muted-foreground space-y-1 list-disc ml-5">
                                                                              {tier.feeds.map((feed) => (
                                                                                    <li key={feed.id}>{feed.title}</li>
                                                                              ))}
                                                                        </ul>
                                                                  </div>
                                                            )}
                                                      </div>
                                                ))
                                          )}
                                    </div>
                              </CardContent>
                        </Card>
                  </div>

                  {/* Profile Picture Dialog */}
                  <Dialog
                        open={dialogs.profile}
                        onOpenChange={(open) => {
                              setPreview(null);
                              setUploadedProfile(null);
                              setDialogs((d) => ({ ...d, profile: open }));
                        }}
                  >
                        <DialogContent className="sm:max-w-md outline-none focus:outline-none">
                              <DialogHeader>
                                    <DialogTitle>Update Profile Picture</DialogTitle>
                              </DialogHeader>

                              <div className="flex justify-center items-center py-4">
                                    <div
                                          {...profileDropzone.getRootProps()}
                                          className={`
                                    relative group
                                    w-40 h-40 rounded-full
                                    flex items-center justify-center
                                    transition-all duration-300
                                    border-2 border-dashed
                                    cursor-pointer overflow-hidden
                                    border-border hover:border-primary/60
                                    bg-muted/30
                                    outline-none focus:outline-none
                                  `}
                                    >
                                          <input {...profileDropzone.getInputProps()} />

                                          {preview || profile.profile_image ? (
                                                <>
                                                      <Avatar className="size-full border-none">
                                                            <AvatarImage src={preview ?? profile.profile_image} className="object-cover" />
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
                                                      <p className="text-sm text-muted-foreground text-center px-4">{profileDropzone.isDragActive ? "Drop here" : "Click or drag profile photo"}</p>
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

                              <DialogFooter className="border-t pt-6 mt-2">
                                    <div className="w-full flex items-center justify-between gap-4">
                                          <div>
                                                {profile.profile_image && (
                                                      <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors"
                                                            onClick={handleRemoveProfile}
                                                            disabled={updateProfileImage.isPending || removeProfile.isPending}
                                                      >
                                                            {removeProfile.isPending ? (
                                                                  <Icon icon="lucide:loader-2" className="size-4 animate-spin" />
                                                            ) : (
                                                                  <>
                                                                        <Icon icon="lucide:trash-2" className="size-4 mr-2" />
                                                                  </>
                                                            )}
                                                      </Button>
                                                )}
                                          </div>

                                          <div className="flex items-center gap-3">
                                                <Button
                                                      variant="ghost"
                                                      onClick={() => {
                                                            setPreview(null);
                                                            setUploadedProfile(null);
                                                            setDialogs((s) => ({ ...s, profile: false }));
                                                      }}
                                                      disabled={updateProfileImage.isPending}
                                                >
                                                      Cancel
                                                </Button>

                                                <Button className="min-w-[100px] shadow-sm" onClick={handleUpdateImage} disabled={!uploadedProfile || updateProfileImage.isPending}>
                                                      {updateProfileImage.isPending ? (
                                                            <>
                                                                  <Icon icon="lucide:loader-2" className="size-4 mr-2 animate-spin" />
                                                                  Saving
                                                            </>
                                                      ) : (
                                                            "Update"
                                                      )}
                                                </Button>
                                          </div>
                                    </div>
                              </DialogFooter>
                        </DialogContent>
                  </Dialog>

                  {/* Crop Dialog */}

                  <Dialog open={dialogs.crop} onOpenChange={(o) => setDialogs((d) => ({ ...d, crop: o }))}>
                        <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                    <DialogTitle>{cropState.type === "banner" ? "Crop Banner" : "Crop Profile Picture"}</DialogTitle>
                              </DialogHeader>

                              {cropState.src && cropState.type && (
                                    <ImageCropper
                                          src={cropState.src}
                                          aspect={cropState.type === "banner" ? 16 / 9 : 1}
                                          fileName={cropState.type === "banner" ? "banner.webp" : "profile.webp"}
                                          onCancel={() => setDialogs((d) => ({ ...d, crop: false }))}
                                          onConfirm={(file, preview) => {
                                                if (cropState.type === "profile") {
                                                      setPreview(preview);
                                                      setUploadedProfile(file);
                                                      setDialogs((d) => ({ ...d, profile: true, crop: false }));
                                                } else {
                                                      setUploadedBanner(file);
                                                      setBannerPreview(preview);
                                                      setDialogs((d) => ({ ...d, banner: true, crop: false }));
                                                }
                                          }}
                                          circularCrop={cropState.type === "banner" ? false : true}
                                    />
                              )}
                        </DialogContent>
                  </Dialog>

                  {/* Banner Dialog */}
                  <Dialog
                        open={dialogs.banner}
                        onOpenChange={(open) => {
                              setBannerPreview(null);
                              setUploadedBanner(null);
                              setDialogs((d) => ({ ...d, banner: open }));
                        }}
                  >
                        <DialogContent className="sm:max-w-md outline-none focus:outline-none">
                              <DialogHeader>
                                    <DialogTitle>Upload Banner</DialogTitle>
                              </DialogHeader>

                              <div
                                    {...bannerDropzone.getRootProps()}
                                    className="relative group flex flex-col items-center justify-center w-full h-48 rounded-xl cursor-pointer transition-all overflow-hidden border-2 border-dashed border-transparent hover:border-primary/50 outline-none focus:outline-none"
                              >
                                    <input {...bannerDropzone.getInputProps()} />

                                    {bannerPreview || profile.banner ? (
                                          <>
                                                <img src={bannerPreview ?? profile.banner} alt="Banner preview" className="w-full h-full object-cover" />

                                                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center transition-opacity duration-200">
                                                      <Icon icon="lucide:pencil" className="size-6 text-white mb-1" />
                                                      <span className="text-[10px] text-white font-medium uppercase tracking-wider">Change Banner</span>
                                                </div>
                                          </>
                                    ) : (
                                          <div className="flex flex-col items-center">
                                                <div className="p-4 rounded-full bg-muted/50 mb-3">
                                                      <Icon icon="lucide:image" className="size-6 text-muted-foreground" />
                                                </div>
                                                <p className="text-sm font-medium text-muted-foreground">{bannerDropzone.isDragActive ? "Drop to upload" : "Upload banner image"}</p>
                                          </div>
                                    )}
                              </div>
                              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                    <Info size={14} className="opacity-70" />
                                    <span>
                                          Maximum file size: <b className="font-semibold text-muted-foreground">10MB</b>
                                    </span>
                              </div>

                              <DialogFooter className="border-t pt-6 mt-2">
                                    <div className="w-full flex items-center justify-between gap-4">
                                          <div>
                                                {profile.banner && (
                                                      <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors"
                                                            onClick={handleRemoveBanner}
                                                            disabled={uploadBanner.isPending || removeBanner.isPending}
                                                      >
                                                            {removeBanner.isPending ? (
                                                                  <>
                                                                        <Icon icon="lucide:loader-2" className="size-4 animate-spin" />
                                                                  </>
                                                            ) : (
                                                                  <>
                                                                        <Icon icon="lucide:trash-2" className="size-4 mr-2" />
                                                                  </>
                                                            )}
                                                      </Button>
                                                )}
                                          </div>

                                          <div className="flex items-center gap-3">
                                                <Button
                                                      variant="ghost"
                                                      onClick={() => {
                                                            setBannerPreview(null);
                                                            setUploadedBanner(null);
                                                            setDialogs((s) => ({ ...s, banner: false }));
                                                      }}
                                                      disabled={uploadBanner.isPending || removeBanner.isPending}
                                                >
                                                      Cancel
                                                </Button>

                                                <Button className="min-w-[100px] shadow-sm" onClick={handleUploadBanner} disabled={!uploadedBanner || uploadBanner.isPending || removeBanner.isPending}>
                                                      {uploadBanner.isPending ? (
                                                            <>
                                                                  <Icon icon="lucide:loader-2" className="size-4 mr-2 animate-spin" />
                                                                  Saving
                                                            </>
                                                      ) : (
                                                            "Update"
                                                      )}
                                                </Button>
                                          </div>
                                    </div>
                              </DialogFooter>
                        </DialogContent>
                  </Dialog>

                  {/* Email Dialog */}
                  <Dialog open={emailState.open} onOpenChange={(open) => setEmailState((s) => ({ ...s, open }))}>
                        <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                    <DialogTitle>Update Email</DialogTitle>
                              </DialogHeader>
                              {emailState.step === "input" ? (
                                    <div className="space-y-4">
                                          <div className="space-y-2">
                                                <Label htmlFor="new-email">New Email Address</Label>
                                                <Input
                                                      id="new-email"
                                                      type="email"
                                                      placeholder="Enter new email"
                                                      value={emailState.newId}
                                                      onChange={(e) =>
                                                            setEmailState((s) => ({
                                                                  ...s,
                                                                  newId: e.target.value,
                                                            }))
                                                      }
                                                />
                                          </div>
                                          <DialogFooter>
                                                <Button onClick={handleSendEmailOtp} disabled={sendEmailOtp.isPending} className="w-full">
                                                      {sendEmailOtp.isPending ? (
                                                            <>
                                                                  <Icon icon="lucide:loader-2" className="size-4 mr-2 animate-spin" />
                                                                  Sending
                                                            </>
                                                      ) : (
                                                            <>
                                                                  <Icon icon="lucide:send" className="size-4 mr-2" />
                                                                  Send OTP
                                                            </>
                                                      )}
                                                </Button>
                                          </DialogFooter>
                                    </div>
                              ) : (
                                    <div className="space-y-4">
                                          <div className="space-y-2">
                                                <Label htmlFor="otp">Verification Code</Label>
                                                <Input
                                                      id="otp"
                                                      type="text"
                                                      placeholder="Enter 6-digit code"
                                                      value={emailState.otp}
                                                      onChange={(e) =>
                                                            setEmailState((s) => ({
                                                                  ...s,
                                                                  otp: e.target.value,
                                                            }))
                                                      }
                                                      maxLength={6}
                                                />
                                          </div>
                                          <DialogFooter>
                                                <Button onClick={handleVerifyEmailOtp} disabled={verifyEmailOtp.isPending} className="w-full">
                                                      {verifyEmailOtp.isPending ? (
                                                            <>
                                                                  <Icon icon="lucide:loader-2" className="size-4 mr-2 animate-spin" />
                                                                  Verifying
                                                            </>
                                                      ) : (
                                                            <>
                                                                  <Icon icon="lucide:check-circle" className="size-4 mr-2" />
                                                                  Verify & Update
                                                            </>
                                                      )}
                                                </Button>
                                          </DialogFooter>
                                    </div>
                              )}
                        </DialogContent>
                  </Dialog>

                  {/* Phone Dialog */}
                  <Dialog open={phoneState.open} onOpenChange={(open) => setPhoneState((s) => ({ ...s, open }))}>
                        <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                    <DialogTitle>Update Phone</DialogTitle>
                              </DialogHeader>
                              {phoneState.step === "input" ? (
                                    <div className="space-y-4">
                                          <div className="space-y-2">
                                                <Label htmlFor="new-phone">New Phone Number</Label>
                                                <Input
                                                      id="new-phone"
                                                      type="text"
                                                      placeholder="Enter new phone number"
                                                      value={phoneState.newId}
                                                      onChange={(e) =>
                                                            setPhoneState((s) => ({
                                                                  ...s,
                                                                  newId: e.target.value,
                                                            }))
                                                      }
                                                />
                                          </div>
                                          <DialogFooter>
                                                <Button onClick={handleSendPhoneOtp} disabled={sendPhoneOtp.isPending} className="w-full">
                                                      {sendPhoneOtp.isPending ? (
                                                            <>
                                                                  <Icon icon="lucide:loader-2" className="size-4 mr-2 animate-spin" />
                                                                  Sending
                                                            </>
                                                      ) : (
                                                            <>
                                                                  <Icon icon="lucide:send" className="size-4 mr-2" />
                                                                  Send OTP
                                                            </>
                                                      )}
                                                </Button>
                                          </DialogFooter>
                                    </div>
                              ) : (
                                    <div className="space-y-4">
                                          <div className="space-y-2">
                                                <Label htmlFor="otp">Verification Code</Label>
                                                <Input
                                                      id="otp"
                                                      type="text"
                                                      placeholder="Enter 6-digit code"
                                                      value={phoneState.otp}
                                                      onChange={(e) =>
                                                            setPhoneState((s) => ({
                                                                  ...s,
                                                                  otp: e.target.value,
                                                            }))
                                                      }
                                                      maxLength={6}
                                                />
                                          </div>
                                          <DialogFooter>
                                                <Button onClick={handleVerifyPhoneOtp} disabled={verifyPhoneOtp.isPending} className="w-full">
                                                      {verifyPhoneOtp.isPending ? (
                                                            <>
                                                                  <Icon icon="lucide:loader-2" className="size-4 mr-2 animate-spin" />
                                                                  Verifying
                                                            </>
                                                      ) : (
                                                            <>
                                                                  <Icon icon="lucide:check-circle" className="size-4 mr-2" />
                                                                  Verify & Update
                                                            </>
                                                      )}
                                                </Button>
                                          </DialogFooter>
                                    </div>
                              )}
                        </DialogContent>
                  </Dialog>
            </ScrollArea>
      );
}
