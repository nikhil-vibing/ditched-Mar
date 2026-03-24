import { Outlet } from "react-router";
import { query_client } from "~/lib/query_client";
import { QueryLongFormDetails } from "~/services/queries/long_form";
import { usePlayerStore } from "./$store";
import type { Route } from "./+types";
import { ScrollArea } from "~/components/ui/scroll-area";
import { PlayerNavbar } from "../_components/navbar";
import { useAuthStore } from "~/lib/stores/auth";

export async function clientLoader({ params, request }: Route.ClientLoaderArgs) {
      await useAuthStore.getState().init();

      const lf_sec_res = await query_client.fetchQuery(QueryLongFormDetails(params.feed_id));
      const url = new URL(request.url);

      const sid = url.searchParams.get("sid");
      const cid = url.searchParams.get("cid");

      if (!sid || !cid) {
            throw new Error("sid and cid cant be null invalid page");
      }

      usePlayerStore.getState().setSections(lf_sec_res.sections, sid, cid);

      return null;
}

export default function Layout() {
      return (
            <main className="flex flex-col h-screen w-full bg-background flex-1">
                  <PlayerNavbar />

                  <ScrollArea className="p-2 flex-1 overflow-y-auto w-full">
                        <div className="flex-1 p-2 overflow-auto">
                              <Outlet />
                        </div>
                  </ScrollArea>
            </main>
      );
}
