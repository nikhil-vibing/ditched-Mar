export enum ScoketClientActionEvent {
      JOIN_CHAT = "join_chat",
      LEAVE_CHAT = "leave_chat", // usefull for client to clear states like typing and all
      SEND_MESSAGE = "send_message",
      TYPING_START = "typing_start",
      TYPING_STOP = "typing_stop",
      LAST_READ = "last_read",
}

export enum SocketServerResEvent {
      JOINED_CHAT = "joined_chat",
      MEMBER_JOINED = "member_joined",
      MEMBER_LEFT = "member_left",
      NEW_MESSAGE = "new_message",
      NEW_MESSAGE_SILENT = "new_message_silent",
      USER_TYPING = "user_typing",
      MESSAGE_DELETED = "message_deleted",
      ACTIVE_MEMBER_LIST = "active_member_list",
      PRESENCE_UPDATE = "presence_update",
      ERROR = "error",
      JOIN_VOICE_ROOM = "join_voice_room",
      LEAVE_VOICE_ROOM = "leave_voice_room",
      UNREAD_MSG_COUNT = "unread_msg_count",
}

type SuccessAck = {
      ok: true;
      error?: undefined;
};

type ErrorAck = {
      ok: false;
      error: string;
};

export type SocketAck = SuccessAck | ErrorAck;

export type MessageResItemOne = {
      message: {
            feed_id: string;
            id: string;
            sender_id: string;
            reply_to: string | null;
            message: string;
            parent: {
                  message: string | null;
                  member: {
                        id?: string;
                        name: string | null;
                        accent_color: string | null;
                  };
            } | null;
            attachments: {
                  type: "image" | "video" | "other";
                  id: string;
                  file_url: string;
            }[];
            member: {
                  name: string;
                  profile_key: string;
                  accent_color: string | null;
            };
      };
};

export enum SocketIoLiveKitEvent {
      JOIN_VC = "joined_vc",
      LEFT_VC = "left_vc",
      RECORDING_STARTED = "recording_started",
      RECORDING_STOPED = "recording_stoped",
}

export type VcJoinPaylod = {
      member: { id: string; name: string; profile_key?: string };
      feed_id: string;
};
