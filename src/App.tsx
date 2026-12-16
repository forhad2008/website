import React, {useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Copy,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import {RevealLayer} from './components/RevealLayer';

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85';

const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85';

const WHATSAPP_NUMBER_DISPLAY = '+880 1761-440629';
const WHATSAPP_NUMBER_RAW = '8801761440629';

const NAV_ITEMS = [
  {label: 'Courses', href: '#courses'},
  {label: 'Method', href: '#method'},
  {label: 'Schedule', href: '#schedule'},
  {label: 'Cumilla', href: '#cumilla'},
  {label: 'Contact', href: '#contact'},
] as const;

interface CourseTrack {
  id: string;
  index: string;
  title: string;
  meta: string;
  description: string;
  outcomes: string[];
}

const COURSE_TRACKS: CourseTrack[] = [
  {
    id: 'spoken',
    index: '01',
    title: 'Spoken English & Fluency',
    meta: '12 Weeks · Small Batch · Cumilla & Online',
    description:
      'Overcome hesitation and build natural conversational flow through guided speaking drills, everyday phrasing, and clear pronunciation coaching.',
    outcomes: [
      'Structured thinking in English without mental translation',
      'Live presentation, debate, and interview simulations',
      'Corrected pronunciation and sentence rhythm in every class',
    ],
  },
  {
    id: 'hsc',
    index: '02',
    title: 'HSC & Academic Grammar',
    meta: 'Board Syllabus · Freehand Writing · Weekly Tests',
    description:
      'Build rock-solid command of clauses, modifiers, connectors, and composition so academic exams become predictable and stress-free.',
    outcomes: [
      'Complete coverage of SSC & HSC grammar and composition',
      'Freehand paragraph, formal letter, and report writing',
      'Weekly written evaluation checked line by line by Alauddin Sir',
    ],
  },
  {
    id: 'admission',
    index: '03',
    title: 'University Admission English',
    meta: 'DU, CU & Medical · Precision Grammar · Vocabulary',
    description:
      'Targeted preparation for competitive university admission tests with high-yield contextual vocabulary, error detection, and passage analysis.',
    outcomes: [
      'Deep analysis of past DU, CU, RU, and GST question patterns',
      'Context-driven vocabulary, idioms, and prepositional mastery',
      'Timed model tests with individual score diagnostics',
    ],
  },
  {
    id: 'ielts',
    index: '04',
    title: 'IELTS Intensive Track',
    meta: 'Target Band 7.5+ · Writing Review · Mock Speaking',
    description:
      'Focused training across Listening, Reading, Writing Task 1 & 2, and one-on-one Speaking interviews tailored for Bangladeshi candidates.',
    outcomes: [
      'Detailed line-by-line feedback on Academic & General Writing',
      'Full 3-part mock speaking interviews with band scoring',
      'Reading speed and skimming strategies for complex passages',
    ],
  },
];

const METHOD_PILLARS = [
  {
    number: '01.',
    title: 'Sentence Architecture First',
    detail:
      'Instead of memorizing isolated rules, students learn how clauses, tenses, and modifiers interlock to express clear ideas naturally.',
  },
  {
    number: '02.',
    title: 'Guided Speaking Every Session',
    detail:
      'Every class reserves dedicated floor time for structured dialogue, storytelling, and Q&A so fluency becomes muscle memory.',
  },
  {
    number: '03.',
    title: 'Line-by-Line Writing Critique',
    detail:
      'Alauddin Sir personally marks essays, translations, and freehand scripts so recurring mistakes are corrected at the root.',
  },
  {
    number: '04.',
    title: 'Direct Mentor Support in Cumilla',
    detail:
      'Small cohorts allow personal attention during in-person sessions in Cumilla as well as quick follow-up guidance over WhatsApp.',
  },
];

type ScheduleKey = 'foundation' | 'academic' | 'ielts';

interface BatchSchedule {
  label: string;
  timing: string;
  days: string;
  mode: string;
  focus: string;
  cohortCap: string;
}

const BATCH_SCHEDULES: Record<ScheduleKey, BatchSchedule> = {
  foundation: {
    label: 'Spoken & Foundation',
    timing: '4:00 PM – 5:30 PM',
    days: 'Saturday, Monday, Wednesday',
    mode: 'In-Person (Cumilla) & Live Online',
    focus: 'Core grammar foundations, daily conversation, vocabulary building, and confidence drills.',
    cohortCap: 'Maximum 16 students per batch',
  },
  academic: {
    label: 'HSC & Admission',
    timing: '5:45 PM – 7:15 PM',
    days: 'Sunday, Tuesday, Thursday',
    mode: 'In-Person (Cumilla)',
    focus: 'Board & university grammar precision, unseen passages, freehand composition, and weekly tests.',
    cohortCap: 'Maximum 20 students per batch',
  },
  ielts: {
    label: 'IELTS & Executive',
    timing: '7:30 PM – 9:00 PM',
    days: 'Saturday, Monday, Wednesday',
    mode: 'In-Person (Cumilla) & Hybrid',
    focus: 'IELTS Writing Task 1 & 2 workshops, reading strategies, and timed 1-on-1 speaking mocks.',
    cohortCap: 'Maximum 12 students per batch',
  },
};

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  const mouse = useRef({x: -999, y: -999});
  const smooth = useRef({x: -999, y: -999});
  const rafRef = useRef<number | null>(null);

  const [cursorPos, setCursorPos] = useState({x: -999, y: -999});
  const [activeNav, setActiveNav] = useState<string>('Courses');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSchedule, setActiveSchedule] = useState<ScheduleKey>('foundation');
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Enrollment / Inquiry form state
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<string>(COURSE_TRACKS[0].title);
  const [studyMode, setStudyMode] = useState<'In-Person (Cumilla, Bangladesh)' | 'Live Online'>(
    'In-Person (Cumilla, Bangladesh)',
  );
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const preload = new Image();
    preload.src = BG_IMAGE_2;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.current.x = e.touches[0].clientX;
        mouse.current.y = e.touches[0].clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: true});

    const tick = () => {
      const dx = mouse.current.x - smooth.current.x;
      const dy = mouse.current.y - smooth.current.y;

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        smooth.current.x += dx * 0.1;
        smooth.current.y += dy * 0.1;
        setCursorPos({x: smooth.current.x, y: smooth.current.y});
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (href: string, label?: string) => {
    if (label) {
      setActiveNav(label);
    }
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectCourseForInquiry = (courseTitle: string) => {
    setSelectedCourse(courseTitle);
    setFormSubmitted(false);
    setFormError('');
    scrollToSection('#contact', 'Contact');
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER_DISPLAY);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanPhone = studentPhone.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setFormError('Please enter a valid mobile or WhatsApp number.');
      return;
    }

    setFormError('');
    setFormSubmitted(true);
  };

  const inquiryWhatsAppMessage = `Assalamu Alaikum Alauddin Sir, I am ${
    studentName.trim() || 'a student'
  } (${studentPhone.trim() || 'contact pending'}). I would like to join "${selectedCourse}" (${studyMode}) in Cumilla.`;

  const currentSchedule = BATCH_SCHEDULES[activeSchedule];

  return (
    <div
      className="min-h-screen bg-[#0a0a0a] text-white tracking-[-0.02em]"
      style={{fontFamily: "'Inter', sans-serif"}}
    >
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between gap-3 md:gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 p-4 sm:p-5">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#hero', 'Courses');
          }}
          className="lg:justify-self-start flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-md"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 256 256"
            fill="#ffffff"
            className="w-6 h-6 sm:w-[26px] sm:h-[26px] shrink-0"
            aria-hidden="true"
          >
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="text-white text-xl sm:text-2xl font-playfair italic">
            Alauddin Sir
          </span>
        </a>

        <div className="hidden md:flex lg:justify-self-center bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-1.5 lg:px-2 py-1.5 lg:py-2 items-center gap-0.5 lg:gap-1 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href, item.label);
                }}
                className={`px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive
                    ? 'text-white'
                    : 'text-white/80 hover:bg-white/20 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('#contact', 'Contact')}
          className="hidden md:block lg:justify-self-end bg-white text-gray-900 text-xs lg:text-sm font-semibold px-4 lg:px-6 py-2 lg:py-2.5 rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Enroll Now
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden flex items-center justify-center w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition-colors shrink-0 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-[110] rounded-2xl bg-neutral-950/95 backdrop-blur-xl border border-white/20 p-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href, item.label);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-white/15 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => scrollToSection('#contact', 'Contact')}
              className="w-full bg-white text-gray-900 text-sm font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Enroll Now
            </button>
            <a
              href={buildWhatsAppUrl(
                'Assalamu Alaikum Alauddin Sir, I would like information about your English courses in Cumilla.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 border border-white/20 text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#e8702a]" aria-hidden="true" />
              <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
          </div>
        </div>
      )}

      <section
        id="hero"
        className="relative w-full overflow-hidden h-screen bg-black"
        style={{height: '100dvh'}}
      >
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom"
          style={{backgroundImage: `url("${BG_IMAGE_1}")`}}
          aria-hidden="true"
        />

        <RevealLayer
          image={BG_IMAGE_2}
          cursorX={cursorPos.x}
          cursorY={cursorPos.y}
        />

        <div className="absolute top-[14%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none z-50">
          <h1 className="text-white leading-[0.95]">
            <span
              className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal"
              style={{letterSpacing: '-0.05em', animationDelay: '0.25s'}}
            >
              Master English
            </span>
            <span
              className="block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal"
              style={{letterSpacing: '-0.08em', animationDelay: '0.42s'}}
            >
              with Alauddin Sir
            </span>
          </h1>
        </div>

        <div className="absolute bottom-10 sm:bottom-14 left-5 right-5 sm:left-10 sm:right-10 md:left-14 md:right-14 flex flex-col sm:flex-row sm:items-start justify-between gap-6 z-50">
          <div
            className="hidden sm:block max-w-[270px] hero-anim hero-fade"
            style={{animationDelay: '0.7s'}}
          >
            <p className="text-sm text-white/80 leading-relaxed">
              Clear grammar, confident spoken fluency, and disciplined academic writing mentorship—taught personally in Cumilla, Bangladesh.
            </p>
          </div>

          <div
            className="w-full sm:max-w-[270px] flex flex-col items-start gap-4 sm:gap-5 hero-anim hero-fade"
            style={{animationDelay: '0.85s'}}
          >
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Small-group batches for Spoken English, HSC &amp; University Admission, and IELTS in Cumilla. WhatsApp:{' '}
              <span className="whitespace-nowrap">{WHATSAPP_NUMBER_DISPLAY}</span>.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('#courses', 'Courses')}
              className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start Learning
            </button>
          </div>
        </div>
      </section>

      <main className="bg-[#0a0a0a] text-white">
        <section
          id="courses"
          className="border-t border-white/10 py-20 sm:py-28 px-5 sm:px-10 md:px-14"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
              <div>
                <p className="text-sm text-[#e8702a] font-medium">
                  01. Course Programs
                </p>
                <h2 className="mt-3 text-3xl sm:text-5xl font-normal tracking-tight text-white max-w-2xl">
                  Structured English tracks{' '}
                  <span className="font-playfair italic font-normal text-white/90">
                    built for lasting mastery
                  </span>
                </h2>
              </div>
              <p className="text-sm text-white/70 max-w-sm leading-relaxed">
                Every cohort combines clear structural grammar with real speaking and writing practice under Alauddin Sir&apos;s direct guidance.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
              {COURSE_TRACKS.map((track) => (
                <article
                  key={track.id}
                  className="bg-[#0a0a0a] p-7 sm:p-9 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-white/60">
                      <span>{track.index}</span>
                      <span>{track.meta}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-medium text-white tracking-tight">
                      {track.title}
                    </h3>
                    <p className="mt-3 text-sm text-white/75 leading-relaxed">
                      {track.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                      {track.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="text-xs sm:text-sm text-white/70 leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="text-[#e8702a] mt-0.5" aria-hidden="true">
                            —
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => handleSelectCourseForInquiry(track.title)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#e8702a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Apply for this batch</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Assalamu Alaikum Alauddin Sir, I want to know the fee and seat availability for "${track.title}" in Cumilla.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/65 hover:text-white underline underline-offset-4 decoration-white/30 transition-colors whitespace-nowrap shrink-0"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="method"
          className="border-t border-white/10 py-20 sm:py-28 px-5 sm:px-10 md:px-14"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="text-sm text-[#e8702a] font-medium">
                02. Teaching Method
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-normal tracking-tight text-white">
                Why students gain{' '}
                <span className="font-playfair italic font-normal text-white/90">
                  real command
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-xl">
                Rote memorization fades before exams and interviews. Alauddin Sir teaches English as a clear, logical system you can speak and write with confidence.
              </p>

              <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {METHOD_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-medium text-[#e8702a] tabular-nums">
                        {pillar.number}
                      </span>
                      <h3 className="text-base sm:text-lg font-medium text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-7 text-sm text-white/70 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="schedule"
              className="lg:col-span-6 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-9"
            >
              <div className="flex items-center gap-2 text-xs text-white/60">
                <Calendar className="w-4 h-4 text-[#e8702a]" aria-hidden="true" />
                <span>Cumilla Weekly Batches</span>
                <span aria-hidden="true">·</span>
                <span>In-Person &amp; Online</span>
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-playfair italic font-normal text-white">
                Batch Timings &amp; Seat Availability
              </h3>

              <div
                className="mt-6 flex flex-wrap gap-1.5 p-1 bg-white/[0.05] border border-white/10 rounded-xl"
                role="tablist"
                aria-label="Course batch schedule tabs"
              >
                {(
                  [
                    ['foundation', 'Spoken'],
                    ['academic', 'HSC & Admission'],
                    ['ielts', 'IELTS'],
                  ] as const
                ).map(([key, label]) => {
                  const active = activeSchedule === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSchedule(key)}
                      className={`flex-1 min-w-[100px] px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-gray-900'
                          : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-5 border-t border-white/10 pt-6">
                <div>
                  <p className="text-xs text-white/55">Program Track</p>
                  <p className="mt-1 text-lg font-medium text-white">
                    {currentSchedule.label}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-white/55">Class Days</p>
                    <p className="mt-1 text-sm text-white/90">
                      {currentSchedule.days}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/55">Class Time</p>
                    <p className="mt-1 text-sm text-white/90 tabular-nums">
                      {currentSchedule.timing}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-white/55">Format</p>
                    <p className="mt-1 text-sm text-white/90">
                      {currentSchedule.mode}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/55">Batch Limit</p>
                    <p className="mt-1 text-sm text-white/90">
                      {currentSchedule.cohortCap}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-xs text-white/55">Weekly Focus</p>
                  <p className="mt-1 text-sm text-white/75 leading-relaxed">
                    {currentSchedule.focus}
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Assalamu Alaikum Alauddin Sir, I want to reserve a seat in the ${currentSchedule.label} batch (${currentSchedule.days}, ${currentSchedule.timing}).`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Reserve via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleSelectCourseForInquiry(currentSchedule.label)}
                    className="inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white/10 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inquiry Form</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="cumilla"
          className="border-t border-white/10 py-20 sm:py-28 px-5 sm:px-10 md:px-14"
        >
          <div
            id="contact"
            className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
          >
            <div className="lg:col-span-5">
              <p className="text-sm text-[#e8702a] font-medium">
                03. Admission &amp; Contact
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-normal tracking-tight text-white">
                Study in{' '}
                <span className="font-playfair italic font-normal text-white/90">
                  Cumilla, Bangladesh
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                Speak directly with Alauddin Sir on WhatsApp to schedule a brief level assessment, confirm upcoming batch seats, or visit the Cumilla study center.
              </p>

              <div className="mt-8 space-y-6 border-t border-white/10 pt-8">
                <div className="flex items-start gap-3.5">
                  <BookOpen
                    className="w-5 h-5 text-[#e8702a] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-white/55">Lead Instructor</p>
                    <p className="mt-1 text-base font-medium text-white">
                      Alauddin Sir
                    </p>
                    <p className="mt-0.5 text-sm text-white/70">
                      Spoken English, Academic Grammar, University Admission &amp; IELTS
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#e8702a] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-white/55">Location</p>
                    <p className="mt-1 text-base font-medium text-white">
                      Cumilla, Bangladesh
                    </p>
                    <p className="mt-0.5 text-sm text-white/70">
                      In-person small-batch classes in Cumilla plus live online access nationwide.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-5 h-5 text-[#e8702a] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-white/55">Direct WhatsApp</p>
                    <p className="mt-1 text-lg font-medium text-white tabular-nums">
                      {WHATSAPP_NUMBER_DISPLAY}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          'Assalamu Alaikum Alauddin Sir, I would like to inquire about joining your English batch in Cumilla.',
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Message on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedPhone ? (
                          <>
                            <Check className="w-4 h-4 text-[#e8702a]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Number</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-9">
              <h3 className="text-2xl font-playfair italic font-normal text-white">
                Request Batch Admission
              </h3>
              <p className="mt-1.5 text-sm text-white/70">
                Fill in your details below to prepare a direct enrollment message for Alauddin Sir on WhatsApp.
              </p>

              {formSubmitted ? (
                <div className="mt-6 rounded-xl border border-white/15 bg-white/[0.04] p-6">
                  <div className="flex items-center gap-2.5 text-base font-medium text-white">
                    <Check className="w-5 h-5 text-[#e8702a]" aria-hidden="true" />
                    <span>Enrollment request ready</span>
                  </div>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">
                    Tap below to send your details for{' '}
                    <span className="text-white">{selectedCourse}</span> ({studyMode}) directly to Alauddin Sir on WhatsApp at{' '}
                    <span className="text-white tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(inquiryWhatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="border border-white/20 hover:bg-white/10 text-white text-sm font-medium px-5 py-3 rounded-full transition-colors cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-xs font-medium text-white/75 mb-2"
                      >
                        Student Name
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-white/[0.06] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="student-phone"
                        className="block text-xs font-medium text-white/75 mb-2"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="student-phone"
                        type="tel"
                        value={studentPhone}
                        onChange={(e) => {
                          setStudentPhone(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full rounded-xl bg-white/[0.06] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="course-track"
                      className="block text-xs font-medium text-white/75 mb-2"
                    >
                      Course Track
                    </label>
                    <select
                      id="course-track"
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full rounded-xl bg-[#141414] border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-white/50"
                    >
                      {COURSE_TRACKS.map((track) => (
                        <option key={track.id} value={track.title}>
                          {track.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-white/75 mb-2">
                      Preferred Study Mode
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(
                        ['In-Person (Cumilla, Bangladesh)', 'Live Online'] as const
                      ).map((mode) => {
                        const active = studyMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setStudyMode(mode)}
                            className={`px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                              active
                                ? 'border-[#e8702a] bg-[#e8702a]/15 text-white'
                                : 'border-white/15 bg-white/[0.03] text-white/75 hover:bg-white/[0.06]'
                            }`}
                          >
                            {mode}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {formError && (
                    <p className="text-xs text-[#e8702a]" role="alert">
                      {formError}
                    </p>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Continue to WhatsApp
                    </button>
                    <p className="text-xs text-white/55">
                      Direct contact: {WHATSAPP_NUMBER_DISPLAY}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a0a0a] border-t border-white/10 py-10 px-5 sm:px-10 md:px-14">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-white/65">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-playfair italic text-lg text-white">
              Alauddin Sir
            </span>
            <span aria-hidden="true">·</span>
            <span>English Course</span>
            <span aria-hidden="true">·</span>
            <span>Cumilla, Bangladesh</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#courses"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#courses', 'Courses');
              }}
              className="hover:text-white transition-colors"
            >
              Courses
            </a>
            <a
              href="#schedule"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#schedule', 'Schedule');
              }}
              className="hover:text-white transition-colors"
            >
              Schedule
            </a>
            <a
              href={buildWhatsAppUrl(
                'Assalamu Alaikum Alauddin Sir, I would like details about your English classes.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#e8702a] transition-colors tabular-nums"
            >
              WhatsApp {WHATSAPP_NUMBER_DISPLAY}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
