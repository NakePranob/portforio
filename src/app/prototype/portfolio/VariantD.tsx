'use client';

import { useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  CornerDownLeft,
  Download,
  FileText,
  GraduationCap,
  Globe,
  Layers,
  Mail,
  Search,
  Send,
  CheckCircle2,
  Sparkles,
  User,
  Zap,
} from 'lucide-react';
import {
  mockAssets,
  mockExperience,
  mockProfile,
  mockProjects,
  mockSkillGroups,
} from './mockData';

// Saturated category accents strictly for inside icon tiles / illustrations (per DESIGN.md)
const PROJECT_ACCENTS = [
  { color: '#59d499', bg: 'rgba(89, 212, 153, 0.15)', icon: Layers },
  { color: '#57c1ff', bg: 'rgba(87, 193, 255, 0.15)', icon: FileText },
  { color: '#ffc533', bg: 'rgba(255, 197, 51, 0.15)', icon: Sparkles },
  { color: '#ff6161', bg: 'rgba(255, 97, 97, 0.15)', icon: Zap },
];

function Keycap({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-5 items-center justify-center rounded-[4px] border border-[#242728] bg-gradient-to-b from-[#121212] to-[#0d0d0d] px-1.5 font-sans text-[11px] font-medium text-[#cdcdcd]">
      {children}
    </kbd>
  );
}

export function VariantD() {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [filter, setFilter] = useState('ทั้งหมด');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const categories = ['ทั้งหมด', 'แนะนำ', 'Full-Stack', 'Internal Tool', 'Web App'];

  const commandItems = useMemo(() => {
    const base = [
      ...mockProjects.map((p, i) => ({
        id: p.slug,
        title: p.title,
        subtitle: `${p.category} · ${p.year}`,
        href: '#d-projects',
        hint: `0${i + 1}`,
        accent: PROJECT_ACCENTS[i % PROJECT_ACCENTS.length],
        cover: p.coverImage,
      })),
      {
        id: 'about',
        title: 'เกี่ยวกับฉันและประสบการณ์',
        subtitle: `${mockProfile.fullName} · ${mockProfile.role}`,
        href: '#d-about',
        hint: 'A',
        accent: { color: '#57c1ff', bg: 'rgba(87, 193, 255, 0.15)', icon: User },
        cover: mockAssets.aboutWorkspace,
      },
      {
        id: 'cv',
        title: 'ดาวน์โหลดไฟล์ CV (PDF)',
        subtitle: 'เรซูเม่ฉบับล่าสุดสำหรับ HR และ Recruiter',
        href: '#d-contact',
        hint: 'C',
        accent: { color: '#ffc533', bg: 'rgba(255, 197, 51, 0.15)', icon: Download },
        cover: mockAssets.heroPortrait,
      },
    ];
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const activeItem = commandItems[Math.min(selectedIndex, Math.max(0, commandItems.length - 1))];

  const visibleProjects = mockProjects.filter((p) => {
    if (filter === 'ทั้งหมด') return true;
    if (filter === 'แนะนำ') return p.featured;
    return p.category === filter;
  });

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div
      className="min-h-screen bg-[#07080a] pb-28 text-[#f4f4f6]"
      style={{
        fontFamily: 'var(--font-inter), var(--font-ibm-plex-thai), ui-sans-serif, system-ui',
        fontFeatureSettings: '"calt", "kern", "liga", "ss03"',
      }}
    >
      {/* PRIMARY NAV — Flat canvas, 1px hairline bottom rule, white CTA pill */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#242728] bg-[#07080a]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between px-6">
          <a
            href="#d-hero"
            className="flex items-center gap-2.5 text-[14px] font-medium tracking-[0.2px] text-[#f4f4f6]"
          >
            <img
              src={mockAssets.heroPortrait}
              alt={mockProfile.fullName}
              className="h-6 w-6 rounded-full border border-[#242728] object-cover object-top"
            />
            <span>{mockProfile.fullName}</span>
          </a>

          <nav className="hidden items-center gap-6 text-[14px] font-medium tracking-[0.2px] text-[#9c9c9d] md:flex">
            <a href="#d-about" className="transition hover:text-white">
              เกี่ยวกับ
            </a>
            <a href="#d-projects" className="transition hover:text-white">
              ผลงาน
            </a>
            <a href="#d-skills" className="transition hover:text-white">
              ทักษะ
            </a>
            <a href="#d-experience" className="transition hover:text-white">
              ประสบการณ์
            </a>
            <a href="#d-contact" className="transition hover:text-white">
              ติดต่อ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#d-contact"
              className="hidden items-center gap-1.5 text-[13px] font-medium text-[#cdcdcd] transition hover:text-white sm:inline-flex"
            >
              <span>ส่งข้อความ</span>
            </a>
            <a
              href="#d-contact"
              className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[#ffffff] px-4 text-[14px] font-medium tracking-[0.2px] text-[#000000] transition active:bg-[#e8e8e8]"
            >
              <Download className="h-3.5 w-3.5" />
              ดาวน์โหลด CV
            </a>
          </div>
        </div>
      </header>

      {/* HERO STRIPE BAND — Signature 3 diagonal red stripes used ONCE per page */}
      <section id="d-hero" className="relative overflow-hidden border-b border-[#242728]">
        {/* Three diagonal red stripes fading #ff5757 -> #a1131a */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
        >
          <div
            className="absolute -top-36 left-[12%] h-[520px] w-[160px] -rotate-[28deg]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,87,87,0.42) 0%, rgba(161,19,26,0.18) 55%, rgba(7,8,10,0) 100%)',
              filter: 'blur(26px)',
            }}
          />
          <div
            className="absolute -top-40 left-[38%] h-[560px] w-[220px] -rotate-[28deg]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,87,87,0.52) 0%, rgba(161,19,26,0.22) 58%, rgba(7,8,10,0) 100%)',
              filter: 'blur(30px)',
            }}
          />
          <div
            className="absolute -top-36 left-[64%] h-[520px] w-[170px] -rotate-[28deg]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,87,87,0.38) 0%, rgba(161,19,26,0.15) 54%, rgba(7,8,10,0) 100%)',
              filter: 'blur(26px)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#07080a]/35 to-[#07080a]" />
        </div>

        <div className="relative mx-auto max-w-[1240px] px-6 py-20 sm:py-24">
          {/* Top Hero Copy + Owner Portrait Chip */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-[4px] border border-[#242728] bg-[#101111] px-2.5 py-1 text-[12px] font-medium tracking-[0.4px] text-[#cdcdcd]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#59d499]" />
              {mockProfile.availability} · {mockProfile.role}
            </div>

            <h1
              className="mt-6 text-[38px] leading-[1.12] font-semibold text-[#f4f4f6] sm:text-[56px] lg:text-[64px]"
              style={{ fontFeatureSettings: '"calt", "kern", "ss02", "ss03", "ss08"' }}
            >
              ผลงานที่ออกแบบมาให้เร็ว คม และพร้อมใช้งานจริง
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.6] text-[#cdcdcd] sm:text-[18px]">
              {mockProfile.shortBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#d-projects"
                className="inline-flex h-9 items-center gap-2 rounded-[8px] bg-[#ffffff] px-4 text-[14px] font-medium tracking-[0.2px] text-[#000000] transition active:bg-[#e8e8e8]"
              >
                ดูผลงานทั้งหมด
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#d-contact"
                className="inline-flex h-9 items-center gap-2 rounded-[8px] bg-[#101111] px-4 text-[14px] font-medium tracking-[0.2px] text-[#f4f4f6] border border-[#242728] transition hover:border-white/16"
              >
                <Keycap>⌘</Keycap>
                <Keycap>K</Keycap>
                <span>ติดต่อนัดสัมภาษณ์</span>
              </a>
            </div>
          </div>

          {/* COMMAND PALETTE MOCKUP CARD — Load-bearing hero artifact with live search + portrait */}
          <div className="mx-auto mt-14 max-w-[1080px] overflow-hidden rounded-[16px] border border-[#242728] bg-[#0d0d0d]">
            {/* macOS window bar + search input */}
            <div className="flex items-center gap-3 border-b border-[#242728] bg-[#101111] px-4 py-3">
              <div className="hidden items-center gap-1.5 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-[#242728]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#242728]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#242728]" />
              </div>
              <Search className="ml-1 h-4 w-4 shrink-0 text-[#6a6b6c]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="ค้นหาผลงาน ทักษะ หรือเปิดดูเรซูเม่…"
                className="w-full bg-transparent text-[15px] text-[#f4f4f6] placeholder:text-[#6a6b6c] outline-none"
              />
              <div className="hidden items-center gap-1.5 sm:flex">
                <Keycap>Esc</Keycap>
              </div>
            </div>

            {/* Split Command Rows (Left) + Preview Pane with Portrait/Artwork (Right) */}
            <div className="grid md:grid-cols-12">
              <div className="divide-y divide-[#242728]/50 border-b border-[#242728] p-2 md:col-span-7 md:border-b-0 md:border-r">
                {commandItems.length === 0 ? (
                  <p className="px-3 py-8 text-center text-[14px] text-[#6a6b6c]">
                    ไม่พบรายการที่ตรงกับ &ldquo;{query}&rdquo;
                  </p>
                ) : (
                  commandItems.map((item, idx) => {
                    const Icon = item.accent.icon;
                    const isActive =
                      idx === Math.min(selectedIndex, commandItems.length - 1);
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`flex items-center justify-between gap-3 rounded-[6px] px-2.5 py-2.5 transition ${
                          isActive ? 'bg-[#121212]' : 'bg-transparent'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px]"
                            style={{ backgroundColor: item.accent.bg, color: item.accent.color }}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-medium text-[#f4f4f6]">
                              {item.title}
                            </p>
                            <p className="truncate text-[12px] text-[#9c9c9d]">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <Keycap>{isActive ? <CornerDownLeft className="h-3 w-3" /> : item.hint}</Keycap>
                      </a>
                    );
                  })
                )}
              </div>

              {/* Right Live Preview Panel — Owner Portrait / Active Project Art */}
              <div className="flex flex-col justify-between bg-[#07080a] p-4 md:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#242728] bg-[#121212]">
                  <img
                    src={activeItem ? activeItem.cover : mockAssets.heroPortrait}
                    alt={activeItem ? activeItem.title : mockProfile.fullName}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={mockAssets.heroPortrait}
                      alt={mockProfile.fullName}
                      className="h-8 w-8 rounded-full border border-[#242728] object-cover object-top"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#f4f4f6]">
                        {mockProfile.fullName}
                      </p>
                      <p className="text-[12px] text-[#9c9c9d]">{mockProfile.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Keycap Hint Bar */}
            <div className="flex items-center justify-between border-t border-[#242728] bg-[#101111] px-4 py-2 text-[12px] text-[#9c9c9d]">
              <span className="truncate">
                เลือกดู:{' '}
                <strong className="font-medium text-[#f4f4f6]">
                  {activeItem?.title ?? mockProfile.fullName}
                </strong>
              </span>
              <div className="hidden items-center gap-3 sm:flex">
                <span className="inline-flex items-center gap-1.5">
                  เปิดดู <Keycap>⏎</Keycap>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  กรอง <Keycap>⌘</Keycap>
                  <Keycap>F</Keycap>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: ABOUT — Surface ladder + Portrait & Studio shot */}
      <section id="d-about" className="mx-auto max-w-[1240px] px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[10px] border border-[#242728] bg-[#0d0d0d] p-2">
              <img
                src={mockAssets.heroPortrait}
                alt={mockProfile.fullName}
                className="aspect-[3/4] w-full rounded-[8px] object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-[4px] bg-[rgba(87,193,255,0.15)] px-2 py-0.5 text-[12px] font-medium tracking-[0.4px] text-[#57c1ff]">
              เกี่ยวกับฉัน
            </span>
            <h2 className="mt-4 text-[32px] leading-[1.17] font-medium tracking-[0.2px] text-[#f4f4f6] sm:text-[42px]">
              {mockProfile.headline}
            </h2>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#cdcdcd]">{mockProfile.longBio}</p>

            {/* 3-up surface-ladder stat cards (no shadows) */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {mockProfile.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-[10px] border border-[#242728] bg-[#0d0d0d] p-5"
                >
                  <p className="text-[22px] font-medium text-[#f4f4f6]">{s.value}</p>
                  <p className="mt-1 text-[13px] text-[#9c9c9d]">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 overflow-hidden rounded-[10px] border border-[#242728] bg-[#0d0d0d] p-1.5">
              <img
                src={mockAssets.aboutWorkspace}
                alt="โต๊ะทำงานของนักพัฒนา"
                className="aspect-[21/8] w-full rounded-[6px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: PROJECTS — Raycast Store-style Extension Grid (2-up horizontal cards) */}
      <section id="d-projects" className="mx-auto max-w-[1240px] px-6 py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[36px] leading-[1.17] font-medium tracking-[0.2px] text-[#f4f4f6] sm:text-[48px]">
              ผลงาน
            </h2>
            <p className="mt-2 text-[16px] text-[#9c9c9d]">
              จัดวางแบบแค็ตตาล็อกเครื่องมือ — คลิกเปิดดูรายละเอียดแต่ละเคสได้ทันที
            </p>
          </div>

          {/* Pill Tab Filters (surface-elevated active lift) */}
          <div className="flex flex-wrap items-center gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3 py-1.5 text-[14px] transition ${
                  filter === cat
                    ? 'bg-[#101111] text-[#ffffff] border border-[#242728]'
                    : 'text-[#cdcdcd] border border-transparent hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 2-up Store-style Project Cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const accent = PROJECT_ACCENTS[idx % PROJECT_ACCENTS.length];
            const Icon = accent.icon;
            return (
              <article
                key={project.slug}
                className="flex flex-col justify-between gap-5 rounded-[8px] border border-[#242728] bg-[#0d0d0d] p-4 transition hover:bg-[#101111]"
              >
                <div className="flex items-start gap-4">
                  {/* 48x48 App Icon Tile with category accent inside illustration only */}
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-white/[0.06]"
                    style={{ backgroundColor: accent.bg, color: accent.color }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-[16px] font-medium tracking-[0.2px] text-[#f4f4f6]">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="shrink-0 rounded-[4px] bg-[#101111] px-1.5 py-0.5 text-[11px] font-medium text-white/72 border border-[#242728]">
                          แนะนำ
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#9c9c9d]">
                      {project.category} · {project.year} · {project.role}
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#cdcdcd]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Compact Project Visual Preview */}
                <div className="overflow-hidden rounded-[6px] border border-[#242728] bg-[#121212]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="aspect-[16/7] w-full object-cover"
                  />
                </div>

                {/* Footer meta + Install-style outline button */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242728] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-[4px] bg-[#121212] px-2 py-0.5 text-[12px] text-[#cdcdcd] border border-[#242728]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#d-contact"
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[8px] border border-white/16 px-3.5 text-[13px] font-medium text-[#ffffff] transition hover:bg-[#121212]"
                  >
                    ดูรายละเอียด
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 03: SKILLS & EXPERIENCE — 3-up feature cards + ledger */}
      <section id="d-skills" className="mx-auto max-w-[1240px] px-6 py-24">
        <h2 className="text-[32px] font-medium tracking-[0.2px] text-[#f4f4f6] sm:text-[42px]">
          ทักษะและเครื่องมือ
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {mockSkillGroups.map((group, idx) => (
            <div
              key={group.title}
              className={`rounded-[10px] border border-[#242728] p-6 ${
                idx === 1 ? 'bg-[#101111]' : 'bg-[#0d0d0d]'
              }`}
            >
              <h3 className="text-[18px] font-medium tracking-[0.2px] text-[#f4f4f6]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#cdcdcd]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="text-[#9c9c9d]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Experience Table-style Ledger */}
        <div id="d-experience" className="mt-24">
          <h2 className="text-[32px] font-medium tracking-[0.2px] text-[#f4f4f6] sm:text-[42px]">
            ประสบการณ์และการศึกษา
          </h2>
          <div className="mt-8 overflow-hidden rounded-[10px] border border-[#242728] bg-[#0d0d0d]">
            {mockExperience.map((item, idx) => (
              <div
                key={`${item.role}-${item.period}`}
                className={`grid gap-4 p-6 sm:grid-cols-12 ${
                  idx > 0 ? 'border-t border-white/10' : ''
                }`}
              >
                <div className="flex items-center gap-3 sm:col-span-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[#242728] bg-[#121212] text-[#cdcdcd]">
                    {item.type === 'work' ? (
                      <Briefcase className="h-4 w-4" />
                    ) : (
                      <GraduationCap className="h-4 w-4" />
                    )}
                  </div>
                  <span className="text-[13px] text-[#9c9c9d]">{item.period}</span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="text-[18px] font-medium tracking-[0.2px] text-[#f4f4f6]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-[14px] text-[#9c9c9d]">{item.company}</p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#cdcdcd]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: CONTACT */}
      <section id="d-contact" className="mx-auto max-w-[1240px] px-6 py-24">
        <div className="grid gap-10 rounded-[16px] border border-[#242728] bg-[#0d0d0d] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[32px] font-medium tracking-[0.2px] text-[#f4f4f6]">
              ติดต่อสอบถาม
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#9c9c9d]">
              ข้อความจากฟอร์มนี้จะถูกบันทึกลง Supabase ด้วยสถานะ unread เพื่อให้เจ้าของเปิดดูในหน้า /admin ได้ทันที
            </p>
            <div className="mt-7 space-y-3 text-[14px]">
              <a
                href={`mailto:${mockProfile.email}`}
                className="flex items-center gap-3 text-[#f4f4f6] transition hover:underline"
              >
                <Mail className="h-4 w-4 text-[#9c9c9d]" />
                {mockProfile.email}
              </a>
              <a
                href={mockProfile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-[#f4f4f6] transition hover:underline"
              >
                <Code2 className="h-4 w-4 text-[#9c9c9d]" />
                GitHub
              </a>
              <a
                href={mockProfile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-[#f4f4f6] transition hover:underline"
              >
                <Globe className="h-4 w-4 text-[#9c9c9d]" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {sent ? (
              <div className="rounded-[10px] border border-[#242728] bg-[#101111] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#59d499]" />
                  <div>
                    <p className="text-[15px] font-medium text-[#f4f4f6]">
                      ส่งข้อความเรียบร้อยแล้ว (จำลอง)
                    </p>
                    <p className="mt-1 text-[14px] text-[#9c9c9d]">
                      เมื่อเชื่อมต่อ Supabase จริง ข้อความจะเก็บลงตารางด้วยสถานะ unread
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-4 text-[13px] font-medium text-[#f4f4f6] underline underline-offset-4"
                    >
                      ส่งข้อความทดสอบอีกครั้ง
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContact} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-[13px] font-medium text-[#cdcdcd]">ชื่อ / บริษัท</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="เช่น คุณสมหญิง (ฝ่ายบุคคล)"
                      className="h-10 w-full rounded-[8px] border border-[#242728] bg-[#101111] px-3 text-[14px] text-[#f4f4f6] placeholder:text-[#6a6b6c] outline-none transition focus:border-white/16"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-[13px] font-medium text-[#cdcdcd]">
                      อีเมล / ช่องทางติดต่อกลับ
                    </span>
                    <input
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="hr@company.co.th"
                      className="h-10 w-full rounded-[8px] border border-[#242728] bg-[#101111] px-3 text-[14px] text-[#f4f4f6] placeholder:text-[#6a6b6c] outline-none transition focus:border-white/16"
                    />
                  </label>
                </div>
                <label className="block space-y-1.5">
                  <span className="text-[13px] font-medium text-[#cdcdcd]">ข้อความ</span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="สนใจนัดสัมภาษณ์ตำแหน่ง Full-Stack Developer…"
                    className="w-full resize-none rounded-[8px] border border-[#242728] bg-[#101111] px-3 py-2.5 text-[14px] text-[#f4f4f6] placeholder:text-[#6a6b6c] outline-none transition focus:border-white/16"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex h-9 items-center gap-2 rounded-[8px] bg-[#ffffff] px-4 text-[14px] font-medium tracking-[0.2px] text-[#000000] transition active:bg-[#e8e8e8]"
                >
                  <Send className="h-3.5 w-3.5" />
                  ส่งข้อความ
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER — 1px hairline top rule + subtle echo of hero diagonal stripe motif */}
      <footer className="relative overflow-hidden border-t border-[#242728] bg-[#07080a] py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[40%] h-[220px] w-[260px] -rotate-[28deg] opacity-30"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,87,87,0.3) 0%, rgba(161,19,26,0.12) 60%, rgba(7,8,10,0) 100%)',
            filter: 'blur(32px)',
          }}
        />
        <div className="relative mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[14px] font-medium text-[#f4f4f6]">{mockProfile.fullName}</p>
            <p className="mt-1 text-[13px] text-[#9c9c9d]">
              ต้นแบบตามแนว DESIGN.md (Canvas #07080a · Hairline #242728 · White CTA · ss03 Inter)
            </p>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-[#9c9c9d]">
            <span>สลับดู Prototype</span>
            <Keycap>←</Keycap>
            <Keycap>→</Keycap>
          </div>
        </div>
      </footer>
    </div>
  );
}
