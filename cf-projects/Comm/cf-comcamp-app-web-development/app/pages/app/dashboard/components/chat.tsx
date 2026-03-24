import { Hash, TrendingUp, ArrowRight } from "lucide-react";
import { Bar, BarChart, XAxis, YAxis, LabelList, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "~/components/ui/chart";

const chartData = [
      { name: "study-group", messages: 1712 },
      { name: "assignments", messages: 1272 },
      { name: "exam-prep", messages: 814 },
      { name: "career-guidance", messages: 456 },
      { name: "general-discussion", messages: 250 },
];

const chartConfig = {
      messages: {
            label: "Messages",
            color: "#6366f1",
      },
} satisfies ChartConfig;

export function ChatActivityCard() {
      return (
            <Card className="bg-white dark:bg-[#0f1117] border-slate-200 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                              <div className="space-y-1">
                                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                                          <div className="p-1.5 bg-sky-500/10 rounded-md">
                                                <Hash className="h-5 w-5 text-sky-500" />
                                          </div>
                                          Channel Activity
                                    </CardTitle>
                                    <CardDescription className="text-xs">Top performing text channels by volume</CardDescription>
                              </div>
                              <TrendingUp className="h-4 w-4 text-emerald-500 opacity-80" />
                        </div>
                  </CardHeader>

                  <CardContent className="pt-2">
                        <ChartContainer config={chartConfig} className="h-[300px] w-full">
                              <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData} layout="vertical" margin={{ left: -20, right: 40, top: 10, bottom: 10 }} barSize={24} barGap={0}>
                                          <defs>
                                                <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                                                      <stop offset="0%" stopColor="#818cf8" stopOpacity={0.8} />
                                                      <stop offset="100%" stopColor="#6366f1" stopOpacity={1} />
                                                </linearGradient>
                                          </defs>

                                          <XAxis type="number" hide />

                                          <YAxis
                                                dataKey="name"
                                                type="category"
                                                tickLine={false}
                                                axisLine={false}
                                                tick={{
                                                      fontSize: 12,
                                                      fontWeight: 600,
                                                      fill: "currentColor",
                                                }}
                                                width={140}
                                                className="text-slate-600 dark:text-slate-400"
                                          />

                                          <ChartTooltip cursor={{ fill: "rgba(99, 102, 241, 0.05)" }} content={<ChartTooltipContent hideLabel />} />

                                          {/* Background Track Bar */}
                                          <Bar
                                                dataKey="messages"
                                                fill="currentColor"
                                                className="text-slate-100 dark:text-white/5"
                                                radius={[0, 4, 4, 0]}
                                                // This makes the background bars full width for context
                                                background={{ fill: "currentColor", className: "text-slate-50 dark:text-white/[0.02]", radius: [0, 4, 4, 0] }}
                                          />

                                          {/* Main Data Bar */}
                                          <Bar dataKey="messages" fill="url(#barGradient)" radius={[0, 4, 4, 0]} animationDuration={1500}>
                                                <LabelList
                                                      dataKey="messages"
                                                      position="right"
                                                      offset={12}
                                                      className="fill-slate-900 dark:fill-slate-100 font-bold text-[11px]"
                                                      formatter={(value: number) => value.toLocaleString()}
                                                />
                                          </Bar>
                                    </BarChart>
                              </ResponsiveContainer>
                        </ChartContainer>
                  </CardContent>

                  <CardFooter className="border-t border-slate-100 dark:border-white/5 pt-4 bg-slate-50/50 dark:bg-white/[0.01]">
                        <div className="flex w-full items-center justify-between text-[11px] font-medium text-muted-foreground">
                              <div className="flex items-center gap-1">
                                    <span className="h-2 w-2 rounded-full bg-indigo-500" />
                                    Active Channels
                              </div>
                              <button className="flex items-center gap-1 hover:text-indigo-500 transition-colors">
                                    View Analytics <ArrowRight className="h-3 w-3" />
                              </button>
                        </div>
                  </CardFooter>
            </Card>
      );
}
