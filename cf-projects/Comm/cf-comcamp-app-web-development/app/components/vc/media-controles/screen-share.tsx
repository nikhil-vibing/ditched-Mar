import { useState } from "react";
import { useRoomContext, useTrackToggle } from "@livekit/components-react";
import { Icon } from "@iconify/react";
import { Track } from "livekit-client";
import { useLivekitStore } from "~/lib/stores/livekit";
import { playSound } from "~/lib/utils";
import { Button } from "~/components/ui/button";

export default function ScreenShareSettings() {
      const [open, setOpen] = useState(false);

      const { sfx_1 } = useLivekitStore();
      const room = useRoomContext();

      const { enabled, toggle } = useTrackToggle({ source: Track.Source.ScreenShare });

      return (
            <div className="border flex bg-background aria-disabled:opacity-50 rounded-lg w-fit backdrop-blur-3xl control-btn ">
                  <Button
                        variant={"secondary"}
                        className="w-fit px-2 rounded-lg hover:bg-secondary cursor-pointer border"
                        onClick={() => {
                              if (!room.name) return;
                              toggle();
                              playSound(sfx_1);
                        }}
                  >
                        {enabled ? <Icon icon="solar:screencast-2-bold" className="text-green-700" /> : <Icon icon="solar:screencast-2-bold" className="text-destructive" />}
                  </Button>
            </div>
      );
}
