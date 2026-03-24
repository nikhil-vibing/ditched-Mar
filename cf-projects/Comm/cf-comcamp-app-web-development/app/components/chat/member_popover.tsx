import { Popover, PopoverTrigger, PopoverContent } from "~/components/ui/popover";
import { Loader2, User, CalendarDays, Speaker, Volume, Volume2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { QueryMemberDetails } from "~/services/queries/member";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import type { QueryMemberResponse } from "~/types/service";
import { Button } from "../ui/button";
import { Asset } from "~/lib/assets";

interface MemberPopoverProps {
      memberId: string;
      trigger: React.ReactNode;
}

const demoUsers = [
      { id: 1, avatar: "https://i.pravatar.cc/150?img=1" },
      { id: 2, avatar: "https://i.pravatar.cc/150?img=2" },
      { id: 3, avatar: "https://i.pravatar.cc/150?img=3" },
      { id: 4, avatar: "https://i.pravatar.cc/150?img=4" },
      { id: 5, avatar: "https://i.pravatar.cc/150?img=5" },
];

export function MemberPopover({ memberId, trigger }: MemberPopoverProps) {
      const { data, isLoading, refetch, isFetching } = useQuery({
            ...QueryMemberDetails(memberId),
            enabled: false,
      });

      return (
            <Popover
                  onOpenChange={(open) => {
                        if (open) refetch();
                  }}
            >
                  <PopoverTrigger asChild>{trigger}</PopoverTrigger>

                  <PopoverContent side="right" align="start" className="p-0 w-72">
                        {isLoading || isFetching ? (
                              <div className="flex justify-center items-center py-6">
                                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                              </div>
                        ) : data ? (
                              <MemberDetails data={data} />
                        ) : (
                              <p className="text-sm text-muted-foreground">Failed to load.</p>
                        )}
                  </PopoverContent>
            </Popover>
      );
}

function MemberDetails({ data }: { data: QueryMemberResponse }) {
      const m = data.member;

      const joined = new Date(m.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
      });

      const visible = demoUsers.slice(0, 3);
      const remaining = demoUsers.length - 3;

      return (
            <div className="w-full rounded-lg overflow-hidden shadow-xl">
                  <div className="w-full h-20 rounded-xl overflow-hidden">
                        {m.banner_key ? (
                              <img src={Asset.get_member_banner(m.banner_key, m.id, { ratio: "thumbnail", size: "sm", format: "avif" })} className="w-full h-full object-cover" />
                        ) : (
                              <div className="w-full h-full" style={{ backgroundColor: m.accent_color ?? "var(--muted)" }} />
                        )}
                  </div>

                  <div className="px-4 -mt-10 mb-4">
                        <Avatar className="h-20 w-20 border-4 rounded-full">
                              <AvatarImage src={m.profile_key ? Asset.get_member_avatar(m.profile_key, m.id, { ratio: "square", size: "sm", format: "avif" }) : ""} />
                              <AvatarFallback className="bg-muted">
                                    <User className="h-8 w-8" />
                              </AvatarFallback>
                        </Avatar>
                  </div>
                  <div className="px-4 mb-1">
                        <p className="text-lg font-semibold">{m.name || "Unknown User"}</p>
                  </div>
                  <div className="px-4 mb-4">
                        <p className="text-xs font-semibold">{m.bio}</p>
                  </div>

                  <div className="px-4 mx-4 mb-4 bg-muted p-2 rounded-md">
                        <p className="font-semibold mb-2">In voice</p>
                        <div className="flex">
                              <div className="grid grid-cols-2 gap-2 w-fit mb-2">
                                    {visible[0] && <img src={visible[0].avatar} className="h-6 w-6 rounded-full object-cover border" />}
                                    {visible[1] && <img src={visible[1].avatar} className="h-6 w-6 rounded-full object-cover border" />}
                                    {visible[2] && <img src={visible[2].avatar} className="h-6 w-6 rounded-full object-cover border" />}
                                    {remaining > 0 ? <div className="h-6 w-6 rounded-md text-xs flex items-center justify-center border">+{remaining}</div> : <div></div>}
                              </div>
                              <div className="pl-8 flex flex-col">
                                    <div className="flex justify-center">
                                          <Volume2 className="h-4 w-4" />
                                          <p className="pl-2 text-sm font-semibold">Voice Channel</p>
                                    </div>
                                    <p className="text-xs font-semibold">In feed</p>
                              </div>
                        </div>
                        <Button className="w-full">Join</Button>
                  </div>

                  <div className="border-t my-2" />
                  <div className="px-4 space-y-3">
                        <div>
                              <p className="text-xs uppercase mb-1">Member since</p>
                              <div className="flex items-center gap-2 text-sm">
                                    <CalendarDays className="h-4 w-4" />
                                    <span>{joined}</span>
                              </div>
                        </div>

                        {data.tiers?.length > 0 && (
                              <div>
                                    <p className="text-xs uppercase mb-1">Tiers</p>
                                    <div className="flex flex-wrap gap-2">
                                          {data.tiers.map((tier: any) => (
                                                <span key={tier.id} className="px-2 py-1 rounded bg-muted text-xs font-medium">
                                                      {tier.name}
                                                </span>
                                          ))}
                                    </div>
                              </div>
                        )}
                  </div>
                  <div className="h-3" />
            </div>
      );
}
