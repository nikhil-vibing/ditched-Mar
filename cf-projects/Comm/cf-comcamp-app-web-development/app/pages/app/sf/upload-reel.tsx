import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Video, X, CheckCircle2, Loader2 } from "lucide-react";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";

// Shadcn Components
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Card, CardContent } from "~/components/ui/card";
import { Textarea } from "~/components/ui/textarea";
import { Progress } from "~/components/ui/progress"; // Assuming shadcn progress component

import VideoPlayer from "./_components/vide-player";
import { GenUploadUrlForShorts, UploadShorts } from "~/services/mutations/shorts_content";
import { useAuthStore } from "~/lib/stores/auth";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { EnumFeedType } from "~/types/service";
import { toast } from "sonner";

export default function VideoUploadComponent() {
      const [file, setFile] = useState<File | null>(null);
      const [previewUrl, setPreviewUrl] = useState<string | null>(null);
      const [title, setTitle] = useState("");
      const [description, setDescription] = useState("");
      const [uploadProgress, setUploadProgress] = useState(0);
      const [feedId, setFeedId] = useState("");

      const feeds = useAuthStore((s) => s.feeds);

      // Dropzone Logic
      const onDrop = useCallback((acceptedFiles: File[]) => {
            const selectedFile = acceptedFiles[0];
            if (selectedFile) {
                  setFile(selectedFile);
                  setPreviewUrl(URL.createObjectURL(selectedFile));
            }
      }, []);

      const { getRootProps, getInputProps, isDragActive } = useDropzone({
            onDrop,
            accept: { "video/*": [] },
            multiple: false,
      });

      const uploadMutation = useMutation({
            mutationFn: async () => {
                  if (!file) return;

                  // 1. Get Presigned URL
                  const { uploadUrl, key } = await GenUploadUrlForShorts({
                        fileType: file.type,
                        feed_id: feedId,
                  });

                  // 2. Upload to S3 with progress tracking
                  await axios.put(uploadUrl, file, {
                        headers: { "Content-Type": file.type },
                        onUploadProgress: (progressEvent) => {
                              const percentCompleted = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
                              setUploadProgress(percentCompleted);
                        },
                  });

                  // 3. Save metadata to DB
                  return await UploadShorts({
                        key: key,
                        title: title,
                        description: description,
                        feed_id: feedId!,
                  });
            },
            onSuccess: () => {
                  handleClear();
                  toast.success("uploaded");
                  // Optional: Add a success toast here
            },
      });

      const handleClear = () => {
            setFile(null);
            setPreviewUrl(null);
            setTitle("");
            setDescription("");
            setUploadProgress(0);
      };

      function clearFile() {
            setFile(null);
            setPreviewUrl(null);
      }
      return (
            <div className="flex-1 grid place-items-center h-screen bg-background">
                  <Card className="bg-card border-border shadow-2xl overflow-hidden max-w-5xl w-full">
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 min-h-[75vh] px-6">
                              <div className="flex items-center justify-center relative border-r border-border bg-muted/30">
                                    {previewUrl ? (
                                          <div className="w-full h-full bg-black flex items-center cursor-pointer">
                                                <VideoPlayer url={previewUrl} title={title || "Video Preview"} isActive={true} />
                                                {!uploadMutation.isPending && (
                                                      <button onClick={clearFile} className="absolute top-4 right-4 z-50 p-2 rounded-full bg-background/60  ">
                                                            <X size={18} />
                                                      </button>
                                                )}
                                          </div>
                                    ) : (
                                          <div
                                                {...getRootProps()}
                                                className={`flex flex-col items-center gap-6 text-muted-foreground cursor-pointer p-10 text-center w-full h-full justify-center transition-all duration-300
                      ${isDragActive ? "bg-primary/10 text-primary scale-[0.98]" : "hover:bg-muted/50"}`}
                                          >
                                                <input {...getInputProps()} />
                                                <div
                                                      className={`p-8 rounded-2xl border-2 border-dashed transition-colors
                      ${isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/20 bg-muted/50"}`}
                                                >
                                                      <Video size={40} className={isDragActive ? "animate-pulse text-primary" : "text-muted-foreground/50"} />
                                                </div>
                                                <div className="space-y-2">
                                                      <p className="font-semibold text-foreground">{isDragActive ? "Release to drop" : "Upload Video Reel"}</p>
                                                      <p className="text-sm text-muted-foreground max-w-[200px]">Drag and drop or click to browse files</p>
                                                </div>
                                                <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-bold">MP4, MOV supported (9:16 recommended)</p>
                                          </div>
                                    )}
                              </div>

                              <div className="flex flex-col bg-card p-10">
                                    <div className="flex-1 space-y-8">
                                          <div>
                                                <h2 className="text-3xl font-extrabold tracking-tight text-foreground mb-1">Create Reel</h2>
                                                <p className="text-muted-foreground text-sm">Share your moment with your community.</p>
                                          </div>

                                          <div className="space-y-5">
                                                <div className="grid gap-2">
                                                      <Label htmlFor="feed" className="text-foreground font-semibold ml-1">
                                                            Destination Feed
                                                      </Label>
                                                      <Select value={feedId} onValueChange={(v) => setFeedId(v)}>
                                                            <SelectTrigger className="bg-background border-input focus:ring-ring">
                                                                  <SelectValue placeholder="Select a feed" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                  {feeds.map(
                                                                        (fd) =>
                                                                              fd.feed.feed_type === EnumFeedType.SHORT && (
                                                                                    <SelectItem key={fd.feed_id} value={fd.feed_id}>
                                                                                          {fd.feed.title}
                                                                                    </SelectItem>
                                                                              ),
                                                                  )}
                                                            </SelectContent>
                                                      </Select>
                                                </div>

                                                <div className="grid gap-2">
                                                      <Label htmlFor="title" className="text-foreground font-semibold ml-1">
                                                            Title
                                                      </Label>
                                                      <Input
                                                            id="title"
                                                            placeholder="Give it a name..."
                                                            className="bg-background border-input"
                                                            value={title}
                                                            onChange={(e) => setTitle(e.target.value)}
                                                      />
                                                </div>

                                                <div className="grid gap-2">
                                                      <Label htmlFor="desc" className="text-foreground font-semibold ml-1">
                                                            Description
                                                      </Label>
                                                      <Textarea
                                                            id="desc"
                                                            placeholder="What's happening in this video?"
                                                            className="bg-background border-input min-h-[120px] resize-none"
                                                            value={description}
                                                            onChange={(e) => setDescription(e.target.value)}
                                                      />
                                                </div>
                                          </div>

                                          {/* Upload Status & Progress */}
                                          {uploadMutation.isPending && (
                                                <div className="space-y-3 p-4 rounded-xl bg-primary/5 border border-primary/20">
                                                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-primary">
                                                            <span>Uploading...</span>
                                                            <span>{uploadProgress}%</span>
                                                      </div>
                                                      <Progress value={uploadProgress} className="h-1.5 bg-secondary" />
                                                </div>
                                          )}

                                          {file && !uploadMutation.isPending && (
                                                <div className="p-4 rounded-xl bg-accent/50 border border-border flex items-center gap-4">
                                                      <div className="p-2 rounded-full bg-primary/10">
                                                            <CheckCircle2 className="text-primary" size={18} />
                                                      </div>
                                                      <div className="text-sm">
                                                            <p className="text-foreground font-semibold">Video ready</p>
                                                            <p className="text-muted-foreground">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                                                      </div>
                                                </div>
                                          )}
                                    </div>

                                    <div className="pt-8">
                                          <Button
                                                onClick={() => uploadMutation.mutate()}
                                                disabled={!file || uploadMutation.isPending}
                                                className="w-full py-6 text-lg font-bold shadow-lg transition-all hover:opacity-90 active:scale-[0.98]"
                                          >
                                                {uploadMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <Upload className="mr-2" size={20} />}
                                                {uploadMutation.isPending ? "Processing..." : "Post Video"}
                                          </Button>
                                    </div>
                              </div>
                        </CardContent>
                  </Card>
            </div>
      );
}
