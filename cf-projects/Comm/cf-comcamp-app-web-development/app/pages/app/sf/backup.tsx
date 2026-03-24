import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Icon } from "@iconify/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { QueryAllShorts } from "~/services/queries/shorts_content";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { ScrollArea } from "~/components/ui/scroll-area";
import { cn } from "~/lib/utils";
import { GenUploadUrlForShorts, UploadShorts } from "~/services/mutations/shorts_content";
import axios from "axios";
import { query_client } from "~/lib/query_client";
import { useAuthStore } from "~/lib/stores/auth";
import type { Route } from "../com/+types/[feed_id]";
import { Link } from "react-router";
import { NoContent } from "~/components/shared/no-content";
import EmptyFeed from "~/components/empty_feed";

export async function clientLoader({ params }: Route.LoaderArgs) {
      await useAuthStore.getState().init();

      const feeds = useAuthStore.getState().feeds;
      const this_feed = feeds.find((fd) => fd.feed_id == params.feed_id);

      // if (!this_feed) throw new Error("Invalid Feed cant load page");
      if (!this_feed) return { invalid: true };

      return { feed: this_feed };
}

export default function Component({ loaderData, params }: Route.ComponentProps) {
      const [pageNumber, setPageNumber] = useState(1);
      const [isDialogOpen, setDialogOpen] = useState(false);
      const [selectedFile, setSelectedFile] = useState<File | null>(null);
      const [title, setTitle] = useState("");
      const [description, setDescription] = useState("");

      const feeds = useAuthStore((s) => s.feeds);
      const feed = feeds.find((f) => f.feed_id === params.feed_id);

      const { data, isLoading } = useQuery({
            ...QueryAllShorts({
                  queryParams: { page_number: pageNumber, feed_id: params.feed_id },
            }),
            enabled: !!params.feed_id && !!pageNumber,
      });

      const shorts = data?.shorts?.data ?? [];
      const meta = data?.shorts?.meta;

      const uploadShort = useMutation({
            mutationFn: async (input: { key: string; title: string; description: string; feed_id: string }) => UploadShorts(input),
            onSuccess: () => {
                  setDialogOpen(false);
                  setSelectedFile(null);
                  setTitle("");
                  setDescription("");
                  query_client.invalidateQueries({
                        queryKey: QueryAllShorts({
                              queryParams: { page_number: 1, feed_id: params.feed_id },
                        }).queryKey,
                  });
            },
      });

      const genUploadUrl = useMutation({
            mutationFn: async (input: { file: File; title: string; description: string; feed_id: string }) => {
                  const { uploadUrl, key } = await GenUploadUrlForShorts({
                        fileType: input.file.type,
                  });

                  // S3 upload
                  const res = await axios.put(uploadUrl, input.file, {
                        headers: { "Content-Type": input.file.type },
                  });

                  if (res.status !== 200 && res.status !== 204) {
                        throw new Error("Failed to upload video to S3");
                  }
                  uploadShort.mutateAsync({
                        key,
                        title: input.title,
                        description: input.description,
                        feed_id: input.feed_id,
                  });
            },
            onError: (err) => {
                  console.error("Error uploading short:", err);
            },
      });

      const onDrop = useCallback((acceptedFiles: File[]) => {
            if (acceptedFiles.length > 0) {
                  setSelectedFile(acceptedFiles[0]);
            }
      }, []);

      const { getRootProps, getInputProps, isDragActive } = useDropzone({
            onDrop,
            accept: {
                  "video/mp4": [".mp4"],
                  "video/mov": [".mov"],
            },
            multiple: false,
      });

      const handleUpload = () => {
            if (!selectedFile || !title.trim()) return;

            genUploadUrl.mutate({
                  file: selectedFile,
                  title,
                  description,
                  feed_id: params.feed_id,
            });
      };

      if (!feed) {
            return <EmptyFeed />;
      }

      return (
            <div className="w-full">
                  <div className="p-6  h-full">
                        <div className="mx-auto max-w-6xl w-full space-y-8">
                              {/* Header */}
                              <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-semibold">{loaderData.feed?.feed.title}</h2>
                                    <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
                                          <DialogTrigger asChild>
                                                <Button className="gap-2">
                                                      <Icon icon="mdi:cloud-upload-outline" className="w-5 h-5" />
                                                      Upload Shorts
                                                </Button>
                                          </DialogTrigger>

                                          <DialogContent className="max-w-lg">
                                                <DialogHeader>
                                                      <DialogTitle>Upload a New Short</DialogTitle>
                                                </DialogHeader>

                                                {/* Dropzone */}
                                                <div
                                                      {...getRootProps()}
                                                      className={cn(
                                                            "border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer",
                                                            isDragActive ? "border-primary/10 bg-background/10" : "border-muted-foreground/30 hover:border-secondary",
                                                      )}
                                                >
                                                      <input {...getInputProps()} />
                                                      {selectedFile ? (
                                                            <div className="flex flex-col items-center gap-2">
                                                                  <Icon icon="mdi:file-video" className="w-10 h-10 text-primary-foreground" />
                                                                  <p className="text-sm text-muted-foreground">{selectedFile.name}</p>
                                                            </div>
                                                      ) : (
                                                            <div className="flex flex-col items-center gap-2">
                                                                  <Icon icon="mdi:upload" className="w-10 h-10 text-muted-foreground" />
                                                                  <p className="text-sm text-muted-foreground">
                                                                        {isDragActive ? "Drop your file here" : "Drag & drop your video here or click to browse"}
                                                                  </p>
                                                            </div>
                                                      )}
                                                </div>

                                                {/* Fields */}
                                                <div className="space-y-3 mt-4">
                                                      <div className="space-y-1.5">
                                                            <Label htmlFor="title">Title</Label>
                                                            <Input id="title" placeholder="Enter title" value={title} onChange={(e) => setTitle(e.target.value)} />
                                                      </div>
                                                      <div className="space-y-1.5">
                                                            <Label htmlFor="description">Description</Label>
                                                            <Textarea id="description" placeholder="Enter a short description" value={description} onChange={(e) => setDescription(e.target.value)} />
                                                      </div>
                                                </div>

                                                <DialogFooter className="mt-4">
                                                      <Button variant="outline" onClick={() => setDialogOpen(false)}>
                                                            Cancel
                                                      </Button>
                                                      <Button disabled={!selectedFile || !title} onClick={handleUpload} className="bg-primary hover:bg-primary/10 text-primary-foreground">
                                                            Upload
                                                      </Button>
                                                </DialogFooter>
                                          </DialogContent>
                                    </Dialog>
                              </div>

                              {/* Shorts List */}
                              <ScrollArea className="overflow-y-auto border rounded-xl p-4">
                                    {isLoading ? (
                                          <div className="text-center py-10 text-muted-foreground">Loading...</div>
                                    ) : shorts.length ? (
                                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                                {shorts.map((short) => (
                                                      <div key={short.id} className="aspect-[9/16] bg-slate-800 rounded-lg overflow-hidden relative group">
                                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-2 text-white">
                                                                  <p className="text-sm font-semibold truncate">{short.title}</p>
                                                                  <p className="text-xs truncate">{short.description || "No description"}</p>
                                                            </div>
                                                            <Link
                                                                  to={`/app/sf/${params.feed_id}/shorts/${short.id}`}
                                                                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                                                            >
                                                                  <button className="bg-background/50 hover:bg-background/60 p-3 rounded-full backdrop-blur-sm">
                                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-foreground-primary" fill="currentColor" viewBox="0 0 24 24">
                                                                              <path d="M8 5v14l11-7z" />
                                                                        </svg>
                                                                  </button>
                                                            </Link>
                                                      </div>
                                                ))}
                                          </div>
                                    ) : (
                                          <div className=" h-full">
                                                <NoContent title="No Shorts" description="click on upload button to add some shorts" />
                                          </div>
                                    )}
                              </ScrollArea>

                              {/* Pagination */}
                              {meta && (
                                    <div className="flex justify-center items-center gap-4 mt-4">
                                          <Button variant="outline" size="sm" disabled={meta.isFirstPage} onClick={() => setPageNumber(meta.previousPage ?? 1)}>
                                                Previous
                                          </Button>
                                          <span className="text-sm text-muted-foreground">
                                                Page {meta.currentPage} of {meta.pageCount}
                                          </span>
                                          <Button variant="outline" size="sm" disabled={meta.isLastPage} onClick={() => setPageNumber(meta.nextPage)}>
                                                Next
                                          </Button>
                                    </div>
                              )}
                        </div>
                  </div>
            </div>
      );
}
