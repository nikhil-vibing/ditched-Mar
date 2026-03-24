import { useEffect } from "react";
import { Outlet } from "react-router";
import { useSocketStore } from "~/lib/stores/socket_io";
import { useMessagesStore } from "./$store";

export async function clientLoader() {}

export default function Layout() {
      const leave_room = useSocketStore((s) => s.leave_room);
      const feed_id = useMessagesStore((s) => s.feed);
      useEffect(() => {
            return () => {
                  console.log("called");
                  if (feed_id) leave_room(feed_id);
            };
      }, [feed_id]);
      return (
            <main className="flex w-full">
                  <Outlet />
            </main>
      );
}
