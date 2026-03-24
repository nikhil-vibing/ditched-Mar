export function scroll_to_bottom_Of_chat_container(smooth = true) {
      // debugger;
      let chat_container = document.getElementById("chat_container");
      console.log(chat_container);
      const viewport = chat_container?.querySelector("[data-radix-scroll-area-viewport]");

      if (viewport) {
            viewport.scrollTo({
                  top: viewport.scrollHeight,
                  behavior: smooth ? "smooth" : "instant",
            });
      }
}

export function scroll_to_msg_by_msg_id(msg_id: string, behavior: ScrollBehavior, block: ScrollLogicalPosition, highlight = false) {
      // debugger;
      const el_id = `msg-${msg_id}`;
      const el = document.getElementById(el_id);
      if (!el) {
            console.log("no element was found in dom with id::", el_id);
            return;
      }
      el.scrollIntoView({
            behavior,
            block,
      });

      if (highlight) {
            el.classList.add("highlight");

            setTimeout(() => {
                  el.classList.remove("highlight");
            }, 2000);
      }
}
