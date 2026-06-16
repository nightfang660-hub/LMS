import designSystemsImage from "../assets/design-systems.png";

export type Lesson = {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
};

export type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type Course = {
  id: string;
  title: string;
  instructor: string;
  instructorAvatar: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  rating: number;
  students: number;
  progress: number;
  cover: string; // gradient class (fallback / accent)
  image: string; // real cover image url
  description: string;
  enrolled: boolean;
  modules: Module[];
};

export type Assignment = {
  id: string;
  course: string;
  title: string;
  due: string;
  status: "upcoming" | "submitted" | "graded";
  type: "Assignment" | "Quiz";
  grade?: string;
};

export type Grade = {
  course: string;
  score: number;
  letter: string;
  credits: number;
};

export type Deadline = {
  date: string;
  title: string;
  course: string;
  type: "Assignment" | "Quiz" | "Live class";
};

export type Discussion = {
  id: string;
  course: string;
  lesson: string;
  author: string;
  avatar: string;
  question: string;
  replies: number;
  time: string;
};

export type Message = {
  id: string;
  from: string;
  avatar: string;
  role: string;
  preview: string;
  time: string;
  unread: boolean;
};

export type Resource = {
  id: string;
  title: string;
  course: string;
  type: "PDF" | "Slides" | "Video" | "Link" | "Dataset";
  size: string;
};

export type AttendanceRow = {
  date: string;
  course: string;
  session: string;
  status: "Present" | "Absent" | "Late" | "Excused";
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  icon: "flame" | "trophy" | "star" | "medal" | "target" | "zap";
  color: string;
};

export type LeaderboardEntry = {
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  lessons: number;
};

export const user = {
  name: "Alex Johnson",
  email: "alex.johnson@university.edu",
  avatar: "AJ",
  streak: 12,
  studyMinutesThisWeek: 340,
  weeklyGoal: 420,
  xp: 4180,
};

const covers = [
  "from-blue-500/20 to-indigo-500/10",
  "from-emerald-500/20 to-teal-500/10",
  "from-rose-500/20 to-orange-500/10",
  "from-violet-500/20 to-fuchsia-500/10",
  "from-amber-500/20 to-yellow-500/10",
  "from-cyan-500/20 to-sky-500/10",
];

const buildModules = (seed: string): Module[] => [
  {
    id: `${seed}-m1`,
    title: "Foundations",
    lessons: [
      { id: `${seed}-l1`, title: "Welcome & course overview", duration: "6 min", completed: true },
      { id: `${seed}-l2`, title: "Core concepts", duration: "14 min", completed: true },
      { id: `${seed}-l3`, title: "Setting up your workspace", duration: "12 min", completed: true },
    ],
  },
  {
    id: `${seed}-m2`,
    title: "Deep dive",
    lessons: [
      { id: `${seed}-l4`, title: "Working with real examples", duration: "18 min", completed: true },
      { id: `${seed}-l5`, title: "Patterns & best practices", duration: "22 min", completed: false },
      { id: `${seed}-l6`, title: "Common pitfalls", duration: "10 min", completed: false },
    ],
  },
  {
    id: `${seed}-m3`,
    title: "Project & assessment",
    lessons: [
      { id: `${seed}-l7`, title: "Capstone project brief", duration: "8 min", completed: false },
      { id: `${seed}-l8`, title: "Build along", duration: "32 min", completed: false },
      { id: `${seed}-l9`, title: "Final quiz", duration: "15 min", completed: false },
    ],
  },
];

export const courses: Course[] = [
  {
    id: "intro-react",
    title: "Introduction to Modern React",
    instructor: "Dr. Priya Menon",
    instructorAvatar: "PM",
    category: "Web Development",
    level: "Beginner",
    duration: "8h 20m",
    rating: 4.8,
    students: 12480,
    progress: 100,
    cover: covers[0],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80&auto=format&fit=crop",
    description:
      "Learn the fundamentals of React 19 — components, hooks, state, and routing — by building real, production-style interfaces.",
    enrolled: true,
    modules: buildModules("react"),
  },
  {
    id: "data-structures",
    title: "Data Structures & Algorithms",
    instructor: "Prof. Daniel Owens",
    instructorAvatar: "DO",
    category: "Computer Science",
    level: "Intermediate",
    duration: "14h 05m",
    rating: 4.9,
    students: 8932,
    progress: 38,
    cover: covers[1],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop",
    description:
      "A rigorous tour of the data structures and algorithms that show up in every coding interview and serious system.",
    enrolled: true,
    modules: buildModules("dsa"),
  },
  {
    id: "design-systems",
    title: "Design Systems in Practice",
    instructor: "Maya Lindgren",
    instructorAvatar: "ML",
    category: "Design",
    level: "Intermediate",
    duration: "6h 40m",
    rating: 4.7,
    students: 5421,
    progress: 18,
    cover: covers[2],
    image: designSystemsImage,
    description:
      "Build a scalable design system from tokens to components, with real handoff patterns for design and engineering teams.",
    enrolled: true,
    modules: buildModules("ds"),
  },
  {
    id: "calculus-1",
    title: "Calculus I — Limits & Derivatives",
    instructor: "Dr. Hiroshi Tanaka",
    instructorAvatar: "HT",
    category: "Mathematics",
    level: "Beginner",
    duration: "10h 10m",
    rating: 4.6,
    students: 14210,
    progress: 85,
    cover: covers[3],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&q=80&auto=format&fit=crop",
    description: "Build a strong foundation in single-variable calculus with intuition-first explanations and practice sets.",
    enrolled: true,
    modules: buildModules("calc"),
  },
  {
    id: "machine-learning",
    title: "Machine Learning Foundations",
    instructor: "Dr. Lina Costa",
    instructorAvatar: "LC",
    category: "Data Science",
    level: "Advanced",
    duration: "18h 30m",
    rating: 4.9,
    students: 9870,
    progress: 45,
    cover: covers[4],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&q=80&auto=format&fit=crop",
    description:
      "From linear regression to neural networks — the math and intuition behind modern machine learning, with hands-on labs.",
    enrolled: true,
    modules: buildModules("ml"),
  },
  {
    id: "writing-clearly",
    title: "Writing Clearly for Engineers",
    instructor: "Eleanor Park",
    instructorAvatar: "EP",
    category: "Communication",
    level: "Beginner",
    duration: "3h 15m",
    rating: 4.5,
    students: 3120,
    progress: 0,
    cover: covers[5],
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80&auto=format&fit=crop",
    description: "Short, sharp lessons on writing technical documents, design docs, and PRs that people actually read.",
    enrolled: false,
    modules: buildModules("write"),
  },
];

export const assignments: Assignment[] = [
  { id: "a1", course: "Introduction to Modern React", title: "Build a Todo app with hooks", due: "Jun 18", status: "upcoming", type: "Assignment" },
  { id: "a2", course: "Data Structures & Algorithms", title: "Quiz: Big-O notation", due: "Jun 16", status: "upcoming", type: "Quiz" },
  { id: "a3", course: "Design Systems in Practice", title: "Token audit exercise", due: "Jun 20", status: "upcoming", type: "Assignment" },
  { id: "a4", course: "Introduction to Modern React", title: "Component composition essay", due: "Jun 10", status: "submitted", type: "Assignment" },
  { id: "a5", course: "Data Structures & Algorithms", title: "Linked list problem set", due: "Jun 05", status: "graded", type: "Assignment", grade: "A" },
  { id: "a6", course: "Design Systems in Practice", title: "Mid-term quiz", due: "May 28", status: "graded", type: "Quiz", grade: "A-" },
  { id: "a7", course: "Data Structures & Algorithms", title: "Quiz: Trees & graphs", due: "Jun 22", status: "upcoming", type: "Quiz" },
  { id: "a8", course: "Introduction to Modern React", title: "Final exam", due: "Jul 02", status: "upcoming", type: "Quiz" },
];

export const grades: Grade[] = [
  { course: "Introduction to Modern React", score: 92, letter: "A", credits: 3 },
  { course: "Data Structures & Algorithms", score: 88, letter: "A-", credits: 4 },
  { course: "Design Systems in Practice", score: 90, letter: "A", credits: 2 },
  { course: "Calculus I — Limits & Derivatives", score: 84, letter: "B+", credits: 4 },
];

export const deadlines: Deadline[] = [
  { date: "2026-06-16", title: "Quiz: Big-O notation", course: "DSA", type: "Quiz" },
  { date: "2026-06-18", title: "Todo app submission", course: "React", type: "Assignment" },
  { date: "2026-06-19", title: "Live class: Hooks deep dive", course: "React", type: "Live class" },
  { date: "2026-06-20", title: "Token audit exercise", course: "Design Systems", type: "Assignment" },
  { date: "2026-06-24", title: "Mock interview session", course: "DSA", type: "Live class" },
  { date: "2026-06-28", title: "Final project draft", course: "React", type: "Assignment" },
];

export const discussions: Discussion[] = [
  {
    id: "d1", course: "Introduction to Modern React", lesson: "Patterns & best practices",
    author: "Mira Joshi", avatar: "MJ",
    question: "When should I lift state up vs. reach for context? The lesson glossed over the trade-off.",
    replies: 4, time: "2h ago",
  },
  {
    id: "d2", course: "Data Structures & Algorithms", lesson: "Big-O notation",
    author: "Kwame Osei", avatar: "KO",
    question: "Is amortized O(1) really considered constant time in interviews? Got conflicting answers.",
    replies: 7, time: "5h ago",
  },
  {
    id: "d3", course: "Design Systems in Practice", lesson: "Token audit exercise",
    author: "Sofia Marín", avatar: "SM",
    question: "How do you handle semantic tokens when the brand uses an off-palette accent color?",
    replies: 2, time: "1d ago",
  },
];

export const messages: Message[] = [
  { id: "m1", from: "Dr. Priya Menon", avatar: "PM", role: "Instructor · React", preview: "Great work on the Todo assignment — small note on cleanup effects.", time: "10:24", unread: true },
  { id: "m2", from: "Study group — DSA", avatar: "DS", role: "Group · 6 members", preview: "Kwame: shared notes from today's session 📎", time: "09:02", unread: true },
  { id: "m3", from: "Maya Lindgren", avatar: "ML", role: "Instructor · Design Systems", preview: "Loved your token audit — let's chat about naming.", time: "Yesterday", unread: false },
  { id: "m4", from: "Student support", avatar: "SS", role: "EduDash team", preview: "Your enrollment for next term is now open.", time: "Mon", unread: false },
  { id: "m5", from: "Mira Joshi", avatar: "MJ", role: "Classmate · React", preview: "Are you joining the live class on Friday?", time: "Mon", unread: false },
];

export const resources: Resource[] = [
  { id: "r1", title: "React Hooks cheat sheet", course: "Introduction to Modern React", type: "PDF", size: "1.2 MB" },
  { id: "r2", title: "Module 2 slides — Patterns", course: "Introduction to Modern React", type: "Slides", size: "4.8 MB" },
  { id: "r3", title: "Big-O reference card", course: "Data Structures & Algorithms", type: "PDF", size: "640 KB" },
  { id: "r4", title: "Sorting algorithms visualised", course: "Data Structures & Algorithms", type: "Video", size: "18 min" },
  { id: "r5", title: "Design tokens starter kit", course: "Design Systems in Practice", type: "Link", size: "GitHub" },
  { id: "r6", title: "Practice dataset — housing prices", course: "Machine Learning Foundations", type: "Dataset", size: "8.4 MB" },
  { id: "r7", title: "Calculus Formula Sheet", course: "Calculus I — Limits & Derivatives", type: "PDF", size: "2.1 MB" },
  { id: "r8", title: "Limits Visualized", course: "Calculus I — Limits & Derivatives", type: "Video", size: "12 min" },
  { id: "r9", title: "Figma Components Library", course: "Design Systems in Practice", type: "Link", size: "Figma" },
  { id: "r10", title: "Neural Networks Intro", course: "Machine Learning Foundations", type: "Slides", size: "6.2 MB" },
  { id: "r11", title: "State Management in React", course: "Introduction to Modern React", type: "Video", size: "24 min" },
  { id: "r12", title: "Graph Theory Algorithms", course: "Data Structures & Algorithms", type: "Slides", size: "5.5 MB" },
];

export const attendance: AttendanceRow[] = [
  { date: "2026-06-12", course: "Introduction to Modern React", session: "Live class · Hooks", status: "Present" },
  { date: "2026-06-11", course: "Data Structures & Algorithms", session: "Lab · Linked lists", status: "Present" },
  { date: "2026-06-10", course: "Design Systems in Practice", session: "Workshop · Tokens", status: "Late" },
  { date: "2026-06-08", course: "Introduction to Modern React", session: "Live class · State", status: "Present" },
  { date: "2026-06-05", course: "Data Structures & Algorithms", session: "Lab · Big-O", status: "Excused" },
  { date: "2026-06-03", course: "Calculus I — Limits & Derivatives", session: "Lecture · Limits", status: "Absent" },
  { date: "2026-06-01", course: "Introduction to Modern React", session: "Live class · Intro", status: "Present" },
];

export const achievements: Achievement[] = [
  { id: "ach1", title: "First steps", description: "Completed your very first lesson.", earned: true, icon: "star", color: "from-amber-400/30 to-yellow-300/10" },
  { id: "ach2", title: "Week-long streak", description: "Studied 7 days in a row.", earned: true, icon: "flame", color: "from-rose-500/30 to-orange-400/10" },
  { id: "ach3", title: "Quiz master", description: "Scored 90%+ on three quizzes.", earned: true, icon: "trophy", color: "from-emerald-500/30 to-teal-400/10" },
  { id: "ach4", title: "Deep diver", description: "Spent 5 hours in a single course this week.", earned: true, icon: "zap", color: "from-violet-500/30 to-fuchsia-400/10" },
  { id: "ach5", title: "Marathoner", description: "Reach a 30-day study streak.", earned: false, icon: "medal", color: "from-blue-500/30 to-indigo-400/10" },
  { id: "ach6", title: "Top of the class", description: "Finish a course with an A grade.", earned: false, icon: "target", color: "from-cyan-500/30 to-sky-400/10" },
];

export const leaderboard: LeaderboardEntry[] = [
  { name: "Mira Joshi", avatar: "MJ", xp: 4820, streak: 21, lessons: 64 },
  { name: "Kwame Osei", avatar: "KO", xp: 4510, streak: 18, lessons: 58 },
  { name: "Alex Johnson", avatar: "AJ", xp: 4180, streak: 12, lessons: 52 },
  { name: "Sofia Marín", avatar: "SM", xp: 3960, streak: 14, lessons: 49 },
  { name: "Hiro Tanaka", avatar: "HT", xp: 3720, streak: 9, lessons: 47 },
  { name: "Lina Costa", avatar: "LC", xp: 3540, streak: 11, lessons: 44 },
  { name: "Eleanor Park", avatar: "EP", xp: 3290, streak: 7, lessons: 41 },
  { name: "Daniel Owens", avatar: "DO", xp: 3100, streak: 6, lessons: 38 },
];

export const findCourse = (id: string) => courses.find((c) => c.id === id);
