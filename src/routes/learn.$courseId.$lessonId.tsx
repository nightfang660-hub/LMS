import { useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { findCourse, type Course } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/learn/$courseId/$lessonId")({
  loader: ({ params }) => {
    const course = findCourse(params.courseId);
    if (!course) throw notFound();
    const flat = course.modules.flatMap((m) =>
      m.lessons.map((l) => ({ ...l, moduleTitle: m.title })),
    );
    const idx = flat.findIndex((l) => l.id === params.lessonId);
    if (idx === -1) throw notFound();
    return { course, flat, idx } as {
      course: typeof course;
      flat: Array<(typeof flat)[number]>;
      idx: number;
    };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.flat[loaderData.idx].title ?? "Lesson"} — Lumen` },
    ],
  }),
  component: Player,
});

function Player() {
  const { course, flat, idx } = Route.useLoaderData() as {
    course: Course;
    flat: Array<Course["modules"][number]["lessons"][number] & { moduleTitle: string }>;
    idx: number;
  };
  const lesson = flat[idx];
  const prev = flat[idx - 1];
  const next = flat[idx + 1];
  const [notes, setNotes] = useState("");
  const completedCount = useMemo(() => flat.filter((l) => l.completed).length, [flat]);

  return (
    <div className="grid min-h-[calc(100vh-3.5rem)] grid-cols-1 lg:grid-cols-[1fr_340px]">
      <div className="border-r">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
          <Link
            to="/courses/$courseId"
            params={{ courseId: course.id }}
            className="inline-flex items-center text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to {course.title}
          </Link>

          <Reveal>
            <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-2xl">
              <img src={course.image} alt={course.title} referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-tr ${course.cover} from-background/70 via-background/20 to-transparent`} />
              <div className="relative grid h-full place-items-center">
                <button
                  className="grid h-16 w-16 place-items-center rounded-full bg-background/85 shadow-lg backdrop-blur transition-transform hover:scale-105"
                  aria-label="Play"
                  onClick={() => toast.success(`Playing: ${lesson.title}`)}
                >
                  <PlayCircle className="h-8 w-8 text-primary" />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{lesson.moduleTitle}</p>
              <h1 className="mt-1 text-2xl font-semibold">{lesson.title}</h1>
            </div>
            <Button
              variant="secondary"
              className="rounded-full"
              onClick={() => toast.success("Lesson marked complete")}
            >
              <Check className="mr-2 h-4 w-4" /> Mark complete
            </Button>
          </div>

          <Tabs defaultValue="overview" className="mt-6">
            <TabsList className="rounded-full">
              <TabsTrigger value="overview" className="rounded-full">Overview</TabsTrigger>
              <TabsTrigger value="notes" className="rounded-full">Notes</TabsTrigger>
              <TabsTrigger value="resources" className="rounded-full">Resources</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-5 text-sm leading-relaxed text-muted-foreground">
              <p>
                In this lesson we'll walk through the patterns that make {course.title.toLowerCase()} feel natural in real
                projects. You'll see worked examples, then practice each idea in a short exercise.
              </p>
              <ul className="mt-4 list-disc space-y-1 pl-5">
                <li>Why this pattern exists and the problem it solves</li>
                <li>A small, real example you can run end-to-end</li>
                <li>Common pitfalls and how to spot them in code review</li>
              </ul>
            </TabsContent>
            <TabsContent value="notes" className="mt-5">
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Capture your thoughts as you watch…"
                className="min-h-[160px] resize-y rounded-xl"
              />
              <p className="mt-2 text-xs text-muted-foreground">Notes are saved per lesson on your device.</p>
            </TabsContent>
            <TabsContent value="resources" className="mt-5 space-y-2 text-sm">
              {["Lesson slides (PDF)", "Code sandbox link", "Further reading list"].map((r) => (
                <div key={r} className="flex items-center justify-between rounded-lg border p-3">
                  <span>{r}</span>
                  <Button variant="ghost" size="sm" className="rounded-full">Open</Button>
                </div>
              ))}
            </TabsContent>
          </Tabs>

          <div className="mt-10 flex items-center justify-between border-t pt-6">
            {prev ? (
              <Button asChild variant="ghost" className="rounded-full">
                <Link to="/learn/$courseId/$lessonId" params={{ courseId: course.id, lessonId: prev.id }}>
                  <ArrowLeft className="mr-2 h-4 w-4" /> {prev.title}
                </Link>
              </Button>
            ) : <span />}
            {next && (
              <Button asChild className="rounded-full">
                <Link to="/learn/$courseId/$lessonId" params={{ courseId: course.id, lessonId: next.id }}>
                  {next.title} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      <aside className="bg-muted/30">
        <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto px-5 py-6">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Course progress
          </p>
          <Progress value={(completedCount / flat.length) * 100} className="mt-3 h-1.5" />
          <p className="mt-2 text-xs text-muted-foreground">
            {completedCount} of {flat.length} lessons complete
          </p>

          <div className="mt-6 space-y-5">
            {course.modules.map((m) => (
              <div key={m.id}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{m.title}</p>
                <ul className="mt-2 space-y-0.5">
                  {m.lessons.map((l) => {
                    const active = l.id === lesson.id;
                    return (
                      <li key={l.id}>
                        <Link
                          to="/learn/$courseId/$lessonId"
                          params={{ courseId: course.id, lessonId: l.id }}
                          className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors ${
                            active ? "bg-background shadow-sm" : "hover:bg-background/60"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {l.completed ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                            )}
                            <span className={`truncate ${active ? "font-medium" : ""}`}>{l.title}</span>
                          </span>
                          <span className="ml-2 shrink-0 text-[11px] text-muted-foreground">{l.duration}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
