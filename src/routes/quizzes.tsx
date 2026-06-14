import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, HelpCircle } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { assignments } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/quizzes")({
  head: () => ({
    meta: [
      { title: "Quizzes & Exams — EduDash" },
      { name: "description", content: "All your quizzes and exams in one place." },
    ],
  }),
  component: QuizzesPage,
});

function QuizzesPage() {
  const quizzes = assignments.filter((a) => a.type === "Quiz");
  const groups = {
    upcoming: quizzes.filter((a) => a.status === "upcoming"),
    completed: quizzes.filter((a) => a.status !== "upcoming"),
  };

  return (
    <PageShell title="Quizzes & Exams" description="Test your knowledge and track your scores.">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Average score", value: "92%", tint: "from-emerald-500/20 to-emerald-500/5" },
          { label: "Quizzes taken", value: "18", tint: "from-blue-500/20 to-blue-500/5" },
          { label: "Upcoming", value: String(groups.upcoming.length), tint: "from-amber-500/20 to-amber-500/5" },
        ].map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <Card className={`bg-gradient-to-br ${s.tint} border-0 p-6`}>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-3xl font-semibold tabular-nums">{s.value}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Tabs defaultValue="upcoming" className="mt-8">
        <TabsList className="rounded-full">
          <TabsTrigger value="upcoming" className="rounded-full">
            Upcoming <Badge variant="secondary" className="ml-2 rounded-full">{groups.upcoming.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="rounded-full">
            Completed <Badge variant="secondary" className="ml-2 rounded-full">{groups.completed.length}</Badge>
          </TabsTrigger>
        </TabsList>

        {(Object.keys(groups) as (keyof typeof groups)[]).map((key) => (
          <TabsContent key={key} value={key} className="mt-6">
            <div className="grid gap-3">
              {groups[key].map((a, i) => (
                <Reveal key={a.id} delay={i * 0.04}>
                  <Card className="flex items-center gap-4 p-5">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <HelpCircle className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.course}</p>
                    </div>
                    <div className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:inline-flex">
                      <Clock className="h-3.5 w-3.5" /> {a.due}
                    </div>
                    {a.grade ? (
                      <Badge className="rounded-full" variant="secondary">
                        <CheckCircle2 className="mr-1 h-3 w-3 text-primary" /> {a.grade}
                      </Badge>
                    ) : (
                      <Button size="sm" className="rounded-full" onClick={() => toast.success("Quiz started")}>
                        Start
                      </Button>
                    )}
                  </Card>
                </Reveal>
              ))}
              {groups[key].length === 0 && (
                <p className="py-10 text-center text-sm text-muted-foreground">Nothing here yet.</p>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </PageShell>
  );
}
