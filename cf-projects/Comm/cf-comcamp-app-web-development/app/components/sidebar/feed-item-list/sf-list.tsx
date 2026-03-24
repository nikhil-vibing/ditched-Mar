import { Icon } from "@iconify/react";
import { NavLink } from "react-router";
import { useAuthStore } from "~/lib/stores/auth";
import { EnumFeedType } from "~/types/service";
import { cn } from "~/lib/utils";

export function SfFeedItemList() {
      const getFeedByType = useAuthStore((s) => s.getFeedByType);

      return (
            <div className=" w-full px-4">
                  <div className="pt-4">
                        <h2 className="text-foreground">Feeds</h2>
                  </div>

                  <div className="mt-4 flex flex-col gap-1  pb-4">
                        <NavLink
                              to={`app/sf/upload-reel`}
                              className={({ isActive }) =>
                                    cn(
                                          "flex items-center gap-2 px-3  py-1 rounded-md font-medium transition-colors duration-200",
                                          "hover:bg-accent hover:text-accent-foreground",
                                          isActive ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground",
                                    )
                              }
                        >
                              <Icon icon="solar:upload-bold" height={18} width={18} className="opacity-90" />
                              <span className="truncate">Upload</span>
                        </NavLink>
                        <hr />
                        {getFeedByType(EnumFeedType.SHORT).feeds.map((fd) => (
                              <NavLink
                                    key={fd.feed_id}
                                    to={`app/sf/${fd.feed_id}`}
                                    className={({ isActive }) =>
                                          cn(
                                                "flex items-center gap-2 px-3  py-1 rounded-md font-medium transition-colors duration-200",
                                                "hover:bg-accent hover:text-accent-foreground",
                                                isActive ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground",
                                          )
                                    }
                              >
                                    <Icon icon="simple-icons:youtubeshorts" height={18} width={18} className="opacity-90" />
                                    <span className="truncate">{fd.feed.title}</span>
                              </NavLink>
                        ))}
                  </div>
            </div>
      );
}
