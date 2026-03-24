import { io, Socket } from "socket.io-client";
import { toast } from "sonner";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { useMessagesStore } from "~/pages/app/com/chats/$store";
import { ScoketClientActionEvent, SocketIoLiveKitEvent, SocketServerResEvent, type MessageResItemOne, type SocketAck, type VcJoinPaylod } from "~/types/socket";
import { useActiveMemberStore } from "./active_member_list";
import { useVoiceRoomStore } from "./voice_rooms";
import { useAuthStore } from "./auth";
import { Asset } from "../assets";

// TODO: add error handling to socket

interface SocketStore {
      socket: Socket | null;
      isConnected: boolean;

      connect: (url?: string) => void;
      disconnect: () => void;
      join_room: (feed_id: string) => void;
      leave_room: (feed_id: string) => void;
      send_message: (
            feed_id: string,
            msg: string,
            replyTo?: { id: string; user: string; message: string; accent_color: string | null } | null,
            attachments?: {
                  key: string;
                  type: "image" | "video" | "other";
            }[],
      ) => void;
      lastReadMessage: (feed_id: string, msg_id: string) => void;
      typing_start: (feed_id: string) => void;
      typing_stop: (feed_id: string) => void;
}

export const useSocketStore = create<SocketStore>()(
      devtools(
            (set, get) => {
                  let timer: ReturnType<typeof setTimeout> | null = null;
                  let typingTimeout: ReturnType<typeof setTimeout>;
                  return {
                        socket: null,
                        isConnected: false,

                        connect: () => {
                              // const url = import.meta.env.VITE_API_BASE_URL;
                              const socket = io({
                                    auth: {
                                          token: localStorage.getItem("_token"),
                                    },
                                    transports: ["websocket"],
                              });

                              socket.on("connect", () => {
                                    set({ socket, isConnected: true });
                                    console.info("✅ Socket connected!");
                              });

                              socket.on("disconnect", () => {
                                    set({ socket: null, isConnected: false });
                                    console.info("❌ Socket disconnected!");
                              });

                              socket.on(SocketServerResEvent.PRESENCE_UPDATE, (data: { member_id: string; status: "online" | "offline" }) => {
                                    useActiveMemberStore.getState().setMemberStatus(data.member_id, data.status);
                                    console.info("Someone Joined the chat");
                              });

                              socket.on(SocketServerResEvent.NEW_MESSAGE, (data: MessageResItemOne) => {
                                    console.log("New Message Received");
                                    useMessagesStore.getState().add_messages_to_end(data.message);
                              });

                              socket.on(SocketServerResEvent.NEW_MESSAGE_SILENT, (data: { feed_id: string; reply_to: string | null }) => {
                                    console.log("silent message recieved");
                                    useMessagesStore.getState().onMessage(data.feed_id, data.reply_to === useAuthStore.getState().member?.id);
                              });

                              socket.on(SocketServerResEvent.ACTIVE_MEMBER_LIST, (data) => {
                                    useActiveMemberStore.getState().setInitialMembers(data);
                              });

                              socket.on(SocketIoLiveKitEvent.JOIN_VC, (data: VcJoinPaylod) => {
                                    useVoiceRoomStore.getState().add_participant(data.feed_id, data.member);
                              });

                              socket.on(SocketIoLiveKitEvent.LEFT_VC, (data: VcJoinPaylod) => {
                                    useVoiceRoomStore.getState().remove_participant(data.feed_id, data.member.id);
                              });

                              socket.on(SocketIoLiveKitEvent.RECORDING_STARTED, (data: { feed_id: string }) => {
                                    useVoiceRoomStore.getState().add_to_recording(data.feed_id);
                              });

                              socket.on(SocketIoLiveKitEvent.RECORDING_STOPED, (data: { feed_id: string }) => {
                                    useVoiceRoomStore.getState().remove_from_recording(data.feed_id);
                              });

                              socket.on(SocketServerResEvent.UNREAD_MSG_COUNT, (data) => {
                                    useMessagesStore.getState().addUnread(data);
                              });

                              socket.on(SocketServerResEvent.USER_TYPING, (data) => {
                                    if (data.typing) useMessagesStore.getState().add_typing_member(data.feed_id, data.member_id, data.name);
                                    else useMessagesStore.getState().remove_typing_member(data.feed_id, data.member_id);
                              });

                              // Example custom listener (optional)
                              // socket.on("message", (data: any) => {
                              //   console.log("Received message:", data);
                              // });
                        },

                        disconnect: () => {
                              const { socket } = get();
                              if (socket) {
                                    socket.disconnect();
                                    set({ socket: null, isConnected: false });
                                    console.log("🛑 Socket manually disconnected.");
                              }
                        },

                        join_room: (feed_id: string) => {
                              const { socket, isConnected } = get();
                              if (socket && isConnected) {
                                    socket.emit(ScoketClientActionEvent.JOIN_CHAT, { feed_id }, (res: unknown) => {
                                          console.info("Joined chat");
                                          console.log(res);
                                    });
                              } else {
                                    console.warn("⚠️ Socket not connected, cannot emit event.");
                              }
                        },

                        leave_room: (feed_id: string) => {
                              const { socket, isConnected } = get();
                              if (socket && isConnected) {
                                    socket.emit(ScoketClientActionEvent.LEAVE_CHAT, { feed_id }, (res: SocketAck) => {
                                          if (res.ok) {
                                                console.info("Left chat");
                                                console.log(res);
                                          } else {
                                                console.error("Failed to leave room:", res.error);
                                          }
                                    });
                              } else {
                                    console.warn("⚠️ Socket not connected, cannot leave event.");
                              }
                        },

                        send_message: (feed_id, msg, replyTo, attachments) => {
                              const { socket } = get();
                              if (!socket) {
                                    console.warn("⚠️ Socket not connected, cannot emit event.");
                                    toast.error("ws socket not connected");
                                    return;
                              }

                              const tempAttachments = attachments?.map((a) => ({
                                    id: crypto.randomUUID(),
                                    file_url: Asset.get_message_attachment(a.key),
                                    type: a.type,
                              }));

                              const tempParent = replyTo ? { message: replyTo.message, member: { name: replyTo.user, accent_color: replyTo.accent_color } } : null;

                              const id = crypto.randomUUID();

                              const temp_message = {
                                    id,
                                    feed_id,
                                    message: msg,
                                    sender_id: useAuthStore.getState().member?.id ?? crypto.randomUUID(),
                                    reply_to: replyTo?.id ?? crypto.randomUUID(),
                                    parent: tempParent,
                                    attachments: tempAttachments ?? [],
                                    member: {
                                          name: useAuthStore.getState().member?.name ?? "",
                                          profile_key: useAuthStore.getState().member?.profile_key ?? null,
                                          accent_color: useAuthStore.getState().member?.accent_color ?? null,
                                    },
                                    temp: true,
                              };

                              useMessagesStore.getState().add_temp_msg_to_end(temp_message);
                              // send message to sendig state
                              socket.emit(ScoketClientActionEvent.SEND_MESSAGE, { feed_id, message: msg, reply_to: replyTo?.id, attachments }, async (res: SocketAck & MessageResItemOne) => {
                                    console.log("message acknoleged");
                                    console.log(res);

                                    if (res.ok) {
                                          //useMessagesStore.getState().add_messages_to_end(res.message);
                                          useMessagesStore.getState().replace_temp_msg(id, res.message);
                                          // set message to sent state
                                    } else {
                                          console.error(res.error);
                                          useMessagesStore.getState().delete_temp_msg(id);
                                          toast.error(res.error);
                                    }
                              });
                        },

                        lastReadMessage: (feed_id, msg_id) => {
                              const { socket, isConnected } = get();
                              if (timer) clearTimeout(timer);
                              if (socket && isConnected) {
                                    timer = setTimeout(() => {
                                          socket.emit(ScoketClientActionEvent.LAST_READ, { feed_id, msg_id }, (res: SocketAck) => {
                                                if (res.ok) {
                                                      console.log(res);
                                                } else {
                                                      console.error("Failed to leave room:", res.error);
                                                }
                                          });
                                    }, 1000);
                              }
                        },

                        typing_start: (feed_id) => {
                              const { socket, isConnected } = get();
                              if (!useMessagesStore.getState().typing) {
                                    useMessagesStore.getState().setTyping(true);
                                    if (socket && isConnected) socket.emit(ScoketClientActionEvent.TYPING_START, { feed_id });
                              }

                              clearTimeout(typingTimeout);
                              typingTimeout = setTimeout(() => {
                                    useMessagesStore.getState().setTyping(false);
                                    if (socket && isConnected) socket.emit(ScoketClientActionEvent.TYPING_STOP, { feed_id });
                              }, 2000);
                        },

                        typing_stop: (feed_id) => {
                              const { socket, isConnected } = get();
                              if (socket && isConnected) socket.emit(ScoketClientActionEvent.TYPING_STOP, { feed_id });

                              clearTimeout(typingTimeout);
                        },
                  };
            },
            { name: "socket_store" },
      ),
);
