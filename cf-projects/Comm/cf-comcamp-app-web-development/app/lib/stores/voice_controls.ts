import type { Room } from "livekit-client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type ParticipantAudio = {
      volume: number;
      muted: boolean;
};

type VoiceControlsState = {
      isDeafened: boolean;
      isMicOn: boolean;
      isCameraOn: boolean;
      micBeforeDeafen: boolean | null;
      hasJoinedOnce: boolean;
      audioInputId: string | null;
      videoInputId: string | null;
      audioOutputId: string | null;
      audioDevices: MediaDeviceInfo[];
      videoDevices: MediaDeviceInfo[];
      audioSettings: {
            noiseSuppression: boolean;
            echoCancellation: boolean;
            autoGainControl: boolean;
      };
      participants: Record<string, ParticipantAudio>;
      participantMuted: (id: string) => boolean;
      toggleParticipantMute: (id: string) => void;
      setVolume: (participantId: string, volume: number) => void;
      getVolume: (participantId: string) => number;
      setDeafened: (v: boolean, room: Room) => void;
      setMicOn: (v: boolean) => void;
      setCameraOn: (v: boolean) => void;
      setAudioInput: (id: string, setActiveMediaDevice: (id: string) => void) => void;
      setVideoInput: (id: string, setActiveMediaDevice: (id: string) => void) => void;
      setAudioOutput: (id: string, setActiveMediaDevice: (id: string) => void) => void;
      setAudioDevices: (devices: MediaDeviceInfo[]) => void;
      setVideoDevices: (devices: MediaDeviceInfo[]) => void;
      resolveAudioDevice: (activeDeviceId: string, setActiveMediaDevice: (id: string) => void) => void;
      resolveVideoDevice: (activeDeviceId: string, setActiveMediaDevice: (id: string) => void) => void;
      setAudioSettings: (s: { noiseSuppression: boolean; echoCancellation: boolean; autoGainControl: boolean }) => void;
      reset: () => void;
};

export const useVoiceControlsStore = create<VoiceControlsState>()(
      persist(
            (set, get) => ({
                  isDeafened: false,
                  isMicOn: false,
                  isCameraOn: false,
                  hasJoinedOnce: false,
                  micBeforeDeafen: null,
                  audioInputId: null,
                  videoInputId: null,
                  audioOutputId: null,
                  audioSettings: { noiseSuppression: true, echoCancellation: true, autoGainControl: false },
                  audioDevices: [],
                  videoDevices: [],
                  participants: {},

                  setDeafened: (v, room) => {
                        const { isMicOn, micBeforeDeafen } = get();
                        if (v) {
                              room.localParticipant.setMicrophoneEnabled(false);
                              set({
                                    isDeafened: true,
                                    micBeforeDeafen: isMicOn,
                                    isMicOn: false,
                              });
                              return;
                        }

                        if (room.name && micBeforeDeafen) room.localParticipant.setMicrophoneEnabled(true);

                        set({
                              isDeafened: false,
                              isMicOn: micBeforeDeafen ?? true,
                              micBeforeDeafen: null,
                        });
                  },
                  setMicOn: (v) => set({ isMicOn: v, micBeforeDeafen: v }),
                  setCameraOn: (v) => set({ isCameraOn: v }),

                  setAudioInput: (id, setActiveMediaDevice) => {
                        setActiveMediaDevice(id);
                        set({ audioInputId: id });
                  },
                  setVideoInput: (id, setActiveMediaDevice) => {
                        setActiveMediaDevice(id);
                        set({ videoInputId: id });
                  },
                  setAudioOutput: (id, setActiveMediaDevice) => {
                        setActiveMediaDevice(id);
                        set({ audioOutputId: id });
                  },

                  setAudioDevices: (devices) => set({ audioDevices: devices }),
                  setVideoDevices: (devices) => set({ videoDevices: devices }),

                  resolveAudioDevice(activeDeviceId, setActiveMediaDevice) {
                        const { audioDevices, audioInputId } = get();

                        if (!audioDevices.length) return;

                        if (audioInputId) {
                              const exists = audioDevices.some((d) => d.deviceId === audioInputId);
                              if (exists && audioInputId !== activeDeviceId) {
                                    setActiveMediaDevice(audioInputId);
                                    return;
                              }
                        }

                        const activeStillExists = activeDeviceId ? audioDevices.some((d) => d.deviceId === activeDeviceId) : false;

                        if (!activeStillExists) {
                              const id = audioDevices[0].deviceId;
                              setActiveMediaDevice(id);
                              set({ audioInputId: id });
                        }
                  },

                  resolveVideoDevice(activeDeviceId, setActiveMediaDevice) {
                        const { videoDevices, videoInputId } = get();
                        if (!videoDevices.length) return;

                        if (videoInputId) {
                              const exists = videoDevices.some((d) => d.deviceId === videoInputId);
                              if (exists && videoInputId !== activeDeviceId) {
                                    setActiveMediaDevice(videoInputId);
                                    return;
                              }
                        }

                        const activeStillExists = activeDeviceId ? videoDevices.some((d) => d.deviceId === activeDeviceId) : false;

                        if (!activeStillExists) {
                              const id = videoDevices[0].deviceId;
                              setActiveMediaDevice(id);
                              set({ videoInputId: id });
                        }
                  },

                  setAudioSettings: (s) => set({ audioSettings: s }),

                  setVolume: (id, volume) =>
                        set((state) => ({
                              participants: {
                                    ...state.participants,
                                    [id]: {
                                          volume,
                                          muted: volume === 0 ? true : false,
                                    },
                              },
                        })),

                  getVolume: (id) => get().participants[id]?.volume ?? 1,
                  participantMuted: (id) => get().participants[id]?.muted ?? false,
                  toggleParticipantMute: (id) => {
                        const p = get().participants[id];
                        const muted = !(p?.muted ?? false);

                        return set((state) => ({
                              participants: {
                                    ...state.participants,
                                    [id]: {
                                          volume: p?.volume ?? 1,
                                          muted,
                                    },
                              },
                        }));
                  },

                  reset: () =>
                        set({
                              isDeafened: false,
                              isMicOn: false,
                              isCameraOn: false,
                              hasJoinedOnce: false,
                              micBeforeDeafen: null,
                              audioInputId: null,
                              videoInputId: null,
                              audioOutputId: null,
                              audioDevices: [],
                              videoDevices: [],
                        }),
            }),
            {
                  name: "voice-controls",
            },
      ),
);
