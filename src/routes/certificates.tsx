import { createFileRoute } from "@tanstack/react-router";
import { Award, Download, Share2 } from "lucide-react";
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
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Earned</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {earned.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.05}>
            <Card className="hover-lift overflow-hidden p-0">
              <div className={`relative h-40 bg-gradient-to-br ${c.cover}`}>
                <img src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
                <div className="relative flex h-full flex-col items-center justify-center text-center">
                  <Award className="h-10 w-10 text-primary" />
                  <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Certificate of Completion
                  </p>
                </div>
              </div>
              <div className="p-5">
                <p className="font-semibold leading-snug">{c.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">Awarded to {user.name}</p>
                <div className="mt-4 flex items-center gap-2">
                  <Button size="sm" variant="outline" className="rounded-full" onClick={() => toast.success("Downloading PDF")}>
                    <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                  </Button>
                  <Button size="sm" variant="ghost" className="rounded-full" onClick={() => toast.success("Share link copied")}>
                    <Share2 className="mr-1.5 h-3.5 w-3.5" /> Share
                  </Button>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <h2 className="mt-12 text-sm font-semibold uppercase tracking-wider text-muted-foreground">On the way</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {inProgress.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.04}>
            <Card className="p-5">
              <Badge variant="secondary" className="rounded-full">{c.progress}% complete</Badge>
              <p className="mt-3 font-semibold leading-snug">{c.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Earn this certificate by finishing the remaining lessons.
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
