import { RoomEvent } from "livekit-client";

import { cn } from "~/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "~/components/ui/avatar";
import { ParticipantLoop, useIsSpeaking, useParticipantContext, useParticipants } from "@livekit/components-react";
import { Icon } from "@iconify/react";
import { useMemo } from "react";
import { Asset } from "~/lib/assets";

export function ParticipantLists() {
      const participants = useParticipants({
            updateOnlyOn: [RoomEvent.ParticipantConnected],
      });

      // const maxVisible = 10;

      if (!participants.length) return null;

      // const visibleParticipants = participants.slice(0, maxVisible);
      // const remainingCount = participants.length > maxVisible ? participants.length - maxVisible : 0;

      return (
            <div className="flex flex-col gap-2 w-full">
                  {/* visible avatars */}
                  <ParticipantLoop participants={participants}>
                        <RenderParticipanIcon />
                  </ParticipantLoop>
            </div>
      );
}

function RenderParticipanIcon() {
      const p = useParticipantContext();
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
            <div data-is-speaking={is_speaking} className="relative group">
                  <Avatar
                        className={cn(
                              "shadow-2xl max-w-16 relative z-10 aspect-square  w-[70%] h-full border mx-auto bg-secondary rounded-lg group-data-[is-speaking=true]:border-green-600  group-data-[is-speaking=false]:border-border",
                        )}
                  >
                        {!p.isMicrophoneEnabled && (
                              <span className="absolute w-full bg-secondary opacity-70 h-full grid place-items-center group-hover:hidden">
                                    <Icon icon="ic:baseline-mic-off" className="size-6" />
                                    {p.isScreenShareEnabled && <Icon icon="solar:screencast-2-outline" className="h-6 w-6 text-green-600" />}
                              </span>
                        )}
                        <AvatarImage src={avatarUrl ?? ""} />
                        <AvatarFallback>{p.name?.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
            </div>
      );
}
