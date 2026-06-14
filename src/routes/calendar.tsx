import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { deadlines } from "@/data/mock";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Calendar — Lumen" },
      { name: "description", content: "Stay on top of every deadline and live class." },
    ],
  }),
  component: CalendarPage,
});

function CalendarPage() {
  const [cursor, setCursor] = useState(new Date(2026, 5, 1)); // June 2026
  const monthLabel = cursor.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: { date?: Date; events: typeof deadlines }[] = [];
  for (let i = 0; i < startDay; i++) cells.push({ events: [] });
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const iso = date.toISOString().slice(0, 10);
    cells.push({ date, events: deadlines.filter((e) => e.date === iso) });
  }

  const typeColor = (t: string) =>
    t === "Quiz" ? "bg-warning/20 text-foreground" :
    t === "Live class" ? "bg-primary/15 text-primary" :
    "bg-muted text-foreground";

  return (
    <PageShell title="Calendar" description="Deadlines, quizzes and live classes in one calm view.">
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Reveal>
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{monthLabel}</h2>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setCursor(new Date(year, month - 1, 1))}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setCursor(new Date(year, month + 1, 1))}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-7 gap-1 text-center text-[11px] uppercase tracking-wider text-muted-foreground">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d} className="py-1.5">{d}</div>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {cells.map((c, i) => (
                <div key={i} className={`min-h-24 rounded-lg border p-1.5 text-left text-xs ${c.date ? "bg-background" : "bg-muted/30"}`}>
                  {c.date && (
                    <>
                      <div className="mb-1 text-[11px] font-medium text-muted-foreground">
                        {c.date.getDate()}
                      </div>
                      <div className="space-y-1">
                        {c.events.map((e) => (
                          <div key={e.title} className={`truncate rounded-md px-1.5 py-0.5 text-[10px] ${typeColor(e.type)}`}>
                            {e.title}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="p-6">
            <h3 className="font-semibold">Agenda</h3>
            <ul className="mt-4 space-y-3">
              {deadlines.map((d) => (
                <li key={d.title} className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-muted text-xs font-semibold">
                    {new Date(d.date).toLocaleDateString(undefined, { day: "2-digit", month: "short" })}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{d.title}</p>
                    <p className="text-xs text-muted-foreground">{d.course}</p>
                  </div>
                  <Badge variant="secondary" className="rounded-full text-[10px]">{d.type}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </PageShell>
  );
}
