import "plyr-react/plyr.css";
import { usePlayerStore } from "./$store";
import { useAuthStore } from "~/lib/stores/auth";
import { VidePlayer2 } from "../_components/videjs";
import { RenderDocs } from "../_components/display_docs";

export async function clientLoader() {
      await useAuthStore.getState().init();
}

export default function Component() {
      const selected_content = usePlayerStore((s) => s.selected_content!);

      // TODO: handle docs content type

      return (
            <div className="flex flex-col max-w-6xl p-6 items-start mx-auto">
                  <div className="flex justify-between items-center w-full mb-4">
                        <h3 className="text-lg font-semibold">{selected_content.title}</h3>
                  </div>

                  <div className="mb-4 w-full">{selected_content.content_type == "video" ? <VidePlayer2 /> : <RenderDocs />}</div>

                  <p className="text-base text-muted-foreground leading-relaxed text-left">{selected_content.description || "No description available."}</p>
            </div>
      );
}
