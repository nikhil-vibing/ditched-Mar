import { VideoPreset, VideoPresets } from "livekit-client";
import type { VoiceFeedConfig } from "~/types/service";

const DEFAULT_VIDEO_FPS = 24;
const DEFAULT_VIDEO_BITRATE = 700_000;
const DEFAULT_AUDIO_BITRATE = 24_000;

export function derive_media_config(config?: VoiceFeedConfig | null) {
      const fps = Math.min(Math.max(config?.fps ?? DEFAULT_VIDEO_FPS, 1), 60);

      const videoBitrate = config!.video_bitrate_kbps * 1000; // this should alwasy be teher get it fixed if not
      const audioBitrate = config!.voice_bitrate_kbps * 1000; // this should alwasy be teher get it fixed if not

      // ((config?.video_bitrate_kbps ?? DEFAULT_VIDEO_BITRATE / 1000) || DEFAULT_VIDEO_BITRATE / 1000) * 1000;
      // ((config?.voice_bitrate_kbps ?? DEFAULT_AUDIO_BITRATE / 1000) || DEFAULT_AUDIO_BITRATE / 1000) * 1000;

      const preset = (() => {
            switch (config?.video_quality) {
                  case 0:
                        return undefined; // let client/device decide capture resolution
                  case 360:
                        return VideoPresets.h360;
                  case 720:
                        return VideoPresets.h720;
                  // Fallback : Because LiveKit does not guarantee that all presets exist.
                  case 1080:
                        return (VideoPresets as Record<string, VideoPreset>).h1080 ?? VideoPresets.h720;
                  case 1440:
                        return (VideoPresets as Record<string, VideoPreset>).h1440 ?? (VideoPresets as Record<string, VideoPreset>).h1080 ?? VideoPresets.h720;
                  default:
                        return VideoPresets.h1080;
            }
      })();

      return {
            fps,
            videoBitrate,
            audioBitrate,
            videoPreset: preset,
      };
}
