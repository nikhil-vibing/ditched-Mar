import "@livekit/components-styles";
import { useMemo } from "react";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "~/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { useAuthStore } from "~/lib/stores/auth";
import { EnumFeedType } from "~/types/service";
import { Asset } from "~/lib/assets";
import { useVoiceRoomStore } from "~/lib/stores/voice_rooms";
import { Users } from "lucide-react";
import { ScrollArea } from "~/components/ui/scroll-area";
import { Icon } from "@iconify/react";
import { useVoiceControleStore } from "~/lib/stores/voice-sidebar";
import { useLivekitStore } from "~/lib/stores/livekit";
import { cn } from "~/lib/utils";
import { Loading } from "~/components/loading";

type Props = {
      feed_id: string;
};

export function NoRoomJoinedView() {
      const feeds = useAuthStore((s) => s.feeds);

      const toggle = useVoiceControleStore((s) => s.toggle_size);
      const join_room = useLivekitStore((s) => s.joinRoom);
      const voice_control_size = useVoiceControleStore((s) => s.size);
      const is_connecting = useVoiceRoomStore((s) => s.is_loading);

      if (is_connecting) {
            return <Loading text="connecting" />;
      }

      return (
            <ScrollArea className="flex-1 overflow-y-auto border-l-2 h-full border-border">
                  <div className="flex col-span-full items-center  px-4 py-3">
                        {voice_control_size !== 1 && <div className="mx-auto font-bold">Voice Channels</div>}
                        <Button
                              size={"icon"}
                              variant={"secondary"}
                              className={cn("", {
                                    "ml-auto": voice_control_size == 1,
                              })}
                              onClick={() => toggle()}
                        >
                              <Icon icon={"mynaui:sidebar"} />
                        </Button>
                  </div>
                  {voice_control_size !== 1 && (
                        <div className="grid grid-cols-1 p-3">
                              {feeds.length ? (
                                    feeds.map((fd) => {
                                          if (fd.feed.feed_type !== EnumFeedType.VOICE) return null;

                                          return (
                                                <Card key={fd.feed_id} className="flex flex-col justify-between overflow-hidden gap-0 mb-3">
                                                      <CardHeader className="">
                                                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                                                  <div className="size-2 rounded-full bg-green-500 animate-pulse" />
                                                                  {fd.feed.title || "Voice Channel"}
                                                            </CardTitle>
                                                      </CardHeader>
                                                      <CardContent className="py-2">
                                                            <div className="text-sm text-muted-foreground mb-3 flex items-center gap-1">
                                                                  <Users className="size-4" />
                                                                  <span>Participants</span>
                                                            </div>
                                                            <VcMembersList feed_id={fd.feed_id} />
                                                      </CardContent>

                                                      <CardFooter className="pt-2">
                                                            <Button className="w-full" variant="secondary" onClick={() => join_room(fd.feed_id)}>
                                                                  Join Room
                                                            </Button>
                                                      </CardFooter>
                                                </Card>
                                          );
                                    })
                              ) : (
                                    <span className="text-muted-foreground text-center">No feeds</span>
                              )}
                        </div>
                  )}
            </ScrollArea>
      );
}

function VcMembersList({ feed_id }: Props) {
      const rooms = useVoiceRoomStore((s) => s.rooms);

      const members = useMemo(() => {
            return rooms.get(feed_id) || [];
      }, [rooms.get(feed_id), feed_id]);

      if (!members.length) {
            return <div className="text-xs text-muted-foreground italic py-2">Room is empty</div>;
      }

      return (
            <div className="space-y-2">
                  {/* Visual Avatar Stack */}
                  <div className="flex -space-x-2 overflow-hidden mb-3">
                        {members.slice(0, 5).map((mem) => (
                              <Avatar key={mem.id} className="inline-block size-8 border-2 border-background">
                                    <AvatarImage src={mem.profile_key ? Asset.get_member_avatar(mem.profile_key, mem.id, { ratio: "square", size: "sm", format: "avif" }) : ""} />
                                    <AvatarFallback className="text-[10px] bg-muted">{mem.name?.charAt(0).toUpperCase() || "U"}</AvatarFallback>
                              </Avatar>
                        ))}
                        {members.length > 5 && (
                              <div className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-medium z-10">+{members.length - 5}</div>
                        )}
                  </div>

                  {/* Detail List */}
                  <ul className="grid grid-cols-1 gap-1">
                        {members.slice(0, 3).map((mem) => (
                              <li className="flex items-center gap-2 text-xs text-muted-foreground bg-accent/30 p-1.5 rounded-sm" key={mem.id}>
                                    <span className="w-1 h-1 rounded-full bg-foreground/50" />
                                    <span className="truncate font-medium">{mem.name}</span>
                              </li>
                        ))}
                  </ul>
            </div>
      );
}
