import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  BookOpen,
  Zap,
  Video,
  Clock,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { deadlines } from "@/data/mock";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Calendar — EduDash" },
      { name: "description", content: "Stay on top of every deadline and live class." },
    ],
  }),
  component: CalendarPage,
});

type EventType = "Assignment" | "Quiz" | "Live class";

const EVENT_STYLES: Record<EventType, { bg: string; text: string; border: string; icon: React.ElementType; dot: string }> = {
  Quiz: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    icon: Zap,
    dot: "bg-amber-400",
  },
  "Live class": {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    icon: Video,
    dot: "bg-blue-400",
  },
  Assignment: {
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-200",
    icon: BookOpen,
    dot: "bg-indigo-400",
  },
};

const BADGE_STYLES: Record<EventType, string> = {
  Quiz: "bg-amber-100 text-amber-700",
  "Live class": "bg-blue-100 text-blue-700",
  Assignment: "bg-indigo-100 text-indigo-700",
};

function CalendarPage() {
  const [cursor, setCursor] = useState(new Date(2026, 5, 1));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const monthLabel = cursor.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  const startDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  const todayISO = today.toISOString().slice(0, 10);

  type Cell = { date?: Date; iso?: string; events: typeof deadlines };
  const cells: Cell[] = [];
  for (let i = 0; i < startDay; i++) cells.push({ events: [] });
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const iso = date.toISOString().slice(0, 10);
    cells.push({ date, iso, events: deadlines.filter((e) => e.date === iso) });
  }

  const selectedEvents = selectedDate
    ? deadlines.filter((e) => e.date === selectedDate)
    : [];

  const upcomingDeadlines = [...deadlines].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <PageShell title="Calendar" description="Deadlines, quizzes and live classes in one calm view.">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px] items-start">

        {/* ── Calendar Grid ── */}
        <Reveal>
          <Card className="overflow-hidden border border-border/60 shadow-soft rounded-[20px] p-0">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border/40">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center">
                  <CalendarDays className="h-5 w-5 text-indigo-500" />
                </div>
                <h2 className="text-xl font-bold tracking-tight text-foreground">{monthLabel}</h2>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full hover:bg-muted"
                  onClick={() => setCursor(new Date(year, month - 1, 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full px-4 h-9 text-xs font-semibold hover:bg-muted"
                  onClick={() => setCursor(new Date(2026, 5, 1))}
                >
                  Today
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 rounded-full hover:bg-muted"
                  onClick={() => setCursor(new Date(year, month + 1, 1))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-border/40 bg-muted/20">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div
                  key={d}
                  className="py-3 text-center text-[11px] font-bold uppercase tracking-widest text-muted-foreground"
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Cells */}
            <div className="grid grid-cols-7 divide-x divide-y divide-border/30">
              {cells.map((c, i) => {
                const isToday = c.iso === todayISO;
                const isSelected = c.iso === selectedDate;
                const hasEvents = c.events.length > 0;

                return (
                  <div
                    key={i}
                    onClick={() => c.iso && setSelectedDate(c.iso === selectedDate ? null : c.iso)}
                    className={`min-h-[110px] p-2.5 flex flex-col transition-colors cursor-default ${
                      c.date ? "cursor-pointer hover:bg-indigo-50/30" : ""
                    } ${isSelected ? "bg-indigo-50/60 ring-1 ring-inset ring-indigo-200" : ""} ${
                      !c.date ? "bg-muted/10" : ""
                    }`}
                  >
                    {c.date && (
                      <>
                        {/* Date number */}
                        <div className="mb-2 flex justify-end">
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                              isToday
                                ? "bg-indigo-600 text-white shadow-sm"
                                : isSelected
                                ? "bg-indigo-100 text-indigo-700"
                                : "text-foreground/80 hover:bg-muted"
                            }`}
                          >
                            {c.date.getDate()}
                          </span>
                        </div>

                        {/* Events */}
                        <div className="flex flex-col gap-1 flex-1">
                          {c.events.slice(0, 2).map((e) => {
                            const style = EVENT_STYLES[e.type as EventType];
                            const Icon = style?.icon;
                            return (
                              <div
                                key={e.title}
                                className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium leading-tight ${style?.bg} ${style?.text} ${style?.border}`}
                              >
                                {Icon && <Icon className="h-3 w-3 shrink-0" />}
                                <span className="truncate">{e.title}</span>
                              </div>
                            );
                          })}
                          {c.events.length > 2 && (
                            <div className="text-[10px] text-muted-foreground font-medium px-1">
                              +{c.events.length - 2} more
                            </div>
                          )}
                        </div>

                        {/* Bottom dot indicator */}
                        {hasEvents && (
                          <div className="flex gap-1 mt-1.5 justify-end">
                            {c.events.slice(0, 3).map((e, j) => {
                              const style = EVENT_STYLES[e.type as EventType];
                              return (
                                <span key={j} className={`h-1.5 w-1.5 rounded-full ${style?.dot}`} />
                              );
                            })}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-5 px-6 py-3 border-t border-border/40 bg-muted/10">
              {(Object.keys(EVENT_STYLES) as EventType[]).map((type) => (
                <div key={type} className="flex items-center gap-2 text-[12px] text-muted-foreground font-medium">
                  <span className={`h-2 w-2 rounded-full ${EVENT_STYLES[type].dot}`} />
                  {type}
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* ── Agenda Sidebar ── */}
        <Reveal delay={0.05}>
          <div className="flex flex-col gap-4">

            {/* Selected date details */}
            {selectedDate && selectedEvents.length > 0 && (
              <Card className="rounded-[20px] border border-indigo-100 bg-indigo-50/40 p-5 shadow-soft">
                <div className="flex items-center gap-2 mb-4">
                  <CalendarDays className="h-4 w-4 text-indigo-500" />
                  <h3 className="text-sm font-bold text-indigo-700">
                    {new Date(selectedDate + "T00:00:00").toLocaleDateString(undefined, {
                      weekday: "long", month: "long", day: "numeric",
                    })}
                  </h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {selectedEvents.map((e) => {
                    const style = EVENT_STYLES[e.type as EventType];
                    const Icon = style?.icon;
                    return (
                      <li key={e.title} className={`flex items-start gap-3 rounded-xl border p-3 ${style?.bg} ${style?.border}`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${style?.text} bg-white/60`}>
                          {Icon && <Icon className="h-4 w-4" />}
                        </div>
                        <div>
                          <p className={`text-sm font-semibold ${style?.text}`}>{e.title}</p>
                          <p className="text-[12px] text-muted-foreground mt-0.5">{e.course}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            )}

            {/* Full Agenda */}
            <Card className="rounded-[20px] border border-border/60 shadow-soft p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-[15px] font-bold text-foreground">Upcoming</h3>
                <span className="text-[11px] font-semibold text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-full">
                  {upcomingDeadlines.length} events
                </span>
              </div>

              <ul className="flex flex-col gap-1">
                {upcomingDeadlines.map((d) => {
                  const style = EVENT_STYLES[d.type as EventType];
                  const Icon = style?.icon;
                  const eventDate = new Date(d.date + "T00:00:00");
                  const isUpcoming = d.date >= todayISO;
                  const isEventToday = d.date === todayISO;

                  return (
                    <li key={d.title} className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/40 transition-colors">
                      {/* Date pill */}
                      <div className={`flex flex-col items-center justify-center h-12 w-12 shrink-0 rounded-2xl ${isEventToday ? "bg-indigo-600 text-white" : "bg-muted/50"}`}>
                        <span className={`text-[10px] font-bold uppercase tracking-wide ${isEventToday ? "text-indigo-100" : "text-muted-foreground"}`}>
                          {eventDate.toLocaleDateString(undefined, { month: "short" })}
                        </span>
                        <span className={`text-[17px] font-extrabold leading-tight ${isEventToday ? "text-white" : "text-foreground"}`}>
                          {eventDate.getDate()}
                        </span>
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{d.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[12px] text-muted-foreground truncate">{d.course}</span>
                        </div>
                      </div>

                      {/* Type badge */}
                      <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shrink-0 ${BADGE_STYLES[d.type as EventType]}`}>
                        {Icon && <Icon className="h-3 w-3" />}
                        {d.type}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Quick stats */}
              <div className="mt-5 pt-4 border-t border-border/40 grid grid-cols-3 gap-2">
                {(Object.keys(EVENT_STYLES) as EventType[]).map((type) => {
                  const count = deadlines.filter((d) => d.type === type).length;
                  const style = EVENT_STYLES[type];
                  return (
                    <div key={type} className={`rounded-xl p-3 text-center ${style.bg} border ${style.border}`}>
                      <div className={`text-lg font-extrabold ${style.text}`}>{count}</div>
                      <div className={`text-[11px] font-medium mt-0.5 ${style.text} opacity-80`}>{type}</div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
