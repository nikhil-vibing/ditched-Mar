import { Smile, Send, Trash2, PieChart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "~/components/ui/card";

export function EmojiActivityCard() {
      const sent = 18;
      const deleted = 5;
      const total = sent + deleted;
      const sentPercentage = (sent / total) * 100;

      return (
            <Card className="bg-white dark:bg-[#0f1117] border-slate-200 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
                  <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                              <div className="space-y-1">
                                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                                          <div className="p-1.5 bg-yellow-500/10 rounded-md">
                                                <Smile className="h-5 w-5 text-yellow-500" />
                                          </div>
                                          Reaction Activity
                                    </CardTitle>
                                    <CardDescription className="text-xs">Interaction health overview.</CardDescription>
                              </div>
                              <PieChart className="h-4 w-4 text-muted-foreground/30" />
                        </div>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col justify-center gap-6 py-6">
                        {/* Visual Ratio Bar */}
                        <div className="space-y-2">
                              <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/5">
                                    <div className="bg-emerald-500 transition-all duration-1000" style={{ width: `${sentPercentage}%` }} />
                                    <div className="bg-rose-500 opacity-80 transition-all duration-1000" style={{ width: `${100 - sentPercentage}%` }} />
                              </div>
                              <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">
                                    <span>{Math.round(sentPercentage)}% Retention</span>
                                    <span>Ratio</span>
                              </div>
                        </div>

                        {/* Stats Rows */}
                        <div className="grid gap-3">
                              <StatRow label="Sent" value={sent} icon={<Send className="h-3.5 w-3.5 text-emerald-500" />} bgColor="bg-emerald-500/10" />
                              <StatRow label="Deleted" value={deleted} icon={<Trash2 className="h-3.5 w-3.5 text-rose-500" />} bgColor="bg-rose-500/10" />
                        </div>
                  </CardContent>
            </Card>
      );
}

function StatRow({ label, value, icon, bgColor }) {
      return (
            <div className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-white/5 px-4 py-3 border border-slate-100 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors group">
                  <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${bgColor} group-hover:scale-110 transition-transform`}>{icon}</div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{label}</p>
                  </div>
                  <p className="text-base font-black tabular-nums tracking-tight">{value}</p>
            </div>
      );
}
