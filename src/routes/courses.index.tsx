import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Star, Users, Clock, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CourseImage } from "@/components/course-image";
import { courses } from "@/data/mock";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "My Courses — EduDash" },
      { name: "description", content: "Browse, search and enroll in courses across every discipline." },
    ],
  }),
  component: Catalog,
});

const categories = ["All", "Web Development", "Computer Science", "Design", "Mathematics", "Data Science", "Communication"];

function Catalog() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesQ = q === "" || (c.title + c.instructor + c.category).toLowerCase().includes(q.toLowerCase());
      const matchesC = cat === "All" || c.category === cat;
      return matchesQ && matchesC;
    });
  }, [q, cat]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  useEffect(() => { setPage(1); }, [q, cat]);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <PageShell
      title="My Courses"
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
        {paginated.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.04}>
            <Link to="/courses/$courseId" params={{ courseId: c.id }} className="block h-full">
              <Card className="hover-lift flex h-full flex-col overflow-hidden p-0">
                <div className="relative h-40 overflow-hidden">
                  <CourseImage
                    src={c.image}
                    alt={c.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${c.cover}`} />
                  <Badge variant="secondary" className="absolute left-3 top-3 rounded-full bg-background/85 backdrop-blur">
                    {c.category}
                  </Badge>
                  {c.enrolled && (
                    <Badge className="absolute right-3 top-3 rounded-full bg-primary text-primary-foreground">
                      Enrolled
                    </Badge>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <BookOpen className="h-3 w-3" />
                    <span>{c.level}</span>
                  </div>
                  <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{c.instructor}</p>
                  <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
                  {c.enrolled && (
                    <div className="mt-4 space-y-1.5">
                      <div className="flex justify-between text-[11px] text-muted-foreground">
                        <span>Progress</span>
                        <span className="tabular-nums">{c.progress}%</span>
                      </div>
                      <Progress value={c.progress} className="h-1.5" />
                    </div>
                  )}
                  <div className="mt-auto flex items-center justify-between pt-5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {c.rating}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {c.students.toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {c.duration}
                    </span>
                  </div>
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

      {filtered.length > 0 && totalPages > 1 && (
        <div className="mt-8 flex items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-full"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Previous</span>
            </Button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <Button
                key={i}
                variant={page === i + 1 ? "default" : "ghost"}
                size="sm"
                onClick={() => setPage(i + 1)}
                className="h-8 w-8 rounded-full p-0 text-xs"
              >
                {i + 1}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-full"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
