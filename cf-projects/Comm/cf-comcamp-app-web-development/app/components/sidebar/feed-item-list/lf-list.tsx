import { NavLink, useLocation } from "react-router";
import { cn } from "~/lib/utils";
import { useAuthStore } from "~/lib/stores/auth";
import { EnumFeedType } from "~/types/service";
import { ScrollArea } from "~/components/ui/scroll-area";
import { Asset } from "~/lib/assets";

export function LfFeedItemList() {
      const feeds = useAuthStore((s) => s.feeds);
      const longFeeds = feeds.filter((fd) => fd.feed.feed_type === EnumFeedType.LONG);
      const location = useLocation();

      return (
            <div className="w-full flex flex-col pr-1">
                  <ScrollArea className="overflow-y-auto">
                        <div className="pt-4 px-2 space-y-3 flex flex-col">
                              {longFeeds.length ? (
                                    longFeeds.map((feed) => {
                                          const active = location.pathname.startsWith(`/app/lf/${feed.feed_id}/`);

                                          const thumb = feed.feed.thumbnail_key ? Asset.get_feed_thumbnail(feed.feed.thumbnail_key, feed.feed_id, { ratio: "thumbnail", size: "lg" }) : null;

                                          return (
                                                <NavLink
                                                      key={feed.feed_id}
                                                      to={`/app/lf/${feed.feed_id}/overview`}
                                                      className={cn("p-3 max-w-52 w-full mx-auto bg-secondary/50 rounded-sm block border border-dashed transition-colors border-transparent", {
                                                            "border-primary active": active,
                                                      })}
                                                      viewTransition
                                                >
                                                      <img className="w-full aspect-video object-cover rounded-sm" src={thumb ?? ""} alt={feed.feed.title} />
                                                      <h4 className="mt-2">{feed.feed.title}</h4>
                                                      <p className="truncate text-xs text-muted-foreground">{feed.feed.description}</p>
                                                </NavLink>
                                          );
                                    })
                              ) : (
                                    <span className="text-sm text-muted-foreground text-center">No feeds</span>
                              )}
                        </div>
                  </ScrollArea>
            </div>
      );
}
