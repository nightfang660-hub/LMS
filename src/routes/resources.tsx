import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText, FileVideo, FileSpreadsheet, Link2, Presentation, Search, FilterX } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { resources } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — EduDash" },
      { name: "description", content: "Slides, PDFs, datasets and more shared by your instructors." },
    ],
  }),
  component: ResourcesPage,
});

const iconFor = (t: string) => {
  switch (t) {
    case "PDF": return FileText;
    case "Slides": return Presentation;
    case "Video": return FileVideo;
    case "Dataset": return FileSpreadsheet;
    default: return Link2;
  }
};

const tintFor = (t: string) =>
  t === "PDF" ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
  : t === "Slides" ? "bg-violet-500/15 text-violet-600 dark:text-violet-300"
  : t === "Video" ? "bg-blue-500/15 text-blue-600 dark:text-blue-300"
  : t === "Dataset" ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
  : "bg-amber-500/15 text-amber-600 dark:text-amber-300";

function ResourcesPage() {
  const [q, setQ] = useState("");
  const [courseFilter, setCourseFilter] = useState<string>("All");

  const uniqueCourses = Array.from(new Set(resources.map((r) => r.course)));

  const filtered = resources.filter((r) => {
    const matchesQ = q === "" || r.title.toLowerCase().includes(q.toLowerCase()) || r.type.toLowerCase().includes(q.toLowerCase()) || r.course.toLowerCase().includes(q.toLowerCase());
    const matchesCourse = courseFilter === "All" || r.course === courseFilter;
    return matchesQ && matchesCourse;
  });

  return (
    <PageShell title="Resources" description="Reference material from your instructors, always one tap away.">
      <div className="space-y-6">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search resources by title, type, or subject…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-14 rounded-full bg-muted/40 pl-12 text-base border-border/50 shadow-sm focus-visible:ring-1 focus-visible:ring-primary/50"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-muted-foreground mr-2">Filters:</span>
          <Button
            variant={courseFilter === "All" ? "default" : "outline"}
            size="sm"
            className="rounded-full font-bold shadow-sm"
            onClick={() => setCourseFilter("All")}
          >
            All Subjects
          </Button>
          {uniqueCourses.map((course) => (
            <Button
              key={course}
              variant={courseFilter === course ? "default" : "outline"}
              size="sm"
              className="rounded-full font-semibold shadow-sm"
              onClick={() => setCourseFilter(course)}
            >
              {course}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((r, i) => {
          const Icon = iconFor(r.type);
          return (
            <Reveal key={r.id} delay={i * 0.04}>
              <Card className="hover-lift flex h-full flex-col p-6 rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm group">
                <div className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform group-hover:scale-105 ${tintFor(r.type)}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <div className="mt-5 flex-1">
                  <p className="font-bold text-lg leading-snug text-foreground">{r.title}</p>
                  <p className="mt-1.5 text-sm font-medium text-muted-foreground line-clamp-2">{r.course}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
                  <Badge variant="secondary" className="rounded-full px-3 py-1 font-bold shadow-sm bg-muted/80">{r.type} · {r.size}</Badge>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-10 w-10 rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
                    onClick={() => toast.success(`Downloading ${r.title}`)}
                  >
                    <Download className="h-5 w-5" />
                  </Button>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
      
      {filtered.length === 0 && (
        <Reveal>
          <div className="mt-16 flex flex-col items-center justify-center text-center p-8 border border-dashed border-border/50 rounded-3xl bg-muted/10">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <FilterX className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-foreground">No resources found</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-md">
              We couldn't find any resources matching your search for "{q}" in {courseFilter === "All" ? "any subject" : courseFilter}.
            </p>
            <Button variant="outline" className="mt-6 rounded-full font-bold" onClick={() => { setQ(""); setCourseFilter("All"); }}>
              Clear all filters
            </Button>
          </div>
        </Reveal>
      )}
    </PageShell>
  );
}
