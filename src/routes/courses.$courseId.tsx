import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, Circle, Clock, PlayCircle, Star, Users } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { findCourse, type Course } from "@/data/mock";

export const Route = createFileRoute("/courses/$courseId")({
  loader: ({ params }): Course => {
    const course = findCourse(params.courseId);
    if (!course) throw notFound();
    return course;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Course"} — EduDash` },
      { name: "description", content: loaderData?.description ?? "" },
      { property: "og:title", content: loaderData?.title ?? "" },
      { property: "og:description", content: loaderData?.description ?? "" },
      { property: "og:image", content: loaderData?.image ?? "" },
    ],
  }),
  component: CoursePage,
});

function CoursePage() {
  const course = Route.useLoaderData() as Course;
  const firstUnfinished =
    course.modules.flatMap((m) => m.lessons).find((l) => !l.completed) ??
    course.modules[0].lessons[0];

  return (
    <PageShell
      title={course.title}
      description={course.description}
      actions={
        <Button asChild size="lg" className="rounded-full">
          <Link to="/learn/$courseId/$lessonId" params={{ courseId: course.id, lessonId: firstUnfinished.id }}>
            <PlayCircle className="mr-2 h-4 w-4" />
            {course.progress > 0 ? "Resume course" : "Start course"}
          </Link>
        </Button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Reveal>
          <Card className="relative overflow-hidden border-0 p-0">
            <div className="relative h-64 w-full overflow-hidden sm:h-72">
              <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-t ${course.cover} from-background/95 via-background/40 to-transparent`} />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Badge variant="secondary" className="rounded-full bg-background/85 backdrop-blur">{course.category}</Badge>
                  <Badge variant="secondary" className="rounded-full bg-background/85 backdrop-blur">{course.level}</Badge>
                  <Badge variant="secondary" className="rounded-full bg-background/85 backdrop-blur">{course.duration}</Badge>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <Avatar className="h-10 w-10 ring-2 ring-background">
                    <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                      {course.instructorAvatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Instructor</p>
                    <p className="text-sm font-semibold">{course.instructor}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-6 border-t bg-background px-6 py-4 text-sm text-muted-foreground sm:px-8">
              <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {course.rating} rating</span>
              <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" /> {course.students.toLocaleString()} students</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {course.duration}</span>
            </div>
          </Card>

          <Reveal delay={0.05} className="mt-6">
            <h2 className="text-lg font-semibold">Syllabus</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {course.modules.length} modules · {course.modules.reduce((a, m) => a + m.lessons.length, 0)} lessons
            </p>
            <Accordion type="multiple" defaultValue={[course.modules[0].id]} className="mt-4">
              {course.modules.map((m, idx) => (
                <AccordionItem key={m.id} value={m.id} className="border-b">
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center gap-3 text-left">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {idx + 1}
                      </span>
                      <span className="font-medium">{m.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-1 pl-10">
                      {m.lessons.map((l) => (
                        <li key={l.id}>
                          <Link
                            to="/learn/$courseId/$lessonId"
                            params={{ courseId: course.id, lessonId: l.id }}
                            className="flex items-center justify-between rounded-md px-2 py-2 text-sm transition-colors hover:bg-muted"
                          >
                            <span className="flex items-center gap-3">
                              {l.completed ? (
                                <CheckCircle2 className="h-4 w-4 text-primary" />
                              ) : (
                                <Circle className="h-4 w-4 text-muted-foreground" />
                              )}
                              {l.title}
                            </span>
                            <span className="text-xs text-muted-foreground">{l.duration}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="sticky top-20 p-6">
            <p className="text-sm font-medium text-muted-foreground">Your progress</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tabular-nums">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="mt-4 h-1.5" />
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Completed</p>
                <p className="mt-1 font-semibold">
                  {course.modules.flatMap((m) => m.lessons).filter((l) => l.completed).length}
                </p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Remaining</p>
                <p className="mt-1 font-semibold">
                  {course.modules.flatMap((m) => m.lessons).filter((l) => !l.completed).length}
                </p>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </PageShell>
  );
}
