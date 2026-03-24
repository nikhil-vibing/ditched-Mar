import { create } from "zustand";

type Store = {
      focused_on: {
            index: number;
      } | null;

      list_toggled: boolean;

      vc_full_screen: boolean;
      toggle_vc_full_screen: (state?: boolean) => void;

      toggle_focuse: (idx: number) => void;

      set_list_toggled: () => void;
};

export const useVcFocusStore = create<Store>((set, get) => {
      return {
            focused_on: null,
            vc_full_screen: false,
            list_toggled: false,

            toggle_vc_full_screen: (bol) => {
                  if (bol == undefined) return set((s) => ({ vc_full_screen: !s.vc_full_screen }));
                  return set((s) => ({ vc_full_screen: bol }));
            },

            toggle_focuse: (idx) => {
                  if (idx === get().focused_on?.index) {
                        return set({ focused_on: null });
                  }

                  return set({ focused_on: { index: idx } });
            },
            set_list_toggled() {
                  set((s) => ({ list_toggled: !s.list_toggled }));
            },
      };
});
