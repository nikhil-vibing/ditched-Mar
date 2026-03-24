import { useIntersectionObserver } from "@uidotdev/usehooks";
import { useDebounce } from "@uidotdev/usehooks";
import { useEffect } from "react";
import ChatTimelineSkeleton from "~/components/chat/chat_item_loader";
import { useMessagesStore } from "./../$store";

export function AfterMessagesLoader() {
      const has_after_messages = useMessagesStore((s) => s.has_after);
      const is_loading = useMessagesStore((s) => s.is_loading_after);
      const is_initial_loading = useMessagesStore((s) => s.is_loading);
      const load_old_messages = useMessagesStore((s) => s.load_after);

      const [ref, entry] = useIntersectionObserver({
            threshold: 0,
            root: null,
            rootMargin: "0px 0px 120px 0px",
      });

      const debounced_entry = useDebounce(entry?.isIntersecting, 100);

      useEffect(() => {
            if (is_loading || is_initial_loading) console.info("allready loading old messages");
            if (debounced_entry) {
                  console.info("intersecting -- load old messages");
                  load_old_messages();
            }
      }, [debounced_entry]);

      if (!has_after_messages || is_initial_loading) {
            return <li className="hidden">no data</li>;
      }

      return (
            <li ref={ref}>
                  <ChatTimelineSkeleton />
            </li>
      );
}
