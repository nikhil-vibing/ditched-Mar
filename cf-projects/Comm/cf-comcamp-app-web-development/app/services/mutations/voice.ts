import api from "~/lib/api";

export function VoiceDoToggleRecording(feed_id: string, action: "start" | "stop", opts?: unknown) {
      return api.post(`feeds/${feed_id}/voice/record`, {
            action: action,
      });
}
