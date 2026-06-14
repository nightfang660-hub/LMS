import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Star, Users, Clock } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/data/mock";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Course catalog — Lumen" },
      { name: "description", content: "Browse, search and enroll in courses across every discipline." },
    ],
  }),
  component: Catalog,
});

const categories = ["All", "Web Development", "Computer Science", "Design", "Mathematics", "Data Science", "Communication"];

function Catalog() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesQ = q === "" || (c.title + c.instructor + c.category).toLowerCase().includes(q.toLowerCase());
      const matchesC = cat === "All" || c.category === cat;
      return matchesQ && matchesC;
    });
  }, [q, cat]);

  return (
    <PageShell
      title="Course catalog"
      description="A curated library of courses to grow your skills, your way."
    >
      <div className="flex flex-col gap-4">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by title, topic or instructor…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-11 rounded-full bg-muted/40 pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                cat === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.04}>
            <Link to="/courses/$courseId" params={{ courseId: c.id }} className="block h-full">
              <Card className="hover-lift flex h-full flex-col overflow-hidden p-0">
                <div className={`h-32 bg-gradient-to-br ${c.cover}`} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <span>{c.category}</span>
                    <span>·</span>
                    <span>{c.level}</span>
                  </div>
                  <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{c.instructor}</p>
                  <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-primary text-primary" /> {c.rating}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {c.students.toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {c.duration}
                    </span>
                  </div>
                  {c.enrolled && (
                    <Badge variant="secondary" className="mt-4 w-fit rounded-full">Enrolled</Badge>
                  )}
                </div>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="mt-16 text-center text-sm text-muted-foreground">
          No courses match your filters. Try a different search.
        </div>
      )}
    </PageShell>
  );
}
