import { useState } from "react";
import { useRoomContext, useTrackToggle } from "@livekit/components-react";
import { Icon } from "@iconify/react";
import { Track } from "livekit-client";
import { useLivekitStore } from "~/lib/stores/livekit";
import { playSound } from "~/lib/utils";
import { useVoiceControleStore } from "~/lib/stores/voice-sidebar";

export function ScreenShareToggle() {
      const { sfx_1 } = useLivekitStore();
      const room = useRoomContext();

      const { enabled, toggle } = useTrackToggle({ source: Track.Source.ScreenShare });
      const voice_control_size = useVoiceControleStore((s) => s.size);

      return (
            <div data-full-width={voice_control_size == 1} className="border flex bg-background aria-disabled:opacity-50 rounded-lg w-fit backdrop-blur-3xl control-btn data-full-width:w-full group">
                  <button
                        className="w-fit px-1 rounded-lg hover:bg-secondary cursor-pointer h-10 mx-auto"
                        onClick={() => {
                              if (!room.name) return;
                              toggle();
                              playSound(sfx_1);
                        }}
                  >
                        {enabled ? <Icon icon="solar:screencast-2-bold" className="text-green-700 size-6 " /> : <Icon icon="solar:screencast-2-bold" className="text-destructive size-6 " />}
                  </button>
            </div>
      );
}
