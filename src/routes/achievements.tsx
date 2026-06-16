import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Flame, Medal, Star, Target, Trophy, Zap, Plus, Minus, type LucideIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { achievements, user } from "@/data/mock";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — EduDash" },
      { name: "description", content: "Badges, streaks and milestones you've collected." },
    ],
  }),
  component: AchievementsPage,
});

const iconMap: Record<string, LucideIcon> = {
  flame: Flame,
  trophy: Trophy,
  star: Star,
  medal: Medal,
  target: Target,
  zap: Zap,
};

function AchievementsPage() {
  const earned = achievements.filter((a) => a.earned).length;
  const pct = Math.round((earned / achievements.length) * 100);
  const [weeklyGoal, setWeeklyGoal] = useState(user.weeklyGoal);

  return (
    <PageShell title="Achievements" description="Small wins add up — here's everything you've collected.">
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal>
          <Card className="bg-gradient-to-br from-primary/15 to-primary/5 border-0 p-6 h-full flex flex-col justify-center">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Overall progress</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums">
                  {earned} <span className="text-base font-normal text-muted-foreground">/ {achievements.length} badges</span>
                </p>
              </div>
              <span className="text-sm font-medium text-primary">{pct}%</span>
            </div>
            <Progress value={pct} className="mt-5 h-1.5" />
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="bg-card border p-6 h-full flex flex-col justify-center relative overflow-hidden">
            <div className="absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-primary/5 blur-2xl pointer-events-none" />
            <div className="flex items-center justify-between gap-4 relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Target className="h-4 w-4 text-primary" />
                  <p className="text-sm font-medium">Weekly Goal</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <p className="text-3xl font-semibold tabular-nums tracking-tight text-foreground">
                    {weeklyGoal}
                  </p>
                  <span className="text-sm text-muted-foreground">min</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Target study time for this week</p>
              </div>
              <div className="flex items-center gap-1.5 bg-muted/50 p-1.5 rounded-2xl border border-border/50">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-10 w-10 rounded-xl hover:bg-background shadow-sm transition-all text-muted-foreground hover:text-foreground"
                  onClick={() => setWeeklyGoal(Math.max(30, weeklyGoal - 30))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <div className="w-8 text-center text-xs font-semibold tabular-nums">
                  {(weeklyGoal / 60).toFixed(1)}h
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-10 w-10 rounded-xl hover:bg-background shadow-sm transition-all text-primary hover:text-primary"
                  onClick={() => setWeeklyGoal(weeklyGoal + 30)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = iconMap[a.icon];
          return (
            <Reveal key={a.id} delay={i * 0.04}>
              <Card className={`hover-lift overflow-hidden p-0 ${a.earned ? "" : "opacity-60"}`}>
                <div className={`grid h-28 place-items-center bg-gradient-to-br ${a.color}`}>
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-background/80 shadow-sm backdrop-blur">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{a.title}</p>
                    <span className={`text-[10px] uppercase tracking-wider ${a.earned ? "text-primary" : "text-muted-foreground"}`}>
                      {a.earned ? "Earned" : "Locked"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{a.description}</p>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </PageShell>
  );
}
