import { useState, useCallback, type ReactNode } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud } from "lucide-react";
import { useChatStore } from "~/lib/stores/chat";

interface ChatDropzoneProps {
      children: ReactNode;
}

export function ChatDropzone({ children }: ChatDropzoneProps) {
      const [isDragging, setIsDragging] = useState(false);
      const addFiles = useChatStore((s) => s.addFiles);

      const onDrop = useCallback(
            (acceptedFiles: File[]) => {
                  setIsDragging(false);
                  if (acceptedFiles && acceptedFiles.length > 0) {
                        const file = acceptedFiles[0];
                        addFiles(file);
                  }
            },
            [addFiles],
      );

      const { getRootProps, getInputProps, isDragActive } = useDropzone({
            onDrop,
            multiple: false,
            noClick: true,
            onDragEnter: () => setIsDragging(true),
            onDragLeave: () => setIsDragging(false),
      });

      return (
            <div {...getRootProps()} className="relative w-full h-full">
                  <input {...getInputProps()} />

                  {children}

                  {(isDragging || isDragActive) && (
                        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm transition-opacity">
                              <div className="border-2 border-dashed border-muted rounded-2xl p-6 text-center text-muted-foreground">
                                    <UploadCloud className="mx-auto mb-3 h-8 w-8" />
                                    <p className="text-sm">Drop a file to upload</p>
                              </div>
                        </div>
                  )}
            </div>
      );
}
