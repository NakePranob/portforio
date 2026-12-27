'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  Globe,
  GraduationCap,
  Mail,
  Sparkles,
} from 'lucide-react';
import SpotlightCard from '@/shared/ui/react-bits/SpotlightCard';
import TiltedCard from '@/shared/ui/react-bits/TiltedCard';
import GlareHover from '@/shared/ui/react-bits/GlareHover';
import ShinyText from '@/shared/ui/react-bits/ShinyText';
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

export function VariantB() {
  const [filter, setFilter] = useState('ทั้งหมด');
  const categories = ['ทั้งหมด', 'แนะนำ', 'Full-Stack', 'Internal Tool', 'Web App'];

  const visibleProjects = mockProjects.filter((p) => {
    if (filter === 'ทั้งหมด') return true;
    if (filter === 'แนะนำ') return p.featured;
    return p.category === filter;
  });

  return (
    <div className="relative min-h-screen bg-[#050507] px-4 py-6 pb-28 text-zinc-100 sm:px-6 lg:px-8">
      <Noise opacity={0.035} fps={10} blendMode="overlay" fixed zIndex={5} />

      <div className="relative z-10 mx-auto max-w-6xl space-y-4">
        {/* TOP SPATIAL BENTO */}
        <div className="grid gap-4 md:grid-cols-12">
          {/* Interactive 3D Portrait Tile */}
          <div className="rounded-[28px] border border-white/10 bg-zinc-900/50 p-2 md:col-span-4 md:row-span-2">
            <TiltedCard
              imageSrc={mockAssets.heroPortrait}
              altText={mockProfile.fullName}
              containerHeight="100%"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={10}
              scaleOnHover={1.03}
              radius={20}
              glare={0.26}
              glareColor="#34d399"
              showTooltip={false}
              displayOverlayContent={true}
              overlayContent={
                <div className="m-3.5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/70 px-3 py-1.5 text-[11px] font-medium text-emerald-300 backdrop-blur-xl">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {mockProfile.availability}
                </div>
              }
              className="min-h-[380px] md:min-h-full"
            />
          </div>

          {/* Monumental Intro Tile backed by generated 3D sculpture */}
          <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-zinc-950 p-7 sm:p-9 md:col-span-8">
            <img
              src={mockAssets.heroSculpture}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#050507]/95 via-[#050507]/70 to-emerald-950/25" />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/60 px-3 py-1 text-xs text-emerald-300 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  <ShinyText
                    text="Spatial Bento Showcase"
                    color="#a7f3d0"
                    shineColor="#ffffff"
                    speed={3.5}
                  />
                </span>
                <span className="font-mono text-xs text-zinc-400">TH · 2026</span>
              </div>

              <div className="mt-10">
                <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  {mockProfile.fullName}
                </h1>
                <p className="mt-2 text-lg font-medium text-emerald-400">{mockProfile.role}</p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {mockProfile.shortBio}
                </p>
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-3 gap-3 md:col-span-5">
            {mockProfile.stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col justify-center rounded-[22px] border border-white/10 bg-zinc-900/65 p-4 backdrop-blur-md"
              >
                <p className="text-lg font-semibold text-white sm:text-2xl">{s.value}</p>
                <p className="mt-1 text-[11px] text-zinc-400">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Glowing CV Tile */}
          <div className="flex flex-col justify-between rounded-[22px] border border-emerald-400/20 bg-zinc-900/70 p-4 md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              Resume / CV
            </p>
            <StarBorder
              as="a"
              href="#contact-b"
              color="#34d399"
              trailColor="#22d3ee"
              radius={12}
              thickness={1.5}
              duration={4.5}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4 text-emerald-300" />
              ดาวน์โหลด PDF
            </StarBorder>
          </div>
        </div>

        {/* ROW 2: About + Night Workspace Art */}
        <div className="grid gap-4 md:grid-cols-12">
          <div className="rounded-[28px] border border-white/10 bg-zinc-900/55 p-7 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">About</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{mockProfile.headline}</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{mockProfile.longBio}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {mockSkillGroups
                .flatMap((g) => g.items)
                .map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-zinc-900/50 p-2 md:col-span-5">
            <GlareHover
              borderRadius="20px"
              glareColor="#34d399"
              glareOpacity={0.22}
              borderColor="transparent"
              className="h-full w-full overflow-hidden"
            >
              <div className="relative aspect-[4/3] h-full w-full overflow-hidden md:aspect-auto">
                <img
                  src={mockAssets.aboutWorkspace}
                  alt="โต๊ะทำงานยามค่ำคืน"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 text-xs font-medium text-zinc-200">
                  กรุงเทพมหานคร · Workspace
                </p>
              </div>
            </GlareHover>
          </div>
        </div>

        {/* ROW 3: VISUAL PROJECTS BENTO */}
        <div className="rounded-[28px] border border-white/10 bg-zinc-900/40 p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                Exhibition
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white">ผลงานเด่นและเคสจริง</h2>
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-full bg-zinc-950/80 p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    filter === cat
                      ? 'bg-emerald-400 text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-12">
            {visibleProjects.map((project, idx) => (
              <SpotlightCard
                key={project.slug}
                spotlightColor="rgba(52, 211, 153, 0.28)"
                className={`group relative overflow-hidden rounded-[22px] border border-white/12 bg-zinc-950 ${
                  idx === 0 && filter === 'ทั้งหมด'
                    ? 'min-h-[340px] md:col-span-7'
                    : idx === 1 && filter === 'ทั้งหมด'
                      ? 'min-h-[340px] md:col-span-5'
                      : 'min-h-[290px] md:col-span-6'
                }`}
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/60 to-transparent" />

                <div className="relative z-10 flex h-full flex-col justify-between p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-zinc-950/60 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                      {project.number} · {project.category}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-zinc-950/60 text-zinc-200 backdrop-blur-md transition group-hover:text-emerald-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {project.impact}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-md"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* ROW 4: Experience + Contact */}
        <div className="grid gap-4 md:grid-cols-12">
          <div className="rounded-[28px] border border-white/10 bg-zinc-900/55 p-6 sm:p-7 md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              Timeline
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">ประสบการณ์และการศึกษา</h2>
            <div className="mt-5 space-y-3.5">
              {mockExperience.map((item) => (
                <div
                  key={`${item.role}-${item.period}`}
                  className="flex gap-3.5 rounded-2xl border border-white/[0.07] bg-zinc-950/65 p-4"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/12 text-emerald-400">
                    {item.type === 'work' ? (
                      <Briefcase className="h-4 w-4" />
                    ) : (
                      <GraduationCap className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">{item.role}</h3>
                      <span className="font-mono text-[11px] text-zinc-500">{item.period}</span>
                    </div>
                    <p className="text-xs text-emerald-300/90">{item.company}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            id="contact-b"
            className="rounded-[28px] border border-white/10 bg-zinc-900/55 p-6 sm:p-7 md:col-span-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              Contact
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">ส่งข้อความติดต่อ</h2>
            <div className="mt-3 mb-5 flex flex-wrap gap-2.5 text-xs text-zinc-300">
              <a
                href={`mailto:${mockProfile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 hover:text-emerald-300"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                {mockProfile.email}
              </a>
              <a
                href={mockProfile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 hover:text-emerald-300"
              >
                <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                GitHub
              </a>
              <a
                href={mockProfile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 hover:text-emerald-300"
              >
                <Globe className="h-3.5 w-3.5 text-emerald-400" />
                LinkedIn
              </a>
            </div>
            <MockContactForm compact />
          </div>
        </div>
      </div>
    </div>
  );
}
