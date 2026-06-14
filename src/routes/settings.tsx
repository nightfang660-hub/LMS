import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { user } from "@/data/mock";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — EduDash" },
      { name: "description", content: "Manage your profile, preferences and notifications." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <PageShell title="Settings" description="Make EduDash feel like yours.">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Reveal>
          <Card className="flex flex-col items-center p-6 text-center">
            <Avatar className="h-20 w-20 ring-4 ring-primary/15">
              <AvatarFallback className="bg-primary/15 text-xl font-semibold text-primary">
                {user.avatar}
              </AvatarFallback>
            </Avatar>
            <p className="mt-4 font-semibold">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
            <Badge variant="secondary" className="mt-3 rounded-full">Student</Badge>
            <Button variant="outline" size="sm" className="mt-4 rounded-full" onClick={() => toast.success("Photo updated")}>
              Change photo
            </Button>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="p-6">
            <h3 className="font-semibold">Personal details</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" defaultValue={user.name} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={user.email} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="bio">Short bio</Label>
                <Textarea id="bio" placeholder="A line about what you're learning right now." className="min-h-[90px] resize-y" />
              </div>
            </div>

            <div className="mt-8 border-t pt-6">
              <h3 className="font-semibold">Notifications</h3>
              <div className="mt-4 space-y-4">
                {[
                  { id: "email-deadlines", label: "Email me about upcoming deadlines", desc: "Daily digest at 8am.", on: true },
                  { id: "discussion-replies", label: "Notify me about message replies", desc: "Replies to threads you join.", on: true },
                  { id: "marketing", label: "New course recommendations", desc: "Occasional, never spammy.", on: false },
                  { id: "live-classes", label: "Live class reminders", desc: "30 minutes before class starts.", on: true },
                ].map((p) => (
                  <div key={p.id} className="flex items-start justify-between gap-4 rounded-lg border p-4">
                    <div className="min-w-0">
                      <Label htmlFor={p.id} className="text-sm font-medium">{p.label}</Label>
                      <p className="mt-0.5 text-xs text-muted-foreground">{p.desc}</p>
                    </div>
                    <Switch id={p.id} defaultChecked={p.on} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button className="rounded-full" onClick={() => toast.success("Settings saved")}>
                Save changes
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </PageShell>
  );
}
