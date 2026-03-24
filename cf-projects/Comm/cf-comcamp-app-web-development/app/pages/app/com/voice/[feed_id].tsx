import { useAuthStore } from "~/lib/stores/auth";
import { useLivekitStore } from "~/lib/stores/livekit";
import { GridLayout } from "./_components/grid-layout";
import type { Route } from "./+types/[feed_id]";
import { JoinRoomScreen } from "./_components/join-room-screen";
import { useVoiceRoomStore } from "~/lib/stores/voice_rooms";
import { Loading } from "~/components/loading";
import EmptyFeed from "~/components/empty_feed";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
      await useAuthStore.getState().init();

      const feeds = useAuthStore.getState().feeds;
      const thisFeed = feeds.find((fd) => fd.feed_id == params.feed_id);

      if (!thisFeed) {
            return { invalid: true };
      }

      return { feed: thisFeed };
}

export default function Component({ params, loaderData }: Route.ComponentProps) {
      const room = useLivekitStore((s) => s.room);
      const is_loading = useVoiceRoomStore((s) => s.is_loading);

      if (loaderData.invalid) {
            return <EmptyFeed />;
      }

      if (is_loading) {
            return <Loading text="Connecting..." />;
      }

      if (room?.name != `v:${params.feed_id}`) {
            return <JoinRoomScreen feed_id={params.feed_id} />;
      }

      return <GridLayout />;
}
