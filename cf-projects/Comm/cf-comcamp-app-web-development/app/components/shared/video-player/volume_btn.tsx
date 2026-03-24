import { Button } from "~/components/ui/button";

import "video.js/dist/video-js.css";
// Import the quality levels plugin (essential for HLS quality extraction)
import "videojs-contrib-quality-levels";

import "videojs-youtube";

// Icons
import { useCorePlayerStore } from "./store";
import type Player from "video.js/dist/types/player";
import { Volume2, VolumeX } from "lucide-react";

import { Slider } from "~/components/ui/slider";

type Props = {
      playerRef: React.RefObject<Player | null>;
};

export function VolumeControler({ playerRef }: Props) {
      const volume = useCorePlayerStore((s) => s.volume);
      const isMuted = useCorePlayerStore((s) => s.is_muted);

      const handleVolumeChange = (value: number[]) => {
            if (playerRef.current) {
                  const newVol = value[0];
                  playerRef.current.volume(newVol);
                  if (newVol > 0 && isMuted) playerRef.current.muted(false);
            }
      };

      const toggleMute = () => {
            if (playerRef.current) {
                  playerRef.current.muted(!isMuted);
            }
      };

      return (
            <div className="flex items-center gap-2 group/volume">
                  <Button variant="ghost" size="icon" onClick={toggleMute} className="hover:bg-white/20 hover:text-white">
                        {isMuted || volume === 0 ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
                  </Button>
                  <div className="w-0 overflow-hidden transition-all duration-300 group-hover/volume:w-24 cursor-pointer ">
                        <Slider value={[isMuted ? 0 : volume]} max={1} step={0.01} onValueChange={handleVolumeChange} className="w-20 h-4" />
                  </div>
            </div>
      );
}
