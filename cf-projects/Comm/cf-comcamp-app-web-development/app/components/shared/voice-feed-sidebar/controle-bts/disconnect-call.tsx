import { Icon } from "@iconify/react";
import { Button } from "~/components/ui/button";
import { useLivekitStore } from "~/lib/stores/livekit";

export function DisconnectVc() {
      const leave_room = useLivekitStore((s) => s.leaveRoom);
      return (
            <Button
                  onClick={() => {
                        leave_room();
                  }}
                  variant={"secondary"}
                  className="text-red-400 control-btn w-full"
            >
                  <Icon icon="solar:end-call-bold" width="24" height="24" className="size-8" />
            </Button>
      );
}
