import { Icon } from "@iconify/react";
import { VideoTrack, useTrackRefContext, useTracks } from "@livekit/components-react";
import "@livekit/components-styles";
import { Track } from "livekit-client";
import { Mic, MicOff } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { useVcFocusStore } from "../../$store.focus";
import { useMemo } from "react";
import { Asset } from "~/lib/assets";
import Options from "../options";
import { GridItem } from "@thangdevalone/meeting-grid-layout-react";

type Props = {
      idx: number;
};

export function ParicipantAndCameraTile({ idx }: Props) {
      const track = useTrackRefContext();
      const participantId = track.participant.identity;
      const tracks = useTracks([Track.Source.Microphone]);
      const audiotrack = tracks.find((t) => t.participant.identity === participantId)?.publication.track;

      const metadata = useMemo(() => {
            const raw = track.participant.metadata;
            if (!raw) return null;

            try {
                  return JSON.parse(raw);
            } catch {
                  return null;
            }
      }, [track.participant.metadata]);

      const avatarUrl = useMemo(() => {
            if (!metadata?.profile_key) return null;

            return Asset.get_member_avatar(metadata.profile_key, track.participant.identity, { ratio: "square", size: "sm", format: "avif" });
      }, [track.participant.identity, metadata?.profile_key]);

      if (track.source !== Track.Source.Camera) {
            return <div>invalid track,expected screen share</div>;
      }

      if (!track.publication || !track.participant.isCameraEnabled) {
            return (
                  <div
                        id="div"
                        data-speaking={track.participant.isSpeaking}
                        className={"vc-tile relative"}
                        // style={metadata?.accent_color ? { background: metadata?.accent_color } : undefined}
                  >
                        <div className="relative">
                              <Avatar className={"h-16 w-16 border-2"}>
                                    <AvatarImage src={avatarUrl ?? ""} />
                                    <AvatarFallback>{track.participant?.name?.charAt(0)?.toUpperCase()}</AvatarFallback>
                              </Avatar>
                              <div className="absolute -bottom-1 -right-1 rounded-full bg-background p-1 shadow">
                                    {track.participant.isMicrophoneEnabled ? <Mic className="h-4 w-4 text-primary" /> : <MicOff className="h-4 w-4 text-destructive" />}
                              </div>
                        </div>
                        <div className="mt-3 text-sm font-medium text-foreground truncate max-w-[110px] text-center">{track.participant.name}</div>
                        {!track.participant.isLocal && (
                              <div className="absolute bottom-1 right-4">
                                    <Options participantId={participantId} audioTrack={audiotrack} />
                              </div>
                        )}
                  </div>
            );
      }

      return (
            <div id="div" data-speaking={track.participant.isSpeaking} className={"vc-tile relative"}>
                  <VideoTrack trackRef={track} className="rounded-2xl" />
                  <div className="group-hover:visible flex  absolute invisible  w-full inset-0 rounded-xl">
                        <div className="mt-auto flex w-full justify-between p-3 items-end">
                              <div className="text-sm ">{track.participant.name || "no name"}</div>
                              <div className="space-x-2">
                                    <Button variant={"secondary"} size={"icon"} className="w-fit h-fit p-2">
                                          <Icon icon="solar:maximize-square-broken" className="size-6" />
                                    </Button>
                                    <Button variant={"secondary"} size={"icon"} className="w-fit h-fit p-2">
                                          <Icon icon="lucide:fullscreen" className="size-6" />
                                    </Button>
                              </div>
                        </div>
                  </div>
                  {!track.participant.isLocal && (
                        <div className="absolute bottom-1 right-4">
                              <Options participantId={participantId} audioTrack={audiotrack} />
                        </div>
                  )}
            </div>
      );
}
