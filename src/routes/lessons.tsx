import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, PlayCircle, Search } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/data/mock";

export const Route = createFileRoute("/lessons")({
  head: () => ({
    meta: [
      { title: "Lessons — EduDash" },
      { name: "description", content: "Every lesson across your enrolled courses, in one searchable list." },
    ],
  }),
  component: LessonsPage,
});

function LessonsPage() {
  const [q, setQ] = useState("");
  const all = useMemo(
    () =>
      courses
        .filter((c) => c.enrolled)
        .flatMap((c) =>
          c.modules.flatMap((m) =>
            m.lessons.map((l) => ({ ...l, course: c, module: m })),
          ),
        ),
    [],
  );
  const filtered = all.filter((l) =>
    q === "" ? true : (l.title + l.course.title + l.module.title).toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <PageShell title="Lessons" description="Pick up exactly where you left off.">
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search lessons, modules or courses…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="h-11 rounded-full bg-muted/40 pl-10"
        />
      </div>

      <div className="mt-8 grid gap-3">
        {filtered.map((l, i) => (
          <Reveal key={l.id} delay={i * 0.02}>
            <Link
              to="/learn/$courseId/$lessonId"
              params={{ courseId: l.course.id, lessonId: l.id }}
            >
              <Card className="hover-lift flex items-center gap-4 overflow-hidden p-0">
                <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden sm:block">
                  <img src={l.course.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <div className={`absolute inset-0 bg-gradient-to-tr ${l.course.cover}`} />
                  <div className="absolute inset-0 grid place-items-center">
                    <PlayCircle className="h-7 w-7 text-background drop-shadow" />
                  </div>
                </div>
                <div className="min-w-0 flex-1 py-4 pr-4 sm:py-5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <span>{l.course.title}</span>
                    <span>·</span>
                    <span>{l.module.title}</span>
                  </div>
                  <p className="mt-1 truncate font-medium">{l.title}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {l.duration}</span>
                    {l.completed ? (
                      <span className="inline-flex items-center gap-1 text-primary">
                        <CheckCircle2 className="h-3 w-3" /> Completed
                      </span>
                    ) : (
                      <Badge variant="secondary" className="rounded-full">Up next</Badge>
                    )}
                  </div>
                </div>
              </Card>
            </Link>
          </Reveal>
        ))}
        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">No lessons match your search.</p>
        )}
      </div>
    </PageShell>
  );
}
