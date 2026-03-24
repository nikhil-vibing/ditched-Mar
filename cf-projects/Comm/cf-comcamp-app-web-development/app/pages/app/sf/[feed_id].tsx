import { useState, useEffect, useRef } from "react";
import VideoPlayer from "./_components/vide-player";
import { useQuery } from "@tanstack/react-query";
import { QueryShort } from "~/services/queries/shorts_content";
import type { Route } from "./+types/[feed_id]";
import { query_client } from "~/lib/query_client";
import EmptyFeed from "~/components/empty_feed";
import { ChevronDown, ChevronUp, VideoOff } from "lucide-react";
import { ScrollArea } from "~/components/ui/scroll-area";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
      try {
            const shorts = await query_client.fetchQuery(QueryShort({ feed_id: params.feed_id }));
            return { videos: shorts.shorts };
      } catch (e) {
            console.log(e);
            return { videos: [], invalid: true };
      }
}

export default function Component({ params, loaderData }: Route.ComponentProps) {
      const videos = loaderData.videos;
      const [activeId, setActiveId] = useState<string | null>(videos[0]?.id);
      const containerRef = useRef<HTMLDivElement>(null);

      const scrollToIndex = (direction: "up" | "down") => {
            if (!containerRef.current) return;
            const currentIndex = videos.findIndex((v) => v.id === activeId);
            const nextIndex = direction === "down" ? currentIndex + 1 : currentIndex - 1;

            if (nextIndex >= 0 && nextIndex < videos.length) {
                  containerRef.current.scrollTo({
                        top: nextIndex * containerRef.current.clientHeight,
                        behavior: "smooth",
                  });
            }
      };

      useEffect(() => {
            const observer = new IntersectionObserver(
                  (entries) => {
                        entries.forEach((entry) => {
                              if (entry.isIntersecting) {
                                    setActiveId(entry.target.getAttribute("data-id"));
                              }
                        });
                  },
                  { threshold: 0.6 },
            );

            const elements = document.querySelectorAll(".reel-step");
            elements.forEach((el) => observer.observe(el));
            return () => observer.disconnect();
      }, [videos]);

      if (loaderData.invalid) {
            return <EmptyFeed />;
      }
      if (!videos.length) {
            return (
                  <div className="flex flex-col items-center justify-center h-screen w-full bg-background text-center px-6">
                        <div className="relative mb-6">
                              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                              <div className="relative p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
                                    <VideoOff size={40} className="text-muted-foreground/40" />
                              </div>
                        </div>

                        <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Feed is empty</h3>

                        <p className="mt-2 text-muted-foreground max-w-[280px] leading-relaxed">We couldn't find any shorts for this category. Check back later or explore other feeds.</p>
                  </div>
            );
      }

      return (
            <div className="relative h-screen w-full overflow-hidden bg-background scrollbar-hide">
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
                        <button
                              onClick={() => scrollToIndex("up")}
                              className="p-3 bg-secondary hover:bg-secondary/20 backdrop-blur-md rounded-full text-muted-foreground border border-border transition-all active:scale-90"
                        >
                              <ChevronUp size={24} />
                        </button>

                        <button
                              onClick={() => scrollToIndex("down")}
                              className="p-3 bg-secondary hover:bg-secondary/20 backdrop-blur-md rounded-full text-muted-foreground border border-border transition-all active:scale-90"
                        >
                              <ChevronDown size={24} />
                        </button>
                  </div>

                  <div ref={containerRef} className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
                        {videos.map((video) => (
                              <div key={video.id} data-id={video.id} className="reel-step h-screen w-full snap-start flex items-center justify-center">
                                    <VideoPlayer url={video.video_url} isActive={activeId === video.id} title={video.title} />
                              </div>
                        ))}
                  </div>
            </div>
      );
}
