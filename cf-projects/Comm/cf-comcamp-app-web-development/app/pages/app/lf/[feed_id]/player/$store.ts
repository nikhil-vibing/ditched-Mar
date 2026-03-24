import { create } from "zustand";
import type { QueryLongFormDetailsResponse, LessonProgress } from "~/types/service";

type Section = QueryLongFormDetailsResponse["sections"][0];

interface PlayerUIState {
      selected_section: Section | null;
      selected_content: Section["contents"][0] | null;

      has_prev: () => boolean;
      has_next: () => boolean;

      go_next_content: () => void;
      go_prev_content: () => void;

      sections: Section[];
}

interface PlayerUIActions {
      setSections: (sections: Section[], section_id?: string, content_id?: string) => void;
      setSection: (id?: string) => void;
      setContent: (id?: string) => void;
      updateLessonProgress: (contentId: string, data: { last_position_sec?: number; completedAt?: string | null }) => void;
      clearSelection: () => void;
}

function _update_url_search_params(data: Record<string, string>) {
      const url = new URL(window.location.href);

      Object.entries(data).forEach(([key, val]) => {
            url.searchParams.set(key, val); // Set or overwrite
            window.history.replaceState({}, "", url);
      });
}

export const usePlayerStore = create<PlayerUIState & PlayerUIActions>((set, get, intial) => ({
      selected_content: null,
      selected_section: null,

      sections: [],

      isLoadingStream: false,

      has_prev() {
            const selected_content = get().selected_content;
            if (!selected_content) return false;

            const content_idx = get().selected_section?.contents.findIndex((cnt) => cnt.id == selected_content.id);

            if (content_idx == 0)
                  return false; // if at start
            else return true;
      },

      has_next() {
            const selected_content = get().selected_content;
            if (!selected_content) return false;

            const content_idx = get().selected_section?.contents.findIndex((cnt) => cnt.id == selected_content.id) || 0;
            const total_contents = get().selected_section?.contents.length || 0;

            if (content_idx + 1 < total_contents)
                  // has more content ahead
                  return true;
            else return false;
      },

      go_next_content() {
            const selected_content = get().selected_content;
            if (!selected_content) return false;

            const content_idx = get().selected_section?.contents.findIndex((cnt) => cnt.id == selected_content.id) || 0;
            const new_content = get().selected_section?.contents[content_idx + 1];

            if (new_content) {
                  _update_url_search_params({ cid: new_content.id });
                  return set({ selected_content: new_content });
            }
      },

      go_prev_content() {
            const selected_content = get().selected_content;
            if (!selected_content) return false;

            const content_idx = get().selected_section?.contents.findIndex((cnt) => cnt.id == selected_content.id) || 0;

            if (content_idx == 0) return;

            const new_content = get().selected_section?.contents[content_idx - 1];

            if (new_content) {
                  _update_url_search_params({ cid: new_content.id });
                  return set({ selected_content: new_content });
            }
      },

      setSections: (sections, section_id, content_id) => {
            if (section_id && content_id) {
                  const section = sections.find((s) => s.id === section_id);
                  if (!section) throw new Error("no section found while setting sections");

                  const content = section?.contents.find((c) => c.id == content_id);
                  if (!content) throw new Error("no content found while setting sections");

                  set({ sections, selected_content: content, selected_section: section });
                  _update_url_search_params({ cid: content.id, sid: section.id });
            }
            set({ sections });
      },

      setSection: (sectionId) => {
            const section = get().sections.find((s) => s.id === sectionId);
            const first_incompleted = section?.contents.find((c) => !c.lesson_progress?.completedAt);

            _update_url_search_params({ cid: first_incompleted!.id, sid: sectionId! });

            set({
                  selected_content: first_incompleted ?? null,
                  selected_section: section,
            });
      },

      setContent: async (contentId) => {
            const section = get().selected_section;
            const content = section?.contents.find((c) => c.id === contentId);

            _update_url_search_params({ cid: content!.id });

            set({ selected_content: content });
      },

      updateLessonProgress: (contentId, data) => {
            const sectionsCopy = structuredClone(get().sections);
            for (const section of sectionsCopy) {
                  const content = section.contents.find((c) => c.id === contentId);
                  if (content) {
                        if (!content.lesson_progress) content.lesson_progress = {} as LessonProgress;
                        if (data.last_position_sec !== undefined) content.lesson_progress.last_position_sec = data.last_position_sec;
                        if (data.completedAt !== undefined) content.lesson_progress.completedAt = data.completedAt;
                        break;
                  }
            }
            get().setSections(sectionsCopy, get().selected_section?.id, get().selected_content?.id);
            // set({ sections: sectionsCopy });
      },

      clearSelection: () => set(intial.getInitialState()),
}));
