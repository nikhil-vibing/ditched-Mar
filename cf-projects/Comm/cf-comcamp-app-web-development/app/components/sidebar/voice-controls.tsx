import { RoomEvent, Track } from "livekit-client";

import { cn } from "~/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "~/components/ui/avatar";
import {
      ConnectionQualityIndicator,
      ParticipantLoop,
      TrackLoop,
      TrackRefContext,
      useConnectionQualityIndicator,
      useIsSpeaking,
      useParticipantContext,
      useParticipants,
      useParticipantTracks,
      useRoomContext,
      VideoTrack,
} from "@livekit/components-react";
import { Icon } from "@iconify/react";

import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/ui/tooltip";
import AudioInputSettings from "~/components/vc/media-controles/mic-settings";
import OutputSettings from "~/components/vc/media-controles/output";
import { Profile } from "~/components/vc/media-controles/profile";
import CameraSettings from "~/components/vc/media-controles/camera";
import ScreenShareSettings from "~/components/vc/media-controles/screen-share";
import { DisconnectVc } from "~/components/vc/media-controles/disconnect-call";
import { useMemo } from "react";
import { Asset } from "~/lib/assets";

export default function VoiceControls() {
      const room = useRoomContext();

      return (
            <div className="w-full p-2 rounded-2xl transition-transform voice_controles_shadow border border-foreground/10">
                  {/* participants layer + disconnect */}
                  {room.name && (
                        <div className="flex justify-between mb-2 gap-1">
                              <div className="flex">
                                    <ConnectionQualityIndicator className="mt-2" participant={room?.localParticipant} />
                                    <ParticipantLists />
                              </div>
                              <div className="flex gap-1">
                                    <ScreenShareSettings />
                                    <DisconnectVc />
                              </div>
                        </div>
                  )}

                  {/* primary controls */}
                  <div className="flex gap-2 items-center">
                        <Profile />
                        <div className="ml-auto flex gap-2">
                              <CameraSettings />
                              <AudioInputSettings />
                              <OutputSettings />
                        </div>
                  </div>
            </div>
      );
}

function ParticipantLists() {
      const participants = useParticipants({
            updateOnlyOn: [RoomEvent.ParticipantConnected],
      });

      const maxVisible = 3;

      if (!participants.length) return null;

      const visibleParticipants = participants.slice(0, maxVisible);
      const remainingCount = participants.length > maxVisible ? participants.length - maxVisible : 0;

      return (
            <div className="flex gap-1 items-center mb-2 overflow-x-hidden">
                  {/* visible avatars */}
                  <ParticipantLoop participants={visibleParticipants}>
                        <RenderParticipanIcon />
                  </ParticipantLoop>

                  {/* +N bubble for extra participants */}
                  {remainingCount > 0 && (
                        <Tooltip>
                              <TooltipTrigger asChild>
                                    <div className="relative">
                                          <Avatar className="size-8 border border-border bg-muted flex items-center justify-center">
                                                <AvatarFallback className="text-xs">+{remainingCount}</AvatarFallback>
                                          </Avatar>
                                    </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                    <div className="text-xs space-y-1">
                                          <div className="font-medium mb-1">
                                                {remainingCount} more participant
                                                {remainingCount > 1 ? "s" : ""}
                                          </div>
                                          <ul className="list-disc pl-4">
                                                {participants.slice(maxVisible).map((p) => (
                                                      <li key={p.sid} className="truncate max-w-56">
                                                            {p.name || "Anonymous"}
                                                      </li>
                                                ))}
                                          </ul>
                                    </div>
                              </TooltipContent>
                        </Tooltip>
                  )}
            </div>
      );
}

function RenderParticipanIcon() {
      const p = useParticipantContext();
      const tracks = useParticipantTracks([Track.Source.ScreenShare]);
      const is_speaking = useIsSpeaking(p);

      const metadata = useMemo(() => {
            const raw = p.metadata;
            if (!raw) return null;

            try {
                  return JSON.parse(raw);
            } catch {
                  return null;
            }
      }, [p.metadata]);

      const avatarUrl = useMemo(() => {
            if (!metadata?.profile_key) return null;

            return Asset.get_member_avatar(metadata.profile_key, p.identity, { ratio: "square", size: "sm", format: "avif" });
      }, [p.identity, metadata?.profile_key]);

      if (!p.isActive) return null;
      return (
            <Tooltip>
                  <TooltipTrigger asChild>
                        <div className="relative">
                              {p.isScreenShareEnabled && (
                                    <span className="absolute -right-2 top-0 z-20 size-5 text-green-600 p-1 rounded-sm">
                                          <Icon icon="solar:screencast-2-outline" className="h-full w-full" />
                                    </span>
                              )}

                              {!p.isMicrophoneEnabled && (
                                    <span className="absolute opacity-80 text-destructive hover:opacity-0 z-12 border h-full w-full rounded-full bg-white dark:bg-black grid place-items-center">
                                          <Icon icon="ic:baseline-mic-off" className="size-4" />
                                    </span>
                              )}

                              <Avatar className={cn("size-8 border relative z-10", is_speaking ? "border-green-600" : "border-border")}>
                                    <AvatarImage src={avatarUrl ?? ""} />
                                    <AvatarFallback>{p.name?.charAt(0).toUpperCase()}</AvatarFallback>
                              </Avatar>
                        </div>
                  </TooltipTrigger>
                  <TooltipContent>
                        <div className="max-w-80">
                              <TrackLoop tracks={tracks}>
                                    <MyParticipantTile />
                              </TrackLoop>
                              <div>{p.name}</div>
                        </div>
                  </TooltipContent>
            </Tooltip>
      );
}

function MyParticipantTile() {
      return <TrackRefContext.Consumer>{(track) => <VideoTrack className="h-40 w-full" {...track} />}</TrackRefContext.Consumer>;
}
