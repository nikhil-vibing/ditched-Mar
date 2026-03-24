import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { scroll_to_bottom_Of_chat_container, scroll_to_msg_by_msg_id } from "~/lib/chat_scroll";
import { query_client } from "~/lib/query_client";
import { useAuthStore } from "~/lib/stores/auth";
import { useSocketStore } from "~/lib/stores/socket_io";
import { QueryLastChats } from "~/services/queries/feeds";
import { QueryMessages } from "~/services/queries/messages";
import type { MessageItem } from "~/types/service";

type TypingUser = {
      member_id: string;
      name: string;
};

type ChatState = {
      unreadCount: number;
      mentionCount: number;
      last_read_id: string;
      typing: Map<string, TypingUser>;
};

type MessagesStoreData = {
      feed: string;
      messages: MessageItem[];
      buffer: MessageItem[];

      has_after: boolean;
      has_before: boolean;
      is_loading_before: boolean;
      is_loading_after: boolean;
      is_loading: boolean;
      chats: Record<string, ChatState>;
      autoScroll: boolean;
      mode: "read" | "live";
      typing: boolean;
};

type MessagesStoreActions = {
      set_feed: (feed_id: string) => void;
      load_before: () => void; // scroll up
      load_after: () => void;
      // load_after: (msg_id: string) => void; // scroll down
      init: (feed_id: string) => Promise<void>; // on page load
      // jump_to: (msg_id: string) => void; // on click mention or search for message
      add_messages_to_end: (messages: MessageItem | MessageItem[]) => void;
      add_temp_msg_to_end: (message: MessageItem) => void;
      replace_temp_msg: (id: string, message: MessageItem) => void;
      delete_temp_msg: (id: string) => void;
      onMessage: (feed_id: string, mention: boolean) => void;
      clearUnread: (feed_id: string) => void;
      addUnread: (unreads: { feed_id: string; unread_count: number; mention_count: number; last_read_id: string }[]) => void;
      setAutoScroll: (v: boolean) => void;
      jumpToMessage: (message_id: string) => void;
      setTyping: (v: boolean) => void;
      add_typing_member: (feed_id: string, member_id: string, name: string) => void;
      remove_typing_member: (feed_id: string, member_id: string) => void;
};

export const useMessagesStore = create<MessagesStoreData & MessagesStoreActions>()(
      devtools(
            (set, get, initail) => {
                  return {
                        messages: [],
                        buffer: [],
                        current_feed: "",

                        has_after: true,
                        has_before: true,
                        is_loading_before: false,
                        is_loading_after: false,
                        is_loading: false,
                        chats: {},
                        autoScroll: false,
                        mode: "live",
                        typing: false,

                        set_feed: (feed_id) => set({ feed: feed_id }),

                        init: async (feed_id) => {
                              set({ ...initail.getInitialState(), is_loading: true, feed: feed_id, chats: get().chats });
                              try {
                                    const chat = get().chats[feed_id];
                                    const unreadCount = chat?.unreadCount ?? 0;
                                    const lastReadId = chat?.last_read_id ?? null;

                                    let messages: any[] = [];
                                    let mode: "read" | "live" = "live";

                                    if (unreadCount > 40 && lastReadId) {
                                          const res = await query_client.fetchQuery(QueryMessages({ feed_id, msg_id: lastReadId, type: "around" }));
                                          messages = res.messages;
                                          mode = "read";
                                    } else {
                                          const res = await query_client.fetchQuery(QueryLastChats(feed_id));
                                          messages = res.data.messages.reverse();
                                          mode = "live";
                                    }

                                    if (lastReadId) {
                                          const index = messages.findIndex((m) => m.id === lastReadId);
                                          if (index !== -1 && index !== messages.length - 1) {
                                                messages = [...messages.slice(0, index + 1), { id: "divider" }, ...messages.slice(index + 1)];
                                          }
                                    }

                                    set({ messages, mode });
                              } catch (e) {
                                    console.error(e);
                              } finally {
                                    set({ is_loading: false });
                                    if (get().chats[feed_id]?.last_read_id) {
                                          setTimeout(() => {
                                                scroll_to_msg_by_msg_id(get().chats[feed_id]?.last_read_id, "instant", "center");
                                          }, 2000);
                                    } else {
                                          setTimeout(() => {
                                                scroll_to_bottom_Of_chat_container(false);
                                          }, 2000);
                                    }
                              }
                        },

                        load_before: async () => {
                              set({ is_loading_before: true });
                              try {
                                    const messageRes = await query_client.fetchQuery(QueryMessages({ feed_id: get().feed, msg_id: get().messages[0]?.id, type: "before" }));
                                    const messages = messageRes.messages;

                                    if (messages.length == 0) return set({ has_before: false });

                                    messages.reverse();
                                    set((s) => ({ messages: [...messages, ...s.messages] }));

                                    // todo find sender id and from last load the focuse msg from it
                                    // so when loaded a full messages gets at focuse
                                    setTimeout(() => {
                                          if (!messages.length) return;
                                          scroll_to_msg_by_msg_id(messageRes.messages[messageRes.messages.length - 1].id, "instant", "start");
                                    }, 1000);
                              } catch (e) {
                                    console.error(e);
                                    set({ has_before: false });
                              } finally {
                                    set({ is_loading_before: false });
                              }
                        },

                        load_after: async () => {
                              set({ is_loading_after: true });
                              try {
                                    const msgs = get().messages;
                                    const messageRes = await query_client.fetchQuery(QueryMessages({ feed_id: get().feed, msg_id: msgs[msgs.length - 1]?.id, type: "after" }));
                                    const messages = messageRes.messages;

                                    if (messages.length == 0) return set({ has_after: false, mode: "live" });

                                    const buffer = get().buffer;
                                    const ids = new Set(messages.map((m) => m.id));
                                    const overlap = buffer.some((b) => ids.has(b.id));

                                    if (overlap) {
                                          const map = new Map();

                                          for (const m of messages) map.set(m.id, m);
                                          for (const m of buffer) map.set(m.id, m);

                                          const merged = Array.from(map.values()).sort((a, b) => a.id.localeCompare(b.id));

                                          set((s) => ({ messages: [...s.messages, ...merged], mode: "live", buffer: [] }));
                                    } else {
                                          set((s) => ({ messages: [...s.messages, ...messages] }));
                                    }

                                    // todo find sender id and from last load the focuse msg from it
                                    // so when loaded a full messages gets at focuse
                                    setTimeout(() => {
                                          console.log("load");
                                          scroll_to_msg_by_msg_id(messageRes.messages[0].id, "instant", "end");
                                    }, 1000);
                              } catch (e) {
                                    console.error(e);
                                    set({ has_after: false });
                              } finally {
                                    set({ is_loading_after: false });
                              }
                        },

                        add_messages_to_end: (new_messages) => {
                              console.log({ new_messages });
                              if (Array.isArray(new_messages)) {
                                    set((s) => ({ messages: [...s.messages, ...new_messages] }));
                              } else {
                                    if (get().mode === "live") set((s) => ({ messages: [...s.messages, new_messages] }));
                                    else set((s) => ({ buffer: [...s.buffer, new_messages] }));
                              }

                              // make this conditonal
                              if (get().autoScroll) {
                                    setTimeout(() => {
                                          scroll_to_bottom_Of_chat_container();
                                    }, 100);
                              } else {
                                    get().onMessage(get().feed, Array.isArray(new_messages) ? false : new_messages.parent?.member.id === useAuthStore.getState().member?.id);
                              }
                        },

                        add_temp_msg_to_end: (message) => {
                              if (get().mode === "live") set((s) => ({ messages: [...s.messages, message] }));
                              else set((s) => ({ buffer: [...s.buffer, message] }));

                              if (get().mode === "live") {
                                    setTimeout(() => {
                                          scroll_to_bottom_Of_chat_container();
                                    }, 100);
                              }
                        },

                        replace_temp_msg: (id, message) => {
                              set((s) => ({ messages: s.messages.map((m) => (m.id === id ? message : m)), buffer: s.buffer.map((m) => (m.id === id ? message : m)) }));
                        },
                        delete_temp_msg: (id) => set((s) => ({ messages: s.messages.filter((m) => m.id !== id), buffer: s.buffer.filter((m) => m.id !== id) })),
                        onMessage: (feed_id, mention) =>
                              set((state) => {
                                    const chat = state.chats[feed_id] ?? {
                                          unreadCount: 0,
                                          mentionCount: 0,
                                          last_read_id: "",
                                          typing: new Map<string, TypingUser>(),
                                    };

                                    return {
                                          chats: {
                                                ...state.chats,
                                                [feed_id]: {
                                                      ...chat,
                                                      unreadCount: chat.unreadCount + 1,
                                                      mentionCount: mention ? chat.mentionCount + 1 : chat.mentionCount,
                                                },
                                          },
                                    };
                              }),

                        clearUnread: (feed_id) =>
                              set((state) => {
                                    const chat = state.chats[feed_id];
                                    if (!chat) return { chats: { ...state.chats } };

                                    return {
                                          chats: {
                                                ...state.chats,
                                                [feed_id]: {
                                                      ...chat,
                                                      last_read_id: get().messages[get().messages.length - 1].id,
                                                      unreadCount: 0,
                                                      mentionCount: 0,
                                                },
                                          },
                                    };
                              }),

                        addUnread: (unreads) => {
                              set((state) => {
                                    const updatedChats = { ...state.chats };

                                    for (const u of unreads) {
                                          const chat = updatedChats[u.feed_id] ?? { unreadCount: 0, mentionCount: 0, last_read_id: "", typing: new Map<string, TypingUser>() };

                                          updatedChats[u.feed_id] = {
                                                ...chat,
                                                unreadCount: u.unread_count,
                                                mentionCount: u.mention_count,
                                                last_read_id: u.last_read_id,
                                          };
                                    }

                                    return { chats: updatedChats };
                              });
                        },

                        setAutoScroll: (v) => {
                              set({ autoScroll: v });
                              const messages_length = get().messages.length;

                              if (messages_length == 0) {
                                    return;
                              }

                              if (v) {
                                    const feed_id = get().feed;
                                    get().clearUnread(feed_id);
                                    const messages = get().messages;
                                    useSocketStore.getState().lastReadMessage(feed_id, messages[messages.length - 1].id);
                              }
                        },

                        jumpToMessage: async (msg_id) => {
                              // TODO: add highight
                              const msg = get().messages.find((m) => m.id === msg_id);

                              if (msg) {
                                    scroll_to_msg_by_msg_id(msg_id, "smooth", "center", true);
                                    return;
                              }
                              try {
                                    set({ is_loading: true });
                                    const feed_id = get().feed;
                                    const res = await query_client.fetchQuery(QueryMessages({ feed_id, msg_id, type: "around" }));
                                    set({ messages: res.messages, mode: "read" });

                                    setTimeout(() => {
                                          scroll_to_msg_by_msg_id(msg_id, "smooth", "center", true);
                                    }, 1000);
                              } catch (e) {
                                    console.error(e);
                              } finally {
                                    set({ is_loading: false });
                              }
                        },

                        setTyping: (v) => set({ typing: v }),

                        add_typing_member: (feed_id, member_id, name) => {
                              set((state) => {
                                    const chat = state.chats[feed_id] ?? {
                                          unreadCount: 0,
                                          mentionCount: 0,
                                          typing: new Map<string, TypingUser>(),
                                    };

                                    const newTyping = new Map(chat.typing);
                                    newTyping.set(member_id, { member_id, name });

                                    return {
                                          chats: {
                                                ...state.chats,
                                                [feed_id]: {
                                                      ...chat,
                                                      typing: newTyping,
                                                },
                                          },
                                    };
                              });
                        },

                        remove_typing_member: (feed_id, member_id) => {
                              set((state) => {
                                    const chat = state.chats[feed_id];
                                    if (!chat) return state;

                                    const newTyping = new Map(chat.typing);
                                    newTyping.delete(member_id);

                                    return {
                                          chats: {
                                                ...state.chats,
                                                [feed_id]: {
                                                      ...chat,
                                                      typing: newTyping,
                                                },
                                          },
                                    };
                              });
                        },
                  };
            },
            { name: "messages_store" },
      ),
);
