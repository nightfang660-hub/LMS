import { createFileRoute } from "@tanstack/react-router";
import { Activity, UserCheck, Clock, UserMinus } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { attendance } from "@/data/mock";

export const Route = createFileRoute("/attendance")({
  head: () => ({
    meta: [
      { title: "Attendance — EduDash" },
      { name: "description", content: "Track your attendance across every live class and lab." },
    ],
  }),
  component: AttendancePage,
});

function AttendancePage() {
  const total = attendance.length;
  const present = attendance.filter((a) => a.status === "Present").length;
  const late = attendance.filter((a) => a.status === "Late").length;
  const absent = attendance.filter((a) => a.status === "Absent").length;
  const rate = Math.round((present / total) * 100);

  const tone = (s: string) =>
    s === "Present"
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
      : s === "Late"
      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
      : s === "Absent"
      ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
      : "bg-blue-500/15 text-blue-700 dark:text-blue-300";

  return (
    <PageShell title="Attendance" description="Your live class and lab participation at a glance.">
      <div className="grid gap-6 md:grid-cols-4">
        <Reveal>
          <Card className="p-6 rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm relative overflow-hidden group hover-lift">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-primary/10 transition-transform duration-700 group-hover:scale-150" />
            <div className="relative w-full">
              <p className="text-sm font-black uppercase tracking-wider text-muted-foreground">Attendance rate</p>
              <div className="mt-3 flex items-end justify-between">
                <p className="text-5xl font-black tracking-tight text-foreground">{rate}%</p>
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shadow-inner">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
              </div>
              <Progress value={rate} className="mt-5 h-2 bg-primary/20" />
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.05}>
          <Card className="p-6 rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm relative overflow-hidden group hover-lift">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-emerald-500/10 transition-transform duration-700 group-hover:scale-150" />
            <div className="flex justify-between items-start relative h-full">
              <div className="flex flex-col h-full justify-between">
                <p className="text-sm font-black uppercase tracking-wider text-muted-foreground">Present</p>
                <p className="mt-4 text-5xl font-black tracking-tight text-emerald-600 dark:text-emerald-400">{present}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center shadow-inner">
                <UserCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="p-6 rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm relative overflow-hidden group hover-lift">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-amber-500/10 transition-transform duration-700 group-hover:scale-150" />
            <div className="flex justify-between items-start relative h-full">
              <div className="flex flex-col h-full justify-between">
                <p className="text-sm font-black uppercase tracking-wider text-muted-foreground">Late</p>
                <p className="mt-4 text-5xl font-black tracking-tight text-amber-600 dark:text-amber-400">{late}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-amber-500/20 flex items-center justify-center shadow-inner">
                <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.15}>
          <Card className="p-6 rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm relative overflow-hidden group hover-lift">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-rose-500/10 transition-transform duration-700 group-hover:scale-150" />
            <div className="flex justify-between items-start relative h-full">
              <div className="flex flex-col h-full justify-between">
                <p className="text-sm font-black uppercase tracking-wider text-muted-foreground">Absent</p>
                <p className="mt-4 text-5xl font-black tracking-tight text-rose-600 dark:text-rose-400">{absent}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-rose-500/20 flex items-center justify-center shadow-inner">
                <UserMinus className="h-6 w-6 text-rose-600 dark:text-rose-400" />
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <Reveal delay={0.05}>
        <Card className="mt-10 p-0 rounded-3xl border-border/50 shadow-xl overflow-hidden bg-card/50 backdrop-blur-sm">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="py-5 pl-6 font-black uppercase tracking-wider text-foreground">Date</TableHead>
                <TableHead className="py-5 font-black uppercase tracking-wider text-foreground">Course</TableHead>
                <TableHead className="py-5 font-black uppercase tracking-wider text-foreground">Session</TableHead>
                <TableHead className="text-center py-5 pr-6 font-black uppercase tracking-wider text-foreground">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.map((row, i) => (
                <TableRow key={row.date + row.session} className={`hover:bg-muted/20 border-border/50 transition-colors ${i === attendance.length - 1 ? 'border-none' : ''}`}>
                  <TableCell className="font-semibold text-muted-foreground py-5 pl-6">
                    {new Date(row.date).toLocaleDateString(undefined, { month: "short", day: "2-digit" })}
                  </TableCell>
                  <TableCell className="font-bold py-5 text-foreground">{row.course}</TableCell>
                  <TableCell className="font-medium text-muted-foreground py-5">{row.session}</TableCell>
                  <TableCell className="text-center py-5 pr-6">
                    <Badge className={`rounded-full px-4 py-1.5 font-bold shadow-sm border-none ${tone(row.status)}`} variant="secondary">
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Reveal>
    </PageShell>
  );
}
