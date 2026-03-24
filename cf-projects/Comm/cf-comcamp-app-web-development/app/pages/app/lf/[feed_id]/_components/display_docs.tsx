import { useQuery } from "@tanstack/react-query";
import { usePlayerStore } from "../player/$store";
import { QueryVideoStreamUrl } from "~/services/queries/long_form";

export function RenderDocs() {
      const selected_content = usePlayerStore((s) => s.selected_content);
      const file_url = useQuery(QueryVideoStreamUrl({ key: selected_content?.meta?.content_s3_key!, expiresIn: 10000 }));

      if (!selected_content) {
            return <div>no file to display</div>;
      }

      if (file_url.isLoading) {
            return <div>loading..</div>;
      }

      if (!file_url.data?.streamUrl) {
            return <div>failed to load data</div>;
      }

      return <iframe src={file_url.data?.streamUrl} className="w-full h-[80vh] border rounded-lg" title={selected_content.title} />;
}
