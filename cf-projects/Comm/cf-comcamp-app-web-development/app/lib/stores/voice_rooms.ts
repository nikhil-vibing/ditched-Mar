import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { VcJoinPaylod } from "~/types/socket";
import type { QueryVoiceFeedActiveMembersListItem } from "~/types/service";

export type VoiceParticipant = VcJoinPaylod["member"];

interface VoiceRoomState {
      rooms: Map<string, VoiceParticipant[]>;
      is_loading: boolean;
      recording_on: string[];
      load_initial_list: (list_of_feeds_and_members: QueryVoiceFeedActiveMembersListItem[]) => Promise<void>;
      set_is_loading: (v: boolean) => void;
      add_participant: (roomId: string, member: VoiceParticipant) => void;
      remove_participant: (roomId: string, userId: string) => void;

      add_to_recording: (id: string | string[]) => void;
      remove_from_recording: (id: string | string[]) => void;
}

export const useVoiceRoomStore = create<VoiceRoomState>()(
      devtools(
            (set, get) => ({
                  rooms: new Map(),
                  is_loading: false,
                  recording_on: [],

                  add_to_recording: (ids) => {
                        if (Array.isArray(ids)) {
                              return set((s) => {
                                    return { recording_on: [...s.recording_on, ...ids] };
                              });
                        }

                        return set((s) => {
                              return { recording_on: [...s.recording_on, ids] };
                        });
                  },

                  remove_from_recording: (ids) => {
                        if (Array.isArray(ids)) {
                              return set((s) => {
                                    const new_record = s.recording_on.filter((item) => !ids.includes(item));
                                    return { recording_on: new_record };
                              });
                        }

                        return set((s) => {
                              const new_record = s.recording_on.filter((item) => ids !== item);
                              return { recording_on: new_record };
                        });
                  },

                  load_initial_list: async (list_of_feeds_and_members) => {
                        const temp_map: VoiceRoomState["rooms"] = new Map();
                        for (const item of list_of_feeds_and_members) {
                              temp_map.set(item.feed_id, item.members);
                        }
                        return set({ rooms: temp_map });
                  },

                  add_participant: (feed_id, member) => {
                        let target_room_members = get().rooms.get(feed_id);
                        let new_room_members: VoiceParticipant[] = [];

                        if (!target_room_members) {
                              new_room_members = [member];
                        } else {
                              const participant_exist_index = target_room_members.findIndex((mem) => mem.id == member.id);
                              if (participant_exist_index == -1) {
                                    new_room_members = [...target_room_members, member];
                              } else {
                                    new_room_members = [...target_room_members.slice(0, participant_exist_index), member, ...target_room_members.slice(participant_exist_index + 1)];
                              }
                        }

                        const new_rooms = new Map(get().rooms);
                        new_rooms.set(feed_id, new_room_members);
                        set({ rooms: new_rooms });
                  },

                  remove_participant: (feed_id, member_id) => {
                        // debugger;
                        let target_room_members = get().rooms.get(feed_id);
                        let new_room_members: VoiceParticipant[] = [];

                        if (!target_room_members) {
                              return;
                        } else {
                              new_room_members = target_room_members.filter((mem) => mem.id !== member_id);
                        }

                        const new_rooms = new Map(get().rooms);
                        new_rooms.set(feed_id, new_room_members);
                        set({ rooms: new_rooms });
                  },

                  set_is_loading: (v) => {
                        set({ is_loading: v });
                  },
            }),
            { name: "voice_chat_room" },
      ),
);
