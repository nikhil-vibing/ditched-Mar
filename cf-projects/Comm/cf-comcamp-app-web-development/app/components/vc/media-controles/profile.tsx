import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Icon } from "@iconify/react";
import { NavLink, useNavigate } from "react-router";
import { cn } from "~/lib/utils";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "~/components/ui/dropdown-menu";
import { useQuery } from "@tanstack/react-query";
import { QueryMemberMe } from "~/services/queries/member";
import { query_client } from "~/lib/query_client";
import { Asset } from "~/lib/assets";

type paths = "com" | "sf" | "lf";

export function Profile() {
      const meQuery = useQuery(QueryMemberMe());
      const profileUrl = meQuery.data?.member?.profile_key
            ? Asset.get_member_avatar(meQuery.data.member.profile_key, meQuery.data.member.id, { ratio: "square", size: "lg", format: "avif" })
            : undefined;
      const name = meQuery.data?.member?.name || undefined;

      const navigate = useNavigate();

      function logout() {
            localStorage.clear();
            query_client.clear();
            navigate("/", { replace: true });
      }
      return (
            <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                        <button className="">
                              <Avatar className="size-8 cursor-pointer ring-2 ring-muted hover:ring-primary transition-all duration-200">
                                    <AvatarImage src={profileUrl} />
                                    <AvatarFallback>CN</AvatarFallback>
                              </Avatar>
                        </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-56 p-2 rounded-xl shadow-lg border border-border/50 bg-background/95 backdrop-blur-sm m-3">
                        {/* Profile preview */}
                        <div className="flex flex-col items-center py-3 border-b border-border/50">
                              <Avatar className="size-12 mb-2 ring-1 ring-muted">
                                    <AvatarImage src={profileUrl} />
                                    <AvatarFallback>CN</AvatarFallback>
                              </Avatar>
                        </div>

                        {/* Menu Items */}
                        <div className="mt-2 space-y-1">
                              <DropdownMenuItem asChild>
                                    <NavLink
                                          to="/app/profile"
                                          className={({ isActive }) =>
                                                cn("bg-background flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium", isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted")
                                          }
                                    >
                                          <Icon icon="lucide:user" className="size-4" />
                                          Profile
                                    </NavLink>
                              </DropdownMenuItem>

                              <DropdownMenuSeparator />

                              <DropdownMenuItem
                                    onClick={logout}
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 focus:bg-destructive/10"
                              >
                                    <Icon icon="lucide:log-out" className="size-4" />
                                    Logout
                              </DropdownMenuItem>
                        </div>
                  </DropdownMenuContent>
            </DropdownMenu>
      );
}
