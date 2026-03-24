import { Icon } from "@iconify/react";
import { Button } from "~/components/ui/button";
import { Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "~/lib/stores/auth";
import { QueryLongFormDetails } from "~/services/queries/long_form";
import { ScrollArea } from "~/components/ui/scroll-area";
import type { Route } from "./+types/overview";
import Plyr from "plyr-react";
import "plyr-react/plyr.css";
import EmptyFeed from "~/components/empty_feed";
import { Asset } from "~/lib/assets";
import { IntroVideoPlayer } from "./_components/intro_video_player";
import { Loading } from "~/components/loading";

export async function clientLoader() {
      await useAuthStore.getState().init();
}

function getProgressPct(content: {
      content_type: "video" | "doc";
      meta?: { video_duration_sec?: number };
      lesson_progress: { completedAt?: string | null; last_position_sec?: number | null } | null;
}) {
      const lp = content.lesson_progress;

      if (content.content_type === "video") {
            const duration = Number(content.meta?.video_duration_sec ?? 0);
            if (lp?.completedAt) return 100;
            if (!lp) return 0;

            const last = Number(lp.last_position_sec ?? 0);
            if (duration > 0) {
                  return Math.round((last / duration) * 100);
            }
            return 0;
      }

      // doc
      return lp?.completedAt ? 100 : 0;
}

function findFirstIncomplete(
      sections: Array<{
            id: string;
            contents: Array<{ id: string; lesson_progress: { completedAt?: string | null } | null }>;
      }>,
): { sid?: string; cid?: string } {
      for (const s of sections) {
            for (const c of s.contents) {
                  const done = Boolean(c.lesson_progress?.completedAt);
                  if (!done) {
                        return { sid: s.id, cid: c.id };
                  }
            }
      }

      const firstSection = sections[0];
      const firstContent = firstSection?.contents?.[0];
      return { sid: firstSection?.id, cid: firstContent?.id };
}

export default function Component({ params }: Route.ComponentProps) {
      const navigate = useNavigate();
      const feed_id = params.feed_id;

      const feeds = useAuthStore((s) => s.feeds);
      const feed = feeds.find((f) => f.feed_id === feed_id)!;

      const long_form_query = useQuery(QueryLongFormDetails(feed_id));

      const sections = long_form_query.data?.sections ?? [];

      function goToPlayer() {
            const { sid, cid } = findFirstIncomplete(sections);
            if (!sid || !cid) return;
            const search = new URLSearchParams({ sid, cid });
            navigate(`/app/lf/${feed_id}/player?${search.toString()}`);
      }

      if (long_form_query.isLoading) {
            <Loading text="Loading sections..." />;
      }

      if (long_form_query.isError || !feed) {
            return <EmptyFeed />;
      }

      // MEDIA
      const feedVideo = feed.feed.feed_video;

      const ytId = feedVideo?.yt_video_link;
      const s3Key = feedVideo?.content_s3_key;

      const hasThumb = Boolean(feed.feed.thumbnail_key);

      const feedThumbUrl = hasThumb && feed.feed.thumbnail_key ? Asset.get_feed_thumbnail(feed.feed.thumbnail_key, feed.feed_id, { size: "lg", format: "avif", ratio: "thumbnail" }) : undefined;

      return (
            <ScrollArea className="p-2 flex-1 bg-background overflow-y-auto">
                  <div className="p-4 flex rounded-sm pb-24 pt-12 relative ">
                        {feedThumbUrl && <img className="max-w-7xl blur-3xl right-1/2 translate-x-1/2 w-full absolute z-10 opacity-20 dark:opacity-40" src={feedThumbUrl} alt={feed.feed.title} />}

                        <div className="mx-auto max-w-5xl w-full relative z-20">
                              <div className="w-full outline-none mb-8">
                                    <IntroVideoPlayer feed_id={params.feed_id} />
                              </div>

                              <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-4xl font-semibold">{feed?.feed.title ?? "Feed"}</h2>
                                    <Button variant="default" onClick={goToPlayer}>
                                          <Icon icon="solar:clapperboard-play-broken" />
                                          Continue watching
                                    </Button>
                              </div>

                              <p className="text-sm text-muted-foreground">{feed?.feed.description ?? "No description available."}</p>

                              <div className="mt-8 space-y-8">
                                    {sections.length === 0 && <div className="text-sm text-muted-foreground">No sections available.</div>}

                                    {sections.map((section) => (
                                          <div key={section.id}>
                                                <h2 className="text-xl font-semibold">
                                                      {section.sort_order}. {section.title}
                                                </h2>
                                                {section.description && <p className="text-sm text-muted-foreground mt-1">{section.description}</p>}

                                                <div className="mt-3 space-y-2 grid grid-cols-3 gap-2">
                                                      {section.contents.map((content) => {
                                                            const pct = getProgressPct(content);

                                                            const contentThumbUrl = content.meta?.thumbnail_s3_key
                                                                  ? Asset.get_content_thumbnail(content.meta.thumbnail_s3_key, feed_id, content.id, {
                                                                          ratio: "thumbnail",
                                                                          size: "sm",
                                                                          format: "avif",
                                                                    })
                                                                  : undefined;

                                                            return (
                                                                  <Link
                                                                        key={content.id}
                                                                        className="relative bg-secondary/50 p-3 rounded-sm flex h-30 hover:bg-primary/20 cursor-pointer group hover:scale-105 transition-all"
                                                                        to={{
                                                                              pathname: `/app/lf/${feed_id}/player`,
                                                                              search: `?sid=${section.id}&cid=${content.id}`,
                                                                        }}
                                                                  >
                                                                        {/* Completed tick */}
                                                                        {content.lesson_progress?.completedAt && (
                                                                              <span className="absolute top-2 right-2 inline-flex items-center justify-center rounded-full bg-green-500 text-white w-5 h-5 shadow">
                                                                                    <Icon icon="mdi:check" className="w-3.5 h-3.5" />
                                                                              </span>
                                                                        )}

                                                                        <div className="h-full flex-5/12">
                                                                              {contentThumbUrl ? (
                                                                                    <img src={contentThumbUrl} className="h-full w-full object-cover rounded-sm" alt={content.title} />
                                                                              ) : (
                                                                                    <div className="grid place-items-center h-full bg-primary/20 rounded-sm">
                                                                                          <Icon
                                                                                                icon={content.content_type === "video" ? "mynaui:play-square" : "mynaui:file-text"}
                                                                                                height={48}
                                                                                                width={48}
                                                                                                className="text-primary"
                                                                                          />
                                                                                    </div>
                                                                              )}
                                                                        </div>

                                                                        <div className="flex items-start flex-col ps-3 pb-4 group-hover:text-primary flex-8/12">
                                                                              <div className="text-sm">{content.title}</div>
                                                                              <p className="text-xs mt-1 max-h-12 overflow-clip text-muted-foreground group-hover:text-primary/50 text-clip">
                                                                                    {content.description}
                                                                              </p>
                                                                        </div>

                                                                        {/* progress bar */}
                                                                        <div className="absolute left-0 right-0 bottom-0 h-1 bg-white/15 overflow-hidden rounded-b-sm">
                                                                              <div className="h-full bg-red-500" style={{ width: `${pct}%` }} />
                                                                        </div>
                                                                  </Link>
                                                            );
                                                      })}
                                                </div>
                                          </div>
                                    ))}
                              </div>
                        </div>
                  </div>
            </ScrollArea>
      );
}
