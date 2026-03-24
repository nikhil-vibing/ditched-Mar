import React, { useEffect } from "react";
import type Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css";
import "videojs-youtube";
import { useMutation } from "@tanstack/react-query";

import { Asset } from "~/lib/assets";
import { usePlayerStore } from "../player/$store";
import type { LongFormContentItem } from "~/types/service";
import { CoreVideoJs } from "~/components/shared/video-player/core";

const default_options = {
      autoplay: false,
      controls: true,
      responsive: true,
      fluid: true,
      playbackRates: [0.5, 1, 1.25, 1.5, 2],
      techOrder: ["html5", "youtube"],
      userActions: {
            hotkeys: true,
      },
      html5: {
            vhs: {
                  overrideNative: true,
            },
            nativeVideoTracks: false,
            nativeAudioTracks: false,
      },
};

export const VidePlayer2 = () => {
      const playerRef = React.useRef<Player | null>(null);
      const viewed_ref = React.useRef<number>(0);

      const selected_content = usePlayerStore((s) => s.selected_content);
      const selected_section = usePlayerStore((s) => s.selected_section);

      const update_video_progress = useMutation({
            mutationFn: async (percentage_viewed: number) => {
                  // TODO: Add your API call here to save progress
                  console.log("Saving progress:", percentage_viewed);
            },
      });

      const handle_player_ready = (player: Player) => {
            playerRef.current = player;

            if ((player as any).httpSourceSelector) {
                  (player as any).httpSourceSelector({
                        default: "auto",
                  });
            }

            if (selected_content) {
                  handle_updated_player_media(player, selected_content, selected_section?.feed_id!);
            }

            player.on("waiting", () => {
                  console.log("Player is waiting");
            });

            player.on("dispose", () => {
                  console.log("Player will dispose");
            });

            player.on("timeupdate", () => {
                  const currentTime = player.currentTime() || 0;
                  const total_duration = player.duration() || 1;

                  const percentage_viewed = Math.floor((currentTime / total_duration) * 100);

                  if (percentage_viewed > 0 && percentage_viewed % 10 === 0) {
                        if (viewed_ref.current === percentage_viewed) return; // debounce

                        viewed_ref.current = percentage_viewed;
                        update_video_progress.mutate(percentage_viewed);

                        console.log("Current progress:", percentage_viewed + "%");
                  }
            });
      };

      useEffect(() => {
            const player = playerRef.current;
            if (player && selected_content) {
                  handle_updated_player_media(player, selected_content, selected_section?.feed_id!);
                  viewed_ref.current = 0;
            }
      }, [selected_content, selected_section]);

      return (
            <div className="video-wrapper">
                  <CoreVideoJs options={default_options} onReady={handle_player_ready} />
            </div>
      );
};

function calculate_resume_time(viewed_percentage: number, total_duration: number) {
      if (!viewed_percentage || !total_duration) return 0;
      return Math.floor((viewed_percentage / 100) * total_duration);
}

async function handle_updated_player_media(player: Player | null, content: LongFormContentItem | null, feed_id: string) {
      if (!player || !content) return;

      // 1. Poster
      if (content.meta?.thumbnail_s3_key) {
            const poster = Asset.get_content_thumbnail(content.meta.thumbnail_s3_key, feed_id, content.id, { size: "xl", ratio: "thumbnail" });
            player.poster(poster);
      }

      // 2. Source
      if (content.meta?.youtube_url) {
            player.src({
                  src: content.meta.youtube_url,
                  type: "video/youtube",
            });
      } else if (content.meta?.content_s3_key) {
            try {
                  const video_url = Asset.get_content_video(feed_id, content.id);

                  player.src({
                        src: video_url,
                        type: "application/x-mpegURL",
                  });
            } catch (error) {
                  console.error("Failed to construct video URL", error);
            }
      }

      // 3. Reset Time
      player.currentTime(0);
}
