// THROWAWAY PROTOTYPE DATA — ข้อมูลจำลองสำหรับ UI Prototype พร้อมภาพศิลป์ที่เจนขึ้นจริงใน public/art/

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  year: string;
  featured: boolean;
  tech: string[];
  impact: string;
  coverImage: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  type: 'work' | 'education';
  detail: string;
}

export const mockAssets = {
  heroPortrait: '/art/hero-portrait.jpg',
  heroSculpture: '/art/hero-sculpture.jpg',
  aboutWorkspace: '/art/about-workspace.jpg',
};

export const mockProfile = {
  fullName: 'กิตติพงศ์ วัฒนากูล',
  nickname: 'ต้น',
  role: 'Full-Stack Web Developer',
  headline: 'ผสานงานออกแบบระดับสตูดิโอ เข้ากับระบบหลังบ้านที่มั่นคงและเร็วเหนือชั้น',
  location: 'กรุงเทพมหานคร · เปิดรับงาน Full-time & Hybrid',
  availability: 'พร้อมเริ่มงานทันที',
  shortBio:
    'ผมออกแบบและสร้างเว็บแอปพลิเคชันที่ทั้งสวยจนจำได้และใช้งานจริงได้อย่างมั่นใจ เชี่ยวชาญ Next.js, TypeScript และ Supabase — ตั้งแต่สถาปัตยกรรมฐานข้อมูลไปจนถึงแอนิเมชันระดับเฟรมต่อเฟรม',
  longBio:
    'ตลอด 3+ ปีที่ผ่านมา ผมช่วยธุรกิจค้าปลีก องค์กร และทีมโปรดักต์เปลี่ยนงานที่ซับซ้อนให้กลายเป็นอินเทอร์เฟซที่เรียบง่าย รวดเร็ว และดูแลต่อได้ง่าย โฟกัสทั้งประสบการณ์ผู้ใช้ ความปลอดภัยของข้อมูล (Auth & RLS) และความประณีตในทุกรายละเอียดของ UI',
  email: 'kittipong.dev@example.com',
  github: 'https://github.com/example',
  linkedin: 'https://linkedin.com/in/example',
  stats: [
    { label: 'ประสบการณ์จริง', value: '3+ ปี' },
    { label: 'โปรเจกต์ที่ส่งมอบ', value: '12+ ระบบ' },
    { label: 'เทคโนโลยีหลัก', value: 'Next.js · Supabase' },
  ],
  hasCv: true,
};

export const mockProjects: ProjectItem[] = [
  {
    slug: 'smart-pos',
    number: '01',
    title: 'ระบบขายหน้าร้านและจัดการสต็อก (Smart POS)',
    category: 'Full-Stack',
    summary:
      'เว็บแอปจัดการการขายหน้าร้าน ตัดสต็อกแบบเรียลไทม์ พร้อมรายงานสรุปยอดขายรายวันสำหรับร้านกาแฟ 4 สาขา',
    role: 'Lead Developer & Database Designer',
    year: '2026',
    featured: true,
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    impact: 'ลดเวลาปิดยอดประจำวันจาก 45 นาที เหลือไม่ถึง 5 นาที',
    coverImage: '/art/project-smart-pos.jpg',
  },
  {
    slug: 'hr-leave-portal',
    number: '02',
    title: 'ระบบยื่นใบลาและอนุมัติออนไลน์',
    category: 'Internal Tool',
    summary:
      'เปลี่ยนขั้นตอนการยื่นลาจากกระดาษและแชทมาเป็นระบบเดียวที่มีสิทธิ์แยกตามบทบาทและสรุปวันลาคงเหลืออัตโนมัติ',
    role: 'Full-Stack Developer',
    year: '2025',
    featured: true,
    tech: ['React', 'PostgreSQL', 'Row Level Security', 'Zod'],
    impact: 'พนักงาน 120+ คนใช้งานจริงและตรวจสอบสถานะได้ทันที',
    coverImage: '/art/project-hr-portal.jpg',
  },
  {
    slug: 'clinic-booking',
    number: '03',
    title: 'เว็บไซต์จองคิวคลินิกและจัดการตารางแพทย์',
    category: 'Web App',
    summary:
      'ให้คนไข้เลือกวันเวลาและสาขาได้เองผ่านมือถือ พร้อมหน้าหลังบ้านสำหรับเจ้าหน้าที่จัดการคิวและเลื่อนนัด',
    role: 'Frontend & API Integration',
    year: '2025',
    featured: false,
    tech: ['Next.js', 'Supabase Storage', 'Tailwind CSS'],
    impact: 'ลดสายโทรสอบถามคิวลง 38% ภายใน 2 เดือนแรก',
    coverImage: '/art/project-clinic.jpg',
  },
  {
    slug: 'expense-tracker',
    number: '04',
    title: 'แอปบันทึกรายรับ-รายจ่ายสำหรับทีมฟรีแลนซ์',
    category: 'Side Project',
    summary:
      'เครื่องมือสรุปกระแสเงินสด แยกหมวดหมู่ค่าใช้จ่าย และส่งออกรายงาน PDF สำหรับเตรียมยื่นภาษี',
    role: 'Creator & Designer',
    year: '2024',
    featured: false,
    tech: ['TypeScript', 'Vite', 'Supabase Auth'],
    impact: 'ออกแบบให้เพิ่มรายการได้ภายใน 3 คลิกบนหน้าจอมือถือ',
    coverImage: '/art/project-expense.jpg',
  },
];

export const mockSkillGroups = [
  {
    title: 'Frontend & Motion',
    items: ['Next.js (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS', 'React Bits'],
  },
  {
    title: 'Backend & Security',
    items: ['Supabase (Auth / RLS / Storage)', 'PostgreSQL', 'REST API', 'Zod Validation'],
  },
  {
    title: 'Workflow & Craft',
    items: ['Git / GitHub', 'Vercel', 'Vitest', 'ESLint', 'Figma'],
  },
];

export const mockExperience: ExperienceItem[] = [
  {
    period: '2024 – ปัจจุบัน',
    role: 'Full-Stack Developer',
    company: 'บริษัท สตูดิโอดิจิทัล ไทย จำกัด',
    type: 'work',
    detail:
      'ออกแบบและพัฒนาเว็บแอปพลิเคชันด้วย Next.js และ Supabase ดูแลทั้งโครงสร้างฐานข้อมูล สิทธิ์การเข้าถึง และ UI ฝั่งผู้ใช้',
  },
  {
    period: '2022 – 2024',
    role: 'Frontend Developer',
    company: 'บริษัท คลาวด์เทค โซลูชันส์ จำกัด',
    type: 'work',
    detail:
      'สร้างหน้าแดชบอร์ดและระบบฟอร์มสำหรับลูกค้าองค์กร ปรับปรุงประสิทธิภาพการโหลดหน้าเว็บและความรองรับบนมือถือ',
  },
  {
    period: '2018 – 2022',
    role: 'วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์',
    company: 'มหาวิทยาลัยชั้นนำในกรุงเทพมหานคร',
    type: 'education',
    detail: 'โปรเจกต์จบด้านระบบจัดการสินค้าคงคลังและวิเคราะห์ยอดขายสำหรับธุรกิจขนาดเล็ก',
  },
];
