import { create } from "zustand";

interface ReplyTo {
      id: string;
      user: string;
      message: string;
      accent_color: string | null;
}

interface UploadedFile {
      file: File;
      key?: string;
      uploadUrl?: string;
      status?: "pending" | "done" | "error";
      aborted?: boolean;
}

interface ChatState {
      replyTo: ReplyTo | null;
      setReplyTo: (msg: ReplyTo | null) => void;
      clearReply: () => void;

      uploadedFiles: UploadedFile[];
      addFiles: (files: File) => void;
      setFiles: (index: number, key: string, uploadUrl?: string) => void;
      removeFile: (index: number) => void;
      setStatus: (index: number, status: UploadedFile["status"]) => void;
      clearFiles: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
      replyTo: null,
      setReplyTo: (msg) => {
            document.getElementById("input")?.focus();
            set({ replyTo: msg });
      },
      clearReply: () => set({ replyTo: null }),

      uploadedFiles: [],
      addFiles: (file) =>
            set((state) => ({
                  uploadedFiles: [...state.uploadedFiles, { file, status: "pending" }],
            })),

      setFiles: (index, key, uploadUrl) =>
            set((state) => {
                  const updated = [...state.uploadedFiles];
                  updated[index] = { ...updated[index], key, uploadUrl };
                  return { uploadedFiles: updated };
            }),

      removeFile: (index) =>
            set((state) => ({
                  uploadedFiles: state.uploadedFiles.filter((_, i) => i !== index),
            })),

      setStatus: (index, status) =>
            set((state) => {
                  const files = [...state.uploadedFiles];
                  files[index] = { ...files[index], status };
                  return { uploadedFiles: files };
            }),

      clearFiles: () => set({ uploadedFiles: [] }),
}));
