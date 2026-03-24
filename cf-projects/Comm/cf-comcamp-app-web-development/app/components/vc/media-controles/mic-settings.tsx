import { useEffect, useState } from "react";
import { Mic } from "lucide-react";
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

export default function AudioInputSettings() {
      const { activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({
            kind: "audioinput",
            requestPermissions: false,
      });

      const isMicOn = useVoiceControlsStore((s) => s.isMicOn);
      const setMicOn = useVoiceControlsStore((s) => s.setMicOn);
      const audioInputId = useVoiceControlsStore((s) => s.audioInputId);
      const setAudioInput = useVoiceControlsStore((s) => s.setAudioInput);
      const audioDevices = useVoiceControlsStore((s) => s.audioDevices);
      const setAudioDevices = useVoiceControlsStore((s) => s.setAudioDevices);
      const resolveAudioDevice = useVoiceControlsStore((s) => s.resolveAudioDevice);
      const noiseSuppression = useVoiceControlsStore((s) => s.audioSettings.noiseSuppression);
      const echoCancellation = useVoiceControlsStore((s) => s.audioSettings.echoCancellation);
      const autoGainControl = useVoiceControlsStore((s) => s.audioSettings.autoGainControl);
      const audioSettings = useVoiceControlsStore((s) => s.audioSettings);
      const setAudioSettings = useVoiceControlsStore((s) => s.setAudioSettings);

      const { sfx_1 } = useLivekitStore();
      const [open, setOpen] = useState(false);

      const room = useRoomContext();
      const { enabled: micEnabled, toggle: toggleMic, track } = useTrackToggle({ source: Track.Source.Microphone });

      useEffect(() => {
            if (!audioInputId) return;
            const exists = audioDevices.some((d) => d.deviceId === audioInputId);
            if (exists && audioInputId !== activeDeviceId) {
                  setActiveMediaDevice(audioInputId);
            }
      }, [activeDeviceId]);

      async function handleAudioQuality(v: "noise" | "echo" | "gain") {
            track?.track?.mediaStreamTrack.stop();
            if (track?.track) room.localParticipant.unpublishTrack(track?.track, true);

            const audioOptions = audioSettings;

            if (v === "noise") audioOptions.noiseSuppression = !noiseSuppression;
            if (v === "echo") audioOptions.echoCancellation = !echoCancellation;
            if (v === "gain") audioOptions.autoGainControl = !autoGainControl;

            const t = await room.localParticipant.setMicrophoneEnabled(isMicOn, audioOptions);

            setAudioSettings(audioOptions);
      }

      async function handleMic(v: boolean) {
            if (v) {
                  try {
                        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                        stream.getTracks().forEach((t) => t.stop());
                        const devices = await navigator.mediaDevices.enumerateDevices();
                        setAudioDevices(devices.filter((d) => d.kind === "audioinput"));

                        resolveAudioDevice(activeDeviceId, setActiveMediaDevice);
                  } catch (err: any) {
                        toast(err.message);
                        return;
                  }
            }

            if (room.name) toggleMic(v);
            setMicOn(v);
            playSound(sfx_1);
      }

      return (
            <div className=" flex bg-secondary rounded-lg w-fit control-btn border">
                  <button
                        className="w-fit px-2 rounded-lg hover:bg-secondary cursor-pointer"
                        onClick={() => {
                              handleMic(!isMicOn);
                              // track?.track?.mediaStreamTrack.stop();
                              // room.localParticipant.unpublishTrack(track?.track, true);
                              // track?.track.mediaStreamTrack.stop();
                        }}
                  >
                        {isMicOn ? <Icon icon="ic:baseline-mic" /> : <Icon icon="ic:baseline-mic-off" className="text-destructive" />}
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
                                                <Mic className="w-4 h-4" />
                                                Microphone Options
                                          </h4>
                                    </div>
                                    {/* Input Device Selection */}
                                    <Label htmlFor="device-select" className="text-xs font-medium">
                                          Input Device
                                    </Label>
                                    <div>
                                          {audioDevices.length ? (
                                                <RadioGroup value={activeDeviceId} onValueChange={(id) => setAudioInput(id, setActiveMediaDevice)} className="gap-0">
                                                      {audioDevices.map((device) => (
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
                                    <div className="flex items-center justify-between space-x-2 pt-2 border-t">
                                          <Label htmlFor="noise-suppression" className="text-xs font-medium cursor-pointer">
                                                <Icon icon="solar:soundwave-line-duotone" width="24" height="24" />
                                                Noise Suppression
                                          </Label>
                                          <Switch id="noise-suppression" checked={audioSettings.noiseSuppression} onCheckedChange={() => handleAudioQuality("noise")} />
                                    </div>
                                    <div className="flex items-center justify-between space-x-2 pt-2 border-t">
                                          <Label htmlFor="noise-suppression" className="text-xs font-medium cursor-pointer">
                                                <Icon icon="solar:soundwave-line-duotone" width="24" height="24" />
                                                Echo Cancellation
                                          </Label>
                                          <Switch id="echo-cancellation" checked={audioSettings.echoCancellation} onCheckedChange={() => handleAudioQuality("echo")} />
                                    </div>
                                    <div className="flex items-center justify-between space-x-2 pt-2 border-t">
                                          <Label htmlFor="noise-suppression" className="text-xs font-medium cursor-pointer">
                                                <Icon icon="solar:soundwave-line-duotone" width="24" height="24" />
                                                Auto Gain
                                          </Label>
                                          <Switch id="auto-gain-control" checked={audioSettings.autoGainControl} onCheckedChange={() => handleAudioQuality("gain")} />
                                    </div>

                                    {/* <p className="text-xs text-muted-foreground pt-2">{noiseSupression ? "Background noise reduction is enabled" : "Background noise reduction is disabled"}</p> */}
                              </div>
                        </PopoverContent>
                  </Popover>
            </div>
      );
}
