//
// const messages = useMemo(() => {
//       console.log("rendering chat items");
//       const tem_msgs: ReactNode[] = [];
//
//       let last_sender = "";
//
//       const old_messages = last_messages.data?.data.messages;
//       if (old_messages) {
//       }
//
//       new_messages.forEach((msg) => {
//             const is_same_sender = last_sender == msg.sender_id;
//
//             tem_msgs.push(<ChatItem is_same_sender={is_same_sender} msg={msg} />);
//
//             last_sender = msg.sender_id;
//       });
//
//       pending_messages.forEach((msg) => {
//             tem_msgs.push(
//                   <li key={msg.message} className="p-2  flex justify-start gap-3 opacity-50">
//                         <Avatar>
//                               <AvatarImage src="https://github.com/shadcn.png" />
//                               <AvatarFallback>CN</AvatarFallback>
//                         </Avatar>
//                         <div>
//                               <div className="text-xs font-light">
//                                     <span>sending...</span>
//                                     <span className="inline-block ml-3 opacity-50">{dayjs(new Date()).format("DD/MM/YY, hh:mm A")}</span>
//                               </div>
//                               <p className="text-sm pt-8 block">{msg.message}</p>
//                         </div>
//                   </li>,
//             );
//       });
//
//       return tem_msgs;
// }, [new_messages.length, pending_messages.length, last_messages.data?.data.messages.length, member_cache_size]);

import { useMemo, type ReactNode } from "react";
import { useMessagesStore } from "../$store";
import { ChatItem } from "~/components/chat/chat_item";
import { useAuthStore } from "~/lib/stores/auth";
import ChatTimelineSkeleton from "~/components/chat/chat_item_loader";

export function Chats() {
      const messages = useMessagesStore((s) => s.messages);
      const messages_is_loading = useMessagesStore((s) => s.is_loading);
      const my_id = useAuthStore((s) => s.member!.id);

      const messeges_view = useMemo(() => {
            if (messages.length == 0) {
                  return (
                        <div className="h-[80vh] flex items-center justify-center">
                              <div className="flex flex-col items-center gap-3 text-center opacity-80">
                                    <p className="text-lg font-semibold">No messages yet</p>
                                    <p className="text-sm max-w-xs">Start the conversation by sending the first message. Don’t be shy 👀</p>
                              </div>
                        </div>
                  );
            }
            const tem_msgs: ReactNode[] = [];

            let last_sender = "";
            for (const msg of messages) {
                  const is_same_sender = last_sender == msg.sender_id;
                  tem_msgs.push(<ChatItem key={msg.id} is_same_sender={is_same_sender} msg={msg} is_me={msg.sender_id == my_id} />);

                  last_sender = msg.sender_id;
            }
            return tem_msgs;
      }, [messages]);

      if (messages_is_loading) return <ChatTimelineSkeleton />;

      return messeges_view;
}
