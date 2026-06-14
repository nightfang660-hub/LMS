## Student LMS — Plan

A polished, frontend-only student LMS with mock data. Cloud White palette (off-white, soft blue accent #3B82F6), generous whitespace, smooth page transitions and tasteful scroll/hover motion.

### Design system
- Palette: bg `#fafbfc`, surface `#ffffff`, muted `#e8ecf1`, muted-fg `#94a3b8`, primary `#3b82f6`, foreground near-black.
- Typography: Inter Tight (display) + Inter (body), tight tracking on headings.
- Tokens defined in `src/styles.css` (oklch), all components consume semantic tokens — no hardcoded colors.
- Subtle borders, soft shadows, `rounded-xl` standard, restrained iconography (lucide-react).

### Layout shell
- Collapsible sidebar nav (shadcn sidebar) with icon-mode collapse.
- Top header: page title, search, notifications, avatar.
- Mobile: sidebar becomes off-canvas via `SidebarTrigger`.

### Routes (TanStack Start file-based)
```
src/routes/
  __root.tsx              shell (SidebarProvider, header, transitions)
  index.tsx               Dashboard
  courses.tsx             layout (Outlet)
  courses.index.tsx       Course catalog (browse/search/filter)
  courses.$courseId.tsx   Course detail + module list
  learn.$courseId.$lessonId.tsx  Lesson player (video + content + notes)
  assignments.tsx         Assignments + quizzes list
  grades.tsx              Grades + certificates
  calendar.tsx            Schedule / deadlines
  discussions.tsx         Q&A threads
  profile.tsx             Profile & settings (incl. dark mode toggle)
```
Each route sets its own `head()` (title, description, og tags).

### Features (mocked, all frontend)
- **Dashboard**: greeting, continue-learning card, progress rings for enrolled courses, upcoming deadlines, weekly study streak.
- **Catalog**: searchable/filterable grid, category chips, difficulty, duration.
- **Course detail**: hero, instructor, syllabus (accordion modules → lessons), progress bar, "Resume" CTA.
- **Lesson player**: 16:9 video placeholder, prev/next, lesson list sidebar, tabs (Overview / Notes / Resources / Discussion), mark-complete.
- **Assignments & quizzes**: tabs (Upcoming/Submitted/Graded), quiz runner with sample MCQs and result screen.
- **Grades**: per-course table, GPA summary, downloadable certificate cards.
- **Calendar**: month view + agenda list of deadlines.
- **Discussions**: threaded Q&A per lesson with mock replies.
- **Profile**: edit form, preferences, dark mode toggle, notification settings.

### Motion
- Page transitions: Framer Motion wrapper around `<Outlet />` keyed on pathname (fade + 8px translateY, 250ms).
- Scroll reveal: shared `Reveal` component using `useInView` for cards/sections.
- Micro-interactions: `hover-scale` on cards, `story-link` underlines, animated progress bars, skeleton shimmers, smooth accordion (already in shadcn).
- Smooth scrolling: `html { scroll-behavior: smooth }`; router `scrollRestoration` already enabled.

### Mock data
- `src/data/mock.ts` — courses, lessons, assignments, grades, deadlines, discussions, user profile. All pages read from this so the demo feels cohesive.

### Tech notes
- Add `framer-motion` via bun.
- No backend, no auth — pure UI/UX showcase.
- Light mode default; dark mode toggle via `class="dark"` on `<html>`.
- Responsive: mobile-first grids, sidebar off-canvas on small screens.

### Out of scope
- Real video playback, real auth/persistence, payments, instructor side.

Approve and I'll build it.