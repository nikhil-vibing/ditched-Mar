import { create } from "zustand";

interface MembersSheetStore {
      isOpen: boolean;
      open: () => void;
      close: () => void;
      toggle: () => void;
}

export const useMembersSheetStore = create<MembersSheetStore>((set) => ({
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
}));

interface ActiveMemberStore {
      activeMembers: string[];
      setInitialMembers: (members: { member_id: string }[]) => void;
      setMemberStatus: (member_id: string, status: "online" | "offline") => void;
      clearMembers: () => void;
}

export const useActiveMemberStore = create<ActiveMemberStore>((set) => ({
      activeMembers: [],

      setInitialMembers: (members) =>
            set({
                  activeMembers: members.map((m) => m.member_id),
            }),

      setMemberStatus: (member_id, status) =>
            set((state) => {
                  const exists = state.activeMembers.includes(member_id);
                  if (status === "offline") {
                        return {
                              activeMembers: state.activeMembers.filter((id) => id !== member_id),
                        };
                  }
                  if (!exists) {
                        return { activeMembers: [...state.activeMembers, member_id] };
                  }
                  return state;
            }),

      clearMembers: () => set({ activeMembers: [] }),
}));
