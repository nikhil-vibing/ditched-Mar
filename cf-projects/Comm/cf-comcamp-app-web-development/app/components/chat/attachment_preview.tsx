import { Download, FileText } from "lucide-react";

async function handleDownload(fileUrl: string) {
      try {
            const response = await fetch(fileUrl, { mode: "cors" });
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = fileUrl.split("/").pop() || "file";
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
      } catch (err) {
            console.error("Failed to download:", err);
            window.open(fileUrl, "_blank");
      }
}

export function AttachmentPreview({ attachment }: { attachment: { file_url: string; type: "image" | "video" | "other" } }) {
      const { file_url, type } = attachment;

      if (type === "image") {
            return (
                  <a href={file_url} target="_blank" rel="noopener noreferrer" className="group relative">
                        <img src={file_url} alt="Attachment" className="h-40 w-40 object-cover rounded-lg border hover:opacity-90 transition" draggable={false} />
                  </a>
            );
      }

      if (type === "video") {
            return <video src={file_url} controls className="h-48 w-48 object-cover rounded-lg border bg-black" />;
      }

      return (
            <button
                  type="button"
                  onClick={() => handleDownload(file_url)}
                  className="flex items-center gap-2 px-3 py-2 bg-muted rounded-md border text-sm hover:bg-muted/80 transition"
                  title="Download file"
            >
                  <FileText className="h-4 w-4" />
                  <span className="truncate max-w-[160px]">{decodeURIComponent(file_url.split("/").pop() ?? "file")}</span>
                  <Download className="h-4 w-4 opacity-60" />
            </button>
      );
}
