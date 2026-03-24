import { create } from "zustand";
import { RemoteAudioTrack, Room, Track, VideoPreset, VideoPresets } from "livekit-client";
import { useSocketStore } from "./socket_io";
import { query_client } from "../query_client";
import { QuerySfuToken } from "~/services/queries/feeds";
import { SocketIoLiveKitEvent } from "~/types/socket";
import type { VoiceFeedConfig } from "~/types/service";
import { useActiveMemberStore } from "./active_member_list";
import { useVoiceRoomStore } from "./voice_rooms";
import { useAuthStore } from "./auth";
import { VoiceDoToggleRecording } from "~/services/mutations/voice";
import { toast } from "sonner";
import { derive_media_config } from "../derive-media-config";
import { playSound } from "../utils";
import { useVoiceControlsStore } from "./voice_controls";

const sfu_url = import.meta.env.VITE_SFU_URL;

export interface LivekitState {
      room: Room | undefined;
      isConnected: boolean;
      rejoin_token?: string;

      joinRoom: (token: string) => Promise<void>;
      leaveRoom: () => void;
      sfx_1: HTMLAudioElement;
      is_recording: boolean;
}

export const useLivekitStore = create<LivekitState>((set, get) => {
      const r = new Room();
      r.prepareConnection(sfu_url);
      return {
            room: r,
            isConnected: false,
            sfx_1: new Audio("/sfx-1.mp3"),
            is_recording: false,

            joinRoom: async (feed_id: string) => {
                  try {
                        useVoiceRoomStore.getState().set_is_loading(true);
                        playSound(get().sfx_1);
                        const existing = get().room;

                        const { token, voice_feed_config } = await query_client.fetchQuery(QuerySfuToken(feed_id));
                        const mediaConfig = derive_media_config(voice_feed_config);

                        if (existing) {
                              existing.disconnect();
                        }

                        const room = new Room({
                              publishDefaults: {
                                    screenShareEncoding: {
                                          maxBitrate: 2_500_000,
                                          maxFramerate: 15,
                                    },
                                    videoCodec: "vp8",
                                    backupCodec: {
                                          codec: "vp8",
                                          encoding: {
                                                maxBitrate: mediaConfig.videoBitrate,
                                                maxFramerate: Math.min(mediaConfig.fps, 30),
                                          },
                                    },
                                    audioPreset: {
                                          maxBitrate: mediaConfig.audioBitrate,
                                    },
                                    videoEncoding: {
                                          maxBitrate: mediaConfig.videoBitrate,
                                          maxFramerate: mediaConfig.fps,
                                    },
                              },
                              dynacast: true,
                              videoCaptureDefaults: {
                                    ...(mediaConfig.videoPreset ? { resolution: mediaConfig.videoPreset } : {}),
                                    frameRate: mediaConfig.fps,
                              },
                              audioCaptureDefaults: {
                                    noiseSuppression: useVoiceControlsStore.getState().audioSettings.noiseSuppression,
                                    echoCancellation: useVoiceControlsStore.getState().audioSettings.echoCancellation,
                                    voiceIsolation: true,
                                    autoGainControl: useVoiceControlsStore.getState().audioSettings.autoGainControl,
                              },
                              stopLocalTrackOnUnpublish: true,
                              adaptiveStream: false,
                              disconnectOnPageLeave: true,
                        });

                        await room
                              .connect(sfu_url, token) //{
                              //       autoSubscribe: false,
                              // })
                              .then(() => {
                                    room.remoteParticipants.forEach((participant) => {
                                          participant.trackPublications.forEach((publication) => {
                                                const track = publication.track;
                                                if (!track) return;

                                                // Ignore screenshare
                                                if (publication.source === Track.Source.ScreenShare || publication.source === Track.Source.ScreenShareAudio) {
                                                      publication.setSubscribed(false);
                                                }
                                          });
                                    });

                                    room.localParticipant.setMicrophoneEnabled(useVoiceControlsStore.getState().isMicOn);
                                    room.localParticipant.setCameraEnabled(useVoiceControlsStore.getState().isCameraOn);
                              });

                        room.on("disconnected", () => {
                              // useSocketStore.getState().socket?.emit(SocketIoLiveKitEvent.LEFT_VC, { feed_id: feed_id });
                              if (feed_id) {
                                    playSound(get().sfx_1);

                                    const me = useAuthStore.getState().member;
                                    if (!me) return console.error("me is not available");
                                    useVoiceRoomStore.getState().remove_participant(feed_id, me.id);
                              }
                        });

                        room.on("trackPublished", (publication, participant) => {
                              // if (publication.source == Track.Source.Microphone) publication.setSubscribed(true);
                              // if (publication.source == Track.Source.Camera) publication.setSubscribed(true);
                              if (publication.source === Track.Source.ScreenShare) publication.setSubscribed(false);
                              playSound(get().sfx_1);
                        });

                        room.on("participantConnected", (p) => {
                              playSound(get().sfx_1);
                        });

                        room.on("participantDisconnected", (p) => {
                              playSound(get().sfx_1);
                        });

                        // room.on("connected", () => {
                        //       playSound(get().sfx_1);
                        // });

                        room.on("localTrackPublished", (p) => {
                              //playSound(get().sfx_1);
                        });

                        room.on("localTrackUnpublished", (p) => {
                              playSound(get().sfx_1);
                              console.log("track unpublished");
                        });

                        room.on("trackSubscribed", (track, publication, participant) => {
                              if (track.kind == Track.Kind.Audio) {
                                    console.info("audio track subscribed");

                                    // TODO: implement defen from here

                                    if (track instanceof RemoteAudioTrack) {
                                          console.log("called");
                                          const { getVolume, participantMuted } = useVoiceControlsStore.getState();
                                          const volume = getVolume(participant.identity);
                                          const muted = participantMuted(participant.identity);

                                          if (muted) {
                                                track.setVolume(0);
                                          } else {
                                                track.setVolume(volume);
                                                console.info(`Applied volume for ${participant.identity}:`, volume);
                                          }
                                    }
                              }
                        });

                        set({
                              room,
                              isConnected: true,
                              rejoin_token: token,
                        });
                  } catch (err: any) {
                        console.error("Join room failed:", err);
                        toast(err?.message ?? "Failed to join");
                  } finally {
                        useVoiceRoomStore.getState().set_is_loading(false);
                  }
            },

            leaveRoom: () => {
                  const room = get().room;
                  if (room) {
                        room.disconnect();
                  }

                  set({
                        room: new Room(),
                        isConnected: false,
                  });
            },
      };
});
