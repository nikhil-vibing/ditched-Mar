import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "~/components/ui/dropdown-menu";
import { Button } from "~/components/ui/button";

import "video.js/dist/video-js.css";
// Import the quality levels plugin (essential for HLS quality extraction)
import "videojs-contrib-quality-levels";

import "videojs-youtube";

// Icons
import { Settings } from "lucide-react";
import { useCorePlayerStore } from "./store";
import { forwardRef } from "react";
import type Player from "video.js/dist/types/player";

type Props = {
      playerRef: React.RefObject<Player | null>;
};

export function QualitySelector({ playerRef: player_ref }: Props) {
      const current_quality = useCorePlayerStore((s) => s.current_quality);
      const quality_level = useCorePlayerStore((s) => s.quality_levels);
      const set_store_value = useCorePlayerStore((s) => s.update_store_key);

      function handleQualityChange(index: number) {
            if (!player_ref.current) return;

            // @ts-expect-error qualityLevels does not exist
            const levels = player_ref.current.qualityLevels();

            // index -1 usually denotes "Auto" in many implementations,
            // but here we manually enable/disable levels.

            if (index === -1) {
                  // Auto mode: enable all levels
                  for (let i = 0; i < levels.length; i++) {
                        levels[i].enabled = true;
                  }
                  set_store_value("current_quality", "Auto");
            } else {
                  // Manual mode: enable only selected, disable others
                  for (let i = 0; i < levels.length; i++) {
                        levels[i].enabled = i === index;
                  }
                  const selected = quality_level.find((_, i) => i === index);
                  set_store_value("current_quality", `${selected?.height}p`);
            }
      }

      return (
            <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="gap-2 hover:bg-white/20 hover:text-white">
                              <Settings className="h-5 w-5" />
                              <span className="text-xs font-bold">{current_quality}</span>
                        </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-black/90 text-white border-white/10">
                        <DropdownMenuLabel>Quality</DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-white/20" />

                        <DropdownMenuItem className="cursor-pointer hover:bg-white/20 focus:bg-white/20" onClick={() => handleQualityChange(-1)}>
                              Auto
                        </DropdownMenuItem>

                        {quality_level.map((level, index) => (
                              <DropdownMenuItem key={index} className="cursor-pointer hover:bg-white/20 focus:bg-white/20" onClick={() => handleQualityChange(index)}>
                                    {level.height}p {level.bitrate ? `(${(level.bitrate / 1000000).toFixed(1)} Mbps)` : ""}
                              </DropdownMenuItem>
                        ))}
                  </DropdownMenuContent>
            </DropdownMenu>
      );
}
