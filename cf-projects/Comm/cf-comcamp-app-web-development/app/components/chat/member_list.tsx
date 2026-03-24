import { useQuery } from "@tanstack/react-query";
import { useActiveMemberStore } from "~/lib/stores/active_member_list";
import { QueryActiveMemberDetails, useInfiniteMembersList } from "~/services/queries/members_list";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { User } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { MemberPopover } from "./member_popover";
import { Asset } from "~/lib/assets";

export function MembersSheet() {
      const activeMembers = useActiveMemberStore((s) => s.activeMembers);

      const { data, isLoading } = useQuery(QueryActiveMemberDetails(activeMembers));
      const activeMembersData = data?.members;

      const infiniteMembers = useInfiniteMembersList();
      const allMembers = infiniteMembers.data?.pages.flatMap((page) => page.members) ?? [];

      const { ref, inView } = useInView({
            threshold: 0.3,
      });

      useEffect(() => {
            if (inView && infiniteMembers.hasNextPage && !infiniteMembers.isFetchingNextPage) {
                  infiniteMembers.fetchNextPage();
            }
      }, [inView, infiniteMembers.hasNextPage, infiniteMembers.isFetchingNextPage]);

      return (
            <div className="h-full border-l p-0 w-60">
                  <div className="flex flex-col h-full">
                        {/* Header */}
                        <div className="border-b px-5 py-3">
                              <h2 className="flex items-center justify-between text-base font-semibold">
                                    <span>Members</span>
                                    <span className="text-sm font-medium text-muted-foreground">{allMembers?.length || 0}</span>
                              </h2>
                        </div>

                        {/* Body */}
                        <div className="flex-1 overflow-hidden">
                              {isLoading ? (
                                    <div className="flex items-center justify-center h-full text-sm text-muted-foreground">Loading members...</div>
                              ) : (
                                    <ScrollArea className="h-full px-4 py-3">
                                          {/* Active Members */}
                                          <section>
                                                <div className="flex items-center justify-between mb-2">
                                                      <h3 className="text-sm font-semibold text-foreground">Active Members</h3>
                                                      <span className="text-xs text-muted-foreground">{activeMembersData?.length || 0}</span>
                                                </div>

                                                {activeMembersData?.length ? (
                                                      <ul className="space-y-2 mb-4">
                                                            {activeMembersData.map((m) => (
                                                                  <MemberPopover
                                                                        memberId={m.id}
                                                                        trigger={
                                                                              <li key={m.id} className="flex items-center justify-between rounded-md p-2 cursor-pointer">
                                                                                    <div className="flex items-center gap-3">
                                                                                          <div className="relative">
                                                                                                <Avatar className="h-8 w-8 border border-border">
                                                                                                      <AvatarImage
                                                                                                            src={
                                                                                                                  m.profile_key
                                                                                                                        ? Asset.get_member_avatar(m.profile_key, m.id, {
                                                                                                                                ratio: "square",
                                                                                                                                size: "sm",
                                                                                                                                format: "avif",
                                                                                                                          })
                                                                                                                        : ""
                                                                                                            }
                                                                                                      />
                                                                                                      <AvatarFallback>
                                                                                                            <User className="h-4 w-4 text-muted-foreground" />
                                                                                                      </AvatarFallback>
                                                                                                </Avatar>
                                                                                                <span className="absolute -bottom-0.5 -right-0.5 block h-2.5 w-2.5 rounded-full border-2 border-background bg-green-500" />
                                                                                          </div>
                                                                                          <span className="text-sm font-medium">{m.name}</span>
                                                                                    </div>
                                                                              </li>
                                                                        }
                                                                  />
                                                            ))}
                                                      </ul>
                                                ) : (
                                                      <p className="text-sm text-muted-foreground mb-4">No one is online</p>
                                                )}
                                          </section>
                                          <section>
                                                <div className="flex items-center justify-between mb-2">
                                                      <h3 className="text-sm font-semibold text-foreground">All Members</h3>
                                                      <span className="text-xs text-muted-foreground">{allMembers?.length || 0}</span>
                                                </div>

                                                <ul className="space-y-2">
                                                      {allMembers.map((m) => (
                                                            <MemberPopover
                                                                  memberId={m.id}
                                                                  trigger={
                                                                        <li key={m.id} className="flex items-center justify-between rounded-md p-2 cursor-pointer">
                                                                              <div className="flex items-center gap-3">
                                                                                    <Avatar className="h-8 w-8 border border-border">
                                                                                          <AvatarImage
                                                                                                src={
                                                                                                      m.profile_key
                                                                                                            ? Asset.get_member_avatar(m.profile_key, m.id, {
                                                                                                                    ratio: "square",
                                                                                                                    size: "lg",
                                                                                                                    format: "avif",
                                                                                                              })
                                                                                                            : ""
                                                                                                }
                                                                                          />
                                                                                          <AvatarFallback>
                                                                                                <User className="h-4 w-4 text-muted-foreground" />
                                                                                          </AvatarFallback>
                                                                                    </Avatar>
                                                                                    <span className="text-sm font-medium">{m.name}</span>
                                                                              </div>
                                                                        </li>
                                                                  }
                                                            />
                                                      ))}

                                                      {/* Infinite Scroll Loader */}
                                                      {infiniteMembers.hasNextPage && (
                                                            <li ref={ref} className="text-center py-3 text-sm text-muted-foreground">
                                                                  {infiniteMembers.isFetchingNextPage ? "Loading more..." : "Scroll to load more"}
                                                            </li>
                                                      )}
                                                </ul>

                                                {!infiniteMembers.hasNextPage && allMembers.length > 0 && <p className="text-center py-3 text-xs text-muted-foreground">End of list</p>}
                                          </section>
                                    </ScrollArea>
                              )}
                        </div>
                  </div>
            </div>
      );
}
