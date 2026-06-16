import { createFileRoute } from "@tanstack/react-router";
import { Bell, Shield, Lock } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — EduDash" },
      { name: "description", content: "Manage your account settings, notifications, and security." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <PageShell title="Settings" description="Manage your preferences, notifications, and security.">
      <div className="max-w-3xl grid gap-6">
        <Reveal delay={0.1}>
          <Card className="p-6 sm:p-8 bg-card border-border/50 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <Bell className="h-5 w-5 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Notifications</h3>
                <p className="text-sm text-muted-foreground">Manage how and when we contact you.</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { id: "email-deadlines", label: "Upcoming Deadlines", desc: "Get a daily digest of assignments due soon.", on: true },
                { id: "discussion-replies", label: "Discussion Replies", desc: "Be notified when someone replies to your threads.", on: true },
                { id: "marketing", label: "Course Recommendations", desc: "Occasional suggestions based on your interests.", on: false },
              ].map((p) => (
                <div key={p.id} className="group flex items-start justify-between gap-4 rounded-xl border border-border/40 bg-muted/20 p-4 transition-colors hover:bg-muted/40 hover:border-border">
                  <div className="min-w-0 flex-1">
                    <Label htmlFor={p.id} className="text-sm font-medium cursor-pointer group-hover:text-foreground transition-colors">{p.label}</Label>
                    <p className="mt-1 text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                  <Switch id={p.id} defaultChecked={p.on} className="data-[state=checked]:bg-emerald-500 mt-1" />
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
        
        <Reveal delay={0.15}>
          <Card className="p-6 sm:p-8 bg-card border-border/50 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-full bg-rose-500/10 flex items-center justify-center">
                <Shield className="h-5 w-5 text-rose-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Security</h3>
                <p className="text-sm text-muted-foreground">Keep your account safe and secure.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl border border-border/40 bg-muted/20 transition-colors hover:bg-muted/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-background shadow-sm">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Password</p>
                    <p className="text-xs text-muted-foreground">Last changed 3 months ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="rounded-full">Update</Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </PageShell>
  );
}
