// THROWAWAY UI PROTOTYPE
// Four structurally different layouts of the Thai portfolio, switchable via ?variant=A|B|C|D.

'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PrototypeSwitcher } from '@/shared/ui/PrototypeSwitcher';
import { VariantA } from './VariantA';
import { VariantB } from './VariantB';
import { VariantC } from './VariantC';
import { VariantD } from './VariantD';

const VARIANTS = [
  { key: 'A', label: 'Cinematic Obsidian' },
  { key: 'B', label: 'Spatial Bento' },
  { key: 'C', label: 'Monograph Dossier' },
  { key: 'D', label: 'DESIGN.md (Raycast)' },
];

function PrototypeContent() {
  const searchParams = useSearchParams();
  const raw = (searchParams.get('variant') ?? 'D').toUpperCase();
  const variant = VARIANTS.some((v) => v.key === raw) ? raw : 'D';

  return (
    <>
      {variant === 'A' && <VariantA />}
      {variant === 'B' && <VariantB />}
      {variant === 'C' && <VariantC />}
      {variant === 'D' && <VariantD />}
      <PrototypeSwitcher variants={VARIANTS} current={variant} />
    </>
  );
}

export default function PortfolioPrototypePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#07080a] text-sm text-[#9c9c9d]">
          กำลังโหลด Prototype…
        </div>
      }
    >
      <PrototypeContent />
    </Suspense>
  );
}
