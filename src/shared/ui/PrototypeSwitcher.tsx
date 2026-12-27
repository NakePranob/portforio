'use client';

import { useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';

export interface VariantOption {
  key: string;
  label: string;
}

interface PrototypeSwitcherProps {
  variants: VariantOption[];
  current: string;
}

export function PrototypeSwitcher({ variants, current }: PrototypeSwitcherProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentIndex = Math.max(
    0,
    variants.findIndex((v) => v.key === current)
  );
  const active = variants[currentIndex];

  const goTo = useCallback(
    (index: number) => {
      const wrapped = (index + variants.length) % variants.length;
      const nextKey = variants[wrapped].key;
      const params = new URLSearchParams(searchParams.toString());
      params.set('variant', nextKey);
      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams, variants]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || target?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(currentIndex + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, goTo]);

  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div
      className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
      role="region"
      aria-label="ตัวสลับรูปแบบ UI Prototype"
    >
      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/95 px-2 py-1.5 text-zinc-100 shadow-2xl shadow-black/70 backdrop-blur-md">
        <button
          type="button"
          onClick={() => goTo(currentIndex - 1)}
          aria-label="รูปแบบก่อนหน้า"
          className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-300 transition hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 px-2 text-xs sm:text-sm">
          <Layers className="h-3.5 w-3.5 text-emerald-400" />
          <span className="font-mono font-semibold text-emerald-400">
            {active.key}
          </span>
          <span className="text-zinc-300 whitespace-nowrap">{active.label}</span>
          <span className="hidden text-zinc-500 sm:inline">
            ({currentIndex + 1}/{variants.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => goTo(currentIndex + 1)}
          aria-label="รูปแบบถัดไป"
          className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-300 transition hover:bg-white/10 hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
