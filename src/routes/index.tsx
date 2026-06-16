import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  Flame,
  PlayCircle,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Zap,
  ChevronRight,
  ChevronDown,
  Shield,
  Rocket,
  Calendar
} from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { courses, deadlines, user, leaderboard } from "@/data/mock";
import { CourseImage } from "@/components/course-image";
import heroArt from "@/assets/dashboard-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — EduDash" },
      {
        name: "description",
        content: "Your learning at a glance: progress, next lessons, and upcoming deadlines.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const enrolled = courses.filter((c) => c.enrolled);
  const resume = enrolled[0];
  const upcoming = deadlines.slice(0, 4);

  return (
    <PageShell>
      <div className="flex flex-col gap-6">
        
        {/* HERO SECTION */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] p-8 md:p-10 shadow-[0_8px_30px_oklch(0.2_0.04_256/0.04)]">
            <div className="absolute inset-0">
              <img
                src={heroArt}
                alt=""
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#F0F4FF] via-[#F0F4FF]/90 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-stretch justify-between gap-8">
              
              {/* Left Column */}
              <div className="flex-1 flex flex-col justify-center max-w-xl">
                <div className="flex items-center gap-2 font-semibold text-slate-700 text-lg mb-1">
                  <span className="text-xl">👋</span> Good to see you again,
                </div>
                <h2 className="text-5xl font-bold text-indigo-600 mb-4 tracking-tight">
                  {user.name.split(" ")[0]}!
                </h2>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-600 mb-8">
                  <Flame className="h-5 w-5 text-orange-500 fill-orange-500" />
                  <span>You're on a <span className="text-indigo-600 font-bold">{user.streak} day</span> learning streak!</span>
                </div>
                
                <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-white flex flex-col sm:flex-row items-center gap-4 max-w-md mb-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 shadow-sm">
                    <CourseImage src={resume.image} alt={resume.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 w-full min-w-0">
                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-wider">Continue Learning</div>
                    <h4 className="text-[15px] font-bold text-slate-900 truncate mb-0.5">{resume.title}</h4>
                    <div className="text-xs text-slate-500 truncate mb-3">Module 2 • Lesson 5 — Patterns & Best Practices</div>
                    <div className="flex items-center gap-3">
                      <Progress value={84} className="h-1.5 flex-1 bg-slate-100 [&>div]:bg-indigo-600" />
                      <span className="text-xs font-bold text-slate-700">84%</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-7 h-12 shadow-lg shadow-indigo-600/20 font-semibold text-[15px] transition-transform hover:-translate-y-0.5">
                    <PlayCircle className="mr-2 h-5 w-5" /> Resume Lesson
                  </Button>
                  <Button variant="outline" className="rounded-full px-7 h-12 border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-[15px] transition-transform hover:-translate-y-0.5 bg-white/50 backdrop-blur">
                    Browse Courses <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Right Column - This Week */}
              <div className="w-full lg:w-[320px] shrink-0 z-20">
                <Card className="bg-white/95 backdrop-blur-xl border border-white/40 shadow-xl shadow-indigo-100/50 p-7 h-full flex flex-col justify-between rounded-[28px]">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-900 text-[15px]">This Week</h3>
                    <span className="text-xs font-medium text-slate-500 flex items-center cursor-pointer hover:text-slate-800 transition-colors">
                      This Week <ChevronDown className="ml-1 h-3.5 w-3.5" />
                    </span>
                  </div>
                  
                  <div className="space-y-7">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between mb-0.5">
                          <span className="font-bold text-slate-900 text-lg">5.2h</span>
                          <span className="text-[11px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-md">+12%</span>
                        </div>
                        <div className="text-[13px] text-slate-500 font-medium">Study Time</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between mb-0.5">
                          <span className="font-bold text-slate-900 text-lg">20</span>
                          <span className="text-[11px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-md">+8%</span>
                        </div>
                        <div className="text-[13px] text-slate-500 font-medium">Lessons Completed</div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <div className="flex items-center gap-2 mb-3">
                        <Target className="h-4 w-4 text-rose-500" />
                        <span className="text-[13px] font-bold text-slate-900">81%</span>
                        <span className="text-[13px] text-slate-500 font-medium ml-1">Weekly Goal</span>
                      </div>
                      <Progress value={81} className="h-2 bg-indigo-50 [&>div]:bg-indigo-600" />
                    </div>
                  </div>
                  
                  <div className="text-center mt-8 text-sm font-semibold text-slate-600">
                    Keep it up, {user.name.split(" ")[0]}! 🚀
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </Reveal>

        {/* METRICS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Reveal delay={0.05}>
            <Card className="p-6 flex items-center justify-between border-slate-100 shadow-sm rounded-[24px] hover:shadow-md transition-shadow bg-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-orange-50 text-orange-500 shrink-0">
                  <Flame className="h-6 w-6 fill-orange-500" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="text-2xl font-bold text-slate-900">12</span>
                  </div>
                  <div className="text-[13px] font-semibold text-slate-700">Day Streak</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Best: 18 days</div>
                </div>
              </div>
              <div className="w-20 h-10 relative">
                <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                  <polyline fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points="0,35 20,30 40,32 60,15 80,25 100,5" />
                  <circle cx="100" cy="5" r="3.5" fill="#F97316" className="shadow-sm" />
                </svg>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="p-6 flex items-center justify-between border-slate-100 shadow-sm rounded-[24px] hover:shadow-md transition-shadow bg-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-50 text-emerald-500 shrink-0">
                  <Clock className="h-6 w-6 fill-emerald-500 text-emerald-50" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="text-2xl font-bold text-slate-900">5.2h</span>
                  </div>
                  <div className="text-[13px] font-semibold text-slate-700">Study Time</div>
                  <div className="text-[11px] text-emerald-500 font-medium mt-0.5">+12% <span className="text-slate-400 font-normal">vs last week</span></div>
                </div>
              </div>
              <div className="w-20 h-10 relative">
                <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                  <polyline fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points="0,38 20,30 40,25 60,28 80,12 100,8" />
                  <circle cx="100" cy="8" r="3.5" fill="#10B981" className="shadow-sm" />
                </svg>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.15}>
            <Card className="p-6 flex items-center justify-between border-slate-100 shadow-sm rounded-[24px] hover:shadow-md transition-shadow bg-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-blue-50 text-blue-500 shrink-0">
                  <BookOpen className="h-6 w-6 fill-blue-500 text-blue-50" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="text-2xl font-bold text-slate-900">20</span>
                  </div>
                  <div className="text-[13px] font-semibold text-slate-700">Lessons Completed</div>
                  <div className="text-[11px] text-emerald-500 font-medium mt-0.5">+8% <span className="text-slate-400 font-normal">vs last week</span></div>
                </div>
              </div>
              <div className="w-20 h-10 relative">
                <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                  <polyline fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points="0,25 20,30 40,20 60,25 80,10 100,5" />
                  <circle cx="100" cy="5" r="3.5" fill="#3B82F6" className="shadow-sm" />
                </svg>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.2}>
            <Card className="p-6 flex items-center justify-between border-slate-100 shadow-sm rounded-[24px] hover:shadow-md transition-shadow bg-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-purple-50 text-purple-500 shrink-0">
                  <Trophy className="h-6 w-6 fill-purple-500 text-purple-50" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="text-2xl font-bold text-slate-900">#3</span>
                  </div>
                  <div className="text-[13px] font-semibold text-slate-700">Your Rank</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Top 10 this week</div>
                </div>
              </div>
              <div className="w-20 h-10 relative">
                <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                  <polyline fill="none" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points="0,35 20,25 40,28 60,15 80,20 100,2" />
                  <circle cx="100" cy="2" r="3.5" fill="#8B5CF6" className="shadow-sm" />
                </svg>
              </div>
            </Card>
          </Reveal>
        </div>

        {/* MIDDLE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Overview */}
          <Reveal delay={0.1}>
            <Card className="p-7 border-slate-100 shadow-sm rounded-[28px] h-full flex flex-col bg-white">
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-bold text-slate-900 text-[15px]">Activity Overview</h3>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                  Less 
                  <div className="w-3 h-3 rounded-[3px] bg-indigo-50 ml-1"></div>
                  <div className="w-3 h-3 rounded-[3px] bg-indigo-200"></div>
                  <div className="w-3 h-3 rounded-[3px] bg-indigo-400"></div>
                  <div className="w-3 h-3 rounded-[3px] bg-indigo-600 mr-1"></div>
                  More
                </div>
              </div>
              <div className="flex-1 flex mt-2">
                <div className="flex flex-col justify-between text-[11px] text-slate-400 font-medium pr-4 pb-6">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="flex-1 grid grid-cols-[repeat(12,1fr)] gap-2 pb-6">
                  {Array.from({length: 12}).map((_, colIndex) => (
                    <div key={colIndex} className="flex flex-col gap-2">
                      {Array.from({length: 7}).map((_, rowIndex) => {
                        const isHigh = colIndex > 6 && rowIndex % 2 === 0;
                        const isMed = (colIndex > 3 && rowIndex % 3 === 0) || (colIndex > 8 && rowIndex % 2 !== 0);
                        const isLow = colIndex % 4 === 0 || rowIndex % 4 === 0;
                        const intensity = isHigh ? 3 : isMed ? 2 : isLow ? 1 : 0;
                        const bgClass = intensity === 0 ? "bg-indigo-50/60" : intensity === 1 ? "bg-indigo-200" : intensity === 2 ? "bg-indigo-400" : "bg-indigo-600";
                        return <div key={rowIndex} className={`w-full aspect-square rounded-[4px] ${bgClass} transition-colors hover:bg-indigo-500 cursor-pointer`}></div>
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 font-medium pl-10 pr-2">
                <span>1 Jun</span>
                <span>8 Jun</span>
                <span>15 Jun</span>
                <span>22 Jun</span>
                <span>29 Jun</span>
              </div>
            </Card>
          </Reveal>

          {/* Continue Your Courses */}
          <Reveal delay={0.15}>
            <Card className="p-7 border-slate-100 shadow-sm rounded-[28px] h-full bg-white">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900 text-[15px]">Continue Your Courses</h3>
                <Link to="/courses" className="text-[13px] font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">View all</Link>
              </div>
              <div className="space-y-6">
                {enrolled.slice(0, 3).map((c, i) => (
                  <div key={c.id} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-16 h-16 rounded-[14px] overflow-hidden shrink-0 shadow-sm">
                      <CourseImage src={c.image} alt={c.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="flex-1 min-w-0 py-1">
                      <h4 className="text-[14px] font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors mb-0.5">{c.title}</h4>
                      <div className="text-xs text-slate-500 truncate mb-2.5">Module {i + 1} • {c.modules[0].lessons.length} lessons left</div>
                      <div className="flex items-center gap-3">
                        <Progress value={c.progress} className="h-1.5 flex-1 bg-slate-100 [&>div]:bg-indigo-600" />
                        <span className="text-[11px] font-bold text-slate-600 w-6">{c.progress}%</span>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-colors">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          {/* Recent Achievements */}
          <Reveal delay={0.2}>
            <Card className="p-7 border-slate-100 shadow-sm rounded-[28px] h-full bg-white">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900 text-[15px]">Recent Achievements</h3>
                <Link to="/achievements" className="text-[13px] font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">View all</Link>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center shrink-0 group-hover:bg-orange-100 transition-colors">
                    <Shield className="h-6 w-6 fill-orange-500/20" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex justify-between items-start mb-0.5">
                      <h4 className="text-[14px] font-bold text-slate-900">10 Day Streak</h4>
                      <span className="text-[11px] text-slate-400 font-medium">2h ago</span>
                    </div>
                    <div className="text-[13px] text-slate-500">Learned for 10 days in a row</div>
                  </div>
                </div>
                
                <div className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors">
                    <Rocket className="h-6 w-6 fill-purple-500/20" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex justify-between items-start mb-0.5">
                      <h4 className="text-[14px] font-bold text-slate-900">First Course Milestone</h4>
                      <span className="text-[11px] text-slate-400 font-medium">1d ago</span>
                    </div>
                    <div className="text-[13px] text-slate-500">Completed 25% of a course</div>
                  </div>
                </div>
                
                <div className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                    <Zap className="h-6 w-6 fill-blue-500/20" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex justify-between items-start mb-0.5">
                      <h4 className="text-[14px] font-bold text-slate-900">5 Hours This Week</h4>
                      <span className="text-[11px] text-slate-400 font-medium">2d ago</span>
                    </div>
                    <div className="text-[13px] text-slate-500">Studied for 5+ hours</div>
                  </div>
                </div>
                
                <div className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 group-hover:bg-emerald-100 transition-colors">
                    <Target className="h-6 w-6 fill-emerald-500/20" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex justify-between items-start mb-0.5">
                      <h4 className="text-[14px] font-bold text-slate-900">100 Lessons Completed</h4>
                      <span className="text-[11px] text-slate-400 font-medium">3d ago</span>
                    </div>
                    <div className="text-[13px] text-slate-500">Amazing progress!</div>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>

        {/* BOTTOM GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Assignments */}
          <Reveal delay={0.15}>
            <Card className="p-7 border-slate-100 shadow-sm rounded-[28px] h-full bg-white">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900 text-[15px]">Upcoming Assignments</h3>
                <Link to="/assignments" className="text-[13px] font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">View all</Link>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 rounded-full bg-white text-indigo-600 flex items-center justify-center shrink-0 shadow-sm border border-slate-100 group-hover:border-indigo-100 group-hover:text-indigo-700">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[14px] font-bold text-slate-900 truncate mb-0.5">React Component Library</h4>
                    <div className="text-[13px] text-slate-500 truncate">Web Development • Due in 2 days</div>
                  </div>
                  <Badge variant="secondary" className="bg-rose-50 text-rose-600 hover:bg-rose-50 border-0 font-bold text-[11px] px-2.5 py-1">
                    Due Soon
                  </Badge>
                </div>
              </div>
            </Card>
          </Reveal>

          {/* Leaderboard */}
          <Reveal delay={0.2}>
            <Card className="p-7 border-slate-100 shadow-sm rounded-[28px] h-full bg-white">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900 text-[15px]">Leaderboard</h3>
                <div className="text-[13px] font-semibold text-slate-500 border border-slate-200 rounded-lg px-2.5 py-1.5 flex items-center cursor-pointer hover:bg-slate-50 transition-colors">
                  This Week <ChevronDown className="ml-1.5 h-3.5 w-3.5" />
                </div>
              </div>
              <div className="space-y-2">
                {[
                  {rank: 1, init: "MJ", name: "Mira Joshi", lessons: "64 lessons", points: "4,820", bg: "bg-amber-100 text-amber-600"},
                  {rank: 2, init: "KO", name: "Kwame Osei", lessons: "58 lessons", points: "4,510", bg: "bg-slate-200 text-slate-600"},
                  {rank: 3, init: "AJ", name: "Alex Johnson (You)", lessons: "54 lessons", points: "4,180", bg: "bg-orange-100 text-orange-600", isMe: true},
                ].map(item => (
                  <div key={item.rank} className={`flex items-center gap-4 p-3 rounded-2xl transition-colors cursor-pointer ${item.isMe ? 'bg-indigo-50/80 border border-indigo-100/50 shadow-sm' : 'hover:bg-slate-50'}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${item.bg}`}>
                      {item.rank}
                    </div>
                    <Avatar className={`h-10 w-10 shrink-0 border-2 border-white shadow-sm ${item.isMe ? 'ring-2 ring-indigo-100' : ''}`}>
                      <AvatarFallback className={`text-[13px] font-bold ${item.isMe ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'}`}>{item.init}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-[14px] font-bold truncate mb-0.5 ${item.isMe ? 'text-indigo-600' : 'text-slate-900'}`}>{item.name}</h4>
                      <div className="text-[12px] text-slate-500 font-medium">{item.lessons}</div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[14px] font-bold text-slate-800">
                      <Flame className="h-4 w-4 text-orange-500 fill-orange-500" />
                      {item.points}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          {/* Daily Goal */}
          <Reveal delay={0.25}>
            <Card className="p-7 border-slate-100 shadow-sm rounded-[28px] h-full flex flex-col bg-white">
              <h3 className="font-bold text-slate-900 text-[15px] mb-8">Daily Goal</h3>
              <div className="flex-1 flex items-center justify-center gap-8">
                <div className="relative w-32 h-32 shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90 drop-shadow-md">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#EEF2FF" strokeWidth="10" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#4F46E5" strokeWidth="10" strokeLinecap="round" strokeDasharray="263.89" strokeDashoffset="50.1" className="transition-all duration-1000 ease-out" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                    <span className="text-3xl font-bold text-slate-900">81%</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-0.5">of daily goal</span>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    340<span className="text-slate-400 font-medium mx-1.5">/</span>420
                  </div>
                  <div className="text-[13px] font-medium text-slate-500 mb-2">min</div>
                  <div className="inline-flex items-center bg-emerald-50 text-emerald-600 font-bold text-[11px] px-2.5 py-1 rounded-md">
                    +22 min <span className="font-medium text-emerald-500/80 ml-1">today</span>
                  </div>
                </div>
              </div>
              <div className="text-center mt-6">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-500">
                  Great progress! <span className="text-base">🎉</span>
                </span>
              </div>
            </Card>
          </Reveal>
        </div>
        
      </div>
    </PageShell>
  );
}

