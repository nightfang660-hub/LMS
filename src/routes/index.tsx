import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  Flame,
  PlayCircle,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { courses, deadlines, user, leaderboard } from "@/data/mock";
import { CourseImage } from "@/components/course-image";
import heroArt from "@/assets/dashboard-hero.jpg";
import trophyArt from "@/assets/streak-card.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — EduDash" },
      {
        name: "description",
        content:
          "Your learning at a glance: progress, next lessons, and upcoming deadlines.",
      },
    ],
  }),
  component: Dashboard,
});

const weekData = [
  { d: "M", v: 0.9 },
  { d: "T", v: 0.6 },
  { d: "W", v: 1.0 },
  { d: "T", v: 0.75 },
  { d: "F", v: 0.45 },
  { d: "S", v: 0.2 },
  { d: "S", v: 0.0 },
];

function Ring({ value, size = 132 }: { value: number; size?: number }) {
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <defs>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.72 0.18 256)" />
          <stop offset="100%" stopColor="oklch(0.55 0.22 290)" />
        </linearGradient>
      </defs>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="oklch(0.92 0.01 247)"
        strokeWidth={stroke}
        fill="none"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="url(#ringGrad)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        fill="none"
        style={{ transition: "stroke-dashoffset 800ms ease" }}
      />
    </svg>
  );
}

function Dashboard() {
  const enrolled = courses.filter((c) => c.enrolled);
  const resume = enrolled[0];
  const upcoming = deadlines.slice(0, 4);
  const goalPct = Math.round((user.studyMinutesThisWeek / user.weeklyGoal) * 100);
  const myRank = leaderboard.findIndex((s) => s.name === user.name) + 1;
  const totalLessons = enrolled.reduce(
    (n, c) => n + c.modules.reduce((m, mod) => m + mod.lessons.length, 0),
    0,
  );
  const doneLessons = enrolled.reduce(
    (n, c) =>
      n + c.modules.reduce((m, mod) => m + mod.lessons.filter((l) => l.completed).length, 0),
    0,
  );

  return (
    <PageShell
      title={`Good to see you, ${user.name.split(" ")[0]}`}
      description="Your week, your pace. Pick up where you left off."
      actions={
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/courses">
            Browse catalog <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
          </Link>
        </Button>
      }
    >
      {/* HERO */}
      <Reveal>
        <Card className="relative overflow-hidden border-0 p-0 shadow-[0_8px_30px_oklch(0.2_0.04_256/0.08)]">
          <div className="absolute inset-0">
            <img
              src={heroArt}
              alt=""
              className="h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
          </div>
          <div className="relative grid gap-8 p-7 sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div className="min-w-0">
              <Badge
                variant="secondary"
                className="mb-4 gap-1.5 rounded-full bg-background/80 backdrop-blur"
              >
                <Sparkles className="h-3 w-3 text-primary" />
                Continue learning
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {resume.title}
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Module 2 · Lesson 5 — Patterns & best practices · 22 min left
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full">
                  <Link
                    to="/learn/$courseId/$lessonId"
                    params={{ courseId: resume.id, lessonId: "react-l5" }}
                  >
                    <PlayCircle className="mr-2 h-4 w-4" /> Resume lesson
                  </Link>
                </Button>
                <div className="flex items-center gap-2 rounded-full border bg-background/70 px-3.5 py-1.5 text-xs backdrop-blur">
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${resume.progress}%` }}
                    />
                  </div>
                  <span className="tabular-nums text-muted-foreground">
                    {resume.progress}% complete
                  </span>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative ml-auto h-44 w-72 overflow-hidden rounded-2xl border bg-background/60 shadow-lg backdrop-blur">
                <CourseImage
                  src={resume.image}
                  alt={resume.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Card>
      </Reveal>

      {/* BENTO ROW 1 — Focus ring, streak, weekly chart */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <Reveal>
          <Card className="relative h-full overflow-hidden p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Weekly goal</p>
              <Target className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 flex items-center gap-5">
              <div className="relative">
                <Ring value={goalPct} size={108} />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="text-2xl font-semibold tabular-nums">{goalPct}%</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      of goal
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                <p className="font-medium text-foreground">
                  {user.studyMinutesThisWeek} min
                </p>
                <p>of {user.weeklyGoal}</p>
                <p className="mt-2 text-primary">+22 min today</p>
              </div>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="relative h-full overflow-hidden p-6">
            <img
              src={trophyArt}
              alt=""
              loading="lazy"
              className="pointer-events-none absolute -right-6 -top-4 h-36 w-36 object-contain opacity-90"
            />
            <div className="relative">
              <div className="flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-rose-500" />
                <p className="text-sm font-medium">Current streak</p>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-5xl font-semibold tracking-tight">{user.streak}</span>
                <span className="text-sm text-muted-foreground">days</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Beat your record of 18 days
              </p>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="h-full p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">This week</p>
              <TrendingUp className="h-4 w-4 text-emerald-500" />
            </div>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold tabular-nums">5.2h</span>
              <span className="text-xs text-emerald-600">+12%</span>
            </div>
            <div className="mt-5 flex h-16 items-end gap-1.5">
              {weekData.map((d, i) => (
                <div key={i} className="group flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-md bg-gradient-to-t from-primary/70 to-primary/30 transition-all group-hover:from-primary group-hover:to-primary/60"
                    style={{
                      height: `${Math.max(d.v * 100, 6)}%`,
                      opacity: d.v === 0 ? 0.18 : 1,
                    }}
                  />
                  <span className="text-[10px] text-muted-foreground">{d.d}</span>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.15}>
          <Card className="h-full p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Lessons</p>
              <BookOpen className="h-4 w-4 text-violet-500" />
            </div>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold tabular-nums">{doneLessons}</span>
              <span className="text-sm text-muted-foreground">/ {totalLessons}</span>
            </div>
            <Progress value={(doneLessons / totalLessons) * 100} className="mt-4 h-1.5" />
            <p className="mt-3 text-xs text-muted-foreground">
              {totalLessons - doneLessons} lessons remaining across {enrolled.length} courses
            </p>
          </Card>
        </Reveal>
      </div>

      {/* BENTO ROW 2 — Courses + Leaderboard + Upcoming */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {/* Courses */}
        <Reveal className="lg:col-span-2">
          <Card className="h-full p-6">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <h3 className="text-lg font-semibold">Pick up where you left off</h3>
                <p className="text-xs text-muted-foreground">
                  {enrolled.length} active courses
                </p>
              </div>
              <Link to="/courses" className="story-link text-sm text-primary">
                View all
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {enrolled.slice(0, 4).map((c, i) => (
                <Reveal key={c.id} delay={i * 0.05}>
                  <Link to="/courses/$courseId" params={{ courseId: c.id }}>
                    <div className="group relative flex h-full gap-4 rounded-2xl border bg-card p-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_oklch(0.2_0.04_256/0.08)]">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                        <CourseImage
                          src={c.image}
                          alt={c.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div
                          className={`absolute inset-0 bg-gradient-to-t ${c.cover} mix-blend-multiply`}
                        />
                      </div>
                      <div className="min-w-0 flex-1 py-0.5">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {c.category}
                        </p>
                        <h4 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug">
                          {c.title}
                        </h4>
                        <div className="mt-2.5 flex items-center gap-2">
                          <Progress value={c.progress} className="h-1" />
                          <span className="text-[10px] tabular-nums text-muted-foreground">
                            {c.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Leaderboard */}
        <Reveal delay={0.05}>
          <Card className="relative h-full overflow-hidden p-6">
            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-200/40 to-primary/10 blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Leaderboard</h3>
                  <p className="text-xs text-muted-foreground">Top learners this week</p>
                </div>
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-amber-100 to-amber-200 text-amber-700 ring-1 ring-amber-300/50">
                  <Trophy className="h-4 w-4" />
                </div>
              </div>

              <ul className="mt-5 space-y-1.5">
                {leaderboard.slice(0, 5).map((s, i) => {
                  const isMe = s.name === user.name;
                  const medal =
                    i === 0
                      ? "from-amber-400 to-amber-200 text-amber-900"
                      : i === 1
                        ? "from-slate-300 to-slate-100 text-slate-700"
                        : i === 2
                          ? "from-orange-400 to-orange-200 text-orange-900"
                          : "from-muted to-muted text-muted-foreground";
                  return (
                    <li
                      key={s.name}
                      className={`flex items-center gap-3 rounded-xl p-2 transition-colors ${
                        isMe ? "bg-primary/8 ring-1 ring-primary/20" : "hover:bg-muted/60"
                      }`}
                    >
                      <div
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[10px] font-bold ${medal}`}
                      >
                        {i + 1}
                      </div>
                      <Avatar className="h-7 w-7 shrink-0">
                        <AvatarFallback className="bg-primary/10 text-[10px] font-semibold text-primary">
                          {s.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {s.name}
                          {isMe && (
                            <span className="ml-1 text-[10px] text-muted-foreground">
                              (you)
                            </span>
                          )}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          🔥 {s.streak}d · {s.lessons} lessons
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-sm font-semibold tabular-nums">
                        <Zap className="h-3 w-3 text-amber-500" />
                        {s.xp.toLocaleString()}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {myRank > 0 && (
                <div className="mt-4 flex items-center justify-between rounded-xl border bg-muted/40 px-3 py-2 text-xs">
                  <span className="text-muted-foreground">Your rank</span>
                  <Badge className="rounded-full">#{myRank}</Badge>
                </div>
              )}
            </div>
          </Card>
        </Reveal>
      </div>

      {/* BENTO ROW 3 — Upcoming */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="h-full p-6">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <h3 className="text-lg font-semibold">Upcoming deadlines</h3>
                <p className="text-xs text-muted-foreground">Next 7 days</p>
              </div>
              <Link to="/calendar" className="inline-flex items-center text-sm text-primary">
                Open calendar <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </div>
            <ul className="space-y-2">
              {upcoming.map((d) => {
                const date = new Date(d.date);
                return (
                  <li
                    key={d.title}
                    className="group flex items-center gap-4 rounded-xl border bg-card/50 p-3 transition-all hover:border-primary/30 hover:bg-muted/40"
                  >
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary">
                      <div className="text-center leading-none">
                        <div className="text-[9px] font-semibold uppercase tracking-wider">
                          {date.toLocaleDateString(undefined, { month: "short" })}
                        </div>
                        <div className="mt-0.5 text-base font-bold tabular-nums">
                          {date.getDate()}
                        </div>
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{d.title}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {d.course} · {d.type}
                      </p>
                    </div>
                    <Badge variant="outline" className="rounded-full text-[10px]">
                      <Clock className="mr-1 h-3 w-3" /> Due soon
                    </Badge>
                  </li>
                );
              })}
            </ul>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="relative h-full overflow-hidden p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-violet-500/10" />
            <div className="relative flex h-full flex-col">
              <Sparkles className="h-5 w-5 text-primary" />
              <h3 className="mt-3 text-lg font-semibold leading-snug">
                Daily challenge
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Earn <span className="font-semibold text-foreground">+50 XP</span> by completing one lesson today.
              </p>
              <div className="mt-4 rounded-xl border bg-background/70 p-3 backdrop-blur">
                <p className="text-xs font-medium">"Patterns & best practices"</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  Introduction to Modern React · 22 min
                </p>
              </div>
              <Button asChild size="sm" className="mt-auto w-full rounded-full">
                <Link
                  to="/learn/$courseId/$lessonId"
                  params={{ courseId: resume.id, lessonId: "react-l5" }}
                >
                  Start challenge <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </PageShell>
  );
}
