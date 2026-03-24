import api from "~/lib/api";

export async function GenUploadUrlForShorts(props: { fileType: string; feed_id: string }) {
      const res = await api.post("/shorts/upload", props);
      return res.data as { uploadUrl: string; key: string; bucket: string };
}

export async function UploadShorts(props: { key: string; title: string; description: string; feed_id: string }) {
      const res = await api.post("/shorts", props);
      return res.data as { message: string };
}
