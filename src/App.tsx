import React, { useState, useMemo } from 'react';

type GenderMode = 'girl' | 'boy';
type LevelOption = 'O Level' | 'IGCSE' | 'AS Level' | 'A Level';
type BoardOption = 'Cambridge' | 'Edexcel' | 'Both';
type TabKey =
  | 'workspace'
  | 'past-papers'
  | 'videos'
  | 'marks'
  | 'custom-content'
  | 'crash-guide';

interface ThemeItem {
  id: string;
  name: string;
  badge: string;
  accent: string;
  accentSoft: string;
  borderAccent: string;
}

const THEMES: Record<GenderMode, ThemeItem[]> = {
  girl: [
    {
      id: 'savanna',
      name: 'Gilded Savanna',
      badge: 'Savanna Crown',
      accent: '#d97706',
      accentSoft: 'rgba(217, 119, 6, 0.16)',
      borderAccent: 'rgba(245, 158, 11, 0.5)',
    },
    {
      id: 'ribbon',
      name: 'Velvet Ribbon',
      badge: 'Velvet Muse',
      accent: '#db2777',
      accentSoft: 'rgba(219, 39, 119, 0.16)',
      borderAccent: 'rgba(244, 114, 182, 0.5)',
    },
    {
      id: 'lagoon',
      name: 'Prism Lagoon',
      badge: 'Lagoon Pearl',
      accent: '#0891b2',
      accentSoft: 'rgba(8, 145, 178, 0.16)',
      borderAccent: 'rgba(34, 211, 238, 0.5)',
    },
    {
      id: 'crimson',
      name: 'Crimson Silk',
      badge: 'Silk Sovereign',
      accent: '#e11d48',
      accentSoft: 'rgba(225, 29, 72, 0.16)',
      borderAccent: 'rgba(251, 113, 133, 0.5)',
    },
    {
      id: 'monarch',
      name: 'Twilight Monarch',
      badge: 'Monarch Star',
      accent: '#7c3aed',
      accentSoft: 'rgba(124, 58, 237, 0.16)',
      borderAccent: 'rgba(167, 139, 250, 0.5)',
    },
  ],
  boy: [
    {
      id: 'swell',
      name: 'Pacific Swell',
      badge: 'Tide Vanguard',
      accent: '#0284c7',
      accentSoft: 'rgba(2, 132, 199, 0.16)',
      borderAccent: 'rgba(56, 189, 248, 0.5)',
    },
    {
      id: 'obsidian',
      name: 'Obsidian Forge',
      badge: 'Forge Titan',
      accent: '#ea580c',
      accentSoft: 'rgba(234, 88, 12, 0.16)',
      borderAccent: 'rgba(251, 146, 60, 0.5)',
    },
    {
      id: 'timberline',
      name: 'Timberline Ridge',
      badge: 'Ridge Sentinel',
      accent: '#059669',
      accentSoft: 'rgba(5, 150, 105, 0.16)',
      borderAccent: 'rgba(52, 211, 153, 0.5)',
    },
    {
      id: 'cobalt',
      name: 'Cobalt Drift',
      badge: 'Drift Ace',
      accent: '#2563eb',
      accentSoft: 'rgba(37, 99, 235, 0.16)',
      borderAccent: 'rgba(96, 165, 250, 0.5)',
    },
    {
      id: 'solaris',
      name: 'Solaris Volt',
      badge: 'Volt Striker',
      accent: '#ca8a04',
      accentSoft: 'rgba(202, 138, 4, 0.16)',
      borderAccent: 'rgba(250, 204, 21, 0.5)',
    },
  ],
};

const ALL_SUBJECTS = [
  'Mathematics',
  'Additional Mathematics',
  'Biology',
  'Chemistry',
  'Physics',
  'Combined Science',
  'Environmental Management',
  'English Language',
  'English Literature',
  'Business Studies',
  'Economics',
  'Accounting',
  'Travel & Tourism',
  'ICT',
  'Computer Science',
  'Geography',
  'History',
  'Sociology',
  'Psychology',
  'Global Perspectives',
  'Art & Design',
  'Music',
  'French',
  'Spanish',
  'German',
  'Arabic',
  'Physical Education',
  'Enterprise',
];

const YEARS = ['Year 9', 'Year 10', 'Year 11', 'Year 12', 'Year 13'];
const LEVELS: LevelOption[] = ['O Level', 'IGCSE', 'AS Level', 'A Level'];
const BOARDS: BoardOption[] = ['Cambridge', 'Edexcel', 'Both'];
const PAPER_YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018];
export default function App() {
  const [gender, setGender] = useState<GenderMode>('girl');
  const [themeId, setThemeId] = useState<string>('savanna');
  const [year, setYear] = useState<string>('Year 11');
  const [level, setLevel] = useState<LevelOption>('IGCSE');
  const [board, setBoard] = useState<BoardOption>('Cambridge');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([
    'Mathematics',
    'Business Studies',
    'Travel & Tourism',
    'Environmental Management',
    'ICT',
  ]);
  const [activeSubject, setActiveSubject] = useState<string>('Mathematics');
  const [activeTab, setActiveTab] = useState<TabKey>('workspace');

  const [completedChapters, setCompletedChapters] = useState<number>(1);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([
    'Savanna Crown',
  ]);

  // Past papers state
  const [paperYear, setPaperYear] = useState<number>(2026);
  const [paperBoard, setPaperBoard] = useState<'Cambridge' | 'Edexcel'>('Cambridge');
  const [paperSession, setPaperSession] = useState<'May/June' | 'Oct/Nov' | 'Specimen'>('May/June');

  // Mark mastery state (1 to 12+ marks)
  const [markValue, setMarkValue] = useState<number>(6);
  const [questionPrompt, setQuestionPrompt] = useState<string>(
    'Evaluate whether a public limited company should expand into a new overseas market.'
  );

  // Custom content state
  const [customNotes, setCustomNotes] = useState<string>(
    'Contour plowing follows elevation lines to reduce surface runoff and soil erosion on slopes; terracing creates flat steps for steep hillsides.'
  );
  const [customGuide, setCustomGuide] = useState<string[]>([]);

  // Low-time crash guide state
  const [crashMinutes, setCrashMinutes] = useState<number>(20);

  // Floating AI Tutor state
  const [tutorOpen, setTutorOpen] = useState<boolean>(false);
  const [tutorInput, setTutorInput] = useState<string>('');
  const [tutorMessages, setTutorMessages] = useState<
    Array<{ sender: 'user' | 'tutor'; text: string }>
  >([
    {
      sender: 'tutor',
      text: 'Ask me any mark-scheme trigger, formula, or evaluation point for your selected subjects.',
    },
  ]);

  const currentTheme = useMemo(() => {
    const list = THEMES[gender];
    return list.find((t) => t.id === themeId) || list[0];
  }, [gender, themeId]);

  const handleGenderChange = (nextGender: GenderMode) => {
    setGender(nextGender);
    const firstTheme = THEMES[nextGender][0];
    setThemeId(firstTheme.id);
    setUnlockedBadges((prev) =>
      prev.includes(firstTheme.badge) ? prev : [...prev, firstTheme.badge]
    );
  };

  const handleThemeSelect = (item: ThemeItem) => {
    setThemeId(item.id);
    setUnlockedBadges((prev) =>
      prev.includes(item.badge) ? prev : [...prev, item.badge]
    );
  };

  const toggleSubject = (subj: string) => {
    setSelectedSubjects((prev) => {
      if (prev.includes(subj)) {
        if (prev.length === 1) return prev;
        const next = prev.filter((s) => s !== subj);
        if (activeSubject === subj) {
          setActiveSubject(next[0]);
        }
        return next;
      } else {
        setActiveSubject(subj);
        return [...prev, subj];
      }
    });
  };

  const handleCompleteChapter = () => {
    const nextCount = completedChapters + 1;
    setCompletedChapters(nextCount);
    const milestoneBadge = `${activeSubject} Streak #${nextCount}`;
    setUnlockedBadges((prev) => [...prev, milestoneBadge]);
  };

  const generateCustomStudyGuide = () => {
    const cleaned = customNotes
      .split(/[.!?\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (cleaned.length === 0) {
      setCustomGuide([
        `Paste notes for ${activeSubject} (${level}) to extract high-yield revision bullets.`,
      ]);
      return;
    }
    const bullets = cleaned.map(
      (line, idx) =>
        `Key Point ${idx + 1} [${activeSubject} • ${board}]: ${line} -> Exam Link: State cause, mechanism, and real-world impact for full marks.`
    );
    setCustomGuide(bullets);
  };

  const sendTutorMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorInput.trim()) return;
    const userMsg = tutorInput.trim();
    const reply = `[${activeSubject} • ${level} • ${board}] For "${userMsg}": Hit direct syllabus definitions first, support with concrete ${activeSubject} evidence/data, and weigh both sides + context for higher-band marks.`;
    setTutorMessages((prev) => [
      ...prev,
      { sender: 'user', text: userMsg },
      { sender: 'tutor', text: reply },
    ]);
    setTutorInput('');
  };

  const markBreakdown = useMemo(() => {
    if (markValue <= 2) {
      return {
        band: `${markValue}-Mark Recall / Identification`,
        structure: [
          '1 direct fact, term, value, or definition per mark.',
          'Keep wording tight—no filler sentences.',
        ],
      };
    }
    if (markValue <= 4) {
      return {
        band: `${markValue}-Mark Explain / Describe`,
        structure: [
          'Make a clear point/feature.',
          'Explain "because / which leads to / therefore" to show the mechanism.',
        ],
      };
    }
    if (markValue <= 8) {
      return {
        band: `${markValue}-Mark Analysis & Application`,
        structure: [
          'Give two developed chains of reasoning linked to the scenario/context.',
          'Show impact on stakeholders, cost, efficiency, or environment.',
        ],
      };
    }
    return {
      band: `${markValue}-Mark Evaluation & Judgement (9–12+ Marks)`,
      structure: [
        'Analyze both sides/options with clear context and evidence.',
        'Give a reasoned conclusion/recommendation explaining which factor matters most and why (and what it depends on).',
      ],
    };
  }, [markValue]);

  const crashPlan = useMemo(() => {
    const mins = Math.max(5, Math.min(180, crashMinutes));
    const prep = Math.max(2, Math.round(mins * 0.2));
    const recall = Math.max(3, Math.round(mins * 0.45));
    const examDrill = Math.max(3, mins - prep - recall);
    return [
      `${prep} min — Scan core definitions, formulas & ${activeSubject} syllabus headings.`,
      `${recall} min — Active recall out loud / keyword triggers without looking at notes.`,
      `${examDrill} min — Timed ${board} ${level} past-paper plan & mark-scheme check.`,
    ];
  }, [crashMinutes, activeSubject, board, level]);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#070b14',
        color: '#f8fafc',
        fontFamily:
          'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        paddingBottom: '96px',
      }}
    >
      {/* Top Header */}
      <header
        style={{
          borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          padding: '18px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1220px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                }}
              >
                APEX REVISION
              </span>
              <span
                style={{
                  backgroundColor: currentTheme.accentSoft,
                  border: `1px solid ${currentTheme.borderAccent}`,
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '999px',
                }}
              >
                {currentTheme.name}
              </span>
            </div>
            <p style={{ margin: '6px 0 0', color: '#94a3b8', fontSize: '13px' }}>
              {year} • {level} • {board} • {selectedSubjects.length} Active Subjects
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div
              style={{
                backgroundColor: '#1e293b',
                border: '1px solid rgba(148, 163, 184, 0.25)',
                padding: '8px 14px',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: 700,
              }}
            >
              Streak Chapters: {completedChapters} • Badges: {unlockedBadges.length}
            </div>
            <button
              type="button"
              onClick={handleCompleteChapter}
              style={{
                backgroundColor: currentTheme.accent,
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '9px 15px',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              + Complete Chapter ({currentTheme.badge})
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1220px', margin: '0 auto', padding: '24px' }}>
        {/* Onboarding & Customization Grid */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '16px',
            marginBottom: '22px',
          }}
        >
          {/* Style & Niche Theme */}
          <div
            style={{
              backgroundColor: '#0f172a',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '16px',
              padding: '18px',
            }}
          >
            <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 700, marginBottom: '8px' }}>
              1. STYLE & NICHE THEME
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              {(['girl', 'boy'] as GenderMode[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGenderChange(g)}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border:
                      gender === g
                        ? `1px solid ${currentTheme.accent}`
                        : '1px solid rgba(148,163,184,0.2)',
                    backgroundColor: gender === g ? currentTheme.accentSoft : '#1e293b',
                    color: '#fff',
                    fontWeight: 700,
                    textTransform: 'capitalize',
                    cursor: 'pointer',
                  }}
                >
                  {g} aesthetic
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {THEMES[gender].map((item) => {
                const active = item.id === currentTheme.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleThemeSelect(item)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '9px',
                      fontSize: '12px',
                      fontWeight: 600,
                      border: active
                        ? `1px solid ${item.accent}`
                        : '1px solid rgba(148,163,184,0.18)',
                      backgroundColor: active ? item.accentSoft : '#1e293b',
                      color: '#f8fafc',
                      cursor: 'pointer',
                    }}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Year, Qualification Level & Exam Board */}
          <div
            style={{
              backgroundColor: '#0f172a',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '16px',
              padding: '18px',
            }}
          >
            <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 700, marginBottom: '8px' }}>
              2. YEAR, LEVEL & EXAM BOARD
            </div>
            <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '4px' }}>
              School Year
            </label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 10px',
                borderRadius: '10px',
                backgroundColor: '#1e293b',
                color: '#fff',
                border: '1px solid rgba(148,163,184,0.25)',
                marginBottom: '10px',
              }}
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>

            <div style={{ fontSize: '12px', color: '#cbd5e1', marginBottom: '4px' }}>Level</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 700,
                    border:
                      level === lvl
                        ? `1px solid ${currentTheme.accent}`
                        : '1px solid rgba(148,163,184,0.2)',
                    backgroundColor: level === lvl ? currentTheme.accentSoft : '#1e293b',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div style={{ fontSize: '12px', color: '#cbd5e1', marginBottom: '4px' }}>Exam Board</div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {BOARDS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBoard(b)}
                  style={{
                    flex: 1,
                    padding: '6px 8px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 700,
                    border:
                      board === b
                        ? `1px solid ${currentTheme.accent}`
                        : '1px solid rgba(148,163,184,0.2)',
                    backgroundColor: board === b ? currentTheme.accentSoft : '#1e293b',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Mixed Subject Picker (28 Subjects) */}
          <div
            style={{
              backgroundColor: '#0f172a',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '16px',
              padding: '18px',
            }}
          >
            <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 700, marginBottom: '8px' }}>
              3. MIXED SUBJECTS ({ALL_SUBJECTS.length} AVAILABLE)
            </div>
            <div
              style={{
                maxHeight: '165px',
                overflowY: 'auto',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                paddingRight: '4px',
              }}
            >
              {ALL_SUBJECTS.map((subj) => {
                const picked = selectedSubjects.includes(subj);
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => toggleSubject(subj)}
                    style={{
                      padding: '5px 9px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 600,
                      border: picked
                        ? `1px solid ${currentTheme.accent}`
                        : '1px solid rgba(148,163,184,0.16)',
                      backgroundColor: picked ? currentTheme.accentSoft : '#1e293b',
                      color: picked ? '#ffffff' : '#cbd5e1',
                      cursor: 'pointer',
                    }}
                  >
                    {picked ? '✓ ' : ''}
                    {subj}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Active Subject Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '10px',
            marginBottom: '16px',
          }}
        >
          {selectedSubjects.map((subj) => {
            const isCurrent = activeSubject === subj;
            return (
              <button
                key={subj}
                type="button"
                onClick={() => setActiveSubject(subj)}
                style={{
                  padding: '9px 14px',
                  borderRadius: '11px',
                  fontSize: '13px',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  border: isCurrent
                    ? `1px solid ${currentTheme.accent}`
                    : '1px solid rgba(148,163,184,0.2)',
                  backgroundColor: isCurrent ? currentTheme.accent : '#0f172a',
                  color: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                {subj}
              </button>
            );
          })}
        </div>

        {/* Feature Navigation Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '20px',
          }}
        >
          {(
            [
              ['workspace', 'Subject Hub'],
              ['past-papers', 'Past Papers (2018–2026)'],
              ['videos', 'Video Library'],
              ['marks', '1–12+ Mark Mastery'],
              ['custom-content', 'Provide Content of Your Own'],
              ['crash-guide', 'Low-Time Crash Guide'],
            ] as Array<[TabKey, string]>
          ).map(([key, label]) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                style={{
                  padding: '9px 14px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 700,
                  border: active
                    ? `1px solid ${currentTheme.borderAccent}`
                    : '1px solid rgba(148,163,184,0.2)',
                  backgroundColor: active ? currentTheme.accentSoft : '#0f172a',
                  color: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Active Tool Panel */}
        <section
          style={{
            backgroundColor: '#0f172a',
            border: '1px solid rgba(148, 163, 184, 0.22)',
            borderRadius: '18px',
            padding: '22px',
          }}
        >
          {activeTab === 'workspace' && (
            <div>
              <h2 style={{ margin: '0 0 8px', fontSize: '20px' }}>
                {activeSubject} — {level} ({board})
              </h2>
              <p style={{ margin: '0 0 18px', color: '#94a3b8', fontSize: '14px' }}>
                Theme Badge: <strong>{currentTheme.badge}</strong> • Unlocked Badges:{' '}
                {unlockedBadges.join(', ')}
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#1e293b',
                    padding: '16px',
                    borderRadius: '14px',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: '6px' }}>Core Syllabus Checklist</div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#cbd5e1' }}>
                    Track high-weight {activeSubject} topics for {year} {level} and earn streak badges
                    as you finish units.
                  </p>
                </div>
                <div
                  style={{
                    backgroundColor: '#1e293b',
                    padding: '16px',
                    borderRadius: '14px',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: '6px' }}>Exam Board Focus</div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#cbd5e1' }}>
                    Configured for <strong>{board}</strong> command words, mark-scheme phrasing,
                    and timed practice across 2018–2026 papers.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'past-papers' && (
            <div>
              <h2 style={{ margin: '0 0 12px', fontSize: '20px' }}>
                {activeSubject} Past Papers (2018–2026)
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
                <select
                  value={paperYear}
                  onChange={(e) => setPaperYear(Number(e.target.value))}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    backgroundColor: '#1e293b',
                    color: '#fff',
                    border: '1px solid rgba(148,163,184,0.25)',
                  }}
                >
                  {PAPER_YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>

                <select
                  value={paperBoard}
                  onChange={(e) =>
                    setPaperBoard(e.target.value as 'Cambridge' | 'Edexcel')
                  }
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    backgroundColor: '#1e293b',
                    color: '#fff',
                    border: '1px solid rgba(148,163,184,0.25)',
                  }}
                >
                  <option value="Cambridge">Cambridge</option>
                  <option value="Edexcel">Edexcel</option>
                </select>

                <select
                  value={paperSession}
                  onChange={(e) =>
                    setPaperSession(
                      e.target.value as 'May/June' | 'Oct/Nov' | 'Specimen'
                    )
                  }
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    backgroundColor: '#1e293b',
                    color: '#fff',
                    border: '1px solid rgba(148,163,184,0.25)',
                  }}
                >
                  <option value="May/June">May/June</option>
                  <option value="Oct/Nov">Oct/Nov</option>
                  <option value="Specimen">Specimen</option>
                </select>
              </div>

              <div
                style={{
                  backgroundColor: '#1e293b',
                  padding: '16px',
                  borderRadius: '14px',
                  fontSize: '14px',
                }}
              >
                Selected Pack: <strong>{activeSubject}</strong> ({level}) •{' '}
                <strong>{paperBoard}</strong> • <strong>{paperSession} {paperYear}</strong> —
                Question Paper, Mark Scheme & Examiner Report checklist ready for timed practice.
              </div>
            </div>
          )}

          {activeTab === 'videos' && (
            <div>
              <h2 style={{ margin: '0 0 12px', fontSize: '20px' }}>
                {activeSubject} Video Library ({level})
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '12px',
                }}
              >
                {[
                  `Full Topic Walkthrough: ${activeSubject} Core Concepts`,
                  `Mark Scheme Breakdown: Avoiding Lost Marks in ${activeSubject}`,
                  `Worked Exam Questions & Common Traps (${board})`,
                ].map((title) => (
                  <div
                    key={title}
                    style={{
                      backgroundColor: '#1e293b',
                      padding: '16px',
                      borderRadius: '14px',
                    }}
                  >
                    <div style={{ fontWeight: 700, marginBottom: '6px' }}>{title}</div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      {level} • {board} • Guided Revision Module
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'marks' && (
            <div>
              <h2 style={{ margin: '0 0 10px', fontSize: '20px' }}>
                1–12+ Mark Answer Mastery
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700 }}>
                  Marks: {markValue}{markValue >= 12 ? '+' : ''}
                </label>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={markValue}
                  onChange={(e) => setMarkValue(Number(e.target.value))}
                />
              </div>
              <input
                type="text"
                value={questionPrompt}
                onChange={(e) => setQuestionPrompt(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  backgroundColor: '#1e293b',
                  color: '#fff',
                  border: '1px solid rgba(148,163,184,0.25)',
                  marginBottom: '14px',
                  boxSizing: 'border-box',
                }}
              />
              <div
                style={{
                  backgroundColor: '#1e293b',
                  padding: '16px',
                  borderRadius: '14px',
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: '8px' }}>
                  {markBreakdown.band} — {activeSubject}
                </div>
                <ul style={{ margin: 0, paddingLeft: '18px', color: '#e2e8f0', fontSize: '14px' }}>
                  {markBreakdown.structure.map((step) => (
                    <li key={step} style={{ marginBottom: '6px' }}>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'custom-content' && (
            <div>
              <h2 style={{ margin: '0 0 10px', fontSize: '20px' }}>
                Provide Content of Your Own
              </h2>
              <p style={{ margin: '0 0 10px', color: '#94a3b8', fontSize: '13px' }}>
                Paste class notes, textbook paragraphs, or revision bullet points to turn them into
                structured {activeSubject} study points.
              </p>
              <textarea
                rows={4}
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  backgroundColor: '#1e293b',
                  color: '#fff',
                  border: '1px solid rgba(148,163,184,0.25)',
                  marginBottom: '12px',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                onClick={generateCustomStudyGuide}
                style={{
                  backgroundColor: currentTheme.accent,
                  color: '#fff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '9px 14px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  marginBottom: '14px',
                }}
              >
                Generate Study Guide
              </button>
              {customGuide.length > 0 && (
                <div
                  style={{
                    backgroundColor: '#1e293b',
                    padding: '16px',
                    borderRadius: '14px',
                  }}
                >
                  {customGuide.map((item) => (
                    <p key={item} style={{ margin: '0 0 8px', fontSize: '13px' }}>
                      {item}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'crash-guide' && (
            <div>
              <h2 style={{ margin: '0 0 10px', fontSize: '20px' }}>
                Low-Time Crash Study Guide
              </h2>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                {[10, 20, 30, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setCrashMinutes(mins)}
                    style={{
                      padding: '7px 12px',
                      borderRadius: '9px',
                      fontSize: '12px',
                      fontWeight: 700,
                      border:
                        crashMinutes === mins
                          ? `1px solid ${currentTheme.accent}`
                          : '1px solid rgba(148,163,184,0.2)',
                      backgroundColor:
                        crashMinutes === mins ? currentTheme.accentSoft : '#1e293b',
                      color: '#fff',
                      cursor: 'pointer',
                    }}
                  >
                    {mins} mins
                  </button>
                ))}
              </div>
              <div
                style={{
                  backgroundColor: '#1e293b',
                  padding: '16px',
                  borderRadius: '14px',
                }}
              >
                {crashPlan.map((block) => (
                  <p key={block} style={{ margin: '0 0 8px', fontSize: '14px' }}>
                    {block}
                  </p>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Floating All-Subject AI Tutor */}
      <div style={{ position: 'fixed', right: '20px', bottom: '20px', zIndex: 50 }}>
        {tutorOpen && (
          <div
            style={{
              width: '320px',
              maxWidth: 'calc(100vw - 40px)',
              backgroundColor: '#0f172a',
              border: `1px solid ${currentTheme.borderAccent}`,
              borderRadius: '16px',
              padding: '14px',
              marginBottom: '10px',
              boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '10px',
              }}
            >
              <strong style={{ fontSize: '13px' }}>AI Tutor • {activeSubject}</strong>
              <button
                type="button"
                onClick={() => setTutorOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                ✕
              </button>
            </div>
            <div
              style={{
                maxHeight: '190px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                marginBottom: '10px',
              }}
            >
              {tutorMessages.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '10px',
                    fontSize: '12px',
                    backgroundColor: m.sender === 'user' ? currentTheme.accentSoft : '#1e293b',
                  }}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={sendTutorMessage} style={{ display: 'flex', gap: '6px' }}>
              <input
                type="text"
                value={tutorInput}
                onChange={(e) => setTutorInput(e.target.value)}
                placeholder={`Ask ${activeSubject} help...`}
                style={{
                  flex: 1,
                  padding: '7px 10px',
                  borderRadius: '8px',
                  backgroundColor: '#1e293b',
                  color: '#fff',
                  border: '1px solid rgba(148,163,184,0.25)',
                  fontSize: '12px',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '7px 11px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: currentTheme.accent,
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Send
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setTutorOpen((o) => !o)}
          style={{
            backgroundColor: currentTheme.accent,
            color: '#fff',
            border: 'none',
            borderRadius: '999px',
            padding: '12px 18px',
            fontWeight: 800,
            fontSize: '13px',
            cursor: 'pointer',
            boxShadow: '0 10px 25px rgba(0,0,0,0.45)',
          }}
        >
          {tutorOpen ? 'Hide AI Tutor' : `AI Tutor (${activeSubject})`}
        </button>
      </div>
    </div>
  );
}