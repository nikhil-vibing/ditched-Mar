import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX_SIZE = 3;
export enum EnumVoiceControleMode {
      classic,
      modern,
}

type State = {
      mode: EnumVoiceControleMode;
      set_mode: (mode: EnumVoiceControleMode) => void;

      size: 1 | 2 | 3;
      set_size: (val: State["size"]) => void;
      toggle_size: () => void;
};

export const useVoiceControleStore = create<State>()(
      persist(
            (set, get) => ({
                  size: 3,
                  mode: EnumVoiceControleMode.modern,
                  set_size: (val) => ({ size: val }),

                  toggle_size: () => {
                        const new_size = get().size + 1;

                        if (new_size > MAX_SIZE) return set({ size: 1 });

                        return set({ size: new_size as State["size"] });
                  },

                  set_mode: (mode) => {
                        return set({ mode: mode });
                  },
            }),
            { name: "voice_controle" },
      ),
);
