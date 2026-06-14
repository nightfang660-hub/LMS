import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Send, Search } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { messages } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/messages")({
  head: () => ({
    meta: [
      { title: "Messages — EduDash" },
      { name: "description", content: "Chat with instructors, classmates and study groups." },
    ],
  }),
  component: MessagesPage,
});

function MessagesPage() {
  const [active, setActive] = useState(messages[0].id);
  const [reply, setReply] = useState("");
  const conversation = messages.find((m) => m.id === active) ?? messages[0];

  return (
    <PageShell title="Messages" description="Stay in touch with instructors and your classmates.">
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <Reveal>
          <Card className="p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search conversations…" className="h-9 rounded-full bg-muted/40 pl-9" />
            </div>
            <ul className="mt-3 space-y-1">
              {messages.map((m) => (
                <li key={m.id}>
                  <button
                    onClick={() => setActive(m.id)}
                    className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors ${
                      active === m.id ? "bg-muted" : "hover:bg-muted/60"
                    }`}
                  >
                    <Avatar className="h-9 w-9 shrink-0">
                      <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                        {m.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-medium">{m.from}</p>
                        <span className="text-[10px] text-muted-foreground">{m.time}</span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{m.preview}</p>
                    </div>
                    {m.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="flex h-[560px] flex-col p-0">
            <div className="flex items-center gap-3 border-b p-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                  {conversation.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate font-semibold">{conversation.from}</p>
                <p className="text-xs text-muted-foreground">{conversation.role}</p>
              </div>
              <Badge variant="secondary" className="ml-auto rounded-full">Active</Badge>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              <div className="flex gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/15 text-[10px] font-semibold text-primary">
                    {conversation.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-[75%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm">
                  {conversation.preview}
                </div>
              </div>
              <div className="flex justify-end">
                <div className="max-w-[75%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                  Thanks! I'll take a look this afternoon.
                </div>
              </div>
              <div className="flex gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/15 text-[10px] font-semibold text-primary">
                    {conversation.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-[75%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm">
                  Sounds good — ping me if anything is unclear.
                </div>
              </div>
            </div>

            <div className="flex items-end gap-2 border-t p-3">
              <Textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Write a reply…"
                className="min-h-[44px] resize-none rounded-2xl"
              />
              <Button
                size="icon"
                className="h-11 w-11 shrink-0 rounded-full"
                onClick={() => {
                  if (!reply.trim()) return;
                  setReply("");
                  toast.success("Message sent");
                }}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </PageShell>
  );
}
