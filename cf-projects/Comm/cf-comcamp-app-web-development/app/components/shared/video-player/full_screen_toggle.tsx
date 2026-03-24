import { Button } from "~/components/ui/button";

import "video.js/dist/video-js.css";
// Import the quality levels plugin (essential for HLS quality extraction)
import "videojs-contrib-quality-levels";

import { Maximize, Minimize } from "lucide-react";
import "videojs-youtube";

// Icons
import { useCorePlayerStore } from "./store";

type Props = {
      container_ref: React.RefObject<HTMLDivElement | null>;
};

export function FullScrrenToggleButton({ container_ref }: Props) {
      const is_full_screen = useCorePlayerStore((s) => s.is_full_scrren);
      const set_store_value = useCorePlayerStore((s) => s.update_store_key);

      const toggleFullscreen = () => {
            if (!container_ref.current) return;

            if (!document.fullscreenElement) {
                  // Enter Fullscreen
                  container_ref.current.requestFullscreen().catch((err) => {
                        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
                  });
                  set_store_value("is_full_scrren", true);
            } else {
                  // Exit Fullscreen
                  document.exitFullscreen();

                  set_store_value("is_full_scrren", false);
            }
      };

      return (
            <Button variant="ghost" size="icon" onClick={toggleFullscreen} className="hover:bg-white/20 hover:text-white">
                  {is_full_screen ? <Minimize className="h-6 w-6" /> : <Maximize className="h-6 w-6" />}
            </Button>
      );
}
