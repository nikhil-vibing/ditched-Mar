import { useAuthStore } from "~/lib/stores/auth";
import { useLivekitStore } from "~/lib/stores/livekit";
import { TrackLoop, TrackRefContext, useTracks } from "@livekit/components-react";
import "@livekit/components-styles";
import { Track } from "livekit-client";
import { useMemo } from "react";
import { ScreenShareTile } from "./screen_share_tile";
import { ParicipantAndCameraTile } from "./camera-tile";
import { ScrollArea } from "~/components/ui/scroll-area";
import { CameraToggleBtn } from "./controle-bts/camera";
import { MicInputToggle } from "./controle-bts/microphone";
import { ScreenShareToggle } from "./controle-bts/screen-share";
import { DisconnectVc } from "./controle-bts/disconnect-call";
import { AudioOutputToggle } from "./controle-bts/audio-out";
import { EnumFeedType, type FeedItem } from "~/types/service";
import { Icon } from "@iconify/react";
import { Button } from "~/components/ui/button";
import { useVoiceControleStore } from "~/lib/stores/voice-sidebar";
import { ParticipantLists } from "./particimants-list";
import { NoRoomJoinedView } from "./no-room-joined-view";
import { useVoiceRoomStore } from "~/lib/stores/voice_rooms";
import { Loader2 } from "lucide-react";
import { Loading } from "~/components/loading";
import { useNavigate } from "react-router";

import { getTrackReferenceId } from "@livekit/components-core";

export default function VoiceRoomSideBar() {
      const room = useLivekitStore((s) => s.room);
      const feeds = useAuthStore((s) => s.feeds);
      const view_size = useVoiceControleStore((s) => s.size);

      const current_room_feed = useMemo(() => {
            if (room?.name) {
                  const [_, feed_id] = room.name.split(":");
                  const feed = feeds.find((fd) => fd.feed_id == feed_id);
                  return feed;
            }
            return undefined;
      }, [room?.name]);

      if (!current_room_feed) {
            return <NoRoomJoinedView />;
      }

      if (view_size == 1) {
            return (
                  <div className="h-screen overflow-hidden">
                        <ClosedVcView feed={current_room_feed} />
                  </div>
            );
      }

      return (
            <div className="h-screen overflow-hidden">
                  <OpenVcView feed={current_room_feed} />
            </div>
      );
}

function OpenVcView({ feed }: { feed: FeedItem }) {
      const screen_share_tracks = useTracks([{ source: Track.Source.ScreenShare, withPlaceholder: false }], { onlySubscribed: false });
      const camera_tracks = useTracks([{ source: Track.Source.Camera, withPlaceholder: true }], { onlySubscribed: false });
      const toggle = useVoiceControleStore((s) => s.toggle_size);
      const is_loading = useVoiceRoomStore((s) => s.is_loading);

      const navigate = useNavigate();

      if (is_loading) {
            return <Loading text="Connecting..." />;
      }

      return (
            <div className="p-2 flex flex-col h-full border-l-2">
                  <ScrollArea className="flex-1 overflow-y-auto">
                        <div className="grid grid-cols-2 gap-2 h-fit">
                              <div className="flex col-span-full items-center">
                                    <div className="mx-auto font-bold cursor-pointer" onClick={() => navigate(`/app/com/voice/${feed.feed_id}`)}>
                                          {feed.feed.title}
                                    </div>
                                    <Button size={"icon"} variant={"secondary"} onClick={() => toggle()}>
                                          <Icon icon={"mynaui:sidebar"} />
                                    </Button>
                              </div>
                              {screen_share_tracks.map((trackReference, idx) => {
                                    return (
                                          <TrackRefContext.Provider value={trackReference} key={getTrackReferenceId(trackReference)}>
                                                <ScreenShareTile feed_id={feed.feed_id} idx={idx + camera_tracks.length} />
                                          </TrackRefContext.Provider>
                                    );
                              })}

                              {camera_tracks.map((trackReference, idx) => {
                                    return (
                                          <TrackRefContext.Provider value={trackReference} key={getTrackReferenceId(trackReference)}>
                                                <ParicipantAndCameraTile feed_id={feed.feed_id} idx={idx} />
                                          </TrackRefContext.Provider>
                                    );
                              })}
                        </div>
                  </ScrollArea>
                  <div className="w-fit mt-auto h-32  mx-auto max-w-sm">
                        <div className="flex gap-2 mb-4">
                              <ScreenShareToggle />
                              <CameraToggleBtn />
                              <MicInputToggle />
                              <AudioOutputToggle />
                        </div>
                        <div>
                              <DisconnectVc />
                        </div>
                  </div>
            </div>
      );
}

function ClosedVcView({ feed }: { feed: FeedItem }) {
      const toggle = useVoiceControleStore((s) => s.toggle_size);

      const is_loading = useVoiceRoomStore((s) => s.is_loading);

      if (is_loading) {
            return <Loading text="" />;
      }

      return (
            <div className="p-2 flex flex-col h-full border-l-2">
                  <ScrollArea className="flex-1 overflow-y-auto">
                        <div className="grid grid-cols-1 gap-2 h-fit">
                              <div className="flex col-span-full justify-end mb-3">
                                    <Button size={"icon"} variant={"secondary"} className="relative z-10" onClick={() => toggle()}>
                                          <Icon icon={"mynaui:sidebar"} />
                                    </Button>
                              </div>
                              {/*<div className="flex col-span-full items-center">
                                    <div className="mx-auto font-bold">{feed.feed.title}</div>
                              </div>*/}
                              <ParticipantLists />
                        </div>
                  </ScrollArea>

                  <div className="w-fit mt-auto mx-auto max-w-sm">
                        <div className="flex flex-col gap-2 mb-4">
                              <ScreenShareToggle />
                              <CameraToggleBtn />
                              <MicInputToggle />

                              <AudioOutputToggle />
                        </div>
                        <div>
                              <DisconnectVc />
                        </div>
                  </div>
            </div>
      );
}
