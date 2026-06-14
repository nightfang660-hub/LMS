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
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  rating: number;
  students: number;
  progress: number;
  cover: string; // gradient class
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
  date: string; // YYYY-MM-DD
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

export const user = {
  name: "Aarav Sharma",
  email: "aarav@university.edu",
  avatar: "AS",
  streak: 12,
  studyMinutesThisWeek: 340,
  weeklyGoal: 420,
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
      { id: `${seed}-l1`, title: "Welcome & Course overview", duration: "6 min", completed: true },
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
    category: "Web Development",
    level: "Beginner",
    duration: "8h 20m",
    rating: 4.8,
    students: 12480,
    progress: 62,
    cover: covers[0],
    description:
      "Learn the fundamentals of React 19 — components, hooks, state, and routing — by building real, production-style interfaces.",
    enrolled: true,
    modules: buildModules("react"),
  },
  {
    id: "data-structures",
    title: "Data Structures & Algorithms",
    instructor: "Prof. Daniel Owens",
    category: "Computer Science",
    level: "Intermediate",
    duration: "14h 05m",
    rating: 4.9,
    students: 8932,
    progress: 38,
    cover: covers[1],
    description:
      "A rigorous tour of the data structures and algorithms that show up in every coding interview and serious system.",
    enrolled: true,
    modules: buildModules("dsa"),
  },
  {
    id: "design-systems",
    title: "Design Systems in Practice",
    instructor: "Maya Lindgren",
    category: "Design",
    level: "Intermediate",
    duration: "6h 40m",
    rating: 4.7,
    students: 5421,
    progress: 18,
    cover: covers[2],
    description:
      "Build a scalable design system from tokens to components, with real handoff patterns for design and engineering teams.",
    enrolled: true,
    modules: buildModules("ds"),
  },
  {
    id: "calculus-1",
    title: "Calculus I — Limits & Derivatives",
    instructor: "Dr. Hiroshi Tanaka",
    category: "Mathematics",
    level: "Beginner",
    duration: "10h 10m",
    rating: 4.6,
    students: 14210,
    progress: 0,
    cover: covers[3],
    description: "Build a strong foundation in single-variable calculus with intuition-first explanations and practice sets.",
    enrolled: false,
    modules: buildModules("calc"),
  },
  {
    id: "machine-learning",
    title: "Machine Learning Foundations",
    instructor: "Dr. Lina Costa",
    category: "Data Science",
    level: "Advanced",
    duration: "18h 30m",
    rating: 4.9,
    students: 9870,
    progress: 0,
    cover: covers[4],
    description:
      "From linear regression to neural networks — the math and intuition behind modern machine learning, with hands-on labs.",
    enrolled: false,
    modules: buildModules("ml"),
  },
  {
    id: "writing-clearly",
    title: "Writing Clearly for Engineers",
    instructor: "Eleanor Park",
    category: "Communication",
    level: "Beginner",
    duration: "3h 15m",
    rating: 4.5,
    students: 3120,
    progress: 0,
    cover: covers[5],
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

export const findCourse = (id: string) => courses.find((c) => c.id === id);
