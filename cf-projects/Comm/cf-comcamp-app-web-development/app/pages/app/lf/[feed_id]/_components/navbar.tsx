import { usePlayerStore } from "../player/$store";
import { Button } from "~/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { useSearchParams } from "react-router";
import { Icon } from "@iconify/react";
import { Checkbox } from "~/components/ui/checkbox";
import { useMutation } from "@tanstack/react-query";
import { completeContent, resetContentProgress } from "~/services/mutations/lesson_progress";
import { useMemo } from "react";

export function PlayerNavbar() {
      const set_section = usePlayerStore((s) => s.setSection);
      const set_content = usePlayerStore((s) => s.setContent);
      const update_lession_progress = usePlayerStore((s) => s.updateLessonProgress);

      const has_prev = usePlayerStore((s) => s.has_prev);
      const has_next = usePlayerStore((s) => s.has_next);

      const go_prev_content = usePlayerStore((s) => s.go_prev_content);
      const go_next_content = usePlayerStore((s) => s.go_next_content);

      const sections = usePlayerStore((s) => s.sections);
      const selected_section = usePlayerStore((s) => s.selected_section);
      const selected_content = usePlayerStore((s) => s.selected_content);

      const isCompleted = useMemo(() => Boolean(selected_content?.lesson_progress?.completedAt), [selected_content]);

      const completeMutation = useMutation({
            mutationFn: async (contentId: string) => {
                  const res = await completeContent(contentId);
                  return res;
            },
            onSuccess: (res, contentId) => {
                  update_lession_progress(contentId, {
                        completedAt: res.progress.completedAt ?? new Date().toISOString(),
                  });
            },
      });

      const resetMutation = useMutation({
            mutationFn: async (contentId: string) => {
                  await resetContentProgress(contentId);
            },
            onSuccess: (_res, contentId) => {
                  update_lession_progress(contentId, { completedAt: null });
            },
      });

      const toggleDisabled = completeMutation.isPending || resetMutation.isPending;

      async function onToggleCompleted(checked: boolean) {
            if (!selected_content!.id) return;

            try {
                  if (checked) {
                        completeMutation.mutate(selected_content!.id);
                  } else {
                        resetMutation.mutate(selected_content!.id);
                  }
            } catch (err) {
                  console.error(err);
            }
      }

      return (
            <nav className="flex items-center justify-between px-4 py-1.5 border-b">
                  <div className="font-semibold text-lg">Player</div>

                  <div className="flex gap-4 items-center">
                        {/* Section selector */}
                        <Select value={selected_section?.id ?? ""} onValueChange={set_section}>
                              <SelectTrigger className="min-w-[180px]">
                                    <SelectValue placeholder="Select section" />
                              </SelectTrigger>
                              <SelectContent>
                                    {sections.map((section) => (
                                          <SelectItem key={section.id} value={section.id}>
                                                {section.sort_order}. {section.title}
                                          </SelectItem>
                                    ))}
                              </SelectContent>
                        </Select>

                        {/* Content selector */}
                        <Select value={selected_content!.id ?? ""} onValueChange={set_content}>
                              <SelectTrigger className="min-w-[180px]">
                                    <SelectValue placeholder="Select content" />
                              </SelectTrigger>
                              <SelectContent>
                                    {selected_section?.contents.map((content) => (
                                          <SelectItem key={content.id} value={content.id}>
                                                {content.title}
                                          </SelectItem>
                                    ))}
                              </SelectContent>
                        </Select>

                        {/* Progress toggle */}
                        <label className="flex items-center gap-2 w-40 hover:bg-secondary p-4 rounded-2xl py-3">
                              <Checkbox checked={isCompleted} onCheckedChange={(v) => onToggleCompleted(Boolean(v))} disabled={toggleDisabled} aria-label="Mark content as completed" />
                              <span className="text-sm select-none">{isCompleted ? "Completed" : "Mark complete"}</span>
                        </label>

                        {/* Navigation buttons */}
                        {has_prev() && (
                              <Button size="icon" variant="outline" onClick={go_prev_content} className="ml-2 p-0">
                                    <Icon icon="solar:alt-arrow-left-outline" className="w-4 h-4" />
                              </Button>
                        )}
                        {has_next() && (
                              <Button size="icon" variant="outline" onClick={go_next_content}>
                                    <Icon icon="solar:alt-arrow-right-outline" className="w-4 h-4" />
                              </Button>
                        )}
                  </div>
            </nav>
      );
}
