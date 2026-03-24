import { useEffect, useRef } from "react";
import videojs from "video.js";
import type Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css";
import "videojs-contrib-quality-levels";
import "videojs-youtube";
import { Slider } from "~/components/ui/slider";
import { cn } from "~/lib/utils";
import { FullScrrenToggleButton } from "./full_screen_toggle";
import { PlayBtn } from "./play_button";
import { QualitySelector } from "./qulity_selector";
import { useCorePlayerStore } from "./store";
import { TimeStamp } from "./time_stamp";
import { VolumeControler } from "./volume_btn";

interface VideoPlayerProps {
      options: typeof videojs.options;
      onReady?: (player: Player) => void;
      className?: string;
}

export const CoreVideoJs = ({ options, onReady, className }: VideoPlayerProps) => {
      const videoRef = useRef<HTMLDivElement>(null);
      const playerRef = useRef<Player | null>(null);
      const containerRef = useRef<HTMLDivElement>(null);

      // Player State

      const set_store_value = useCorePlayerStore((s) => s.update_store_key);

      const isPlaying = useCorePlayerStore((s) => s.is_playing);
      const currentTime = useCorePlayerStore((s) => s.current_time);
      const duration = useCorePlayerStore((s) => s.duration);
      const showControls = useCorePlayerStore((s) => s.show_controles);
      const reset_state = useCorePlayerStore((s) => s.reset);
      const set_qulity_levels = useCorePlayerStore((s) => s.set_qulity_levels);

      // Control visibility timer
      const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

      useEffect(() => {
            // Make sure Video.js player is only initialized once
            if (!playerRef.current) {
                  // The Video.js player needs to be _inside_ the component's "video" element
                  const videoElement = document.createElement("video-js");

                  videoElement.classList.add("vjs-big-play-centered");
                  videoRef.current?.appendChild(videoElement);

                  const player = (playerRef.current = videojs(
                        videoElement,
                        {
                              ...options,
                              controls: false, // Turn off default controls to use our custom ones
                              fluid: true,
                              userActions: {
                                    hotkeys: true,
                              },
                              techOrder: ["html5", "youtube"],
                              html5: {
                                    vhs: {
                                          overrideNative: true, // Important for ensuring Quality Levels works consistently
                                    },
                                    nativeAudioTracks: false,
                                    nativeVideoTracks: false,
                              },
                        },
                        () => {
                              videojs.log("player is ready");
                              onReady && onReady(player);
                        },
                  ));

                  // --- Event Listeners ---

                  player.on("play", () => set_store_value("is_playing", true));
                  player.on("pause", () => set_store_value("is_playing", false));
                  player.on("timeupdate", () => set_store_value("current_time", player.currentTime() || 0));
                  player.on("durationchange", () => set_store_value("duration", player.duration() || 0));

                  player.on("volumechange", () => {
                        set_store_value("volume", player.volume() || 0);
                        set_store_value("is_muted", !!player.muted());
                  });
                  player.on("fullscreenchange", () => set_store_value("is_full_scrren", !!player.isFullscreen()));

                  // --- Quality Levels Logic ---

                  // Initialize the quality levels plugin

                  // @ts-expect-error qualityLevels is not valid function
                  const qualityLevelsList = player.qualityLevels();

                  // Listen for when levels are added (HLS manifest parsed)
                  qualityLevelsList.on("addqualitylevel", (event: any) => {
                        const level = event.qualityLevel;

                        set_qulity_levels(level);
                  });
            } else {
                  // Update player options if they change
                  const player = playerRef.current;
                  player.autoplay(options.autoplay);
                  player.src(options.sources);
                  reset_state();
            }
      }, [options, onReady]);

      useEffect(() => {
            const player = playerRef.current;
            return () => {
                  if (player && !player.isDisposed()) {
                        player.dispose();
                        playerRef.current = null;
                  }
            };
      }, []);

      const handlePlayPause = () => {
            if (playerRef.current) {
                  if (isPlaying) playerRef.current.pause();
                  else playerRef.current.play();
            }
      };

      const handleSeek = (value: number[]) => {
            if (playerRef.current) {
                  playerRef.current.currentTime(value[0]);
                  set_store_value("current_time", value[0]);
            }
      };

      // --- Activity Monitor for hiding controls ---
      const handleMouseMove = () => {
            set_store_value("show_controles", true);
            if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
            if (isPlaying) {
                  controlsTimeoutRef.current = setTimeout(() => set_store_value("show_controles", true), 3000);
            }
      };

      const handleMouseLeave = () => {
            if (isPlaying) set_store_value("show_controles", false);
      };

      return (
            <div
                  ref={containerRef}
                  data-vjs-player
                  className={cn("relative group  overflow-hidden rounded-xl shadow-xl outline-none ", className)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
            >
                  {/* Video.js Mount Point */}
                  <div ref={videoRef} className="w-full h-full outline-none" onClick={handlePlayPause} />

                  {/* --- Custom Controls Overlay --- */}
                  <div
                        className={cn(
                              "absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent px-4 pb-4 pt-10 transition-opacity duration-300 z-100",
                              showControls ? "opacity-100" : "opacity-0",
                        )}
                  >
                        {/* Progress Bar */}
                        <div className="mb-4 group/slider">
                              <Slider value={[currentTime]} max={duration || 100} step={0.1} onValueChange={handleSeek} className="cursor-pointer" />
                        </div>

                        {/* Controls Row */}
                        <div className="flex items-center justify-between text-white">
                              <div className="flex items-center gap-4">
                                    <PlayBtn playerRef={playerRef} />
                                    <VolumeControler playerRef={playerRef} />
                                    <TimeStamp />
                              </div>

                              <div className="flex items-center gap-2">
                                    <QualitySelector playerRef={playerRef} />
                                    <FullScrrenToggleButton container_ref={containerRef} />
                              </div>
                        </div>
                  </div>
            </div>
      );
};
