import { useIntersectionObserver } from "@uidotdev/usehooks";
import { useDebounce } from "@uidotdev/usehooks";
import { useEffect } from "react";
import ChatTimelineSkeleton from "~/components/chat/chat_item_loader";
import { useMessagesStore } from "./../$store";

export function BeforeMessagesLoader() {
      const has_before_messages = useMessagesStore((s) => s.has_before);
      const is_loading = useMessagesStore((s) => s.is_loading_before);
      const is_initial_loading = useMessagesStore((s) => s.is_loading);
      const load_old_messages = useMessagesStore((s) => s.load_before);
      const messages = useMessagesStore((s) => s.messages);

      const [ref, entry] = useIntersectionObserver({
            threshold: 0,
            root: null,
            rootMargin: "100px",
      });

      const debounced_entry = useDebounce(entry?.isIntersecting, 100);

      useEffect(() => {
            if (is_loading || is_initial_loading || messages.length === 0) console.info("allready loading old messages");
            if (debounced_entry) {
                  console.info("intersecting -- load old messages");
                  load_old_messages();
            }
      }, [debounced_entry]);

      if (!has_before_messages || is_initial_loading) {
            return <li className="hidden">no data</li>;
      }

      return <li ref={ref}>{is_loading ? <ChatTimelineSkeleton /> : <div className="h-1" />}</li>;
}
