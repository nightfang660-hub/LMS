import { createFileRoute } from "@tanstack/react-router";
import { MessageSquare, ThumbsUp } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { discussions } from "@/data/mock";

export const Route = createFileRoute("/discussions")({
  head: () => ({
    meta: [
      { title: "Discussions — Lumen" },
      { name: "description", content: "Ask questions and learn alongside your peers." },
    ],
  }),
  component: DiscussionsPage,
});

function DiscussionsPage() {
  return (
    <PageShell title="Discussions" description="Ask, answer, and learn out loud with the community.">
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {discussions.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.05}>
              <Card className="p-5">
                <div className="flex items-start gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                      {d.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{d.author}</span>
                      <span>·</span>
                      <span>{d.course}</span>
                      <span>·</span>
                      <span>{d.time}</span>
                    </div>
                    <p className="mt-2 text-[15px] leading-relaxed">{d.question}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                      <button className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
                        <ThumbsUp className="h-3.5 w-3.5" /> 12
                      </button>
                      <button className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
                        <MessageSquare className="h-3.5 w-3.5" /> {d.replies} replies
                      </button>
                      <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-[10px]">{d.lesson}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <Card className="sticky top-20 p-6">
            <h3 className="font-semibold">Ask a question</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Be specific — a good question gets faster, better answers.
            </p>
            <Textarea
              placeholder="What's on your mind?"
              className="mt-4 min-h-[120px] resize-y rounded-xl"
            />
            <Button className="mt-3 w-full rounded-full">Post question</Button>
          </Card>
        </Reveal>
      </div>
    </PageShell>
  );
}
