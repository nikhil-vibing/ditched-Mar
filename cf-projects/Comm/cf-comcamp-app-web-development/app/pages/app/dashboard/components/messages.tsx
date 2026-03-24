import { MessageSquare, Flame, Trophy, Calendar, Pencil, Trash2, Type, SendHorizontal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";

const messageStats = {
      sent: 12458,
      deleted: 342,
      edited: 891,
      characters: 985432,
      currentStreak: 7,
      bestStreak: 21,
      activeDays: 48,
};

export function MessageActivityCard() {
      const avgLength = Math.round(messageStats.characters / messageStats.sent);

      return (
            <Card className="bg-white dark:bg-[#0f1117] border-slate-200 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
                  <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                              <div className="space-y-1">
                                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                                          <div className="p-1.5 bg-blue-500/10 rounded-md">
                                                <MessageSquare className="h-5 w-5 text-blue-500" />
                                          </div>
                                          Message Insights
                                    </CardTitle>
                                    <CardDescription className="text-xs">Lifetime messaging and activity streaks.</CardDescription>
                              </div>
                              <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-500/10 px-2 py-1 rounded border border-blue-100 dark:border-blue-500/20">
                                    <Type className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                                    <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300">{avgLength} ch/msg</span>
                              </div>
                        </div>
                  </CardHeader>

                  <CardContent className="space-y-8 py-4">
                        {/* Core Stats Section */}
                        <div className="grid gap-2">
                              <StatRow label="Messages Sent" value={messageStats.sent.toLocaleString()} icon={<SendHorizontal className="h-3.5 w-3.5" />} accent="text-blue-500" />
                              <StatRow label="Characters Total" value={messageStats.characters.toLocaleString()} icon={<Type className="h-3.5 w-3.5" />} />
                              <div className="grid grid-cols-2 gap-2 mt-2">
                                    <StatRow label="Edited" value={messageStats.edited.toLocaleString()} icon={<Pencil className="h-3.5 w-3.5" />} compact />
                                    <StatRow label="Deleted" value={messageStats.deleted.toLocaleString()} icon={<Trash2 className="h-3.5 w-3.5" />} compact />
                              </div>
                        </div>

                        {/* Achievement/Streak Section */}
                        <div className="space-y-4">
                              <div className="flex items-center gap-2">
                                    <div className="h-px flex-1 bg-slate-100 dark:bg-white/5" />
                                    <p className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">Activity Streaks</p>
                                    <div className="h-px flex-1 bg-slate-100 dark:bg-white/5" />
                              </div>

                              <div className="grid grid-cols-3 gap-3">
                                    <StreakItem
                                          label="Current"
                                          value={messageStats.currentStreak}
                                          suffix="days"
                                          icon={<Flame className="h-4 w-4" />}
                                          color="text-emerald-500"
                                          bgColor="bg-emerald-500/10"
                                    />
                                    <StreakItem label="Best" value={messageStats.bestStreak} suffix="days" icon={<Trophy className="h-4 w-4" />} color="text-indigo-500" bgColor="bg-indigo-500/10" />
                                    <StreakItem
                                          label="Active"
                                          value={messageStats.activeDays}
                                          suffix="total"
                                          icon={<Calendar className="h-4 w-4" />}
                                          color="text-amber-500"
                                          bgColor="bg-amber-500/10"
                                    />
                              </div>
                        </div>
                  </CardContent>
            </Card>
      );
}

function StatRow({ label, value, icon, accent = "text-muted-foreground", compact = false }) {
      return (
            <div
                  className={`flex items-center justify-between rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 transition-colors hover:bg-slate-100 dark:hover:bg-white/10 ${compact ? "px-3 py-2" : "px-4 py-3"}`}
            >
                  <div className="flex items-center gap-2.5">
                        <span className={accent}>{icon}</span>
                        <p className={`font-medium text-slate-600 dark:text-slate-400 ${compact ? "text-xs" : "text-sm"}`}>{label}</p>
                  </div>
                  <p className={`font-bold tabular-nums tracking-tight ${compact ? "text-sm" : "text-base"}`}>{value}</p>
            </div>
      );
}

function StreakItem({ label, value, suffix, icon, color, bgColor }) {
      return (
            <div className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/5 group hover:border-current transition-colors">
                  <div className={`p-2 rounded-full ${bgColor} ${color} group-hover:scale-110 transition-transform`}>{icon}</div>
                  <div className="text-center">
                        <p className={`text-lg font-black leading-none ${color}`}>{value}</p>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1 tracking-tighter">
                              {label} {suffix}
                        </p>
                  </div>
            </div>
      );
}
