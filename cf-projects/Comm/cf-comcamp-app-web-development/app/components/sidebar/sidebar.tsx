import { Icon } from "@iconify/react";
import { NavLink, useLocation } from "react-router";
import { cn } from "~/lib/utils";
import { useEffect, useMemo, useRef, useState } from "react";
import { SfFeedItemList } from "./feed-item-list/sf-list";
import { LfFeedItemList } from "./feed-item-list/lf-list";
import { ComFeedItemList } from "./feed-item-list/com-list";
import { useAuthStore } from "~/lib/stores/auth";
import { EnumFeedType } from "~/types/service";
import { applyTheme } from "~/lib/theme";
import { Sun, Moon } from "lucide-react";
import VoiceControls from "./voice-controls";
import { Asset } from "~/lib/assets";
import { EnumVoiceControleMode, useVoiceControleStore } from "~/lib/stores/voice-sidebar";
import { Profile } from "../vc/media-controles/profile";

type paths = "com" | "sf" | "lf";
const MAX_WIDTH = 380;
const MIN_WIDTH = 300;

export function SideBar() {
      const [theme, setTheme] = useState("");

      const location = useLocation();
      const { feeds } = useAuthStore.getState().getFeedByType(EnumFeedType.LONG);
      const settings = useAuthStore((s) => s.settings);
      const firstShortFeedId = useAuthStore.getState().getFeedByType(EnumFeedType.SHORT).feeds[0]?.feed_id;
      const firstComFeedId = useAuthStore.getState().getFeedByType(EnumFeedType.CHAT).feeds[0]?.feed_id;
      const firstVoiceFeedId = useAuthStore.getState().getFeedByType(EnumFeedType.VOICE).feeds[0]?.feed_id;
      const targetFeedId = feeds[0]?.feed_id;
      const voice_controle_mode = useVoiceControleStore((s) => s.mode);
      const custum_app_feeds = useAuthStore.getState().getFeedByType(EnumFeedType.CUSTOM_APP).feeds;

      const tab_type = useMemo(() => location.pathname.split("/")[2] as paths, [location]);

      const brandIconUrl = settings?.icon_key ? Asset.get_brand_icon(settings.platform_id, settings.icon_key) : null;

      useEffect(() => {
            let temp = localStorage.getItem("theme");
            if (!temp) temp = "dark";
            setTheme(temp);
      }, []);

      function handleUpdateTheme(new_theme: "dark" | "light") {
            setTheme(new_theme);
            applyTheme(new_theme);
      }

      const sidebarRef = useRef<HTMLDivElement | null>(null);
      const isDragging = useRef(false);

      const onMouseDown = () => {
            isDragging.current = true;
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
      };

      const onMouseMove = (e: MouseEvent) => {
            if (!isDragging.current) return;
            let newWidth = e.clientX;

            // clamp
            newWidth = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, newWidth));

            // apply to CSS variable
            sidebarRef?.current?.style?.setProperty("--width", `${newWidth}px`);
      };

      const onMouseUp = () => {
            isDragging.current = false;
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
      };

      return (
            <div
                  className={`flex flex-col h-screen overflow-hidden bg-background _bg-linear-to-tr from-red-950 to-zinc-950 backdrop-blur-lg border sidebar relative ${["com", "lf", "sf"].includes(tab_type) ? "w-full" : "w-fit"}`}
                  ref={sidebarRef}
                  style={{
                        ["--width" as any]: `${MIN_WIDTH}px`,
                        maxWidth: `var(--width)`,
                  }}
            >
                  <div className="flex flex-1">
                        <div className="border-r px-4 py-4 flex flex-col gap-4 ">
                              <NavLink
                                    to={"/app"}
                                    className={({ isActive }) =>
                                          cn("g-secondary w-fit h-fit mx-auto rounded-xl border-2 border-secondary", {
                                                "border-primary": isActive,
                                          })
                                    }
                                    end
                              >
                                    <img src={brandIconUrl ?? undefined} alt="Brand" height={64} width={64} className="object-cover size-10 rounded-xl" />
                              </NavLink>

                              <hr />

                              <NavLink
                                    to={`/app/lf/${targetFeedId}/overview`}
                                    className={() =>
                                          cn("bg-secondary p-2 rounded-xl mx-auto", {
                                                "bg-primary": tab_type == "lf",
                                          })
                                    }
                              >
                                    <Icon icon="solar:clapperboard-play-broken" width="34" height="34" className="viggle icon-transform-ready" />
                              </NavLink>

                              <NavLink
                                    to={`/app/sf/${firstShortFeedId}`}
                                    className={() =>
                                          cn("bg-secondary p-2 rounded-xl mx-auto viggle", {
                                                "bg-primary": tab_type == "sf",
                                          })
                                    }
                              >
                                    <Icon icon="simple-icons:youtubeshorts" width="34" height="34" />
                              </NavLink>

                              <NavLink
                                    to={firstComFeedId ? `/app/com/chat/${firstComFeedId}` : `/app/com/voice/${firstVoiceFeedId}`}
                                    className={() =>
                                          cn("bg-secondary p-2 rounded-xl mx-auto viggle", {
                                                "bg-primary": tab_type == "com",
                                          })
                                    }
                              >
                                    <Icon icon="solar:users-group-two-rounded-bold-duotone" width="34" height="34" />
                              </NavLink>
                              {custum_app_feeds.map((fd) => {
                                    const icon_url = fd.feed.custom_app_data?.icon_key
                                          ? Asset.get_custom_app_icon(fd.feed.custom_app_data?.icon_key, fd.feed_id, { ratio: "square", size: "sm" })
                                          : null;
                                    return (
                                          <NavLink
                                                key={fd.feed_id}
                                                to={`/app/custom_app/${fd.feed_id}`}
                                                className={({ isActive }) =>
                                                      cn("g-secondary w-fit h-fit mx-auto rounded-xl border-2 border-secondary viggle", {
                                                            "border-primary": isActive,
                                                      })
                                                }
                                                end
                                          >
                                                <img src={icon_url ?? undefined} alt="App" height={64} width={64} className="object-cover size-10 rounded-xl" />
                                          </NavLink>
                                    );
                              })}

                              <div className="mt-auto flex flex-col items-center gap-2">
                                    {voice_controle_mode == EnumVoiceControleMode.modern && <Profile />}
                                    {/* Theme Toggle */}
                                    <button
                                          onClick={() => handleUpdateTheme(theme === "dark" ? "light" : "dark")}
                                          className="p-2 rounded-xl mx-auto border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
                                          aria-label="Toggle theme"
                                          title={theme === "dark" ? "Switch to light" : "Switch to dark"}
                                    >
                                          {theme === "dark" ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-500" />}
                                    </button>
                              </div>
                        </div>
                        {tab_type == "sf" && <SfFeedItemList />}
                        {tab_type == "lf" && <LfFeedItemList />}
                        {tab_type == "com" && <ComFeedItemList />}
                  </div>

                  {voice_controle_mode == EnumVoiceControleMode.classic && (
                        <div className="p-2 w-full">
                              <VoiceControls />
                        </div>
                  )}

                  <div className="resize-handle hover:bg-primary/10 w-2 h-screen absolute right-0 cursor-ew-resize" onMouseDown={onMouseDown} />
            </div>
      );
}
