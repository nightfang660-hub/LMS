import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Flame, PlayCircle, TrendingUp } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { courses, deadlines, user } from "@/data/mock";
import { CourseImage } from "@/components/course-image";
import { Leaderboard } from "@/components/leaderboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — EduDash" },
      { name: "description", content: "Your learning at a glance: progress, next lessons, and upcoming deadlines." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const enrolled = courses.filter((c) => c.enrolled);
  const resume = enrolled[0];
  const upcoming = deadlines.slice(0, 4);
  const goalPct = Math.round((user.studyMinutesThisWeek / user.weeklyGoal) * 100);

  return (
    <PageShell
      title={`Welcome back, ${user.name.split(" ")[0]}`}
      description="Here's where you left off and what's next on your plate."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="relative overflow-hidden border-0 p-0">
            <CourseImage src={resume.image} alt={resume.title} className="absolute inset-0 h-full w-full object-cover" />
            <div className={`absolute inset-0 bg-gradient-to-tr ${resume.cover} from-background/95 via-background/75 to-background/30`} />
            <div className="relative z-10 flex min-h-[230px] flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0 max-w-xl">
                <Badge variant="secondary" className="mb-3 rounded-full bg-background/80 backdrop-blur">
                  Continue learning
                </Badge>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{resume.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Module 2 · Lesson 5 — Patterns & best practices
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Progress value={resume.progress} className="h-1.5 max-w-[240px]" />
                  <span className="text-xs text-muted-foreground">{resume.progress}%</span>
                </div>
              </div>
              <Button asChild size="lg" className="shrink-0 rounded-full">
                <Link to="/learn/$courseId/$lessonId" params={{ courseId: resume.id, lessonId: "react-l5" }}>
                  <PlayCircle className="mr-2 h-4 w-4" /> Resume lesson
                </Link>
              </Button>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="h-full p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">This week</p>
              <Flame className="h-4 w-4 text-rose-500" />
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight">{user.streak}</span>
              <span className="text-sm text-muted-foreground">day streak</span>
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{user.studyMinutesThisWeek} / {user.weeklyGoal} min</span>
                <span>{goalPct}%</span>
              </div>
              <Progress value={goalPct} className="h-1.5" />
            </div>
            <div className="mt-6 grid grid-cols-7 gap-1.5">
              {[1, 1, 1, 1, 0.7, 0.3, 0].map((v, i) => (
                <div key={i} className="flex h-12 items-end">
                  <div
                    className="w-full rounded-sm bg-primary"
                    style={{ height: `${Math.max(v * 100, 6)}%`, opacity: v === 0 ? 0.18 : 0.4 + v * 0.5 }}
                  />
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="mb-3 flex items-end justify-between">
            <h3 className="text-lg font-semibold">Your courses</h3>
            <Link to="/courses" className="story-link text-sm text-muted-foreground">
              Browse catalog
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {enrolled.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.05}>
                <Link to="/courses/$courseId" params={{ courseId: c.id }}>
                  <Card className="hover-lift h-full overflow-hidden p-0">
                    <div className="relative h-28 overflow-hidden">
                      <CourseImage src={c.image} alt={c.title} className="h-full w-full object-cover" />
                      <div className={`absolute inset-0 bg-gradient-to-t ${c.cover}`} />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        {c.category}
                      </p>
                      <h4 className="mt-1 line-clamp-2 font-semibold leading-snug">{c.title}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">{c.instructor}</p>
                      <div className="mt-4 flex items-center gap-3">
                        <Progress value={c.progress} className="h-1.5" />
                        <span className="text-xs tabular-nums text-muted-foreground">
                          {c.progress}%
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="h-full p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Upcoming</h3>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </div>
            <ul className="mt-4 space-y-3">
              {upcoming.map((d) => (
                <li key={d.title} className="flex items-start gap-3 rounded-lg p-2 -mx-2 transition-colors hover:bg-muted/60">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                    {new Date(d.date).toLocaleDateString(undefined, { day: "2-digit", month: "short" })}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{d.title}</p>
                    <p className="text-xs text-muted-foreground">{d.course} · {d.type}</p>
                  </div>
                  <Clock className="mt-1 h-3.5 w-3.5 text-muted-foreground" />
                </li>
              ))}
            </ul>
            <Link to="/calendar" className="mt-5 inline-flex items-center text-sm text-primary">
              Open calendar <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Card>
        </Reveal>
      </div>

      <div className="mt-10">
        <Reveal>
          <Leaderboard />
        </Reveal>
      </div>
    </PageShell>
  );
}
