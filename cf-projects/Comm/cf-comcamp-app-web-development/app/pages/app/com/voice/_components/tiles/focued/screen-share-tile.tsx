import { Icon } from "@iconify/react";
import { VideoTrack, useTrackRefContext } from "@livekit/components-react";
import "@livekit/components-styles";
import { Track } from "livekit-client";
import { Button } from "~/components/ui/button";
import { useVcFocusStore } from "../../../$store.focus";
import { CarouselItem } from "~/components/ui/carousel";

type Props = {
      variant?: "default" | "small" | "focused";
};

export function ScreenShareTile({ variant = "default" }: Props) {
      const track = useTrackRefContext();
      const set_focuse = useVcFocusStore((s) => s.set_focus_participant_sid);
      const focused_on = useVcFocusStore((s) => s.focused_on);

      function handle_focuse() {
            set_focuse({
                  type: "screen_share",
                  participant_id: track.participant.identity,
            });
      }

      if (track.source !== Track.Source.ScreenShare) {
            return <div>invalid track,expected screen share</div>;
      }

      if (track.participant.identity == focused_on?.participant_id && focused_on.type == "screen_share") {
            return (
                  <div onClick={handle_focuse} data-variant={variant} data-speaking={track.participant.isSpeaking} className={"vc-tile "}>
                        <div className="relative text-green-700">
                              <Icon icon="solar:play-stream-bold" width="24" height="24" />
                        </div>

                        <div className="mt-3 text-sm font-medium text-foreground truncate max-w-[110px] text-center">{track.participant.name}</div>
                  </div>
            );
      }

      if (!track.publication?.isSubscribed) {
            return (
                  <div data-variant={variant} onClick={handle_focuse} className="vc-tile ">
                        <div className="flex flex-col items-center gap-4">
                              <div className="flex flex-col items-center text-center">
                                    <p className="text-lg font-medium text-foreground/90">Share Screen Incoming</p>
                                    <p className="text-sm text-muted-foreground mt-1">You’re not subscribed to this screen yet.</p>
                              </div>

                              <Button
                                    variant="default"
                                    className="px-6 py-2 rounded-xl text-base font-medium"
                                    onClick={() => {
                                          // @ts-expect-error function setSubscribed is not part of track.publication
                                          track.publication.setSubscribed(true); // its not in types but function prototype has it and it works
                                    }}
                              >
                                    Join View
                              </Button>
                        </div>
                  </div>
            );
      }

      if (track.source == Track.Source.ScreenShare) {
            return (
                  <div data-variant={variant} onClick={handle_focuse} className="vc-tile">
                        <VideoTrack trackRef={track} className="rounded-2xl" />
                        <div className="group-hover:visible flex  absolute invisible  w-full inset-0 rounded-xl">
                              <div className="mt-auto flex w-full justify-between p-3 items-end">
                                    <div className="text-sm ">{track.participant.name || "no name"}</div>
                                    <div className="space-x-2">
                                          {!track.participant.isLocal && (
                                                <Button
                                                      variant={"secondary"}
                                                      size={"icon"}
                                                      className="w-fit h-fit p-2 text-red-600"
                                                      onClick={() => {
                                                            // @ts-expect-error function setSubscribed is not part of track.publication
                                                            track.publication.setSubscribed(false); // its not in types but function prototype has it and it works
                                                      }}
                                                >
                                                      <Icon icon="fluent:share-screen-stop-24-regular" className="size-6" />
                                                </Button>
                                          )}
                                          <Button variant={"secondary"} size={"icon"} className="w-fit h-fit p-2">
                                                <Icon icon="solar:maximize-square-broken" className="size-6" />
                                          </Button>
                                          <Button variant={"secondary"} size={"icon"} className="w-fit h-fit p-2">
                                                <Icon icon="lucide:fullscreen" className="size-6" />
                                          </Button>
                                    </div>
                              </div>
                        </div>
                  </div>
            );
      }
}
