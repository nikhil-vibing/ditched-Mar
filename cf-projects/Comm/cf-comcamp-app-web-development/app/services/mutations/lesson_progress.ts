import api from "~/lib/api";
import type { LessonProgress } from "~/types/service";

// Shared response type
export type LessonProgressResponse = {
      progress: LessonProgress;
};

// Update (upsert) lesson progress for a specific content
export type UpdateContentProgressRequest = {
      last_position_sec: number;
};

export async function updateContentProgress(content_id: string, payload: UpdateContentProgressRequest): Promise<LessonProgressResponse> {
      const { data } = await api.put<LessonProgressResponse>(`/contents/${content_id}/progress`, payload);
      return data;
}

// Mark progress as complete (server sets completedAt automatically)
export async function completeContent(content_id: string): Promise<LessonProgressResponse> {
      const { data } = await api.put<LessonProgressResponse>(`/contents/${content_id}/complete`, {});
      return data;
}

// Reset progress for a content
export async function resetContentProgress(content_id: string): Promise<LessonProgressResponse> {
      const { data } = await api.put<LessonProgressResponse>(`/contents/${content_id}/reset`, {});
      return data;
}
