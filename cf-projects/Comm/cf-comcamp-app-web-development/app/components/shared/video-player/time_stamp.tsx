import { Button } from "~/components/ui/button";

import "video.js/dist/video-js.css";
// Import the quality levels plugin (essential for HLS quality extraction)
import "videojs-contrib-quality-levels";

import { Maximize, Minimize } from "lucide-react";
import "videojs-youtube";

// Icons
import { useCorePlayerStore } from "./store";

const formatTime = (seconds: number) => {
      const minutes = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
};

export function TimeStamp() {
      const currentTime = useCorePlayerStore((s) => s.current_time);
      const duration = useCorePlayerStore((s) => s.duration);

      return (
            <span className="text-sm font-medium">
                  {formatTime(currentTime)} / {formatTime(duration)}
            </span>
      );
}
