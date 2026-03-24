import { Button } from "~/components/ui/button";

import "video.js/dist/video-js.css";
// Import the quality levels plugin (essential for HLS quality extraction)
import "videojs-contrib-quality-levels";

import "videojs-youtube";

// Icons
import { useCorePlayerStore } from "./store";
import type Player from "video.js/dist/types/player";

import { Play, Pause } from "lucide-react";

type Props = {
      playerRef: React.RefObject<Player | null>;
};

export function PlayBtn({ playerRef }: Props) {
      const isPlaying = useCorePlayerStore((s) => s.is_playing);

      const handlePlayPause = () => {
            if (playerRef.current) {
                  if (isPlaying) playerRef.current.pause();
                  else playerRef.current.play();
            }
      };

      return (
            <Button variant="ghost" size="icon" onClick={handlePlayPause} className="hover:bg-white/20 hover:text-white">
                  {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current" />}
            </Button>
      );
}
