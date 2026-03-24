import { Icon } from "@iconify/react";
import type { TrackReference } from "@livekit/components-react";
import { RemoteAudioTrack, Track } from "livekit-client";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Label } from "~/components/ui/label";

import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { Switch } from "~/components/ui/switch";
import { useVoiceControlsStore } from "~/lib/stores/voice_controls";

type Props = {
      audioTrack: Track<Track.Kind> | undefined;
      participantId: string;
};

export default function Options(props: Props) {
      const volume = useVoiceControlsStore((s) => s.getVolume(props.participantId));
      const muted = useVoiceControlsStore((s) => s.participantMuted(props.participantId));
      const setVolume = useVoiceControlsStore((s) => s.setVolume);
      const toggleParticipantMute = useVoiceControlsStore((s) => s.toggleParticipantMute);
      const [open, setOpen] = useState(false);
      function handleParticipantMute() {
            if (props.audioTrack instanceof RemoteAudioTrack) {
                  muted ? props.audioTrack.setVolume(volume) : props.audioTrack.setVolume(0);
            }

            toggleParticipantMute(props.participantId);
      }

      function handleVolumeChange(value: number) {
            if (props.audioTrack instanceof RemoteAudioTrack) {
                  console.log(value);
                  props.audioTrack.setVolume(value);
            }

            setVolume(props.participantId, value);
      }
      return (
            <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger>
                        <Button
                              onClick={(e) => {
                                    e.stopPropagation();
                                    setOpen((s) => !s);
                              }}
                              size={"icon"}
                              variant={"outline"}
                              className="min-h-0 size-8"
                        >
                              <Icon icon={"ix:more-menu"} />
                        </Button>
                  </PopoverTrigger>
                  <PopoverContent>
                        <div className="flex items-center justify-between pt-2">
                              <Label htmlFor="mute-participant" className="text-xs font-medium cursor-pointer">
                                    Mute
                              </Label>
                              <Switch id="mute-particiapant" checked={muted} onCheckedChange={handleParticipantMute} />
                        </div>
                        <div className="flex items-center justify-between pt-2">
                              <Label htmlFor="volume" className="text-xs font-medium cursor-pointer">
                                    Volume
                              </Label>
                              <input type="range" min="0" max="1" step="0.1" defaultValue={volume} onChange={(e) => handleVolumeChange(Number(e.target.value))} />
                        </div>
                  </PopoverContent>
            </Popover>
      );
}
