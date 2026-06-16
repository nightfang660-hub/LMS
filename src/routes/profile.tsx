import { createFileRoute } from "@tanstack/react-router";
import { User, Mail, Camera, CheckCircle2, BookOpen, Award } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { user } from "@/data/mock";
import { toast } from "sonner";
import heroArt from "@/assets/dashboard-hero.jpg";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — EduDash" },
      { name: "description", content: "Manage your profile, preferences and notifications." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <PageShell title="Profile" description="Manage your identity, preferences, and account security.">
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* LEFT COLUMN: IDENTITY */}
        <Reveal>
          <Card className="overflow-hidden border-0 shadow-[0_8px_30px_oklch(0.2_0.04_256/0.08)] bg-card flex flex-col relative h-full">
            {/* Cover Photo */}
            <div className="h-32 w-full relative">
              <img src={heroArt} alt="Cover" className="w-full h-full object-cover opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card" />
              <Button size="icon" variant="secondary" className="absolute top-3 right-3 h-7 w-7 rounded-full bg-background/50 backdrop-blur hover:bg-background">
                <Camera className="h-3.5 w-3.5" />
              </Button>
            </div>
            
            {/* Avatar & Info */}
            <div className="flex flex-col items-center px-6 pb-6 -mt-12 relative z-10 text-center">
              <div className="relative">
                <Avatar className="h-24 w-24 ring-4 ring-card bg-card shadow-xl">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-violet-500 text-2xl font-bold text-primary-foreground">
                    {user.avatar}
                  </AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute bottom-0 right-0 h-7 w-7 rounded-full shadow-md transition-transform hover:scale-110">
                  <Camera className="h-3 w-3" />
                </Button>
              </div>
              <h2 className="mt-4 text-xl font-bold tracking-tight">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              
              <div className="mt-6 w-full grid grid-cols-2 gap-3 pt-6 border-t border-border/50">
                <div className="flex flex-col items-center p-3 rounded-xl bg-muted/30">
                  <span className="text-xl font-bold tabular-nums text-primary">{user.streak}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Day Streak</span>
                </div>
                <div className="flex flex-col items-center p-3 rounded-xl bg-muted/30">
                  <span className="text-xl font-bold tabular-nums text-violet-500">{user.xp}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Total XP</span>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* RIGHT COLUMN: SETTINGS */}
        <div className="grid gap-6">
          <Reveal delay={0.05}>
            <Card className="p-6 sm:p-8 bg-card border-border/50 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">Personal Details</h3>
                  <p className="text-sm text-muted-foreground">Update your basic profile information.</p>
                </div>
              </div>
              
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full name</Label>
                  <Input id="name" defaultValue={user.name} className="h-11 bg-background/50 focus:bg-background transition-colors" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" defaultValue={user.email} className="h-11 pl-10 bg-background/50 focus:bg-background transition-colors" />
                  </div>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="bio" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Short bio</Label>
                  <Textarea id="bio" placeholder="A brief description of your learning goals..." className="min-h-[100px] resize-y bg-background/50 focus:bg-background transition-colors" />
                </div>
              </div>
              
              <div className="mt-6 flex justify-end">
                <Button className="rounded-full shadow-md hover:shadow-lg transition-all" onClick={() => toast.success("Profile saved")}>
                  Save changes
                </Button>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="p-6 sm:p-8 bg-card border-border/50 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">Recently Completed Courses</h3>
                  <p className="text-sm text-muted-foreground">Your latest learning milestones.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl border border-border/40 bg-muted/20 transition-colors hover:bg-muted/40 group">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-sky-500/10 flex items-center justify-center">
                      <BookOpen className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold group-hover:text-primary transition-colors">Introduction to Modern React</p>
                      <p className="text-xs text-muted-foreground">Completed on Jun 12, 2026</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="rounded-full">Review</Button>
                </div>
              </div>
            </Card>
          </Reveal>
          
          <Reveal delay={0.15}>
            <Card className="p-6 sm:p-8 bg-card border-border/50 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Award className="h-5 w-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">Certificates</h3>
                  <p className="text-sm text-muted-foreground">Your earned credentials.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl border border-border/40 bg-muted/20 transition-colors hover:bg-muted/40 group">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-amber-500/20 to-yellow-500/10 flex items-center justify-center">
                      <Award className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold group-hover:text-primary transition-colors">Frontend Developer Certificate</p>
                      <p className="text-xs text-muted-foreground">Issued by EduDash</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-full">Download</Button>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </PageShell>
  );
}
