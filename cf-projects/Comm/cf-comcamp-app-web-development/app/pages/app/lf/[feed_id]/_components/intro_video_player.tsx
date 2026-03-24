import React, { useEffect } from "react";
import type Player from "video.js/dist/types/player";
import { CoreVideoJs } from "~/components/shared/video-player/core";
import { Asset } from "~/lib/assets";
import { useAuthStore } from "~/lib/stores/auth";

const default_options = {};

export function IntroVideoPlayer({ feed_id }: { feed_id: string }) {
      const playerRef = React.useRef<Player | null>(null);

      const feeds = useAuthStore((s) => s.feeds);
      const feed = feeds.find((f) => f.feed_id === feed_id)!;
      const videoData = feed.feed.feed_video;
      const has_video = !!videoData?.yt_video_link || !!videoData?.content_s3_key;

      const thubnail_url = Asset.get_feed_thumbnail(feed.feed.thumbnail_key!, feed_id, { ratio: "thumbnail", size: "xl" });

      const setPlayerSource = (player: Player) => {
            if (!player || player.isDisposed()) return;

            if (videoData?.yt_video_link) {
                  player.src({
                        src: videoData.yt_video_link,
                        type: "video/youtube",
                  });
            } else if (videoData?.content_s3_key) {
                  player.src({
                        src: Asset.get_feed_intro_video(feed.feed_id),
                        type: "application/x-mpegURL",
                  });
            }

            if (thubnail_url) {
                  player.poster(thubnail_url);
            }
      };

      useEffect(() => {
            const player = playerRef.current;
            if (player) {
                  setPlayerSource(player);
            }
      }, [feed_id, videoData]);

      const handle_player_ready = (player: Player) => {
            playerRef.current = player;
            setPlayerSource(player);

            player.on("waiting", () => {
                  console.log("Player is waiting");
            });

            player.on("dispose", () => {
                  console.log("Player will dispose");
                  playerRef.current = null;
            });
      };

      return (
            <div className="">
                  {has_video ? <CoreVideoJs options={default_options} onReady={handle_player_ready} /> : <img className="w-full h-full object-cover" src={thubnail_url} alt={feed.feed.title} />}
            </div>
      );
}

// TODO: add type defs
