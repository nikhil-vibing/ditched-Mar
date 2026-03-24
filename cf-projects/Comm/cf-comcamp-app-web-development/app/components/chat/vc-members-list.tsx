import { useVoiceRoomStore } from "~/lib/stores/voice_rooms";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useMemo, useState } from "react";
import { Asset } from "~/lib/assets";
import { ScrollArea } from "../ui/scroll-area";

type Props = {
      feed_id: string;
};

export function VcMembersList({ feed_id }: Props) {
      const rooms = useVoiceRoomStore((s) => s.rooms);
      const [expanded, setExpanded] = useState(false);

      const members = useMemo(() => {
            return rooms.get(feed_id);
      }, [rooms]);

      if (!members?.length) {
            return null;
      }

      const visibleMembers = expanded ? members : members?.slice(0, 8);
      const remainingCount = members && members.length > 8 ? members.length - 8 : 0;

      return (
            <ScrollArea>
                  <ul className={`space-y-1.5 mt-2 ${expanded ? "max-h-80" : ""}`}>
                        {visibleMembers?.map((mem) => (
                              <li key={mem.id} className="bg-secondary/60 py-1 px-2 flex gap-1 rounded-md items-center">
                                    <Avatar className="size-6 border relative z-10">
                                          <AvatarImage
                                                src={
                                                      mem.profile_key
                                                            ? Asset.get_member_avatar(mem.profile_key, mem.id, {
                                                                    ratio: "square",
                                                                    size: "sm",
                                                                    format: "avif",
                                                              })
                                                            : ""
                                                }
                                          />
                                          <AvatarFallback>{mem.name?.charAt(0).toUpperCase() || "N"}</AvatarFallback>
                                    </Avatar>
                                    <span className="text-xs">{mem.name}</span>
                              </li>
                        ))}

                        {/* + More Button */}
                        {!expanded && remainingCount > 0 && (
                              <li onClick={() => setExpanded(true)} className="text-xs text-muted-foreground cursor-pointer px-2 py-1 hover:text-foreground">
                                    +{remainingCount} more
                              </li>
                        )}
                  </ul>
            </ScrollArea>
      );
}
