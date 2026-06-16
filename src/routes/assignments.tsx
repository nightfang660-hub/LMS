import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ClipboardList, Clock, FileText, ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { assignments, type Assignment } from "@/data/mock";
import { toast } from "sonner";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/assignments")({
  head: () => ({
    meta: [
      { title: "Assignments & quizzes — Lumen" },
      { name: "description", content: "Track every assignment and quiz across your courses." },
    ],
  }),
  component: AssignmentsPage,
});

function QuizTakingView({ assignment, onBack, onSubmit }: { assignment: Assignment; onBack: () => void; onSubmit: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Mock questions based on the assignment type/title
  const questions = [
    {
      question: "What is the primary purpose of a Design System?",
      options: ["To slow down development", "To create a single source of truth for UI components", "To manage backend databases", "To replace designers entirely"],
      correct: 1
    },
    {
      question: "Which of the following is typically included in a design token?",
      options: ["Business logic", "API endpoints", "Color values and typography scales", "Database schemas"],
      correct: 2
    },
    {
      question: "Why is component reusability important?",
      options: ["It ensures visual consistency and speeds up development", "It makes the codebase harder to read", "It is only useful for small projects", "It increases bundle size unnecessarily"],
      correct: 0
    }
  ];

  const handleSelect = (option: string) => {
    setSelectedAnswers(prev => ({ ...prev, [currentQuestion]: option }));
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsSubmitted(true);
      onSubmit();
      toast.success("Assignment submitted successfully!");
    }
  }

  if (isSubmitted) {
    return (
      <PageShell title={assignment.title} description="Quiz Completed">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-24 w-24 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6 shadow-inner">
            <CheckCircle2 className="h-12 w-12 text-emerald-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight">Great Job!</h2>
          <p className="text-muted-foreground mb-8 max-w-sm">Your answers have been securely submitted. Your instructor will grade them shortly.</p>
          <Button onClick={onBack} size="lg" className="rounded-full px-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">Return to Assignments</Button>
        </div>
      </PageShell>
    );
  }

  const q = questions[currentQuestion];
  const progress = ((currentQuestion) / questions.length) * 100;

  return (
    <PageShell 
      title={assignment.title} 
      description={`Question ${currentQuestion + 1} of ${questions.length}`}
      actions={
        <Button variant="outline" onClick={onBack} className="rounded-full">
          <ArrowLeft className="h-4 w-4 mr-2" /> Exit Quiz
        </Button>
      }
    >
      <div className="max-w-3xl mx-auto mt-2 sm:mt-6">
        <div className="flex items-center justify-between mb-4 text-sm font-semibold text-muted-foreground uppercase tracking-widest">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2 mb-10 rounded-full" />
        
        <Reveal key={currentQuestion}>
          <Card className="p-8 sm:p-12 shadow-xl border-border/50 rounded-3xl bg-card">
            <Badge variant="secondary" className="mb-6 rounded-full font-bold uppercase tracking-wider text-primary bg-primary/10">Question {currentQuestion + 1}</Badge>
            <h3 className="text-2xl sm:text-3xl font-black mb-8 text-foreground leading-tight">{q.question}</h3>
            
            <div className="grid gap-4">
              {q.options.map((opt, idx) => {
                const isSelected = selectedAnswers[currentQuestion] === opt;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(opt)}
                    className={`flex items-center text-left w-full p-5 rounded-2xl border-2 transition-all duration-300 ${isSelected ? 'border-primary bg-primary/5 text-primary shadow-sm shadow-primary/10 scale-[1.01]' : 'border-border/60 hover:border-primary/50 hover:bg-muted/50 text-foreground'}`}
                  >
                    <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center mr-4 shrink-0 transition-colors ${isSelected ? 'border-primary' : 'border-muted-foreground/30'}`}>
                      {isSelected && <div className="h-3 w-3 rounded-full bg-primary" />}
                    </div>
                    <span className="text-base sm:text-lg font-medium">{opt}</span>
                  </button>
                )
              })}
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-border/50">
               <div className="text-sm font-medium text-muted-foreground">
                 {selectedAnswers[currentQuestion] ? "Ready to proceed" : "Please select an answer"}
               </div>
               <Button 
                 size="lg" 
                 className="rounded-full px-10 w-full sm:w-auto shadow-lg shadow-primary/20 transition-transform hover:scale-105" 
                 disabled={!selectedAnswers[currentQuestion]}
                 onClick={handleNext}
               >
                 {currentQuestion < questions.length - 1 ? "Next Question" : "Submit Quiz"}
               </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </PageShell>
  );
}

function AssignmentsPage() {
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null);
  const [localAssignments, setLocalAssignments] = useState(assignments);

  if (activeAssignment) {
    return (
      <QuizTakingView 
        assignment={activeAssignment} 
        onBack={() => setActiveAssignment(null)} 
        onSubmit={() => {
          setLocalAssignments(prev => prev.map(a => 
            a.id === activeAssignment.id ? { ...a, status: "submitted" } : a
          ));
        }}
      />
    );
  }

  const groups = {
    upcoming: localAssignments.filter((a) => a.status === "upcoming"),
    submitted: localAssignments.filter((a) => a.status === "submitted"),
    graded: localAssignments.filter((a) => a.status === "graded"),
  };

  return (
    <PageShell title="Assignments & quizzes" description="Submit work, take quizzes, and check your grades.">
      <Tabs defaultValue="upcoming">
        <TabsList className="rounded-full mb-2">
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
                  <Card className="flex items-center gap-4 p-5 hover:shadow-md transition-shadow">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10">
                      {a.type === "Quiz" ? (
                        <ClipboardList className="h-5 w-5 text-primary" />
                      ) : (
                        <FileText className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold text-foreground">{a.title}</p>
                      <p className="text-xs font-medium text-muted-foreground mt-0.5">{a.course} · {a.type}</p>
                    </div>
                    <div className="hidden items-center gap-1.5 text-sm font-semibold text-muted-foreground sm:inline-flex bg-muted px-3 py-1.5 rounded-full">
                      <Clock className="h-3.5 w-3.5" /> {a.due}
                    </div>
                    {a.grade ? (
                      <Badge className="rounded-full px-3 py-1 font-bold" variant="secondary">
                        <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-primary" /> {a.grade}
                      </Badge>
                    ) : key === "upcoming" ? (
                      <Button size="sm" className="rounded-full font-bold px-6 shadow-sm hover:scale-105 transition-transform" onClick={() => setActiveAssignment(a)}>
                        Start
                      </Button>
                    ) : (
                      <Badge variant="secondary" className="rounded-full px-3 py-1 font-bold">Submitted</Badge>
                    )}
                  </Card>
                </Reveal>
              ))}
              {groups[key].length === 0 && (
                <div className="py-20 text-center">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                    <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-lg font-bold text-foreground">You're all caught up!</p>
                  <p className="text-sm text-muted-foreground mt-1">No assignments in this category.</p>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </PageShell>
  );
}
