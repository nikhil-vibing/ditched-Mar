import api from "~/lib/api";

export async function GetUploadUrl(props: { feedId: string; fileType: string }) {
      const res = await api.post(`/feeds/${props.feedId}/chats/attachment`, { file_type: props.fileType });
      return res.data as { uploadUrl: string; key: string };
}

export async function DeleteUploadedFile(props: { feedId: string; key: string }) {
      const encodedKey = encodeURIComponent(props.key);
      api.delete(`/feeds/${props.feedId}/chats/attachment/${encodedKey}`);
}
