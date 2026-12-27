'use client';

import { useState } from 'react';
import { ArrowUpRight, Code2, Download, Globe, Mail, MapPin } from 'lucide-react';
import TiltedCard from '@/shared/ui/react-bits/TiltedCard';
import GlareHover from '@/shared/ui/react-bits/GlareHover';
import GradientText from '@/shared/ui/react-bits/GradientText';
import StarBorder from '@/shared/ui/react-bits/StarBorder';
import Noise from '@/shared/ui/react-bits/Noise';
import { MockContactForm } from './MockContactForm';
import {
  mockAssets,
  mockExperience,
  mockProfile,
  mockProjects,
  mockSkillGroups,
} from './mockData';

export function VariantC() {
  const [filter, setFilter] = useState('ทั้งหมด');
  const categories = ['ทั้งหมด', 'แนะนำ', 'Full-Stack', 'Internal Tool', 'Web App'];

  const visibleProjects = mockProjects.filter((p) => {
    if (filter === 'ทั้งหมด') return true;
    if (filter === 'แนะนำ') return p.featured;
    return p.category === filter;
  });

  return (
    <div className="relative min-h-screen bg-[#050507] pb-28 text-zinc-100">
      <Noise opacity={0.04} fps={10} blendMode="overlay" fixed zIndex={5} />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-12">
        {/* STICKY LEFT MONOGRAPH SIDEBAR */}
        <aside className="lg:sticky lg:top-10 lg:col-span-4 lg:self-start">
          <div className="rounded-[26px] border border-white/10 bg-zinc-900/45 p-2 shadow-2xl shadow-black/60 backdrop-blur-md">
            <TiltedCard
              imageSrc={mockAssets.heroPortrait}
              altText={mockProfile.fullName}
              containerHeight="340px"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={11}
              scaleOnHover={1.03}
              radius={18}
              glare={0.25}
              glareColor="#6ee7b7"
              showTooltip={false}
            />
          </div>

          <div className="mt-6">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {mockProfile.availability}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              {mockProfile.fullName}
            </h1>
            <GradientText
              colors={['#6ee7b7', '#22d3ee', '#a7f3d0']}
              animationSpeed={7}
              className="mt-1 inline-block text-base font-medium"
            >
              {mockProfile.role}
            </GradientText>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-400">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              {mockProfile.location}
            </p>
          </div>

          <nav className="mt-7 hidden flex-col gap-2.5 border-t border-white/10 pt-6 text-xs font-medium tracking-wide text-zinc-400 lg:flex">
            <a href="#c-manifesto" className="transition hover:translate-x-1 hover:text-white">
              00 — บทนำ
            </a>
            <a href="#c-about" className="transition hover:translate-x-1 hover:text-white">
              01 — เกี่ยวกับฉัน
            </a>
            <a href="#c-projects" className="transition hover:translate-x-1 hover:text-white">
              02 — นิทรรศการผลงาน
            </a>
            <a href="#c-skills" className="transition hover:translate-x-1 hover:text-white">
              03 — ทักษะและเครื่องมือ
            </a>
            <a href="#c-experience" className="transition hover:translate-x-1 hover:text-white">
              04 — ประสบการณ์
            </a>
            <a href="#c-contact" className="transition hover:translate-x-1 hover:text-white">
              05 — ติดต่อ
            </a>
          </nav>

          <div className="mt-7 space-y-3">
            <StarBorder
              as="a"
              href="#c-contact"
              color="#34d399"
              trailColor="#22d3ee"
              radius={14}
              thickness={1.5}
              duration={4.5}
              className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4 text-emerald-300" />
              ดาวน์โหลด CV (PDF)
            </StarBorder>

            <div className="flex items-center gap-2 text-zinc-400">
              <a
                href={`mailto:${mockProfile.email}`}
                aria-label="อีเมล"
                className="rounded-lg p-2 transition hover:bg-white/[0.06] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={mockProfile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-lg p-2 transition hover:bg-white/[0.06] hover:text-white"
              >
                <Code2 className="h-4 w-4" />
              </a>
              <a
                href={mockProfile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg p-2 transition hover:bg-white/[0.06] hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>
        </aside>

        {/* RIGHT SCROLLING ART-BOOK EXHIBITION */}
        <main className="mt-12 space-y-24 lg:col-span-8 lg:mt-0">
          {/* Plate 00: Panoramic Sculpture Manifesto */}
          <section id="c-manifesto" className="space-y-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] border border-white/12 bg-zinc-950 shadow-2xl shadow-black/70">
              <img
                src={mockAssets.heroSculpture}
                alt="งานศิลป์นามธรรมโทนเข้ม"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-transparent" />
              <div className="absolute inset-x-7 bottom-7">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-300">
                  Portfolio Monograph · 2026
                </p>
                <h2 className="mt-2 max-w-2xl text-2xl leading-snug font-semibold text-white sm:text-4xl">
                  {mockProfile.headline}
                </h2>
              </div>
            </div>
          </section>

          {/* 01 About Plate */}
          <section id="c-about" className="space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              01 — About
            </p>
            <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
              {mockProfile.longBio}
            </p>
            <GlareHover
              borderRadius="24px"
              glareColor="#6ee7b7"
              glareOpacity={0.2}
              borderColor="rgba(255,255,255,0.1)"
              className="overflow-hidden"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={mockAssets.aboutWorkspace}
                  alt="สตูดิโอทำงานยามค่ำ"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-6 bottom-5 grid grid-cols-3 gap-4">
                  {mockProfile.stats.map((s) => (
                    <div key={s.label}>
                      <p className="text-lg font-semibold text-white sm:text-2xl">{s.value}</p>
                      <p className="text-[11px] text-zinc-300">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </GlareHover>
          </section>

          {/* 02 Exhibition Plates (Full-width art showcase rows) */}
          <section id="c-projects" className="space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                  02 — Exhibition
                </p>
                <h2 className="mt-1 text-3xl font-semibold text-white">นิทรรศการผลงาน</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`border-b-2 pb-1 text-xs font-medium transition ${
                      filter === cat
                        ? 'border-emerald-400 text-white'
                        : 'border-transparent text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-14">
              {visibleProjects.map((project) => (
                <article key={project.slug} className="group space-y-5">
                  <GlareHover
                    borderRadius="24px"
                    glareColor="#34d399"
                    glareOpacity={0.22}
                    borderColor="rgba(255,255,255,0.12)"
                    className="overflow-hidden shadow-2xl shadow-black/60"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/80 via-transparent to-transparent" />
                      <span className="absolute left-6 bottom-4 font-mono text-5xl font-bold text-white/20 sm:text-7xl">
                        {project.number}
                      </span>
                      <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-950/70 text-zinc-200 backdrop-blur-md transition group-hover:border-emerald-400/50 group-hover:text-emerald-300">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </GlareHover>

                  <div className="grid gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <p className="text-xs font-medium text-emerald-400">
                        {project.category} · <span className="font-mono text-zinc-500">{project.year}</span>
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold text-white">{project.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
                    </div>
                    <div className="sm:col-span-4 sm:text-right">
                      <p className="text-xs font-medium text-emerald-300">ผลลัพธ์</p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300">{project.impact}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5 sm:justify-end">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 03 Skills Ledger */}
          <section id="c-skills" className="space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              03 — Skills
            </p>
            <div className="space-y-5">
              {mockSkillGroups.map((group) => (
                <div
                  key={group.title}
                  className="grid gap-2 border-b border-white/10 pb-4 sm:grid-cols-12"
                >
                  <h3 className="text-xs font-semibold text-emerald-300 sm:col-span-4">
                    {group.title}
                  </h3>
                  <p className="text-sm text-zinc-200 sm:col-span-8">
                    {group.items.join('  ·  ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 04 Experience Ledger */}
          <section id="c-experience" className="space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              04 — Experience
            </p>
            <div className="space-y-8">
              {mockExperience.map((item) => (
                <div key={`${item.role}-${item.period}`} className="grid gap-2 sm:grid-cols-12">
                  <p className="font-mono text-xs text-zinc-500 sm:col-span-3">{item.period}</p>
                  <div className="sm:col-span-9">
                    <h3 className="text-base font-semibold text-white">{item.role}</h3>
                    <p className="text-xs text-emerald-300">{item.company}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 05 Contact */}
          <section id="c-contact" className="space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              05 — Contact
            </p>
            <h2 className="text-3xl font-semibold text-white">ติดต่อสอบถามหรือนัดสัมภาษณ์</h2>
            <MockContactForm />
          </section>
        </main>
      </div>
    </div>
  );
}
