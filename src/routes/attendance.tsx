import { createFileRoute } from "@tanstack/react-router";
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
      <div className="grid gap-4 md:grid-cols-4">
        <Reveal>
          <Card className="bg-gradient-to-br from-primary/15 to-primary/5 p-6 border-0">
            <p className="text-sm text-muted-foreground">Attendance rate</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums">{rate}%</p>
            <Progress value={rate} className="mt-3 h-1.5" />
          </Card>
        </Reveal>
        <Reveal delay={0.05}>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Present</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">{present}</p>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Late</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-amber-600 dark:text-amber-400">{late}</p>
          </Card>
        </Reveal>
        <Reveal delay={0.15}>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Absent</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-rose-600 dark:text-rose-400">{absent}</p>
          </Card>
        </Reveal>
      </div>

      <Reveal delay={0.05}>
        <Card className="mt-8 p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Session</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.map((row) => (
                <TableRow key={row.date + row.session}>
                  <TableCell className="text-muted-foreground">
                    {new Date(row.date).toLocaleDateString(undefined, { month: "short", day: "2-digit" })}
                  </TableCell>
                  <TableCell className="font-medium">{row.course}</TableCell>
                  <TableCell className="text-muted-foreground">{row.session}</TableCell>
                  <TableCell className="text-right">
                    <Badge className={`rounded-full ${tone(row.status)}`} variant="secondary">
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
