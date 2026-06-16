import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Send, Search, ArrowLeft, Paperclip, FileText, X, Download, File } from "lucide-react";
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

type AttachedFile = {
  name: string;
  size: string;
  type: string;
};

type ChatMessage =
  | { kind: "text"; from: "me" | "them"; text: string; time: string }
  | { kind: "file"; from: "me" | "them"; file: AttachedFile; time: string };

const INITIAL: ChatMessage[] = [
  { kind: "text", from: "them", text: "Great work on the Todo assignment — small note on cleanup effects.", time: "10:24 AM" },
  { kind: "text", from: "me",   text: "Thanks! I'll take a look this afternoon.", time: "10:28 AM" },
  { kind: "text", from: "them", text: "Sounds good — ping me if anything is unclear. Let me know how it goes!", time: "10:30 AM" },
];

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileIcon(name: string) {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (["pdf"].includes(ext)) return { bg: "bg-rose-50 border-rose-200", icon: "text-rose-500", label: "PDF" };
  if (["doc", "docx"].includes(ext)) return { bg: "bg-blue-50 border-blue-200", icon: "text-blue-500", label: "DOC" };
  if (["ppt", "pptx"].includes(ext)) return { bg: "bg-orange-50 border-orange-200", icon: "text-orange-500", label: "PPT" };
  if (["xls", "xlsx"].includes(ext)) return { bg: "bg-emerald-50 border-emerald-200", icon: "text-emerald-500", label: "XLS" };
  return { bg: "bg-slate-50 border-slate-200", icon: "text-slate-500", label: ext.toUpperCase() || "FILE" };
}

function FileCard({ file, onRemove, compact = false }: { file: AttachedFile; onRemove?: () => void; compact?: boolean }) {
  const f = fileIcon(file.name);
  return (
    <div className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${f.bg} ${compact ? "max-w-[260px]" : "w-full"}`}>
      <div className={`w-9 h-9 shrink-0 rounded-lg border flex items-center justify-center text-[10px] font-extrabold tracking-wide ${f.bg} ${f.icon}`}>
        {f.label}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-semibold text-foreground truncate">{file.name}</p>
        <p className="text-[11px] text-muted-foreground">{file.size}</p>
      </div>
      {onRemove ? (
        <button onClick={onRemove} className="shrink-0 rounded-full p-1 hover:bg-black/10 transition-colors">
          <X className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      ) : (
        <button className="shrink-0 rounded-full p-1 hover:bg-black/10 transition-colors">
          <Download className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      )}
    </div>
  );
}

function MessagesPage() {
  const [active, setActive] = useState(messages[0].id);
  const [reply, setReply] = useState("");
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<AttachedFile[]>([]);
  const [chatLog, setChatLog] = useState<ChatMessage[]>(INITIAL);
  const fileRef = useRef<HTMLInputElement>(null);

  const conversation = messages.find((m) => m.id === active) ?? messages[0];

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const allowed = ["application/pdf", "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "text/plain"];

    const valid = files.filter((f) => allowed.includes(f.type) || f.name.match(/\.(pdf|doc|docx|ppt|pptx|xls|xlsx|txt)$/i));
    const invalid = files.length - valid.length;

    if (invalid > 0) toast.error(`${invalid} file(s) not allowed. Only PDF, Word, Excel & PPT accepted.`);

    const mapped: AttachedFile[] = valid.map((f) => ({ name: f.name, size: formatBytes(f.size), type: f.type }));
    setPendingFiles((prev) => [...prev, ...mapped]);
    e.target.value = "";
  }

  function sendMessage() {
    const hasText = reply.trim().length > 0;
    const hasFiles = pendingFiles.length > 0;
    if (!hasText && !hasFiles) return;

    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    if (hasText) {
      setChatLog((prev) => [...prev, { kind: "text", from: "me", text: reply.trim(), time }]);
    }
    if (hasFiles) {
      pendingFiles.forEach((file) => {
        setChatLog((prev) => [...prev, { kind: "file", from: "me", file, time }]);
      });
      toast.success(`${pendingFiles.length} file(s) shared successfully`);
    }

    setReply("");
    setPendingFiles([]);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)] w-full overflow-hidden bg-background">
      {/* ── Left Sidebar ── */}
      <div className={`flex-col border-r border-border/50 w-full md:w-[320px] lg:w-[380px] shrink-0 bg-card/30 ${showChatOnMobile ? "hidden md:flex" : "flex"}`}>
        <div className="p-4 sm:p-6 border-b border-border/50 bg-background/95 backdrop-blur z-10">
          <h2 className="text-2xl font-black tracking-tight mb-5 text-foreground">Messages</h2>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search conversations…" className="h-11 rounded-full bg-muted/50 pl-10 border-none focus-visible:ring-1 focus-visible:ring-primary/30 shadow-inner font-medium" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 sm:p-3">
          <ul className="space-y-1">
            {messages.map((m) => (
              <li key={m.id}>
                <button
                  onClick={() => { setActive(m.id); setShowChatOnMobile(true); }}
                  className={`flex w-full items-start gap-3.5 rounded-2xl p-3 text-left transition-all duration-200 ${
                    active === m.id ? "bg-primary/10 text-primary" : "hover:bg-muted/60 text-foreground"
                  }`}
                >
                  <Avatar className="h-12 w-12 shrink-0 border border-border/50 shadow-sm">
                    <AvatarFallback className={`${active === m.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"} text-sm font-bold`}>
                      {m.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1 py-0.5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className={`truncate font-bold text-sm ${active === m.id ? "text-primary" : ""}`}>{m.from}</p>
                      <span className={`text-[10px] font-bold ${active === m.id ? "text-primary/70" : "text-muted-foreground/70"}`}>{m.time}</span>
                    </div>
                    <p className={`truncate text-xs font-medium ${active === m.id ? "text-primary/80" : "text-muted-foreground"}`}>{m.preview}</p>
                  </div>
                  {m.unread && <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary shadow-sm shadow-primary/40" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Right Chat Area ── */}
      <div className={`flex-col flex-1 bg-muted/10 relative ${showChatOnMobile ? "flex" : "hidden md:flex"}`}>
        {/* Chat Header */}
        <div className="flex items-center gap-3 sm:gap-4 border-b border-border/50 p-4 sm:px-6 bg-background/95 backdrop-blur z-10 shadow-sm">
          <Button variant="ghost" size="icon" className="md:hidden shrink-0 -ml-2" onClick={() => setShowChatOnMobile(false)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Avatar className="h-10 w-10 sm:h-11 sm:w-11 border border-border/50 shadow-sm">
            <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">{conversation.avatar}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold text-foreground sm:text-lg leading-tight">{conversation.from}</p>
            <p className="text-xs font-medium text-muted-foreground truncate">{conversation.role}</p>
          </div>
          <Badge variant="secondary" className="rounded-full px-3 py-1 bg-emerald-500/10 text-emerald-600 border-none font-bold shadow-sm">
            Active
          </Badge>
        </div>

        {/* Dot BG */}
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, black 1px, transparent 0)", backgroundSize: "24px 24px" }} />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 z-10">
          <div className="flex justify-center mb-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-muted/80 border border-border/50 px-4 py-1.5 rounded-full">Today</span>
          </div>

          {chatLog.map((msg, i) => {
            const isMe = msg.from === "me";
            return (
              <div key={i} className={`flex gap-3 max-w-[85%] sm:max-w-[70%] ${isMe ? "ml-auto justify-end" : ""}`}>
                {!isMe && (
                  <Avatar className="h-8 w-8 mt-auto shrink-0 border border-border/30 shadow-sm">
                    <AvatarFallback className="bg-primary/10 text-[10px] font-bold text-primary">{conversation.avatar}</AvatarFallback>
                  </Avatar>
                )}

                {msg.kind === "text" ? (
                  <div className={`rounded-2xl px-5 py-3.5 text-sm shadow-md ${isMe ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-card border border-border/40 text-foreground"}`}>
                    {msg.text}
                    <div className={`text-[9px] font-bold mt-1.5 text-right ${isMe ? "text-primary-foreground/70" : "text-muted-foreground/70"}`}>{msg.time}</div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-1">
                    <FileCard file={msg.file} compact />
                    <div className={`text-[9px] font-bold mt-0.5 ${isMe ? "text-right text-muted-foreground/70" : "text-muted-foreground/70"}`}>{msg.time}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Chat Input */}
        <div className="p-4 sm:p-6 bg-background border-t border-border/50 z-10">

          {/* Pending file previews */}
          {pendingFiles.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {pendingFiles.map((f, i) => (
                <FileCard key={i} file={f} onRemove={() => setPendingFiles((prev) => prev.filter((_, j) => j !== i))} compact />
              ))}
            </div>
          )}

          <div className="flex items-end gap-2 bg-muted/40 rounded-3xl border border-border/50 p-2 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all shadow-inner">

            {/* Hidden file input */}
            <input
              ref={fileRef}
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Attach button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-10 w-10 shrink-0 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors mb-0.5 ml-0.5"
              onClick={() => fileRef.current?.click()}
              title="Attach PDF or document"
            >
              <Paperclip className="h-5 w-5" />
            </Button>

            <Textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Write a message… (Enter to send, Shift+Enter for new line)"
              className="min-h-[44px] max-h-[120px] border-none bg-transparent resize-none focus-visible:ring-0 px-2 py-3 text-sm shadow-none font-medium"
            />

            <Button
              size="icon"
              className="h-11 w-11 shrink-0 rounded-full shadow-lg hover:scale-105 transition-transform mb-0.5 mr-0.5 bg-primary hover:bg-primary/90"
              onClick={sendMessage}
              disabled={!reply.trim() && pendingFiles.length === 0}
            >
              <Send className="h-4 w-4 ml-0.5" />
            </Button>
          </div>

          {/* Hint */}
          <p className="mt-2 text-center text-[11px] text-muted-foreground/60 font-medium">
            📎 Attach PDFs, Word, Excel, or PowerPoint — up to any size
          </p>
        </div>
      </div>
    </div>
  );
}
