import { Icon } from "@iconify/react";
import { useMutation } from "@tanstack/react-query";
import { useMemo } from "react";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import { useVoiceRoomStore } from "~/lib/stores/voice_rooms";
import { VoiceDoToggleRecording } from "~/services/mutations/voice";

export function RecordingBtn({ feed_id }: { feed_id: string }) {
      const recording_feeds = useVoiceRoomStore((s) => s.recording_on);

      const is_recording_running = useMemo(() => recording_feeds.includes(feed_id), [feed_id, recording_feeds]);

      const toggle = useMutation({
            mutationFn: async () => {
                  if (!feed_id) {
                        toast.error("no feed id cant start recording");
                        console.error("feed_id required");
                  }
                  if (is_recording_running) {
                        return await VoiceDoToggleRecording(feed_id, "stop").then((res) => {
                              toast.success("recording stoped");
                              return res;
                        });
                  } else
                        return await VoiceDoToggleRecording(feed_id, "start").then((res) => {
                              toast.success("recording started");
                              return res;
                        });
            },
      });

      return (
            <Button onClick={() => toggle.mutate()} disabled={toggle.isPending} variant={"secondary"} className="bg-secondary border">
                  {toggle.isPending ? (
                        <Icon icon="gg:spinner" className="animate-spin" />
                  ) : is_recording_running ? (
                        <Icon icon={"streamline-flex:button-record-1-remix"} className="text-destructive/70 animate-pulse" />
                  ) : (
                        <Icon icon={"bx:video-recording"} />
                  )}
            </Button>
      );
}
