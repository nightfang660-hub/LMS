import { Crown, Medal, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { leaderboard, user } from "@/data/mock";

const rankStyles = [
  "bg-amber-100 text-amber-700 ring-amber-200",
  "bg-slate-100 text-slate-700 ring-slate-200",
  "bg-orange-100 text-orange-700 ring-orange-200",
];

export function Leaderboard() {
  const top = leaderboard.slice(0, 6);
  const me = leaderboard.find((s) => s.name === user.name);

  return (
    <Card className="h-full p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Leaderboard</h3>
          <p className="text-xs text-muted-foreground">Top learners this week</p>
        </div>
        <Trophy className="h-4 w-4 text-amber-500" />
      </div>

      <ul className="mt-5 space-y-2">
        {top.map((s, i) => {
          const isMe = s.name === user.name;
          return (
            <li
              key={s.name}
              className={`flex items-center gap-3 rounded-xl p-2 transition-colors ${
                isMe ? "bg-primary/8 ring-1 ring-primary/20" : "hover:bg-muted/60"
              }`}
            >
              <div
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold ring-1 ${
                  i < 3 ? rankStyles[i] : "bg-muted text-muted-foreground ring-border"
                }`}
              >
                {i === 0 ? <Crown className="h-3.5 w-3.5" /> : i + 1}
              </div>
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className="bg-primary/10 text-[11px] font-semibold text-primary">
                  {s.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {s.name} {isMe && <span className="text-xs text-muted-foreground">(you)</span>}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {s.streak}-day streak · {s.lessons} lessons
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular-nums">{s.xp.toLocaleString()}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">XP</p>
              </div>
            </li>
          );
        })}
      </ul>

      {me && (
        <div className="mt-5 flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-xs">
          <Medal className="h-3.5 w-3.5 text-primary" />
          <span className="text-muted-foreground">
            You're ranked
          </span>
          <Badge variant="secondary" className="rounded-full">
            #{leaderboard.findIndex((s) => s.name === user.name) + 1}
          </Badge>
          <span className="text-muted-foreground">— keep going!</span>
        </div>
      )}
    </Card>
  );
}
