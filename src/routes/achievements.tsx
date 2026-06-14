import { createFileRoute } from "@tanstack/react-router";
import { Flame, Medal, Star, Target, Trophy, Zap, type LucideIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { achievements } from "@/data/mock";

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

  return (
    <PageShell title="Achievements" description="Small wins add up — here's everything you've collected.">
      <Reveal>
        <Card className="bg-gradient-to-br from-primary/15 to-primary/5 border-0 p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Overall progress</p>
              <p className="mt-1 text-3xl font-semibold tabular-nums">
                {earned} <span className="text-base font-normal text-muted-foreground">/ {achievements.length} badges</span>
              </p>
            </div>
            <span className="text-sm font-medium text-primary">{pct}%</span>
          </div>
          <Progress value={pct} className="mt-4 h-1.5" />
        </Card>
      </Reveal>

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
