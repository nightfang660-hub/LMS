import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, PlayCircle, Search, Sparkles, BookOpen, Layers, Filter, MoreHorizontal, ArrowRight, Flame } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/data/mock";

export const Route = createFileRoute("/lessons")({
  head: () => ({
    meta: [
      { title: "Lessons — EduDash" },
      { name: "description", content: "Every lesson across your enrolled courses, in one searchable list." },
    ],
  }),
  component: LessonsPage,
});

function LessonsPage() {
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedSubject, setSelectedSubject] = useState<string>("All");

  const all = useMemo(() => {
    return courses
      .filter((c) => c.enrolled)
      .flatMap((c) => {
        let lessonNumber = 1;
        return c.modules.flatMap((m) =>
          m.lessons.map((l) => ({
            ...l,
            course: c,
            module: m,
            number: lessonNumber++,
          }))
        );
      });
  }, []);

  const uniqueSubjects = useMemo(() => {
    const map = new Map();
    all.forEach((l) => {
      if (!map.has(l.course.id)) {
        map.set(l.course.id, { id: l.course.id, title: l.course.title });
      }
    });
    return Array.from(map.values());
  }, [all]);

  const filtered = all.filter((l) => {
    const matchesSearch =
      q === "" ? true : (l.title + l.course.title + l.module.title).toLowerCase().includes(q.toLowerCase());
    const matchesSubject = selectedSubject === "All" ? true : l.course.id === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const upNextLesson = useMemo(() => all.find(l => !l.completed), [all]);

  const groupedLessons = useMemo(() => {
    const groups: Record<string, typeof all> = {};
    filtered.forEach(l => {
      if (!groups[l.course.id]) {
        groups[l.course.id] = [];
      }
      groups[l.course.id].push(l);
    });
    return groups;
  }, [filtered]);

  return (
    <PageShell>
      {/* Decorative background elements */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
      </div>

      {upNextLesson && (
        <Reveal>
          <div className="mb-10">
            <Card className="group relative overflow-hidden rounded-[2rem] border border-border/50 bg-card text-foreground shadow-xl transition-all duration-500 hover:shadow-primary/5 hover:-translate-y-1">
              <div className="grid md:grid-cols-[1fr_1.5fr] min-h-[380px]">
                {/* Content side (Left) */}
                <div className="flex flex-col justify-center p-8 sm:p-10 md:p-12 relative z-10 bg-card">
                  <div className="relative z-10">
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-primary mb-4 leading-[1.1] transition-colors duration-300">
                      {upNextLesson.course.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-8 text-sm sm:text-base max-w-lg leading-relaxed">
                      Master modern concepts and industry best practices to build scalable, maintainable applications. Jump right back in!
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-4">
                      <Link to="/learn/$courseId/$lessonId" params={{ courseId: upNextLesson.course.id, lessonId: upNextLesson.id }}>
                        <div className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/20 transition-transform hover:scale-105 cursor-pointer">
                          <PlayCircle className="h-5 w-5" /> Play
                        </div>
                      </Link>
                      <div className="flex items-center gap-2 bg-muted hover:bg-muted/80 border border-border px-6 py-3 rounded-full font-bold transition-colors text-foreground cursor-pointer">
                        + My List
                      </div>
                    </div>
                    
                    <div className="mt-8 flex items-center gap-6 text-xs font-medium text-muted-foreground">
                       <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Lesson {upNextLesson.number}</span>
                       <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {upNextLesson.duration} Total</span>
                    </div>
                  </div>
                </div>

                {/* Image side (Right) */}
                <div className="relative hidden md:block overflow-hidden bg-muted/30">
                  <img src={upNextLesson.course.image} alt="" className="h-full w-full object-cover object-center opacity-100 transition-transform duration-700 hover:scale-105" />
                  <div className={`absolute inset-0 bg-gradient-to-tr ${upNextLesson.course.cover} opacity-20 mix-blend-overlay`} />
                  <div className="absolute inset-0 grid place-items-center opacity-100 z-20 pointer-events-none">
                    <Link to="/learn/$courseId/$lessonId" params={{ courseId: upNextLesson.course.id, lessonId: upNextLesson.id }} className="pointer-events-auto">
                      <PlayCircle className="h-20 w-20 text-white/80 backdrop-blur-md rounded-full drop-shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:scale-110 cursor-pointer" />
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Reveal>
      )}

      <div className="relative flex flex-col gap-6 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full max-w-sm group">
            <div className="relative flex items-center">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary z-10 pointer-events-none" />
              <Input
                placeholder="Search lessons, topics, or skills..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="h-10 w-full rounded-full border-muted-foreground/20 bg-background/80 pl-10 pr-4 text-sm backdrop-blur-sm transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-sm"
              />
            </div>
          </div>

          {/* View toggles */}
          <div className="flex items-center gap-1 rounded-full border border-border/50 bg-background/50 p-1.5 backdrop-blur-sm shadow-sm shrink-0 w-fit">
            <button onClick={() => setView('grid')} className={`rounded-full p-2 transition-all ${view === 'grid' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:bg-muted'}`}>
              <Layers className="h-4 w-4" />
            </button>
            <button onClick={() => setView('list')} className={`rounded-full p-2 transition-all ${view === 'list' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:bg-muted'}`}>
              <BookOpen className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Subject Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
          <Filter className="h-4 w-4 text-muted-foreground shrink-0 mr-2" />
          <button
            onClick={() => setSelectedSubject("All")}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              selectedSubject === "All"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground border border-transparent"
            }`}
          >
            All Subjects
          </button>
          {uniqueSubjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => setSelectedSubject(subject.id)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                selectedSubject === subject.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
              }`}
            >
              {subject.title}
            </button>
          ))}
        </div>
      </div>

      {Object.entries(groupedLessons).map(([courseId, lessons], index) => {
        const course = lessons[0].course;
        return (
          <div key={courseId} className="mb-10">
            <Reveal delay={index * 0.1}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold tracking-tight text-foreground">{course.title}</h2>
                <button className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                  View All <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </Reveal>

            {view === 'grid' ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {lessons.map((l, i) => (
                  <Reveal key={l.id} delay={i * 0.05} className="h-full">
                    <Link
                      to="/learn/$courseId/$lessonId"
                      params={{ courseId: l.course.id, lessonId: l.id }}
                      className="block h-full"
                    >
                      <Card className="hover-lift flex h-full flex-col overflow-hidden p-0 group">
                        {/* Image portion */}
                        <div className="relative h-40 overflow-hidden">
                          <img src={l.course.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                          <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${l.course.cover} opacity-20`} />
                          
                          <Badge variant="secondary" className="absolute left-3 top-3 rounded-full bg-background/85 backdrop-blur font-semibold pointer-events-none text-[10px]">
                            Lesson {l.number}
                          </Badge>
                          
                          {l.completed && (
                            <Badge className="absolute right-3 top-3 rounded-full bg-emerald-500 text-white border-transparent pointer-events-none text-[10px]">
                              Completed
                            </Badge>
                          )}
                          {!l.completed && l.id === upNextLesson?.id && (
                            <Badge className="absolute right-3 top-3 rounded-full bg-primary text-primary-foreground border-transparent pointer-events-none text-[10px]">
                              Next up
                            </Badge>
                          )}
                          
                          {/* Play button hover */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100 scale-90 group-hover:scale-100 pointer-events-none bg-black/10">
                            <div className="rounded-full bg-primary p-3 shadow-xl text-primary-foreground">
                              <PlayCircle className="h-8 w-8" fill="currentColor" />
                            </div>
                          </div>
                        </div>
                        
                        {/* Content portion */}
                        <div className="flex flex-1 flex-col p-5 bg-card">
                          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5">
                            <BookOpen className="h-3 w-3 shrink-0" />
                            <span className="truncate">{l.module.title}</span>
                          </div>
                          
                          <h3 className="line-clamp-2 text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                            {l.title}
                          </h3>
                          
                          <p className="mt-1 text-xs text-muted-foreground">{l.course.instructor}</p>
                          <p className="mt-3 line-clamp-2 text-sm text-muted-foreground leading-relaxed">{l.course.description}</p>
                          
                          <div className="mt-auto pt-5 flex items-center justify-between text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1 font-medium">
                              <Clock className="h-3.5 w-3.5" /> {l.duration}
                            </span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="grid gap-3">
                {lessons.map((l, i) => {
                  const isNext = !l.completed && l.id === upNextLesson?.id;
                  return (
                    <Reveal key={l.id} delay={i * 0.02}>
                      <Link
                        to="/learn/$courseId/$lessonId"
                        params={{ courseId: l.course.id, lessonId: l.id }}
                      >
                        <Card className={`group flex items-center gap-4 overflow-hidden rounded-xl border ${isNext ? 'border-primary/40 bg-primary/5' : 'border-border/30 bg-card/20 hover:border-primary/30'} p-3 pr-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5`}>
                          
                          <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                            isNext
                              ? 'bg-primary text-primary-foreground shadow-sm'
                              : 'bg-muted/60 text-muted-foreground group-hover:bg-muted group-hover:text-foreground'
                          }`}>
                            {l.number}
                          </div>

                          <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg shadow-sm bg-muted">
                            <img src={l.course.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80" loading="lazy" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                            <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <PlayCircle className="h-5 w-5 text-white" />
                            </div>
                          </div>
                          
                          <div className="min-w-0 flex-1 py-1">
                            <h3 className="truncate text-sm font-bold transition-colors group-hover:text-primary">
                              {l.title}
                            </h3>
                            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-muted-foreground/70">
                              <span className="truncate">{l.module.title}</span>
                              <span className="opacity-50">•</span>
                              <span>{l.duration}</span>
                            </div>
                          </div>
                          
                          <div className="hidden sm:flex shrink-0 items-center gap-3">
                            {l.completed ? (
                              <Badge variant="outline" className="border-emerald-500/20 text-emerald-500 bg-emerald-500/5 rounded-full px-2.5 py-0.5 text-[10px] pointer-events-none font-semibold">Completed</Badge>
                            ) : isNext ? (
                              <Badge variant="outline" className="border-primary/30 text-primary bg-primary/10 rounded-full px-2.5 py-0.5 text-[10px] pointer-events-none font-semibold">In progress</Badge>
                            ) : null}
                            <button className="text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-full hover:bg-muted">
                              <MoreHorizontal className="h-4 w-4" />
                            </button>
                          </div>
                        </Card>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {Object.keys(groupedLessons).length === 0 && (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 p-12 text-center bg-muted/5">
          <div className="rounded-full bg-primary/10 p-4 mb-4">
             <Search className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">No lessons found</h3>
          <p className="mt-2 text-sm text-muted-foreground max-w-[250px]">
            We couldn't find anything matching your search. Try adjusting your keywords or filters.
          </p>
          <button onClick={() => { setQ(''); setSelectedSubject('All'); }} className="mt-6 font-medium text-primary hover:underline underline-offset-4 text-sm">
             Clear filters
          </button>
        </div>
      )}
    </PageShell>
  );
}

