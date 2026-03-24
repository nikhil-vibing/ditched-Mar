import { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";
import { Switch } from "~/components/ui/switch";
import { Label } from "~/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { useMediaDeviceSelect, useRoomContext, useTracks, useTrackToggle } from "@livekit/components-react";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { Icon } from "@iconify/react";
import { cn, playSound } from "~/lib/utils";
import { Track } from "livekit-client";
import { useVoiceControlsStore } from "~/lib/stores/voice_controls";
import { useLivekitStore } from "~/lib/stores/livekit";

export default function OutputSettings() {
      const isDeafened = useVoiceControlsStore((s) => s.isDeafened);
      const setDeafened = useVoiceControlsStore((s) => s.setDeafened);
      const audioOutputId = useVoiceControlsStore((s) => s.audioOutputId);
      const setAudioOutput = useVoiceControlsStore((s) => s.setAudioOutput);
      const { sfx_1 } = useLivekitStore();
      const [open, setOpen] = useState(false);

      const { devices, activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({
            kind: "audiooutput",
            requestPermissions: false,
      });

      // const { enabled: micEnabled, toggle: toggleMic } = useTrackToggle({ source: Track.Source.Unknown });
      const tracks = useTracks([Track.Source.Microphone, Track.Source.ScreenShareAudio]);
      const room = useRoomContext();

      useEffect(() => {
            tracks.forEach(({ participant, publication }) => {
                  if (participant.isLocal) return;

                  const track = publication?.audioTrack;
                  if (!track) return;

                  isDeafened ? track.detach() : track.attach();
            });
      }, [tracks, isDeafened]);

      return (
            <div className="border flex rounded-lg w-fit control-btn bg-secondary">
                  <button
                        onClick={() => {
                              setDeafened(!isDeafened, room);
                              playSound(sfx_1);
                        }}
                        className="w-fit rounded-lg px-2 hover:bg-secondary cursor-pointer"
                  >
                        {isDeafened ? <Icon icon="solar:headphones-round-bold-duotone" className="text-destructive" /> : <Icon icon="solar:headphones-round-bold-duotone" />}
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
                                                <Icon icon="solar:headphones-round-bold-duotone" />
                                                Output Options
                                          </h4>
                                    </div>

                                    <Label htmlFor="device-select" className="text-xs font-medium">
                                          Output Device
                                    </Label>
                                    <div>
                                          {devices.length ? (
                                                <RadioGroup value={audioOutputId ?? activeDeviceId} onValueChange={(id) => setAudioOutput(id, setActiveMediaDevice)} className="gap-0">
                                                      {devices.map((device) => (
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

                                    {/* <p className="text-xs text-muted-foreground pt-2">{noiseSupression ? "Background noise reduction is enabled" : "Background noise reduction is disabled"}</p> */}
                              </div>
                        </PopoverContent>
                  </Popover>
            </div>
      );
}
