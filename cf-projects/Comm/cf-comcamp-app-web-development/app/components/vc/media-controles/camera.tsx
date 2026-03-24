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

export default function CameraSettings() {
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
            <div className="flex aria-disabled:opacity-50  rounded-lg w-fit control-btn bg-secondary border">
                  <button
                        className="w-fit px-2 rounded-lg hover:bg-secondary cursor-pointer"
                        onClick={() => {
                              handleCamera(!isCameraOn);
                              // track?.track?.mediaStreamTrack.stop();
                              // room.localParticipant.unpublishTrack(track?.track, true);
                        }}
                  >
                        {isCameraOn ? <Icon icon="solar:videocamera-bold-duotone" /> : <Icon icon="solar:videocamera-bold-duotone" className="text-destructive" />}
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

                                    {/* Volume Level */}
                                    {/* <div className="space-y-3"> */}
                                    {/*   <div className="flex items-center justify-between"> */}
                                    {/*     <Label htmlFor="volume-slider" className="text-xs font-medium flex items-center gap-1.5"> */}
                                    {/*       <Volume2 className="w-3.5 h-3.5" /> */}
                                    {/*       Volume Level */}
                                    {/*     </Label> */}
                                    {/*     <span className="text-xs text-muted-foreground font-mono"> */}
                                    {/*       {volumeLevel}% */}
                                    {/*     </span> */}
                                    {/*   </div> */}
                                    {/*   <Slider */}
                                    {/*     id="volume-slider" */}
                                    {/*     value={[volumeLevel]} */}
                                    {/*     onValueChange={(value) => setVolumeLevel(value[0])} */}
                                    {/*     max={100} */}
                                    {/*     step={1} */}
                                    {/*     className="w-full" */}
                                    {/*   /> */}
                                    {/* </div> */}

                                    {/* Volume Meter */}
                                    {/* <div className="space-y-2"> */}
                                    {/*   <Label className="text-xs font-medium">Audio Level</Label> */}
                                    {/*   <div className="relative h-2 bg-secondary rounded-full overflow-hidden"> */}
                                    {/*     <div  */}
                                    {/*       className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-100" */}
                                    {/*       style={{ width: `${audioLevel}%` }} */}
                                    {/*     /> */}
                                    {/*   </div> */}
                                    {/*   <Button */}
                                    {/*     variant={isRecording ? "destructive" : "default"} */}
                                    {/*     size="sm" */}
                                    {/*     onClick={() => setIsRecording(!isRecording)} */}
                                    {/*     className="w-full" */}
                                    {/*   > */}
                                    {/*     {isRecording ? 'Stop Testing' : 'Test Microphone'} */}
                                    {/*   </Button> */}
                                    {/* </div> */}
                                    {/**/}
                                    {/* Noise Suppression */}

                                    {/* <p className="text-xs text-muted-foreground pt-2">{noiseSupression ? "Background noise reduction is enabled" : "Background noise reduction is disabled"}</p> */}
                              </div>
                        </PopoverContent>
                  </Popover>
            </div>
      );
}
