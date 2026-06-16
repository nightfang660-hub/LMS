import { createFileRoute } from "@tanstack/react-router";
import { Award, Download, GraduationCap, TrendingUp, BookOpen } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { grades, courses, user } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/grades")({
  head: () => ({
    meta: [
      { title: "Grades — EduDash" },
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
      <div className="grid gap-6 md:grid-cols-3">
        <Reveal>
          <Card className="p-6 rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm relative overflow-hidden group hover-lift">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-primary/10 transition-transform duration-700 group-hover:scale-150" />
            <div className="flex justify-between items-start relative">
              <div>
                <p className="text-sm font-black uppercase tracking-wider text-muted-foreground">GPA (4.0 scale)</p>
                <p className="mt-3 text-5xl font-black tracking-tight text-foreground">{gpa}</p>
                <p className="mt-2 text-xs font-semibold text-muted-foreground">Across {grades.length} active courses</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shadow-inner">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.05}>
          <Card className="p-6 rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm relative overflow-hidden group hover-lift">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-emerald-500/10 transition-transform duration-700 group-hover:scale-150" />
            <div className="flex justify-between items-start relative">
              <div>
                <p className="text-sm font-black uppercase tracking-wider text-muted-foreground">Average score</p>
                <p className="mt-3 text-5xl font-black tracking-tight text-foreground">{avg}%</p>
                <p className="mt-2 text-xs font-semibold text-muted-foreground">Weighted by credits</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center shadow-inner">
                <TrendingUp className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="p-6 rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm relative overflow-hidden group hover-lift">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-amber-500/10 transition-transform duration-700 group-hover:scale-150" />
            <div className="flex justify-between items-start relative">
              <div>
                <p className="text-sm font-black uppercase tracking-wider text-muted-foreground">Certificates</p>
                <p className="mt-3 text-5xl font-black tracking-tight text-foreground">3</p>
                <p className="mt-2 text-xs font-semibold text-muted-foreground">Earned this term</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-amber-500/20 flex items-center justify-center shadow-inner">
                <Award className="h-6 w-6 text-amber-600 dark:text-amber-400" />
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
                <TableHead className="py-5 pl-6 font-black uppercase tracking-wider text-foreground">Course</TableHead>
                <TableHead className="text-center py-5 font-black uppercase tracking-wider text-foreground">Credits</TableHead>
                <TableHead className="text-center py-5 font-black uppercase tracking-wider text-foreground">Score</TableHead>
                <TableHead className="text-center py-5 pr-6 font-black uppercase tracking-wider text-foreground">Letter</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grades.map((g, i) => (
                <TableRow key={g.course} className={`hover:bg-muted/20 border-border/50 transition-colors ${i === grades.length - 1 ? 'border-none' : ''}`}>
                  <TableCell className="font-bold py-5 pl-6 text-foreground flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hidden sm:flex">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </div>
                    {g.course}
                  </TableCell>
                  <TableCell className="text-center font-medium text-muted-foreground py-5">{g.credits}</TableCell>
                  <TableCell className="text-center font-bold py-5 tabular-nums">{g.score}</TableCell>
                  <TableCell className="text-center font-black py-5 pr-6 text-primary">{g.letter}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="flex items-center gap-3 mt-16 mb-6">
          <div className="h-8 w-2 rounded-full bg-primary"></div>
          <h2 className="text-xl font-black uppercase tracking-wider text-foreground">Certificates</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {grades.slice(0, 3).map((g) => {
            const courseData = courses.find((c) => c.title === g.course);
            if (!courseData) return null;
            return (
              <Card key={g.course} className="hover-lift overflow-hidden p-0 rounded-3xl border-border/50 shadow-xl group bg-card">
                <div className={`relative h-40 bg-black`}>
                  <img src={courseData.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"></div>
                  <div className="relative flex h-full flex-col items-center justify-center text-center pt-2">
                    <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl mb-3 rotate-3 group-hover:rotate-0 transition-transform duration-300">
                      <Award className="h-7 w-7 text-white drop-shadow-lg" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white drop-shadow-sm bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      Certificate of Completion
                    </p>
                  </div>
                </div>
                <div className="p-5 relative">
                  <p className="font-bold text-base leading-snug text-foreground line-clamp-1">{g.course}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">Awarded to <span className="font-bold text-foreground">{user.name}</span></p>
                  <Button size="sm" className="mt-5 w-full rounded-full shadow-md font-bold" onClick={() => toast.success("Downloading PDF")}>
                    <Download className="mr-2 h-4 w-4" /> Download Certificate
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Reveal>
    </PageShell>
  );
}
