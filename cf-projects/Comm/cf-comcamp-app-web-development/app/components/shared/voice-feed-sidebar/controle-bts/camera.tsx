import { useEffect, useState } from "react";
import { Camera, Mic } from "lucide-react";
import { Switch } from "~/components/ui/switch";
import { Label } from "~/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { useMediaDeviceSelect, useRoomContext, useTrackToggle } from "@livekit/components-react";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { Icon } from "@iconify/react";
import { cn, playSound } from "~/lib/utils";
import { Track } from "livekit-client";
import { useVoiceControlsStore } from "~/lib/stores/voice_controls";
import { useLivekitStore } from "~/lib/stores/livekit";
import { toast } from "sonner";

export function CameraToggleBtn() {
      const { activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({
            kind: "videoinput",
            requestPermissions: false,
      });
      const isCameraOn = useVoiceControlsStore((s) => s.isCameraOn);
      const setCameraOn = useVoiceControlsStore((s) => s.setCameraOn);
      const videoDevices = useVoiceControlsStore((s) => s.videoDevices);
      const setVideoDevices = useVoiceControlsStore((s) => s.setVideoDevices);
      const resolveVideoDevice = useVoiceControlsStore((s) => s.resolveVideoDevice);
      const videoInputId = useVoiceControlsStore((s) => s.videoInputId);
      const setVideoInput = useVoiceControlsStore((s) => s.setVideoInput);
      const [open, setOpen] = useState(false);

      const room = useRoomContext();
      const { sfx_1 } = useLivekitStore();
      const { enabled, toggle, track } = useTrackToggle({ source: Track.Source.Camera });

      useEffect(() => {
            if (!videoInputId) return;
            const exists = videoDevices.some((d) => d.deviceId === videoInputId);
            if (exists && videoInputId !== activeDeviceId) {
                  setActiveMediaDevice(videoInputId);
            }
      }, [activeDeviceId]);

      // const no_camera = devices.length == 0;
      async function handleCamera(v: boolean) {
            if (v) {
                  try {
                        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                        stream.getTracks().forEach((t) => t.stop());
                        const devices = await navigator.mediaDevices.enumerateDevices();
                        setVideoDevices(devices.filter((d) => d.kind === "videoinput"));

                        resolveVideoDevice(activeDeviceId, setActiveMediaDevice);
                  } catch (err: any) {
                        toast(err.message);
                        return;
                  }
            }

            if (room.name) toggle(v);
            setCameraOn(v);
            playSound(sfx_1);
      }

      return (
            <div className="border flex aria-disabled:opacity-50 bg-background rounded-lg w-fit control-btn items-center">
                  <button
                        className="px-1 rounded-lg hover:bg-secondary cursor-pointer h-10 w-fit"
                        onClick={() => {
                              handleCamera(!isCameraOn);
                        }}
                  >
                        {isCameraOn ? <Icon icon="solar:videocamera-bold-duotone" className="size-6" /> : <Icon icon="solar:videocamera-bold-duotone" className="text-destructive size-6" />}
                  </button>
                  <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                              <button className="size-8 rounded-lg hover:bg-secondary  w-fit px-1 cursor-pointer">
                                    <Icon
                                          className={cn("", {
                                                "rotate-180 transition-transform": open,
                                          })}
                                          icon="ic:baseline-keyboard-arrow-up"
                                    />
                              </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 m-3" align="center">
                              <div className="space-y-4">
                                    <div className="space-y-2 mb-6">
                                          <h4 className="font-semibold text-sm flex items-center gap-2">
                                                <Camera className="w-4 h-4" />
                                                Camera Options
                                          </h4>
                                    </div>

                                    {/* Input Device Selection */}
                                    <Label htmlFor="device-select" className="text-xs font-medium">
                                          Input Device
                                    </Label>
                                    <div>
                                          {videoDevices.length ? (
                                                <RadioGroup value={videoInputId ?? activeDeviceId} onValueChange={(id) => setVideoInput(id, setActiveMediaDevice)} className="gap-0">
                                                      {videoDevices.map((device) => (
                                                            <Label className="flex items-center space-x-2  hover:bg-secondary p-2" key={device.deviceId} htmlFor={device.deviceId}>
                                                                  <RadioGroupItem value={device.deviceId} id={device.deviceId} />
                                                                  <span className="text-xs">{device.label} </span>
                                                            </Label>
                                                      ))}
                                                </RadioGroup>
                                          ) : (
                                                <p className="text-xs">No devices detected</p>
                                          )}
                                    </div>
                              </div>
                        </PopoverContent>
                  </Popover>
            </div>
      );
}
