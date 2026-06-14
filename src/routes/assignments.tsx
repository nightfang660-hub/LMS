import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ClipboardList, Clock, FileText } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { assignments } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/assignments")({
  head: () => ({
    meta: [
      { title: "Assignments & quizzes — Lumen" },
      { name: "description", content: "Track every assignment and quiz across your courses." },
    ],
  }),
  component: AssignmentsPage,
});

function AssignmentsPage() {
  const groups = {
    upcoming: assignments.filter((a) => a.status === "upcoming"),
    submitted: assignments.filter((a) => a.status === "submitted"),
    graded: assignments.filter((a) => a.status === "graded"),
  };

  return (
    <PageShell title="Assignments & quizzes" description="Submit work, take quizzes, and check your grades.">
      <Tabs defaultValue="upcoming">
        <TabsList className="rounded-full">
          <TabsTrigger value="upcoming" className="rounded-full">
            Upcoming <Badge variant="secondary" className="ml-2 rounded-full">{groups.upcoming.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="submitted" className="rounded-full">
            Submitted <Badge variant="secondary" className="ml-2 rounded-full">{groups.submitted.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="graded" className="rounded-full">
            Graded <Badge variant="secondary" className="ml-2 rounded-full">{groups.graded.length}</Badge>
          </TabsTrigger>
        </TabsList>

        {(Object.keys(groups) as (keyof typeof groups)[]).map((key) => (
          <TabsContent key={key} value={key} className="mt-6">
            <div className="grid gap-3">
              {groups[key].map((a, i) => (
                <Reveal key={a.id} delay={i * 0.04}>
                  <Card className="flex items-center gap-4 p-5">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-muted">
                      {a.type === "Quiz" ? (
                        <ClipboardList className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.course} · {a.type}</p>
                    </div>
                    <div className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:inline-flex">
                      <Clock className="h-3.5 w-3.5" /> {a.due}
                    </div>
                    {a.grade ? (
                      <Badge className="rounded-full" variant="secondary">
                        <CheckCircle2 className="mr-1 h-3 w-3 text-primary" /> {a.grade}
                      </Badge>
                    ) : key === "upcoming" ? (
                      <Button size="sm" className="rounded-full" onClick={() => toast.success(`Started: ${a.title}`)}>Start</Button>
                    ) : (
                      <Badge variant="secondary" className="rounded-full">Submitted</Badge>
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
