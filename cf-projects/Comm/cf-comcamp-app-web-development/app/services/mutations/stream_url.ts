import api from "~/lib/api";

export type StreamUrlRequest = { key: string; expiresIn?: number };
export type StreamUrlResponse = { streamUrl: string };

export async function getStreamUrl(payload: StreamUrlRequest) {
      const res = await api.post<StreamUrlResponse>("/stream-url", payload);
      return res.data;
}
