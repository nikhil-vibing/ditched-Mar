import dayjs from "dayjs";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { uuidToDate } from "~/lib/utils";
import type { MessageItem } from "~/types/service";
import { useChatStore } from "~/lib/stores/chat";
import { User } from "lucide-react";
import { AttachmentPreview } from "./attachment_preview";
import "~/css/app/chat.scss";
import { Icon } from "@iconify/react";
import { Button } from "../ui/button";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { Asset } from "~/lib/assets";
import { useMemo } from "react";
import { useMessagesStore } from "~/pages/app/com/chats/$store";

function Divider() {
      return (
            <div className="flex items-center my-6">
                  <div className="flex-1 h-px opacity-40" />

                  <span className="mx-3 px-3 py-1 text-xs rounded-full">New Messages</span>

                  <div className="flex-1 h-px opacity-40" />
            </div>
      );
}

export function ChatItem({ msg, is_same_sender, is_me }: { msg: MessageItem; is_same_sender: boolean; is_me: boolean }) {
      if (msg.id === "divider") {
            return <Divider />;
      }
      const setReplyTo = useChatStore((s) => s.setReplyTo);
      const jumpToMessage = useMessagesStore((s) => s.jumpToMessage);

      const handleReplyClick = () => {
            setReplyTo({
                  id: msg.id,
                  user: msg.member.name || "Unknown",
                  message: msg.message,
                  accent_color: msg.member.accent_color,
            });
      };

      const avatar_url = useMemo(() => {
            if (!msg.member.profile_key) return null;
            return Asset.get_member_avatar(msg.member.profile_key, msg.sender_id, { ratio: "square", size: "sm", format: "avif" });
      }, [msg.sender_id, msg.member.profile_key]);

      return (
            <li key={msg.id} id={`msg-${msg.id}`} data-is-first={!is_same_sender} className="group relative justify-start mt-2 ps-6">
                  {msg.parent && (
                        <button className="chatreply mb-2 flex cursor-pointer" onClick={() => msg.reply_to && jumpToMessage(msg.reply_to)}>
                              <Icon icon="mdi:arrow-left-top" className="size-4 mr-1" />
                              <span className="chatreply__sub">Replying to</span>
                              <span
                                    className="chatreply__name"
                                    // style={msg.parent.member.accent_color ? { color: msg.parent.member.accent_color } : undefined}
                              >
                                    {msg.parent.member.name || "Unknown"}
                              </span>
                              <span className="chatreply__msg">“{msg.parent.message?.length ? msg.parent.message.slice(0, 80) + (msg.parent.message.length > 80 ? "..." : "") : "No message"}”</span>
                        </button>
                  )}

                  <div className="flex">
                        <Avatar className="chatitem__avatar">
                              <AvatarImage src={avatar_url ?? ""} />
                              <AvatarFallback>
                                    <User className=" text-muted-foreground" />
                              </AvatarFallback>
                        </Avatar>

                        <div className="h-fit ms-4 w-fit">
                              <div className="text-xs font-light mb-2 w-fit">
                                    <span
                                          className="chatitem__name selectable-text "
                                          // style={msg.member.accent_color ? { color: msg.member.accent_color } : undefined}
                                    >
                                          {msg.member.name || "loading..."}
                                    </span>
                                    <span className="chatitem__date">{dayjs(uuidToDate(msg.id)).format("DD/MM/YY, hh:mm A")}</span>
                              </div>

                              {msg.attachments?.length > 0 && (
                                    <PhotoProvider
                                          toolbarRender={() => (
                                                <>
                                                      <div className="absolute top-3 left-3 flex items-center gap-3 text-white rounded-xl px-2 py-1 bg-black/40 backdrop-blur-md">
                                                            <img src={avatar_url ?? ""} className="h-10 w-10 rounded-full object-cover border border-white/30" />

                                                            <div className="flex flex-col leading-tight">
                                                                  <span className="font-semibold text-sm">{msg.member.name || "Unknown"}</span>

                                                                  <span className="text-xs opacity-80">{dayjs(uuidToDate(msg.id)).format("DD/MM/YY, hh:mm A")}</span>
                                                            </div>
                                                      </div>
                                                </>
                                          )}
                                    >
                                          <div className="flex flex-wrap gap-3 mb-1">
                                                {msg.attachments.map((att, i) => {
                                                      const url = att.file_url;

                                                      if (att.type === "image" && url) {
                                                            return (
                                                                  <PhotoView key={att.id || i} src={url}>
                                                                        <img src={url} className="max-h-52 rounded-lg cursor-pointer object-cover" loading="lazy" />
                                                                  </PhotoView>
                                                            );
                                                      }

                                                      return <AttachmentPreview key={i} attachment={att} />;
                                                })}
                                          </div>
                                    </PhotoProvider>
                              )}

                              {msg.message?.length > 0 && (
                                    <div className="w-fit max-w-3xl relative flex items-center">
                                          <p data-is-first={!is_same_sender} data-is-me={is_me} className="chatitem__bubble selectable-text ">
                                                {msg.message}
                                          </p>
                                          {!msg.temp && (
                                                <Button onClick={handleReplyClick} className="transition-all group-hover:visible invisible text-xs p-2 h-fit ms-2 " variant={"ghost"}>
                                                      <Icon icon="fa7-solid:reply" className="size-4 mr-1" /> Reply
                                                </Button>
                                          )}
                                    </div>
                              )}
                        </div>
                  </div>
            </li>
      );
}
