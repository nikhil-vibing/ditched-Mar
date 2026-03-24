import { create } from "zustand";

type CorePlayerStoreType = {
      is_playing: boolean;
      current_time: number;
      duration: number;
      volume: number;
      is_muted: boolean;
      is_full_scrren: boolean;
      show_controles: boolean;

      quality_levels: any[];
      current_quality: string;

      update_store_key: (key: keyof CorePlayerStoreType, value: unknown) => void;
      set_qulity_levels: (level: unknown) => void;
      reset: () => void;
};

export const useCorePlayerStore = create<CorePlayerStoreType>((set, get, store) => {
      return {
            is_playing: false,
            current_time: 0,
            duration: 0,
            volume: 0.4,
            is_muted: false,
            is_full_scrren: false,
            show_controles: false,
            quality_levels: [],
            current_quality: "Auto",

            update_store_key: (key, value) => {
                  set({ [key]: value });
            },

            set_qulity_levels: (level: unknown) => {
                  const prev = get().quality_levels;

                  // @ts-expect-error level.id does not exist
                  if (prev.find((q) => q.id === level.id)) return;
                  set({ quality_levels: [...prev, level] });
            },

            reset: () => {
                  console.log("ressetting");
                  set({ ...store.getInitialState(), volume: get().volume });
            },
      };
});
