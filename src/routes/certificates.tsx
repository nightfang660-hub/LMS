import { createFileRoute } from "@tanstack/react-router";
import { Award, Download, Share2, Lock } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { courses, user } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates — EduDash" },
      { name: "description", content: "Your earned certificates and credentials." },
    ],
  }),
  component: CertificatesPage,
});

function CertificatesPage() {
  const earned = courses.filter((c) => c.progress >= 60);
  const inProgress = courses.filter((c) => c.enrolled && c.progress < 60);

  return (
    <PageShell title="Certificates" description="Credentials you've earned and ones on the way.">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-8 w-2 rounded-full bg-primary"></div>
        <h2 className="text-xl font-black uppercase tracking-wider text-foreground">Earned</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {earned.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.05}>
            <Card className="hover-lift overflow-hidden p-0 rounded-3xl border-border/50 shadow-xl group bg-card">
              <div className={`relative h-48 bg-black`}>
                <img src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"></div>
                <div className="relative flex h-full flex-col items-center justify-center text-center pt-2">
                  <div className="h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl mb-4 rotate-3 group-hover:rotate-0 transition-transform duration-300">
                    <Award className="h-8 w-8 text-white drop-shadow-lg" />
                  </div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-white drop-shadow-sm bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    Certificate of Completion
                  </p>
                </div>
              </div>
              <div className="p-6 relative">
                <div className="absolute -top-6 right-6">
                  <div className="h-12 w-12 rounded-full border-4 border-background overflow-hidden shadow-sm">
                    <div className="h-full w-full bg-primary flex items-center justify-center text-primary-foreground font-black text-sm">
                      {user.avatar}
                    </div>
                  </div>
                </div>
                <p className="font-bold text-lg leading-snug text-foreground pr-10">{c.title}</p>
                <p className="mt-1.5 text-sm font-medium text-muted-foreground">Awarded to <span className="font-bold text-foreground">{user.name}</span></p>
                <div className="mt-6 flex items-center gap-3">
                  <Button size="sm" className="rounded-full shadow-md font-bold px-5" onClick={() => toast.success("Downloading PDF")}>
                    <Download className="mr-2 h-4 w-4" /> Download
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full font-bold px-5 shadow-sm" onClick={() => toast.success("Share link copied")}>
                    <Share2 className="mr-2 h-4 w-4" /> Share
                  </Button>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-16 mb-6">
        <div className="h-8 w-2 rounded-full bg-muted-foreground/30"></div>
        <h2 className="text-xl font-black uppercase tracking-wider text-muted-foreground">On the way</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {inProgress.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.04}>
            <Card className="hover-lift overflow-hidden p-0 flex flex-col h-full rounded-3xl border-border/50 shadow-lg bg-card/50 backdrop-blur-sm group">
              <div className={`relative h-28 bg-black`}>
                <img src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20"></div>
                <div className="relative flex h-full items-center justify-between px-6 pt-2">
                  <Badge variant="secondary" className="rounded-full font-black shadow-sm bg-black/50 backdrop-blur-md px-3 py-1 border border-white/20 text-white">
                    {c.progress}% complete
                  </Badge>
                  <div className="h-10 w-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-sm">
                    <Lock className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="font-bold text-lg leading-snug text-foreground line-clamp-2">{c.title}</p>
                <p className="mt-2 text-xs font-medium text-muted-foreground flex-1">
                  Earn this certificate by finishing the remaining lessons.
                </p>
                <div className="mt-6 w-full bg-muted/50 rounded-full h-2.5 shadow-inner overflow-hidden border border-border/50">
                  <div 
                    className="bg-primary h-full rounded-full transition-all duration-1000 ease-out relative" 
                    style={{ width: `${c.progress}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20"></div>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
