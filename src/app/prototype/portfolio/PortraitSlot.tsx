import { Camera } from 'lucide-react';

interface PortraitSlotProps {
  label: string;
  sublabel?: string;
  className?: string;
  aspectClass?: string;
}

export function PortraitSlot({
  label,
  sublabel = 'อัปโหลดเปลี่ยนภาพได้ผ่าน /admin',
  className = '',
  aspectClass = 'aspect-[3/4]',
}: PortraitSlotProps) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-zinc-800/80 via-zinc-900 to-zinc-950 ${aspectClass} ${className}`}
    >
      {/* Subtle studio lighting aura */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(52,211,153,0.16),transparent_62%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(9,9,11,0.92),transparent_58%)]" />

      {/* Minimal portrait silhouette */}
      <div className="absolute inset-0 flex flex-col items-center justify-end opacity-30">
        <div className="mb-[-10%] flex flex-col items-center">
          <div className="h-24 w-24 rounded-full bg-zinc-400/50 blur-[1px] sm:h-28 sm:w-28" />
          <div className="mt-3 h-40 w-56 rounded-t-[999px] bg-zinc-500/45 sm:h-48 sm:w-64" />
        </div>
      </div>

      {/* Clear slot label */}
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/75 px-3.5 py-2.5 backdrop-blur-md">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-zinc-100">{label}</p>
          <p className="truncate text-[11px] text-zinc-400">{sublabel}</p>
        </div>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
          <Camera className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}
