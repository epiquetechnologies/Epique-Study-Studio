import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  GraduationCap,
  Layers,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { Course, CourseSortOption, SyllabusBoard } from '../types/study';
import { HERO_ARTWORK } from '../data/seedCourses';
import { getSubjectArtwork } from '../data/subjectArtwork';
import { useCachedAsset } from '../utils/offlineAssets';

interface HomeViewProps {
  courses: Course[];
  syllabus: SyllabusBoard;
  sortBy: CourseSortOption;
  onChangeSortBy: (sort: CourseSortOption) => void;
  onChangeSyllabus: (syllabus: SyllabusBoard) => void;
  onSelectCourse: (courseId: string) => void;
  onCreateCourse: (title: string, subject: string) => string;
  onStartNewSession: (subject: string, prompt: string) => void;
  onRenameCourse: (courseId: string, title: string, subject: string) => void;
  onDeleteCourse: (courseId: string) => void;
  onReorderCourse: (courseId: string, direction: 'up' | 'down') => void;
  userName: string;
}

export const SUBJECTS = [
  'Auto',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Geography',
  'History',
  'English',
  'Economics',
  'Accounting',
  'Business Studies',
  'Agriculture',
  'Literature',
  'Combined Science',
  'Statistics',
  'Religious Studies',
  'Sociology',
  'Design & Technology',
  'Art & Design',
  'Shona',
] as const;

export const SYLLABUS_BOARDS: SyllabusBoard[] = [
  'ZIMSEC',
  'Cambridge IGCSE',
  'IB Diploma',
  'General',
];

const SUBJECT_DEFAULT_PROMPTS: Record<string, string> = {
  Auto: 'Illustrate the human heart with all four chambers and explain double circulation.',
  Mathematics: 'Explain quadratic equations and how to solve them step by step with a parabola graph.',
  Physics: 'Draw a free-body diagram and explain Newton’s laws with an interactive quiz.',
  Chemistry: 'Explain ionic vs covalent bonding, mole stoichiometry, and test me with interactive questions.',
  Biology: 'Illustrate the human heart and break down cell organelles and enzymes.',
  'Computer Science': 'Explain binary logic gates, truth tables, and binary search complexity.',
  Geography: 'Illustrate convergent plate subduction, trenches, and volcanic arc formation.',
  History: 'Outline Great Zimbabwe statecraft, gold trade routes, and key archival evidence.',
  English: 'Coach me on concise summary writing precision, register, and persuasive structure.',
  Economics: 'Graph market demand-supply equilibrium shifts and price elasticity of demand.',
  Accounting: 'Draw the accounting cycle flowchart and explain double-entry trial balance adjustments.',
  'Business Studies': 'Illustrate the marketing mix and break-even revenue vs cost chart.',
  Agriculture: 'Draw a soil profile diagram with horizons and explain nitrogen fixation in legumes.',
  Literature: 'Map Freytag’s dramatic plot pyramid and explain tragedy motifs in set texts.',
  'Combined Science': 'Draw a plant and animal cell comparison with photosynthesis reaction pathways.',
  Statistics: 'Plot a normal distribution curve showing standard deviations and cumulative probability.',
  'Religious Studies': 'Compare major Abrahamic and indigenous moral teachings using a structured comparative diagram.',
  Sociology: 'Map social stratification, socialization agents, and quantitative vs qualitative research methods.',
  'Design & Technology': 'Draw an isometric lever linkage mechanism and explain orthographic projection views.',
  'Art & Design': 'Illustrate the color wheel, warm vs cool contrast, and one-point perspective geometry.',
  Shona: 'Tsanangura mutauro weChishona, tsumo nemadimikira uchishandisa mufananidzo wakajeka.',
};

function formatRelativeDay(ts: number): string {
  const diffDays = Math.max(0, Math.floor((Date.now() - ts) / (1000 * 60 * 60 * 24)));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays}d ago`;
}

const CachedCoverImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
}> = React.memo(({ src, alt, className }) => {
  const localSrc = useCachedAsset(src);
  return (
    <img
      src={localSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
    />
  );
});

export const HomeView: React.FC<HomeViewProps> = React.memo(({
  courses,
  syllabus,
  sortBy,
  onChangeSortBy,
  onChangeSyllabus,
  onSelectCourse,
  onCreateCourse,
  onStartNewSession,
  onRenameCourse,
  onDeleteCourse,
  onReorderCourse,
  userName,
}) => {
  const [heroSubject, setHeroSubject] = useState<string>('Auto');
  const [heroPrompt, setHeroPrompt] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewCourse, setShowNewCourse] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Mathematics');

  const [menuCourseId, setMenuCourseId] = useState<string | null>(null);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editSubject, setEditSubject] = useState('Mathematics');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filterSubjects = useMemo(
    () => ['All', ...SUBJECTS.filter((s) => s !== 'Auto')],
    [],
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses
      .filter((c) => (subjectFilter === 'All' ? true : c.subject === subjectFilter))
      .filter(
        (c) =>
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.subject.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q) ||
          (c.topicCode && c.topicCode.toLowerCase().includes(q)) ||
          (c.subtopics && c.subtopics.some((s) => s.toLowerCase().includes(q))),
      )
      .sort((a, b) => {
        if (sortBy === 'custom') {
          const oa = a.customOrder ?? Number.MAX_SAFE_INTEGER;
          const ob = b.customOrder ?? Number.MAX_SAFE_INTEGER;
          if (oa !== ob) return oa - ob;
          return b.updatedAt - a.updatedAt;
        }
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        if (sortBy === 'subject') {
          const sCmp = a.subject.localeCompare(b.subject);
          return sCmp !== 0 ? sCmp : a.title.localeCompare(b.title);
        }
        if (sortBy === 'recent') return b.updatedAt - a.updatedAt;
        const aMatch = a.syllabus === syllabus ? 1 : 0;
        const bMatch = b.syllabus === syllabus ? 1 : 0;
        if (aMatch !== bMatch) return bMatch - aMatch;
        return b.updatedAt - a.updatedAt;
      });
  }, [courses, subjectFilter, searchQuery, sortBy, syllabus]);

  const latestCourse = courses[0];

  const handleStartHeroSession = (e: React.FormEvent) => {
    e.preventDefault();
    const basePrompt =
      heroPrompt.trim() ||
      SUBJECT_DEFAULT_PROMPTS[heroSubject] ||
      SUBJECT_DEFAULT_PROMPTS.Auto;
    const contextualPrompt =
      syllabus === 'General' ? basePrompt : `[${syllabus} Syllabus] ${basePrompt}`;
    onStartNewSession(heroSubject === 'Auto' ? 'Mathematics' : heroSubject, contextualPrompt);
    setHeroPrompt('');
  };

  const handleNewCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onCreateCourse(newTitle.trim(), newSubject);
    setNewTitle('');
    setShowNewCourse(false);
  };

  const openEditModal = (course: Course) => {
    setEditingCourseId(course.id);
    setEditTitle(course.title);
    setEditSubject(course.subject);
    setMenuCourseId(null);
  };

  return (
    <div className="space-y-6 pb-24 md:pb-12">
      {/* Compact Greeting + Syllabus Selector + Prompt Bar */}
      <section className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
          <div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Hello, {userName}
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white mt-0.5 text-balance">
              What do you want to explore today?
            </h1>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <label
              htmlFor="home-syllabus-select"
              className="relative inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#16161A] pl-3.5 pr-3.5 py-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
            >
              <GraduationCap className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400 shrink-0" />
              <select
                id="home-syllabus-select"
                aria-label="Preferred syllabus"
                value={syllabus}
                onChange={(e) => onChangeSyllabus(e.target.value as SyllabusBoard)}
                className="appearance-none bg-transparent text-xs font-semibold text-neutral-900 dark:text-white focus:outline-none cursor-pointer pr-6"
              >
                {SYLLABUS_BOARDS.map((board) => (
                  <option key={board} value={board} className="bg-white dark:bg-[#16161A]">
                    {board}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </label>

            {latestCourse && (
              <button
                type="button"
                onClick={() => onSelectCourse(latestCourse.id)}
                className="hidden md:inline-flex items-center gap-2 rounded-full bg-white dark:bg-[#16161A] px-4 py-1.5 text-xs font-medium text-neutral-800 dark:text-neutral-200 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Resume {latestCourse.subject}
              </button>
            )}
          </div>
        </div>

        {/* Borderless Prompt Capsule */}
        <form onSubmit={handleStartHeroSession} className="space-y-3">
          <div className="flex items-center gap-2 rounded-full bg-white dark:bg-[#16161A] p-1.5 pl-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)] focus-within:ring-2 focus-within:ring-neutral-950 dark:focus-within:ring-white transition-shadow">
            <Sparkles className="w-4 h-4 text-neutral-400 shrink-0" />
            <input
              type="text"
              value={heroPrompt}
              onChange={(e) => setHeroPrompt(e.target.value)}
              aria-label="Topic or question for new session"
              placeholder="Ask anything..."
              className="flex-1 min-w-0 bg-transparent text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] dark:bg-white text-white dark:text-[#0B0B0D] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            >
              <span>Ask</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Horizontal Scroll Subject Filters with Fady Fog Ends */}
          <div
            data-testid="hero-subject-scroll"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-fade-x-fog px-5 -mx-2 py-0.5"
          >
            {SUBJECTS.map((subj) => {
              const active = heroSubject === subj;
              return (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setHeroSubject(subj)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#141416] text-white dark:bg-white dark:text-[#0B0B0D] shadow-xs'
                      : 'bg-white/90 dark:bg-[#16161A] text-neutral-600 dark:text-neutral-300 shadow-[0_1px_6px_rgba(0,0,0,0.03)] hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {subj === 'Auto' ? 'AI Auto Subject' : subj}
                </button>
              );
            })}
          </div>
        </form>
      </section>

      {/* Featured Monochrome Studio Hero Banner */}
      <section
        className="grid grid-cols-12 gap-3 sm:gap-5 items-center rounded-[22px] sm:rounded-[24px] bg-[#141416] dark:bg-[#16161A] text-white p-3.5 sm:p-5 shadow-[0_10px_28px_rgba(0,0,0,0.09)]"
      >
        <div className="col-span-8 sm:col-span-7 lg:col-span-8 space-y-2">
          <h2 className="text-sm sm:text-xl lg:text-2xl font-bold tracking-tight leading-snug text-balance">
            Interactive textbooks, visual SVG diagrams, flashcards, and PDF study notes.
          </h2>
          <p className="hidden sm:block text-xs text-neutral-300 max-w-xl leading-snug line-clamp-2">
            AI names and classifies every chat automatically, illustrates biological & STEM diagrams step by step, and exports your notes cleanly offline.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() =>
                onStartNewSession(
                  heroSubject === 'Auto' ? 'Biology' : heroSubject,
                  heroPrompt.trim() ||
                    `[${syllabus} Syllabus] ${
                      SUBJECT_DEFAULT_PROMPTS[heroSubject] || SUBJECT_DEFAULT_PROMPTS.Auto
                    }`,
                )
              }
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#141416] pl-3 pr-1 py-1 text-[11px] sm:text-xs font-semibold hover:opacity-95 active:scale-[0.98] transition-all"
            >
              <span>{heroSubject === 'Auto' ? 'Launch Studio' : `Launch ${heroSubject}`}</span>
              <span className="w-6 h-6 rounded-full bg-[#141416] text-white inline-flex items-center justify-center">
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </button>

            {latestCourse && (
              <button
                type="button"
                onClick={() => onSelectCourse(latestCourse.id)}
                className="sm:hidden inline-flex items-center gap-1 rounded-full bg-white/10 text-white px-2.5 py-1.5 text-[11px] font-medium"
              >
                <BookOpen className="w-3 h-3" />
                Resume
              </button>
            )}
          </div>
        </div>

        {/* Margined, all-corner rounded illustration inside hero */}
        <div className="col-span-4 sm:col-span-5 lg:col-span-4">
          <div className="rounded-[16px] sm:rounded-[18px] bg-white/10 p-1.5 sm:p-2">
            <div className="aspect-square sm:aspect-[16/10] w-full rounded-[12px] sm:rounded-[13px] overflow-hidden bg-neutral-900">
              <CachedCoverImage
                src={HERO_ARTWORK}
                alt="Epique Study Studio geometric notebook, prism, and compass"
                className="w-full h-full object-cover rounded-[12px] sm:rounded-[13px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Saved Courses & Sessions Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950 dark:text-white">
              Your Sessions
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-tabular">
              {filteredCourses.length} {filteredCourses.length === 1 ? 'session' : 'sessions'} available
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowNewCourse((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#16161A] text-neutral-950 dark:text-white px-4 py-2 text-xs font-semibold shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            New Course
          </button>
        </div>

        {showNewCourse && (
          <motion.form
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleNewCourseSubmit}
            className="rounded-[24px] bg-white dark:bg-[#16161A] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Course title (e.g., Human Circulatory System)"
              required
              className="flex-1 rounded-full bg-[#F4F4F6] dark:bg-[#222227] px-4 py-2.5 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white"
            />
            <div className="relative">
              <select
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                aria-label="Select course subject"
                className="w-full appearance-none rounded-full bg-[#F4F4F6] dark:bg-[#222227] pl-4 pr-10 py-2.5 text-sm text-neutral-950 dark:text-white focus:outline-none"
              >
                {SUBJECTS.filter((s) => s !== 'Auto').map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-neutral-500 dark:text-neutral-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#141416] dark:bg-white text-white dark:text-[#0B0B0D] px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
            >
              Create
            </button>
          </motion.form>
        )}

        {/* Horizontal Fady-Fog Course Filters & Custom Sort Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div
            data-testid="course-filter-scroll"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-fade-x-fog px-5 -mx-2 py-0.5 md:max-w-2xl"
          >
            {filterSubjects.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => setSubjectFilter(subj)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  subjectFilter === subj
                    ? 'bg-[#141416] text-white dark:bg-white dark:text-[#0B0B0D]'
                    : 'bg-white dark:bg-[#16161A] text-neutral-600 dark:text-neutral-300 shadow-[0_1px_6px_rgba(0,0,0,0.03)] hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter courses"
                placeholder="Search topics..."
                className="w-full rounded-full bg-white dark:bg-[#16161A] pl-9 pr-4 py-2 text-xs text-neutral-950 dark:text-white shadow-[0_1px_8px_rgba(0,0,0,0.04)] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white"
              />
            </div>

            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => onChangeSortBy(e.target.value as CourseSortOption)}
                aria-label="Sort courses"
                className="appearance-none rounded-full bg-white dark:bg-[#16161A] pl-3.5 pr-9 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-200 shadow-[0_1px_8px_rgba(0,0,0,0.04)] focus:outline-none cursor-pointer"
              >
                <option value="syllabus">Syllabus</option>
                <option value="recent">Recent</option>
                <option value="custom">Custom Order</option>
                <option value="title">Title (A–Z)</option>
                <option value="subject">Subject</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="rounded-[24px] bg-white dark:bg-[#16161A] p-10 text-center shadow-[0_2px_16px_rgba(0,0,0,0.04)]">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No courses match your filter. Start a new session above to begin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {filteredCourses.map((course) => {
              const imgSrc = course.coverImage || getSubjectArtwork(course.subject);
              const subCount = course.subtopics?.length ?? 0;
              const isMenuOpen = menuCourseId === course.id;
              const isConfirmDelete = confirmDeleteId === course.id;

              return (
                <article
                  key={course.id}
                  className="cv-auto group relative rounded-[18px] sm:rounded-[24px] bg-white dark:bg-[#16161A] shadow-[0_2px_16px_rgba(0,0,0,0.045)] md:hover:shadow-[0_10px_28px_rgba(0,0,0,0.08)] flex flex-col overflow-hidden"
                >
                  {/* Top Card Action Trigger (Edit / Custom Sort / Delete) */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 flex items-center gap-1">
                    {sortBy === 'custom' && (
                      <div className="inline-flex items-center rounded-full bg-white/[0.96] dark:bg-[#141416]/[0.96] md:backdrop-blur-md shadow-xs p-0.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onReorderCourse(course.id, 'up');
                          }}
                          aria-label={`Move ${course.title} earlier`}
                          className="w-5 h-5 sm:w-6 sm:h-6 rounded-full inline-flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:bg-neutral-200/60 dark:hover:bg-neutral-800"
                        >
                          <ArrowUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onReorderCourse(course.id, 'down');
                          }}
                          aria-label={`Move ${course.title} later`}
                          className="w-5 h-5 sm:w-6 sm:h-6 rounded-full inline-flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:bg-neutral-200/60 dark:hover:bg-neutral-800"
                        >
                          <ArrowDown className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setConfirmDeleteId(null);
                        setMenuCourseId((curr) => (curr === course.id ? null : course.id));
                      }}
                      aria-label={`Manage ${course.title}`}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/[0.95] dark:bg-[#141416]/[0.92] md:backdrop-blur-md text-neutral-700 dark:text-neutral-200 inline-flex items-center justify-center shadow-xs hover:opacity-90"
                    >
                      <MoreHorizontal className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </button>
                  </div>

                  {/* Card Dropdown Action Menu */}
                  {isMenuOpen && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-10 sm:top-12 right-2.5 sm:right-3.5 z-20 w-40 sm:w-44 rounded-2xl bg-white dark:bg-[#1F1F26] shadow-xl p-1.5 text-xs space-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => openEditModal(course)}
                        className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-left font-medium text-neutral-800 dark:text-neutral-100 hover:bg-[#F4F4F6] dark:hover:bg-[#2A2A34]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Rename / Edit Subject
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onReorderCourse(course.id, 'up');
                          setMenuCourseId(null);
                        }}
                        className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-left font-medium text-neutral-800 dark:text-neutral-100 hover:bg-[#F4F4F6] dark:hover:bg-[#2A2A34]"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                        Pin Higher
                      </button>
                      {!isConfirmDelete ? (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(course.id)}
                          className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-left font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete Session
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 px-1 py-1">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteCourse(course.id);
                              setMenuCourseId(null);
                              setConfirmDeleteId(null);
                            }}
                            className="flex-1 rounded-xl bg-red-600 text-white py-1.5 font-semibold"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-xl px-2 py-1.5 text-neutral-500"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Clickable Card Body */}
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.id)}
                    className="text-left flex-1 flex flex-col w-full"
                  >
                    <div className="p-1.5 sm:p-2.5 pb-0">
                      <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-[12px] sm:rounded-[18px] overflow-hidden bg-neutral-100 dark:bg-[#222227]">
                        <CachedCoverImage
                          src={imgSrc}
                          alt={`${course.title} cover illustration`}
                          className="w-full h-full object-cover rounded-[12px] sm:rounded-[18px] group-hover:scale-[1.04] transition-transform duration-300"
                        />
                      </div>
                    </div>

                    <div className="p-2 sm:p-4 pt-1.5 sm:pt-2.5 flex-1 flex flex-col justify-between gap-1.5 sm:gap-2.5">
                      <div>
                        <div className="flex items-center justify-between gap-1 text-[10px] sm:text-[11px] text-neutral-500 dark:text-neutral-400">
                          <span className="font-semibold text-neutral-700 dark:text-neutral-300 truncate">
                            {course.subject}
                          </span>
                          <span className="shrink-0">
                            {course.topicCode
                              ? course.topicCode.split('·')[1]?.trim() || course.topicCode
                              : formatRelativeDay(course.updatedAt)}
                          </span>
                        </div>
                        <h3 className="mt-0.5 sm:mt-1 text-xs sm:text-base font-bold text-neutral-950 dark:text-white leading-snug line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="mt-1 hidden sm:line-clamp-2 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                          {course.summary}
                        </p>
                      </div>

                      <div className="pt-0.5 sm:pt-1 flex items-center justify-between gap-1.5 sm:gap-2">
                        {subCount > 0 ? (
                          <span className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-[11px] font-medium text-neutral-500 dark:text-neutral-400 font-tabular truncate">
                            <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                            <span>{subCount} topics</span>
                          </span>
                        ) : (
                          <span />
                        )}

                        <span className="ml-auto w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#141416] dark:bg-white text-white dark:text-[#0B0B0D] inline-flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Edit / Rename Session Modal */}
      {editingCourseId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit study session"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (editTitle.trim()) {
                onRenameCourse(editingCourseId, editTitle.trim(), editSubject);
              }
              setEditingCourseId(null);
            }}
            className="w-full max-w-sm rounded-[26px] bg-white dark:bg-[#16161A] p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                Edit Session Details
              </h3>
              <button
                type="button"
                onClick={() => setEditingCourseId(null)}
                aria-label="Cancel edit"
                className="w-8 h-8 rounded-full bg-[#F4F4F6] dark:bg-[#222227] inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                required
                aria-label="Session title"
                className="w-full rounded-2xl bg-[#F4F4F6] dark:bg-[#222227] px-3.5 py-2.5 text-sm text-neutral-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white"
              />
              <div className="relative">
                <select
                  value={editSubject}
                  onChange={(e) => setEditSubject(e.target.value)}
                  aria-label="Session subject"
                  className="w-full appearance-none rounded-2xl bg-[#F4F4F6] dark:bg-[#222227] pl-3.5 pr-10 py-2.5 text-sm font-medium text-neutral-950 dark:text-white focus:outline-none"
                >
                  {SUBJECTS.filter((s) => s !== 'Auto').map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-neutral-500 dark:text-neutral-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingCourseId(null)}
                className="rounded-full bg-[#F4F4F6] dark:bg-[#222227] px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] dark:bg-white text-white dark:text-[#0B0B0D] px-4 py-2 text-xs font-semibold"
              >
                <Check className="w-3.5 h-3.5" />
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
});
