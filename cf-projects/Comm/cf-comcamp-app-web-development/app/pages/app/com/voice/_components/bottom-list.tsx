import { TrackRefContext, useTracks } from "@livekit/components-react";
import useEmblaCarousel from "embla-carousel-react";
import { Track } from "livekit-client";
import { useCallback, useEffect, useState } from "react";

import { Icon } from "@iconify/react";
import { VideoTrack, useTrackRefContext } from "@livekit/components-react";
import { Mic, MicOff } from "lucide-react";
import { useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { Asset } from "~/lib/assets";

import { getTrackReferenceId } from "@livekit/components-core";
import { useVcFocusStore } from "../$store.focus";
import Options from "./options";

export const BottomBarVc = () => {
      const toggle = useVcFocusStore((s) => s.list_toggled);
      const setToggle = useVcFocusStore((s) => s.set_list_toggled);

      const camera_tracks = useTracks([{ source: Track.Source.Camera, withPlaceholder: true }], { onlySubscribed: false });
      const screen_share_tracks = useTracks([{ source: Track.Source.ScreenShare, withPlaceholder: false }], { onlySubscribed: false });

      const toggle_focuse = useVcFocusStore((s) => s.toggle_focuse);

      const [emblaRef, emblaApi] = useEmblaCarousel({
            align: "center",
            containScroll: "trimSnaps",
            skipSnaps: true,
      });

      // Optional: State to show/hide arrows only if scrolling is possible
      const [canScroll, setCanScroll] = useState(false);

      // @ts-ignore api is not correct typed
      const onSelect = useCallback((api) => {
            setCanScroll(api.canScrollPrev() || api.canScrollNext());
      }, []);

      useEffect(() => {
            if (!emblaApi) return;
            emblaApi.on("select", onSelect);
            onSelect(emblaApi);
      }, [emblaApi, onSelect]);

      return (
            <>
                  <div className="mx-auto">
                        <Button onClick={() => setToggle()} variant={"ghost"} size={"icon"}>
                              <Icon icon={"glyphs:chevron-bold"} className={toggle ? "rotate-180" : ""} />
                        </Button>
                  </div>

                  {toggle && (
                        <div className="video-bar-container overflow-clip mx-auto" style={{ position: "relative", height: "120px", width: "fit-content", maxWidth: "60vw" }}>
                              {/* Viewport */}
                              <div className="embla" ref={emblaRef} style={{ overflow: "hidden" }}>
                                    <div className="embla__container gap-3" style={{ display: "flex" }}>
                                          {camera_tracks.map((trackReference, idx) => {
                                                return (
                                                      <TrackRefContext.Provider value={trackReference} key={getTrackReferenceId(trackReference)}>
                                                            <div onClick={() => toggle_focuse(idx)}>
                                                                  <ParicipantAndCameraTile idx={idx} />
                                                            </div>
                                                      </TrackRefContext.Provider>
                                                );
                                          })}

                                          {screen_share_tracks.map((trackReference, idx) => {
                                                return (
                                                      <TrackRefContext.Provider value={trackReference} key={getTrackReferenceId(trackReference)}>
                                                            <div onClick={() => toggle_focuse(camera_tracks.length + idx)}>
                                                                  <ScreenShareTile idx={idx} />
                                                            </div>
                                                      </TrackRefContext.Provider>
                                                );
                                          })}
                                    </div>
                              </div>

                              {/* Conditional Arrows */}
                              {canScroll && (
                                    <>
                                          <button onClick={() => emblaApi?.scrollPrev()}>Prev</button>
                                          <button onClick={() => emblaApi?.scrollNext()}>Next</button>
                                    </>
                              )}
                        </div>
                  )}
            </>
      );
};

type Props = {
      idx: number;
};

function ParicipantAndCameraTile({ idx }: Props) {
      const track = useTrackRefContext();
      const participantId = track.participant.identity;
      const tracks = useTracks([Track.Source.Microphone]);
      const audiotrack = tracks.find((t) => t.participant.identity === participantId)?.publication.track;

      const metadata = useMemo(() => {
            const raw = track.participant.metadata;
            if (!raw) return null;

            try {
                  return JSON.parse(raw);
            } catch {
                  return null;
            }
      }, [track.participant.metadata]);

      const avatarUrl = useMemo(() => {
            if (!metadata?.profile_key) return null;

            return Asset.get_member_avatar(metadata.profile_key, track.participant.identity, { ratio: "square", size: "sm", format: "avif" });
      }, [track.participant.identity, metadata?.profile_key]);

      if (track.source !== Track.Source.Camera) {
            return <div>invalid track,expected screen share</div>;
      }

      if (!track.publication || !track.participant.isCameraEnabled) {
            return (
                  <div
                        id="div"
                        data-speaking={track.participant.isSpeaking}
                        className={"relative w-80 min-w-80 overflow-clip aspect-video flex items-center  justify-center flex-col rounded-2xl h-[119px] bg-background "}
                        style={{
                              height: "119px",
                              minWidth: "200px",
                              maxWidth: "200px",
                              background: metadata?.accent_color ?? undefined,
                        }}
                  >
                        <div className="relative">
                              <Avatar className={"h-16 w-16 border-2"}>
                                    <AvatarImage src={avatarUrl ?? ""} />
                                    <AvatarFallback>{track.participant?.name?.charAt(0)?.toUpperCase()}</AvatarFallback>
                              </Avatar>
                              <div className="absolute -bottom-1 -right-1 rounded-full bg-background p-1 shadow">
                                    {track.participant.isMicrophoneEnabled ? <Mic className="h-4 w-4 text-primary" /> : <MicOff className="h-4 w-4 text-destructive" />}
                              </div>
                        </div>
                        <div className="mt-3 text-sm font-medium text-foreground truncate max-w-[110px] text-center">{track.participant.name}</div>
                        {!track.participant.isLocal && (
                              <div className="absolute bottom-1 right-4 ">
                                    <Options participantId={participantId} audioTrack={audiotrack} />
                              </div>
                        )}
                  </div>
            );
      }

      return (
            <div
                  data-speaking={track.participant.isSpeaking}
                  className={"relative overflow-clip  flex items-center justify-center rounded-2xl  bg-background "}
                  style={{
                        height: "119px",
                        minWidth: "200px",
                        maxWidth: "200px",
                        background: metadata?.accent_color ?? undefined,
                  }}
            >
                  <VideoTrack trackRef={track} className="rounded-2xl" style={{ height: "119px" }} />
                  <div className="group-hover:visible flex  absolute invisible  w-full inset-0 rounded-xl">
                        <div className="mt-auto flex w-full justify-between p-3 items-end">
                              <div className="text-sm ">{track.participant.name || "no name"}</div>
                              <div className="space-x-2">
                                    <Button variant={"secondary"} size={"icon"} className="w-fit h-fit p-2">
                                          <Icon icon="solar:maximize-square-broken" className="size-6" />
                                    </Button>
                                    <Button variant={"secondary"} size={"icon"} className="w-fit h-fit p-2">
                                          <Icon icon="lucide:fullscreen" className="size-6" />
                                    </Button>
                              </div>
                        </div>
                  </div>
                  {!track.participant.isLocal && (
                        <div className="absolute bottom-1 right-4">
                              <Options participantId={participantId} audioTrack={audiotrack} />
                        </div>
                  )}
            </div>
      );
}

function ScreenShareTile({ idx }: Props) {
      const track = useTrackRefContext();

      if (track.source !== Track.Source.ScreenShare) {
            return <div>invalid track,expected screen share</div>;
      }

      if (!track.publication?.isSubscribed) {
            return (
                  <div
                        className={"relative w-80 min-w-80 overflow-clip aspect-video flex items-center  justify-center flex-col rounded-2xl h-[119px] bg-background "}
                        style={{
                              height: "119px",
                              minWidth: "200px",
                              maxWidth: "200px",
                        }}
                  >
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
            );
      }

      if (track.source == Track.Source.ScreenShare) {
            return (
                  <div
                        className={"relative w-80 min-w-80 overflow-clip aspect-video flex items-center  justify-center flex-col rounded-2xl h-[119px] bg-background "}
                        style={{
                              height: "119px",
                              minWidth: "200px",
                              maxWidth: "200px",
                        }}
                  >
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
