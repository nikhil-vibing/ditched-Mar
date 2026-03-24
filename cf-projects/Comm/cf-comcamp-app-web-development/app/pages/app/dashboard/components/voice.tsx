import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "~/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "~/components/ui/avatar";
import { Mic, MicOff, Headphones, Video, Tv, Users, Activity } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "~/components/ui/tooltip";

const voiceStats = {
      totalTime: "64h 50m",
      sessions: 60,
      states: [
            { label: "Unmuted", time: "47h 19m", percent: 70, color: "bg-emerald-500", icon: <Mic className="h-3 w-3" /> },
            { label: "Muted", time: "17h 30m", percent: 20, color: "bg-rose-500", icon: <MicOff className="h-3 w-3" /> },
            { label: "Deafened", time: "8h 36m", percent: 10, color: "bg-amber-500", icon: <Headphones className="h-3 w-3" /> },
      ],
      streaming: "3h 55m",
      video: "22h 2m",
};

const voiceBuddies = [
      { name: "Isha", time: "16h 10m", sessions: 17, avatar: "https://i.pravatar.cc/150?img=32" },
      { name: "Arav", time: "14h 10m", sessions: 25, avatar: "https://i.pravatar.cc/150?img=12" },
      { name: "Rohan Mehta", time: "8h 46m", sessions: 16, avatar: "https://i.pravatar.cc/150?img=11" },
      { name: "Sneha", time: "6h 27m", sessions: 9, avatar: "https://i.pravatar.cc/150?img=21" },
      { name: "Raj", time: "6h 24m", sessions: 11, avatar: "https://i.pravatar.cc/150?img=17" },
];

export function VoiceActivityCard() {
      return (
            <Card className="bg-white dark:bg-[#0f1117] border-slate-200 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
                  <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                              <div className="space-y-1">
                                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                                          <div className="p-1.5 bg-emerald-500/10 rounded-md">
                                                <Mic className="h-5 w-5 text-emerald-500" />
                                          </div>
                                          Voice Analytics
                                    </CardTitle>
                                    <CardDescription className="text-xs">Time spent in voice channels.</CardDescription>
                              </div>
                              <Activity className="h-4 w-4 text-emerald-500/30" />
                        </div>
                  </CardHeader>

                  <CardContent className="grid gap-8 lg:grid-cols-11 pt-2">
                        {/* Left Section: Technical Stats */}
                        <div className="lg:col-span-5 space-y-8">
                              <div className="grid grid-cols-2 gap-4">
                                    <SummaryBlock label="Total Airtime" value={voiceStats.totalTime} />
                                    <SummaryBlock label="Total Sessions" value={voiceStats.sessions.toString()} />
                              </div>

                              <div className="space-y-4">
                                    <p className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">Activity Breakdown</p>

                                    {/* Multi-segment Progress Bar */}
                                    <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/5">
                                          {voiceStats.states.map((s) => (
                                                <div key={s.label} className={`${s.color} transition-all duration-500 hover:brightness-110`} style={{ width: `${s.percent}%` }} />
                                          ))}
                                    </div>

                                    <div className="grid gap-2">
                                          {voiceStats.states.map((s) => (
                                                <div key={s.label} className="flex items-center justify-between text-xs px-1">
                                                      <div className="flex items-center gap-2">
                                                            <div className={`h-2 w-2 rounded-full ${s.color}`} />
                                                            <span className="font-medium text-slate-600 dark:text-slate-400">{s.label}</span>
                                                      </div>
                                                      <span className="font-bold tabular-nums">{s.time}</span>
                                                </div>
                                          ))}
                                    </div>
                              </div>

                              <div className="flex flex-wrap gap-3">
                                    <Badge icon={<Tv className="h-3 w-3" />} label="Streaming" value={voiceStats.streaming} color="text-indigo-500" />
                                    <Badge icon={<Video className="h-3 w-3" />} label="Video On" value={voiceStats.video} color="text-sky-500" />
                              </div>
                        </div>

                        {/* Divider for Desktop */}
                        <div className="hidden lg:block lg:col-span-1 border-r border-slate-100 dark:border-white/5 my-2" />

                        {/* Right Section: Social Buddies */}
                        <div className="lg:col-span-5 space-y-4">
                              <div className="flex items-center justify-between">
                                    <p className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">Voice Buddies</p>
                                    <Users className="h-3 w-3 text-muted-foreground/40" />
                              </div>

                              <div className="space-y-2">
                                    {voiceBuddies.map((u, i) => (
                                          <div
                                                key={u.name}
                                                className="group flex items-center justify-between rounded-xl border border-transparent hover:border-slate-100 dark:hover:border-white/5 hover:bg-slate-50 dark:hover:bg-white/[0.02] px-3 py-2.5 transition-all"
                                          >
                                                <div className="flex items-center gap-3">
                                                      <div className="relative">
                                                            <Avatar className="h-9 w-9 border-2 border-white dark:border-[#0f1117] group-hover:scale-105 transition-transform">
                                                                  <AvatarImage src={u.avatar} />
                                                                  <AvatarFallback className="text-[10px]">{u.name.slice(0, 2)}</AvatarFallback>
                                                            </Avatar>
                                                            {i === 0 && (
                                                                  <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0f1117] animate-pulse" />
                                                            )}
                                                      </div>
                                                      <div>
                                                            <p className="text-sm font-bold leading-none">{u.name}</p>
                                                            <p className="text-[10px] text-muted-foreground mt-1 font-medium">{u.sessions} sessions</p>
                                                      </div>
                                                </div>
                                                <div className="text-right">
                                                      <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 tabular-nums tracking-tight">{u.time}</p>
                                                      <div className="h-1 w-12 bg-emerald-500/10 rounded-full mt-1.5 overflow-hidden ml-auto">
                                                            <div className="h-full bg-emerald-500/40" style={{ width: `${100 - i * 15}%` }} />
                                                      </div>
                                                </div>
                                          </div>
                                    ))}
                              </div>
                        </div>
                  </CardContent>
            </Card>
      );
}

function SummaryBlock({ label, value }) {
      return (
            <div className="rounded-2xl bg-slate-50 dark:bg-white/[0.02] p-4 border border-slate-100 dark:border-white/5 hover:bg-emerald-500/[0.02] transition-colors">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{label}</p>
                  <p className="text-xl font-black mt-1 tracking-tight">{value}</p>
            </div>
      );
}

function Badge({ icon, label, value, color }) {
      return (
            <div className={`flex items-center gap-2 rounded-full border border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/5 px-3 py-1.5 ${color}`}>
                  {icon}
                  <span className="text-[10px] font-bold uppercase tracking-tight">{label}:</span>
                  <span className="text-xs font-black tabular-nums">{value}</span>
            </div>
      );
}
