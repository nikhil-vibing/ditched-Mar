import React, { useEffect, useRef, useState } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Slider } from "~/components/ui/slider";
import { Asset } from "~/lib/assets";

interface VideoPlayerProps {
      url: string;
      title: string;
      isActive: boolean;
}

function vide_url(url: string) {
      const is_blob = url.split(":")[0] == "blob";
      if (is_blob) return url;
      return `${Asset.video_cdn}/${url}`;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ url, title, isActive }) => {
      const videoRef = useRef<HTMLDivElement>(null);
      const playerRef = useRef<any>(null);

      // State for Custom UI
      const [isPlaying, setIsPlaying] = useState(false);
      const [isMuted, setIsMuted] = useState(false);
      const [volume, setVolume] = useState([1]); // Shadcn slider uses array for values

      useEffect(() => {
            if (!playerRef.current && videoRef.current) {
                  const videoElement = document.createElement("video-js");
                  videoElement.classList.add("vjs-fill", "vjs-layout-tiny");
                  videoRef.current.appendChild(videoElement);

                  const player = (playerRef.current = videojs(videoElement, {
                        autoplay: false,
                        controls: false, // Turn off native controls
                        loop: true,
                        muted: false,
                        sources: [{ src: vide_url(url), type: "video/mp4" }],
                  }));

                  // Sync internal Video.js state back to React
                  player.on("play", () => setIsPlaying(true));
                  player.on("pause", () => setIsPlaying(false));
                  player.on("volumechange", () => {
                        setIsMuted(player.muted());
                        setVolume([player.volume()]);
                  });
            }
      }, [url]);

      // Handle Play/Pause when scrolling
      useEffect(() => {
            const player = playerRef.current;
            if (player) {
                  if (isActive) {
                        player.play().catch(() => console.log("User interaction required"));
                  } else {
                        player.pause();
                  }
            }
      }, [isActive]);

      // Control Handlers
      const togglePlay = () => {
            if (playerRef.current.paused()) {
                  playerRef.current.play();
            } else {
                  playerRef.current.pause();
            }
      };

      const toggleMute = () => {
            const newState = !playerRef.current.muted();
            playerRef.current.muted(newState);
            setIsMuted(newState);
      };

      const handleVolumeChange = (value: number[]) => {
            const newVol = value[0];
            playerRef.current.volume(newVol);
            playerRef.current.muted(newVol === 0);
            setVolume([newVol]);
      };

      return (
            <div className="relative h-full w-full max-w-[450px] aspect-[9/16] bg-black shadow-2xl overflow-hidden group">
                  {/* Video.js Element */}
                  <div ref={videoRef} className="h-full w-full cursor-pointer" onClick={togglePlay} />

                  {/* --- OVERLAY CONTROLS --- */}

                  {/* Top Gradient & Title */}
                  <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
                        <h3 className="text-white font-semibold truncate drop-shadow-md">{title}</h3>
                  </div>

                  {/* Bottom Controls */}
                  <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex items-center gap-4">
                              {/* Play/Pause Button */}
                              <Button variant="ghost" size="icon" onClick={togglePlay} className="text-white hover:bg-white/20 rounded-full h-10 w-10">
                                    {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                              </Button>

                              {/* Volume Controls */}
                              <div className="flex items-center gap-2 flex-1">
                                    <Button variant="ghost" size="icon" onClick={toggleMute} className="text-white hover:bg-white/20 h-8 w-8">
                                          {isMuted || volume[0] === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                    </Button>

                                    <Slider value={volume} max={1} step={0.01} onValueChange={handleVolumeChange} className="w-24 cursor-pointer" />
                              </div>
                        </div>
                  </div>

                  {/* Center Play Icon (Shows only when paused) */}
                  {!isPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" onClick={togglePlay}>
                              <div className="bg-black/40 p-5 rounded-full backdrop-blur-sm">
                                    <Play size={48} className="text-white fill-white ml-1" />
                              </div>
                        </div>
                  )}
            </div>
      );
};

export default VideoPlayer;
