'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function MockContactForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6 text-zinc-100">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div>
            <p className="font-medium">ส่งข้อความเรียบร้อยแล้ว (จำลอง)</p>
            <p className="mt-1 text-sm text-zinc-300">
              ของจริงจะบันทึกลง Supabase ด้วยสถานะ{' '}
              <span className="font-mono text-emerald-300">unread</span>{' '}
              เพื่อให้คุณเปิดดูในหน้า /admin ได้
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="mt-4 text-sm font-medium text-emerald-300 underline-offset-4 hover:underline"
            >
              ส่งข้อความทดสอบอีกครั้ง
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className={compact ? 'grid gap-3 sm:grid-cols-2' : 'grid gap-4 sm:grid-cols-2'}>
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-zinc-400">ชื่อของคุณ / บริษัท</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="เช่น คุณสมหญิง (ฝ่ายบุคคล)"
            className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-emerald-400/60"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-zinc-400">อีเมลหรือช่องทางติดต่อกลับ</span>
          <input
            type="text"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hr@company.co.th"
            className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-emerald-400/60"
          />
        </label>
      </div>
      <label className="block space-y-1.5">
        <span className="text-xs font-medium text-zinc-400">ข้อความ</span>
        <textarea
          required
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="สนใจนัดสัมภาษณ์ตำแหน่ง Full-Stack Developer..."
          className="w-full resize-none rounded-xl border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-emerald-400/60"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
      >
        <Send className="h-4 w-4" />
        ส่งข้อความ
      </button>
    </form>
  );
}
