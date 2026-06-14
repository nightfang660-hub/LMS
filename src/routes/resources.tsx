import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText, FileVideo, FileSpreadsheet, Link2, Presentation, Search } from "lucide-react";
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
  const filtered = resources.filter((r) =>
    q === "" ? true : (r.title + r.course + r.type).toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <PageShell title="Resources" description="Reference material from your instructors, always one tap away.">
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search resources…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="h-11 rounded-full bg-muted/40 pl-10"
        />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((r, i) => {
          const Icon = iconFor(r.type);
          return (
            <Reveal key={r.id} delay={i * 0.04}>
              <Card className="hover-lift flex h-full flex-col p-5">
                <div className={`grid h-11 w-11 place-items-center rounded-xl ${tintFor(r.type)}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-semibold leading-snug">{r.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.course}</p>
                <div className="mt-4 flex items-center justify-between">
                  <Badge variant="secondary" className="rounded-full">{r.type} · {r.size}</Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="rounded-full"
                    onClick={() => toast.success(`Opening ${r.title}`)}
                  >
                    <Download className="mr-1.5 h-3.5 w-3.5" /> Open
                  </Button>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">No resources match your search.</p>
      )}
    </PageShell>
  );
}
