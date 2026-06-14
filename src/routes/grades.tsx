import { createFileRoute } from "@tanstack/react-router";
import { Award, Download } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { grades } from "@/data/mock";

export const Route = createFileRoute("/grades")({
  head: () => ({
    meta: [
      { title: "Grades — Lumen" },
      { name: "description", content: "View your grades and download earned certificates." },
    ],
  }),
  component: GradesPage,
});

function GradesPage() {
  const gpa = (grades.reduce((sum, g) => sum + (g.score / 100) * 4 * g.credits, 0) /
    grades.reduce((s, g) => s + g.credits, 0)).toFixed(2);
  const avg = Math.round(grades.reduce((s, g) => s + g.score, 0) / grades.length);

  return (
    <PageShell title="Grades & certificates" description="Your academic record and credentials in one place.">
      <div className="grid gap-5 md:grid-cols-3">
        <Reveal>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground">GPA (4.0 scale)</p>
            <p className="mt-2 text-4xl font-semibold tabular-nums">{gpa}</p>
            <p className="mt-2 text-xs text-muted-foreground">Across {grades.length} active courses</p>
          </Card>
        </Reveal>
        <Reveal delay={0.05}>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Average score</p>
            <p className="mt-2 text-4xl font-semibold tabular-nums">{avg}%</p>
            <p className="mt-2 text-xs text-muted-foreground">Weighted by credits</p>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground">Certificates</p>
            <p className="mt-2 text-4xl font-semibold tabular-nums">3</p>
            <p className="mt-2 text-xs text-muted-foreground">Earned this term</p>
          </Card>
        </Reveal>
      </div>

      <Reveal delay={0.05}>
        <Card className="mt-8 p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead className="text-right">Credits</TableHead>
                <TableHead className="text-right">Score</TableHead>
                <TableHead className="text-right">Letter</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grades.map((g) => (
                <TableRow key={g.course}>
                  <TableCell className="font-medium">{g.course}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{g.credits}</TableCell>
                  <TableCell className="text-right tabular-nums">{g.score}</TableCell>
                  <TableCell className="text-right font-semibold">{g.letter}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="mt-10 text-lg font-semibold">Certificates</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {grades.slice(0, 3).map((g) => (
            <Card key={g.course} className="hover-lift overflow-hidden p-0">
              <div className="flex h-28 items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <div className="p-5">
                <p className="text-xs text-muted-foreground">Certificate of completion</p>
                <p className="mt-1 line-clamp-2 font-semibold">{g.course}</p>
                <Button variant="ghost" size="sm" className="mt-3 -ml-3 rounded-full">
                  <Download className="mr-2 h-3.5 w-3.5" /> Download PDF
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Reveal>
    </PageShell>
  );
}
