import { memo, useState, useRef, useEffect } from "react";
import { useChatStore } from "~/lib/stores/chat";
import { useSocketStore } from "~/lib/stores/socket_io";
import { Button } from "../ui/button";
import { Icon } from "@iconify/react";
import { AlertTriangle, File, RefreshCcw, X, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { DeleteUploadedFile, GetUploadUrl } from "~/services/mutations/chat";
import axios from "axios";
import { toast } from "sonner";
import "~/css/app/chatbox.scss";

function MessageInput({ feedId }: { feedId: string }) {
      const [value, setValue] = useState("");
      const [isSending, setIsSending] = useState(false);
      const textareaRef = useRef<HTMLTextAreaElement>(null);

      const replyTo = useChatStore((s) => s.replyTo);
      const clearReply = useChatStore((s) => s.clearReply);
      const addFiles = useChatStore((s) => s.addFiles);
      const clearFiles = useChatStore((s) => s.clearFiles);
      const removeFile = useChatStore((s) => s.removeFile);
      const setFiles = useChatStore((s) => s.setFiles);
      const setStatus = useChatStore((s) => s.setStatus);
      const uploadedFiles = useChatStore((s) => s.uploadedFiles);
      const typing_start = useSocketStore((s) => s.typing_start);
      const typing_stop = useSocketStore((s) => s.typing_stop);

      const uploadMutation = useMutation({
            mutationFn: async (input: { feedId: string; file: File; index: number }) => {
                  const { uploadUrl, key } = await GetUploadUrl({ feedId: input.feedId, fileType: input.file.type });

                  if (!useChatStore.getState().uploadedFiles[input.index]) return;
                  setStatus(input.index, "pending");

                  await axios.put(uploadUrl, input.file, {
                        headers: { "Content-Type": input.file.type },
                  });

                  if (!useChatStore.getState().uploadedFiles[input.index]) {
                        await DeleteUploadedFile({ feedId: input.feedId, key });
                        return;
                  }

                  setFiles(input.index, key, uploadUrl);
                  setStatus(input.index, "done");
            },
            onError: (err, input) => {
                  console.debug("Error uploading file:", err);
                  setStatus(input.index, "error");
            },
      });

      const deleteFileMutation = useMutation({
            mutationFn: (input: { feedId: string; key: string; index: number }) => DeleteUploadedFile({ feedId: input.feedId, key: input.key }),
            onSuccess: (_data, variables) => removeFile(variables.index),
            onError: (error) => console.error("Error deleting file:", error),
      });

      function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
            const file = e.target.files?.[0];
            if (!file) return;

            addFiles(file);
            const index = uploadedFiles.length;
            setStatus(index, "pending");
            uploadMutation.mutate({ file, feedId, index });
            e.target.value = "";
      }

      function handleReupload(index: number, file: File) {
            uploadMutation.mutate({ feedId, file, index });
      }

      function handleRemoveFile(index: number, key?: string) {
            if (key) deleteFileMutation.mutate({ feedId, key, index });
            else removeFile(index);
      }

      function handleSendMessage() {
            if (!value || value.replace(/\n/g, "").trim() === "") return;

            const hasPending = uploadedFiles.some((f) => f.status === "pending");
            const hasError = uploadedFiles.some((f) => f.status === "error");

            if (hasPending) {
                  toast.error("Please wait while your file finishes uploading.");
                  return;
            }

            if (hasError) {
                  toast.error("Please remove or reupload failed files before sending.");
                  return;
            }

            setIsSending(true);
            const attachments: { key: string; type: "image" | "video" | "other" }[] = uploadedFiles
                  .filter((f) => f.key)
                  .map((f) => ({
                        key: f.key!,
                        type: f.file.type.startsWith("image/") ? "image" : f.file.type.startsWith("video/") ? "video" : "other",
                  }));

            useSocketStore.getState().send_message(feedId, value, replyTo, attachments);
            typing_stop(feedId);
            setValue("");
            clearReply();
            clearFiles();
            textareaRef.current?.focus();
            if (textareaRef.current) {
                  textareaRef.current.style.height = "auto";
            }
            setIsSending(false);
      }

      function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
            if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
            }
      }

      return (
            <>
                  {uploadedFiles.length > 0 && (
                        <div className="flex gap-1.5 ps-16 p-2 bg-transparent absolute top-0 -translate-y-full">
                              {uploadedFiles.map((uploadedFile, i) => {
                                    const isImage = uploadedFile.file.type.startsWith("image/");
                                    const previewUrl = URL.createObjectURL(uploadedFile.file);

                                    return (
                                          <div key={i} className="relative w-fit group shrink-0 rounded-lg border  overflow-hidden shadow-2xl">
                                                {isImage ? (
                                                      <img src={previewUrl} alt={uploadedFile.file.name} className="h-28 w-28 object-cover rounded-md select-none" draggable={false} />
                                                ) : (
                                                      <div className="h-28 w-28 flex flex-col items-center justify-center text-muted-foreground bg-muted rounded-md px-1 text-center">
                                                            <File className="h-7 w-7 mb-1" />
                                                            <p
                                                                  className="text-[11px] leading-tight font-medium wrap-break-words overflow-hidden line-clamp-2 max-h-[2.8em] px-1"
                                                                  title={uploadedFile.file.name}
                                                            >
                                                                  {uploadedFile.file.name.length > 20 ? uploadedFile.file.name.slice(0, 17) + "..." : uploadedFile.file.name}
                                                            </p>
                                                      </div>
                                                )}

                                                <button
                                                      type="button"
                                                      onClick={() => handleRemoveFile(i, uploadedFile.key)}
                                                      className="absolute top-1 right-1 bg-background/70 rounded-full p-0.5 cursor-pointer z-20 hover:bg-background/90 transition"
                                                >
                                                      <X className="h-4 w-4 text-muted-foreground" />
                                                </button>

                                                {uploadedFile.status === "pending" && (
                                                      <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-sm z-10">
                                                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                                                      </div>
                                                )}

                                                {uploadedFile.status === "error" && (
                                                      <div className="absolute inset-0 backdrop-blur-sm bg-destructive/60 flex flex-col items-center justify-center text-destructive-foreground z-10">
                                                            <div className="flex flex-col items-center gap-1">
                                                                  <AlertTriangle className="h-5 w-5 mb-1 opacity-90" />
                                                                  <p className="text-xs font-medium">Upload Failed</p>
                                                                  <button
                                                                        type="button"
                                                                        onClick={() => handleReupload(i, uploadedFile.file)}
                                                                        className="mt-2 p-2 bg-background/80 hover:bg-background/90 rounded-full shadow-md cursor-pointer"
                                                                        title="Reupload"
                                                                  >
                                                                        <RefreshCcw className="h-4 w-4 text-destructive-foreground" />
                                                                  </button>
                                                            </div>
                                                      </div>
                                                )}
                                          </div>
                                    );
                              })}
                        </div>
                  )}
                  <hr />

                  {replyTo && (
                        <div className="chatbox__reply_to ps-6 items-center border-b">
                              <Icon icon="mdi:arrow-left-top" className="size-7 mr-1" />
                              <p className="flex items-center">
                                    <span className="">Replying to</span>
                                    <span className="chatbox__reply_to_hilight">{replyTo.user}</span>
                                    <button onClick={clearReply} className="inline">
                                          <X className="h-5 w-5" />
                                    </button>
                              </p>
                        </div>
                  )}
                  <form
                        onSubmit={(e) => {
                              e.preventDefault();
                              handleSendMessage();
                        }}
                        className="relative chatbox ms-6 me-2"
                  >
                        <div className="flex my-2 items-center">
                              <label className="chatbox__file_input">
                                    <input type="file" multiple className="hidden" onChange={(e) => handleUpload(e)} />
                                    <Icon icon="feather:paperclip" className="chatbox__file_input__icon" />
                              </label>

                              <div className="chatbox__input_wrapper relative flex items-center">
                                    <div className="flex-1">
                                          <textarea
                                                id="input"
                                                className="chatbox__text_input"
                                                ref={textareaRef}
                                                name="msg"
                                                value={value}
                                                onChange={(e) => {
                                                      setValue(e.target.value);
                                                      typing_start(feedId);
                                                      const el = e.target;
                                                      el.style.height = "auto";
                                                      el.style.height = `${Math.min(el.scrollHeight, 5 * 24)}px`;
                                                }}
                                                placeholder="Message #general"
                                                rows={1}
                                                onKeyDown={handleKeyDown}
                                                style={{
                                                      maxHeight: "120px",
                                                      overflowY: "auto",
                                                }}
                                          />
                                    </div>
                                    <Button size={"icon"} variant={"ghost"} className="self-end" type="button">
                                          <Icon icon="ant-design:smile-filled" className="chatbox__file_input__icon" />
                                    </Button>
                              </div>
                              <Button size={"icon"} variant={"ghost"} className="ms-2 self-end mb-2" type="submit">
                                    <Icon icon="ic:round-send" className="chatbox__file_input__icon" />
                              </Button>
                        </div>
                  </form>
            </>
      );
}

export default memo(MessageInput);
