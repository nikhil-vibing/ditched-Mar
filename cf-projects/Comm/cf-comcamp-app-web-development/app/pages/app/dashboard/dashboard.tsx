import { Activity, Filter, MoreHorizontal, Search, User } from "lucide-react";
import { Button } from "~/components/ui/button";
import { MessageActivityCard } from "./components/messages";
import { VoiceActivityCard } from "./components/voice";
import { ChatActivityCard } from "./components/chat";
import { CourseActivityFeed } from "./components/course";
import { EmojiActivityCard } from "./components/emoji";
import { ScrollArea } from "~/components/ui/scroll-area";

export default function Dashboard() {
      return (
            <div className="flex-1 overflow-y-auto scrollbar-hide">
                  <div className="bg-[#f8fafc] dark:bg-[#09090b] transition-colors duration-300">
                        <div className="p-6 mx-auto max-w-7xl space-y-10">
                              <header className="space-y-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                          <div className="space-y-1">
                                                <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">User Activity</h1>
                                          </div>

                                          <div className="flex items-center gap-2">
                                                <Button variant="outline" size="sm" className="h-10 border-slate-200 dark:border-white/10">
                                                      <Filter className="mr-2 h-4 w-4" /> Filters
                                                </Button>
                                                <Button variant="outline" size="icon" className="h-10 w-10 border-slate-200 dark:border-white/10">
                                                      <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                          </div>
                                    </div>
                              </header>

                              <div className="grid grid-cols-1 gap-8">
                                    <section className="space-y-4">
                                          <div className="w-full">
                                                <CourseActivityFeed />
                                          </div>
                                    </section>

                                    <div className="grid gap-6 lg:grid-cols-12">
                                          <div className="lg:col-span-4 h-full">
                                                <MessageActivityCard />
                                          </div>
                                          <div className="lg:col-span-8 h-full">
                                                <VoiceActivityCard />
                                          </div>
                                    </div>

                                    <div className="grid gap-6 lg:grid-cols-12">
                                          <div className="lg:col-span-4 h-full">
                                                <EmojiActivityCard />
                                          </div>
                                          <div className="lg:col-span-8 h-full">
                                                <ChatActivityCard />
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>
            </div>
      );
}
