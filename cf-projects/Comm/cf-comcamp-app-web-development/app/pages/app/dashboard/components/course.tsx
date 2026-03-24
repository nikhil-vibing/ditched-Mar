import { CheckCircle2, Clock, BookOpen, MoreHorizontal, Star, ArrowUpRight, PlayCircle } from "lucide-react";
import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";

const FEED_ITEMS = [
      {
            id: 1,
            status: "completed",
            title: "Advanced System Architecture",
            category: "Computer Science",
            timeSpent: "14h 20m",
            date: "2 hours ago",
            skills: ["Scalability", "Microservices"],
            impact: "+4.2% Overall Progress",
      },
      {
            id: 2,
            status: "in-progress",
            title: "Intro to Quantitative Finance",
            category: "Economics",
            timeSpent: "3h 45m",
            progress: 65,
            date: "Yesterday",
            skills: ["Probability", "Excel"],
            impact: "Next: Final Exam",
      },
      {
            id: 3,
            status: "completed",
            title: "Technical Writing for Engineers",
            category: "Communication",
            timeSpent: "5h 10m",
            date: "3 days ago",
            skills: ["Documentation"],
            impact: "+1.5% Overall Progress",
      },
];

export function CourseActivityFeed() {
      return (
            <div className="space-y-6">
                  {/* Feed Header */}
                  <div className="flex items-center justify-between px-2">
                        <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Recent Activity</h3>
                        <Badge variant="outline" className="text-[10px] font-bold border-slate-200 dark:border-white/10">
                              Last 30 Days
                        </Badge>
                  </div>

                  {/* The Feed */}
                  <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-6 before:w-[2px] before:bg-slate-100 dark:before:bg-white/5">
                        {FEED_ITEMS.map((item) => (
                              <div key={item.id} className="relative pl-12 group">
                                    {/* Timeline Icon */}
                                    <div
                                          className={`absolute left-[14px] top-1 z-10 p-1.5 rounded-full border-4 border-[#f8fafc] dark:border-[#09090b] transition-transform group-hover:scale-110
              ${item.status === "completed" ? "bg-emerald-500" : "bg-indigo-500"}`}
                                    >
                                          {item.status === "completed" ? <CheckCircle2 className="h-3 w-3 text-white" /> : <PlayCircle className="h-3 w-3 text-white animate-pulse" />}
                                    </div>

                                    <Card className="bg-white dark:bg-[#0f1117] border-slate-200 dark:border-white/10 shadow-sm group-hover:shadow-md group-hover:border-indigo-500/30 transition-all overflow-hidden">
                                          <CardContent className="p-5">
                                                <div className="flex flex-col md:flex-row justify-between gap-4">
                                                      {/* Info Section */}
                                                      <div className="space-y-3 flex-1">
                                                            <div className="flex items-center gap-2">
                                                                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-tighter">{item.category}</span>
                                                                  <span className="text-slate-300 dark:text-slate-700">•</span>
                                                                  <span className="text-[10px] font-medium text-slate-400">{item.date}</span>
                                                            </div>

                                                            <div>
                                                                  <h4 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                                                                        {item.title}
                                                                        {item.status === "completed" && <Star className="h-3 w-3 text-amber-500 fill-amber-500" />}
                                                                  </h4>
                                                                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Focused on {item.skills.join(", ")}</p>
                                                            </div>

                                                            <div className="flex flex-wrap gap-2">
                                                                  {item.skills.map((skill) => (
                                                                        <span
                                                                              key={skill}
                                                                              className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-[9px] font-bold text-slate-600 dark:text-slate-400"
                                                                        >
                                                                              #{skill}
                                                                        </span>
                                                                  ))}
                                                            </div>
                                                      </div>

                                                      {/* Metrics Section */}
                                                      <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-2 md:min-w-[120px] border-t md:border-t-0 md:border-l border-slate-100 dark:border-white/5 pt-4 md:pt-0 md:pl-4">
                                                            <div className="text-right">
                                                                  <p className="text-[10px] font-bold text-slate-400 uppercase">Effort</p>
                                                                  <p className="text-sm font-black flex items-center gap-1 md:justify-end">
                                                                        <Clock className="h-3 w-3 text-indigo-500" /> {item.timeSpent}
                                                                  </p>
                                                            </div>
                                                            <div className="text-right">
                                                                  <div className="space-y-1">
                                                                        <p className="text-[10px] font-bold text-indigo-500 uppercase">Progress</p>
                                                                        <div className="h-1.5 w-16 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden ml-auto">
                                                                              <div className="h-full bg-indigo-500" style={{ width: `${item.progress}%` }} />
                                                                        </div>
                                                                  </div>
                                                            </div>
                                                      </div>
                                                </div>

                                                {/* Impact Banner */}
                                                <div className="mt-4 flex items-center justify-between bg-emerald-500/[0.03] dark:bg-emerald-500/[0.02] border border-emerald-500/10 rounded-lg px-3 py-2">
                                                      <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                                            <ArrowUpRight className="h-3 w-3" />
                                                            {item.impact}
                                                      </div>
                                                      <button className="text-[10px] font-black uppercase text-slate-400 hover:text-indigo-500 transition-colors">View Details</button>
                                                </div>
                                          </CardContent>
                                    </Card>
                              </div>
                        ))}
                  </div>
            </div>
      );
}
