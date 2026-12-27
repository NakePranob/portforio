'use client';

import { useState } from 'react';
import { ArrowUpRight, Code2, Download, Globe, Mail, MapPin, Sparkles } from 'lucide-react';
import SpotlightCard from '@/shared/ui/react-bits/SpotlightCard';
import Magnet from '@/shared/ui/react-bits/Magnet';
import GradientText from '@/shared/ui/react-bits/GradientText';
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

export function VariantA() {
  const [filter, setFilter] = useState('ทั้งหมด');
  const categories = ['ทั้งหมด', 'แนะนำ', 'Full-Stack', 'Internal Tool', 'Web App'];

  const visibleProjects = mockProjects.filter((p) => {
    if (filter === 'ทั้งหมด') return true;
    if (filter === 'แนะนำ') return p.featured;
    return p.category === filter;
  });

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050507] pb-28 text-zinc-100">
      {/* Subtle cinematic grain */}
      <Noise opacity={0.04} fps={12} blendMode="overlay" fixed zIndex={5} />

      {/* Floating Glass Navbar */}
      <header className="fixed inset-x-0 top-4 z-40 px-4">
        <div className="mx-auto flex h-13 max-w-5xl items-center justify-between rounded-full border border-white/10 bg-zinc-950/65 px-5 shadow-2xl shadow-black/50 backdrop-blur-xl">
          <a href="#hero" className="text-sm font-semibold tracking-tight text-white">
            {mockProfile.fullName}
          </a>
          <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-400 md:flex">
            <a href="#about" className="transition hover:text-white">เกี่ยวกับฉัน</a>
            <a href="#projects" className="transition hover:text-white">ผลงาน</a>
            <a href="#skills" className="transition hover:text-white">ทักษะ</a>
            <a href="#experience" className="transition hover:text-white">ประสบการณ์</a>
            <a href="#contact" className="transition hover:text-white">ติดต่อ</a>
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3.5 py-1.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30 transition hover:bg-emerald-400/25"
          >
            <Download className="h-3.5 w-3.5" />
            CV (PDF)
          </a>
        </div>
      </header>

      {/* HERO — Full-bleed Obsidian Sculpture + Interactive 3D Portrait */}
      <section
        id="hero"
        className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-20"
      >
        {/* Background generated 3D obsidian & titanium sculpture */}
        <img
          src={mockAssets.heroSculpture}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/75 to-[#050507]/50" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/70" />
        <div className="pointer-events-none absolute left-1/4 top-1/3 h-[380px] w-[380px] rounded-full bg-emerald-500/12 blur-[130px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left Typographic Hero */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <ShinyText
                text={mockProfile.availability}
                color="#6ee7b7"
                shineColor="#ffffff"
                speed={3.2}
              />
            </div>

            <h1 className="mt-6 text-4xl leading-[1.12] font-semibold tracking-tight text-white sm:text-6xl lg:text-[64px]">
              สวัสดีครับ ผม{mockProfile.nickname}
              <br />
              <GradientText
                colors={['#ffffff', '#6ee7b7', '#22d3ee', '#e4e4e7']}
                animationSpeed={6}
                className="inline-block font-semibold"
              >
                {mockProfile.role}
              </GradientText>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {mockProfile.shortBio}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <StarBorder
                as="a"
                href="#projects"
                color="#34d399"
                trailColor="#22d3ee"
                radius={14}
                thickness={1.5}
                duration={5}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white"
              >
                ดูผลงานคัดสรร
                <ArrowUpRight className="h-4 w-4 text-emerald-300" />
              </StarBorder>

              <Magnet padding={28} magnetStrength={4} maxOffset={10}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/[0.12]"
                >
                  <Download className="h-4 w-4 text-emerald-400" />
                  ดาวน์โหลด CV (PDF)
                </a>
              </Magnet>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {mockProfile.location}
              </span>
              <span className="font-mono text-zinc-500">NEXT.JS · SUPABASE · REACT BITS</span>
            </div>
          </div>

          {/* Right 3D Interactive Portrait Card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="w-full max-w-[380px] rounded-[28px] border border-white/12 bg-zinc-900/40 p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.75)] backdrop-blur-md">
              <TiltedCard
                imageSrc={mockAssets.heroPortrait}
                altText={mockProfile.fullName}
                captionText={`${mockProfile.fullName} — ${mockProfile.role}`}
                containerHeight="460px"
                containerWidth="100%"
                imageHeight="100%"
                imageWidth="100%"
                rotateAmplitude={12}
                scaleOnHover={1.03}
                radius={20}
                glare={0.28}
                glareColor="#6ee7b7"
                showTooltip={false}
                displayOverlayContent={true}
                overlayContent={
                  <div className="m-4 rounded-2xl border border-white/15 bg-zinc-950/65 px-4 py-3 backdrop-blur-xl">
                    <p className="text-sm font-semibold text-white">{mockProfile.fullName}</p>
                    <p className="text-xs text-emerald-300">{mockProfile.role}</p>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT — Moody Night Workspace Feature */}
      <section id="about" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <GlareHover
              borderRadius="24px"
              glareColor="#6ee7b7"
              glareOpacity={0.22}
              borderColor="rgba(255,255,255,0.12)"
              background="#0c0c10"
              className="overflow-hidden shadow-2xl shadow-black/60"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={mockAssets.aboutWorkspace}
                  alt="พื้นที่ทำงานของนักพัฒนา"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between text-xs text-zinc-200">
                  <span className="font-mono uppercase tracking-widest text-emerald-300">
                    Studio Setup
                  </span>
                  <span className="text-zinc-400">Bangkok, TH</span>
                </div>
              </div>
            </GlareHover>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              01 · About
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {mockProfile.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">{mockProfile.longBio}</p>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
              {mockProfile.stats.map((s) => (
                <div key={s.label}>
                  <p className="text-xl font-semibold text-white sm:text-2xl">{s.value}</p>
                  <p className="mt-1 text-xs text-zinc-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS — Gallery-Grade Visual Showcase */}
      <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              02 · Selected Works
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              ผลงานที่คัดสรร
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-zinc-900/70 p-1 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  filter === cat
                    ? 'bg-emerald-400 text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <SpotlightCard
              key={project.slug}
              spotlightColor="rgba(52, 211, 153, 0.24)"
              intensity={0.7}
              borderGlow={0.85}
              className="group overflow-hidden rounded-[26px] border border-white/10 bg-zinc-950/80 p-2.5 shadow-2xl shadow-black/50"
            >
              {/* Visual Cover Art */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-zinc-900">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/15 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-zinc-950/70 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                    {project.number}
                  </span>
                  {project.featured && (
                    <span className="rounded-full bg-emerald-400/20 px-2.5 py-1 text-[11px] font-medium text-emerald-300 ring-1 ring-emerald-400/35 backdrop-blur-md">
                      ผลงานเด่น
                    </span>
                  )}
                </div>
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-950/70 text-zinc-200 backdrop-blur-md transition group-hover:border-emerald-400/50 group-hover:text-emerald-300">
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              {/* Project Details */}
              <div className="px-3 pb-3 pt-5">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="text-emerald-400">{project.category}</span>
                  <span>·</span>
                  <span className="font-mono">{project.year}</span>
                </div>
                <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
                <p className="mt-3 text-xs text-emerald-300/95">ผลลัพธ์: {project.impact}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* SKILLS & EXPERIENCE */}
      <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              03 · Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">ทักษะและเครื่องมือ</h2>
            <div className="mt-8 space-y-6">
              {mockSkillGroups.map((group) => (
                <div key={group.title} className="border-t border-white/10 pt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    {group.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-zinc-900/60 px-3 py-1.5 text-xs text-zinc-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="experience" className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              04 · Timeline
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">ประสบการณ์และการศึกษา</h2>
            <div className="mt-8 space-y-8 border-l border-white/10 pl-6">
              {mockExperience.map((item) => (
                <div key={`${item.role}-${item.period}`} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-[#050507]" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-white">{item.role}</h3>
                    <span className="font-mono text-xs text-zinc-500">{item.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-emerald-300/90">{item.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SANCTUARY */}
      <section id="contact" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/12 bg-zinc-900/50 p-7 sm:p-12">
          <img
            src={mockAssets.heroSculpture}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-zinc-950/95 via-zinc-950/85 to-emerald-950/40" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                05 · Contact
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                มาร่วมสร้างสิ่งดีๆ ด้วยกัน
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                เปิดรับโอกาสร่วมงานตำแหน่ง Full-Stack หรือ Frontend Developer ส่งข้อความหาผมได้โดยตรงที่นี่ครับ
              </p>
              <div className="mt-8 space-y-3 text-sm">
                <a
                  href={`mailto:${mockProfile.email}`}
                  className="flex items-center gap-3 text-zinc-200 transition hover:text-emerald-300"
                >
                  <Mail className="h-4 w-4 text-emerald-400" />
                  {mockProfile.email}
                </a>
                <a
                  href={mockProfile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-zinc-200 transition hover:text-emerald-300"
                >
                  <Code2 className="h-4 w-4 text-emerald-400" />
                  GitHub
                </a>
                <a
                  href={mockProfile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-zinc-200 transition hover:text-emerald-300"
                >
                  <Globe className="h-4 w-4 text-emerald-400" />
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <MockContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
