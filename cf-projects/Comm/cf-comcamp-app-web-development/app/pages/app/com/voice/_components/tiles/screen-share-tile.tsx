import { Icon } from "@iconify/react";
import { VideoTrack, useTrackRefContext } from "@livekit/components-react";
import "@livekit/components-styles";
import { Track } from "livekit-client";
import { Button } from "~/components/ui/button";

type Props = {
      idx: number;
};

export function ScreenShareTile({ idx }: Props) {
      const track = useTrackRefContext();

      if (track.source !== Track.Source.ScreenShare) {
            return <div>invalid track,expected screen share</div>;
      }

      if (!track.publication?.isSubscribed) {
            return (
                  <div className="flex flex-col items-center justify-center h-full gap-4 border-3 rounded-2xl border-border">
                        <div className="flex flex-col items-center text-center">
                              <p className="text-lg font-medium text-foreground/90">{track.participant.name}'s Share Screen Incoming</p>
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
            );
      }

      if (track.source == Track.Source.ScreenShare) {
            return (
                  <div className="flex items-center">
                        <VideoTrack trackRef={track} className="rounded-2xl " />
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
