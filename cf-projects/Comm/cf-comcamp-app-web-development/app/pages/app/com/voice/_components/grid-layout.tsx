import { TrackRefContext, useTracks } from "@livekit/components-react";
import "@livekit/components-styles";
import { Track } from "livekit-client";
import { useRef, useState } from "react";
import { ParicipantAndCameraTile } from "./tiles/camera-tile";
import { ScreenShareTile } from "./tiles/screen-share-tile";
import ScreenShareSettings from "~/components/vc/media-controles/screen-share";
import CameraSettings from "~/components/vc/media-controles/camera";
import AudioInputSettings from "~/components/vc/media-controles/mic-settings";
import OutputSettings from "~/components/vc/media-controles/output";
import { DisconnectVc } from "~/components/vc/media-controles/disconnect-call";
import { RecordingBtn } from "./start_recording";
import { useParams } from "react-router";

import { getTrackReferenceId } from "@livekit/components-core";

import { GridContainer, GridItem } from "@thangdevalone/meeting-grid-layout-react";
import { BottomBarVc } from "./bottom-list";
import { useVcFocusStore } from "../$store.focus";
import { Button } from "~/components/ui/button";
import { useFullscreen, useToggle } from "react-use";
import { Icon } from "@iconify/react";

export function GridLayout() {
      const screen_share_tracks = useTracks([{ source: Track.Source.ScreenShare, withPlaceholder: false }], { onlySubscribed: false });
      const camera_tracks = useTracks([{ source: Track.Source.Camera, withPlaceholder: true }], { onlySubscribed: false });
      const params = useParams();

      const focused_state = useVcFocusStore((s) => s.focused_on);
      const toggle_focuse = useVcFocusStore((s) => s.toggle_focuse);

      const timeout_ref = useRef(null);

      const rootRef = useRef<HTMLDivElement>(null);
      const [show, toggle] = useToggle(false);

      // This hook manages the logic for the element you provide
      const isFullscreen = useFullscreen(rootRef, show, {
            onClose: () => toggle(false),
      });

      const [showFSControlls, setShowFSControlls] = useState(false); // controles on full screen

      function handle_FS_controles() {
            if (timeout_ref.current) {
                  clearTimeout(timeout_ref.current);
            }

            timeout_ref.current = setTimeout(() => {
                  setShowFSControlls(false);
            }, 2000);

            // set to true if not set
            if (showFSControlls == false) {
                  setShowFSControlls(true);
            }
      }

      return (
            <div
                  data-is-fs={isFullscreen}
                  className="flex data-[is-fs=true]:p-0 p-4 flex-1 flex-col overflow-y-clip bg-card/20 h-screen w-full  relative"
                  ref={rootRef}
                  onMouseMove={() => handle_FS_controles()}
            >
                  <GridContainer
                        aspectRatio="16:9"
                        gap={8}
                        layoutMode={focused_state ? "spotlight" : "gallery"}
                        pinnedIndex={focused_state ? focused_state.index : undefined}
                        count={screen_share_tracks.length + camera_tracks.length}
                        floatWidth={600}
                        floatHeight={330}
                  >
                        {camera_tracks.map((trackReference, idx) => {
                              return (
                                    <TrackRefContext.Provider value={trackReference} key={getTrackReferenceId(trackReference)}>
                                          <GridItem index={idx} onClick={() => toggle_focuse(idx)}>
                                                <ParicipantAndCameraTile idx={idx} />
                                          </GridItem>
                                    </TrackRefContext.Provider>
                              );
                        })}
                        {screen_share_tracks.map((trackReference, idx) => {
                              return (
                                    <TrackRefContext.Provider value={trackReference} key={getTrackReferenceId(trackReference)}>
                                          <GridItem index={camera_tracks.length + idx} onClick={() => toggle_focuse(camera_tracks.length + idx)}>
                                                <ScreenShareTile idx={idx} />
                                          </GridItem>
                                    </TrackRefContext.Provider>
                              );
                        })}
                  </GridContainer>

                  {/* {true ? ( */}
                  {focused_state && showFSControlls ? (
                        <>
                              <div className="backdrop-brightness-30 p-2 rounded-xl flex items-center flex-col w-fit mx-auto absolute bottom-16 right-1/2 translate-x-1/2">
                                    <BottomBarVc />
                              </div>
                              <div className="flex mx-auto gap-2 z-50 absolute bottom-4 right-1/2 translate-x-1/2">
                                    <ScreenShareSettings />
                                    <CameraSettings />
                                    <AudioInputSettings />
                                    <OutputSettings />
                                    <DisconnectVc />
                                    <RecordingBtn feed_id={params.feed_id!} />
                                    <Button
                                          onClick={() => {
                                                toggle();
                                          }}
                                          variant={"secondary"}
                                          size={"icon"}
                                          className="border"
                                    >
                                          <Icon icon="solar:full-screen-square-broken" />
                                    </Button>
                              </div>
                        </>
                  ) : null}

                  {!focused_state && (
                        <div className="flex mx-auto gap-2 z-50 ">
                              <ScreenShareSettings />
                              <CameraSettings />
                              <AudioInputSettings />
                              <OutputSettings />
                              <DisconnectVc />
                              <RecordingBtn feed_id={params.feed_id!} />
                              <Button
                                    onClick={() => {
                                          toggle();
                                    }}
                                    variant={"secondary"}
                                    size={"icon"}
                                    className="border"
                              >
                                    <Icon icon="solar:full-screen-square-broken" />
                              </Button>
                        </div>
                  )}
            </div>
      );
}
