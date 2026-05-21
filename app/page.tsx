'use client';

import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  AnimatePresence,
  type MotionValue,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { KORA_TONES, type KoraToneKey } from '@/lib/kora-palette';
import { YungdrungMark, SymbolMark } from '@/components/SymbolMarks';
import KoraPhoto from '@/components/KoraPhoto';
import KoraPersonalityWizard from '@/components/KoraPersonalityWizard';

const COPYRIGHT_YEAR = 2026;
const XHS_QR_IMAGE = 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/c0e32d478b49d2738aada117d4fd7588.jpg';
const OPEN_XHS_CONTACT_EVENT = 'kora:open-xhs-contact';

function openXhsContact() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_XHS_CONTACT_EVENT));
  }
}

export default function KoraPage() {
  return (
    <div className="relative bg-kora-black text-kora-cream">
      <TopNav />
      <XhsContactModal />

      <Act0Hero />
      <MantraRibbon />
      <SagaDawaMonthAnchor />
      <KoraPersonalityWizard />
      <Act1Origin />
      <Act2Meaning />
      {/* <BardoChapter /> */}
      <Act3Routes />
      <Act4Experience />
      <FAQSection />
      <MantraRibbon variant="dim" />
      <Act5Return />
      <ThemeStudies />
      <KoraFooter />
    </div>
  );
}

const themeStudyRooms = [
  {
    order: '01',
    title: '信仰',
    href: '/themes/faith',
    anchor: 'theme-faith',
    description: '从转经、酥油灯与寺院礼仪进入日常信仰。',
    symbol: '酥油灯 / 法轮',
    mark: '☸',
  },
  {
    order: '03',
    title: '圣地',
    href: '/themes/sacred',
    anchor: 'theme-sacred',
    description: '拉萨、八廓街、冈仁波齐、梅里、色达与香格里拉。',
    symbol: '金顶 / 山门',
    mark: '⛰',
  },
  {
    order: '04',
    title: '路线',
    href: '/themes/routes',
    anchor: 'theme-routes',
    description: '川西、甘南、阿里与人文摄影路线的行前骨架。',
    symbol: '线形轨迹',
    mark: '⤿',
  },
  {
    order: '05',
    title: '风光',
    href: '/themes/landscape',
    anchor: 'theme-landscape',
    description: '雪山、湖泊、峡谷、星空与季节里的高原节奏。',
    symbol: '雪山 / 湖泊',
    mark: '☁',
  },
  {
    order: '06',
    title: '建筑',
    href: '/themes/architecture',
    anchor: 'theme-architecture',
    description: '红墙、金顶、白塔、寺窗、碉楼与壁画空间。',
    symbol: '寺窗 / 白塔',
    mark: '⌂',
  },
  {
    order: '07',
    title: '符号',
    href: '/themes/symbols',
    anchor: 'theme-symbols',
    description: '日月、经幡、莲花、八宝与唐卡色彩的来处。',
    symbol: '日月 / 八宝',
    mark: '◈',
  },
  {
    order: '08',
    title: '饮食',
    href: '/themes/cuisine',
    anchor: 'theme-cuisine',
    description: '酥油茶、糌粑、青稞、牦牛肉与甜茶馆日常。',
    symbol: '木碗 / 青稞',
    mark: '⚇',
  },
  {
    order: '09',
    title: '历史',
    href: '/themes/history',
    anchor: 'theme-history',
    description: '从文化区域、老城街巷和寺院形成看藏区脉络。',
    symbol: '经书 / 老城',
    mark: '⚶',
  },
  {
    order: '10',
    title: '影像',
    href: '/themes/films',
    anchor: 'theme-films',
    description: '进藏前的纪录片、电影与背景解读观看顺序。',
    symbol: '胶片 / 放映光',
    mark: '◉',
  },
];

function XhsContactModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_XHS_CONTACT_EVENT, show);
    return () => window.removeEventListener(OPEN_XHS_CONTACT_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="xhs-contact-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-kora-black/78 px-5 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative w-full max-w-sm rounded-lg border border-kora-gold/35 bg-[#F4ECDB] p-6 text-center text-[#160908] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="关闭"
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#160908]/15 text-lg text-[#160908]/60 transition hover:bg-[#160908]/10"
        >
          ×
        </button>
        <p className="font-display text-xs italic tracking-[0.24em] text-kora-red-dark/65">小红书联系</p>
        <h2 id="xhs-contact-title" className="mt-2 font-serif text-2xl text-kora-red-dark">
          扫码联系廓拉
        </h2>
        <img
          src={XHS_QR_IMAGE}
          alt="廓拉小红书账号二维码"
          className="mx-auto mt-5 max-h-[360px] w-full max-w-[300px] rounded-md border border-[#160908]/12 bg-white object-contain p-2"
        />
        <p className="mt-4 text-sm leading-relaxed text-[#160908]/66">
          打开小红书扫一扫，发来你的问题、建议或预约需求。
        </p>
      </motion.div>
    </div>
  );
}

const filmPicks = [
  {
    title: '进藏前必看的 7 部纪录片',
    category: '行前片单',
    guide: '先看地理和日常，再看寺院空间，最后看朝圣和死亡教育。',
    watchFor: '理解海拔、路况、家庭生活、寺院秩序和旅行者容易忽略的时间尺度。',
  },
  {
    title: '看懂寺院空间的影像顺序',
    category: '空间观察',
    guide: '从山门、转经道、殿堂、壁画、灯房一路看进去。',
    watchFor: '注意光线、门槛、动线、声音和人们如何在空间里停留。',
  },
  {
    title: '神山、朝圣与死亡教育',
    category: '深度主题',
    guide: '搭配文字导读观看，不把苦行当作奇观。',
    watchFor: '看见信仰如何处理失去、边界、愿望和身体的有限性。',
  },
];

/* ───────────────────────── Top Nav ───────────────────────── */

function TopNav() {
  const items = [
    { href: '#wizard', label: '我适合吗', accent: true },
    { href: '#saga-dawa', label: '圣月年历' },
    { href: '#origin', label: '为什么' },
    { href: '#routes', label: '路线' },
    { href: '#experience', label: '经历' },
    { href: '#faq', label: '问答' },
    { href: '#guides', label: '领队' },
    { href: '#artifacts', label: '信物' },
    { href: '#offerings', label: '出口' },
  ];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-kora-black/85 backdrop-blur-md border-b border-kora-gold/22 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-kora-gold text-2xl font-serif tracking-wide">
          <img src="/favicon.svg" alt="" aria-hidden="true" className="h-8 w-8 shrink-0" />
          <span>
            廓拉 <span className="text-kora-cream/60 text-base">སྐོར་བ་</span>
          </span>
        </Link>
        <div className="hidden md:flex gap-5 text-sm text-kora-cream/65">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              className={`hover:text-kora-gold transition-colors ${it.accent ? 'text-kora-gold/90 font-semibold' : ''}`}
            >
              {it.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md border border-kora-gold/25 text-kora-gold"
        >
          <span className={`block h-px w-5 bg-kora-gold transition-transform duration-200 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block h-px w-5 bg-kora-gold transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`block h-px w-5 bg-kora-gold transition-transform duration-200 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-kora-gold/15 bg-kora-black/95 backdrop-blur-md"
          >
            <ul className="px-8 py-4 flex flex-col divide-y divide-kora-gold/10 text-base">
              {items.map((it) => (
                <li key={it.href}>
                  <a
                    href={it.href}
                    onClick={() => setOpen(false)}
                    className={`block py-3 transition-colors hover:text-kora-gold ${it.accent ? 'text-kora-gold font-semibold' : 'text-kora-cream/80'}`}
                  >
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ───────────────────────── Kora HUD (圆环进度) ─────────────────────────
   一颗顺时针环，跟整页滚动联动。每过一幕亮起一个节点。
*/

function KoraHUD({ progress }: { progress: MotionValue<number> }) {
  const milestones = [
    { at: 0.0, label: '启程' },
    { at: 0.18, label: '起源' },
    { at: 0.36, label: '意义' },
    { at: 0.54, label: '路线' },
    { at: 0.72, label: '经历' },
    { at: 0.92, label: '归来' },
  ];

  const C = 2 * Math.PI * 36;
  const dashOffset = useTransform(progress, (v) => C * (1 - v));

  return (
    <div className="fixed bottom-8 right-8 z-40 hidden sm:block">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle
            cx="50" cy="50" r="36"
            stroke="rgba(201,161,74,0.15)" strokeWidth="1.5" fill="none"
          />
          <motion.circle
            cx="50" cy="50" r="36"
            stroke="#C9A14A" strokeWidth="1.5" fill="none"
            strokeLinecap="round"
            strokeDasharray={C}
            style={{ strokeDashoffset: dashOffset }}
          />
          {milestones.map((m, i) => {
            const angle = m.at * 2 * Math.PI - Math.PI / 2;
            const x = 50 + 36 * Math.cos(angle);
            const y = 50 + 36 * Math.sin(angle);
            return <Milestone key={i} cx={x} cy={y} at={m.at} progress={progress} />;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-kora-gold font-serif text-sm leading-none">廓拉</span>
          <ProgressPercent progress={progress} />
        </div>
      </div>
    </div>
  );
}

function Milestone({
  cx, cy, at, progress,
}: { cx: number; cy: number; at: number; progress: MotionValue<number> }) {
  const fill = useTransform(progress, (v) => (v >= at - 0.005 ? '#C9A14A' : '#3a2b1a'));
  return <motion.circle cx={cx} cy={cy} r={2.2} style={{ fill }} />;
}

function ProgressPercent({ progress }: { progress: MotionValue<number> }) {
  const [v, setV] = useState(0);
  useMotionValueEvent(progress, 'change', (p) => setV(Math.round(p * 100)));
  return <span className="text-[10px] text-kora-cream/50 mt-0.5">{v}%</span>;
}

/* ───────────────────────── Act 0 · Hero（二次上滑开场） ─────────────────────────
   控制在 2 次上滑内完成：文字 → 主题 + 山形凸显。
*/

function Act0Hero() {
  const [sagaStatus, setSagaStatus] = useState('—');

  useEffect(() => {
    const focusedMonth = getCurrentSacredMonth(new Date());
    setSagaStatus(getSacredMonthStatusLabel(focusedMonth, new Date()));
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-kora-black">
      {/* 大背景：标志性"孤身行者 + 雪峰"实拍图（找不到图会回落到原渐变） */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <KoraPhoto
          slot="hero-peak"
          className="absolute inset-0"
          imgClassName="scale-105 opacity-75"
          overlay="none"
          priority
        />
      </motion.div>

      {/* 暖金光晕 + 网格 —— 叠在照片之上，保持原视觉语言 */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,8,0.72)_0%,rgba(14,10,8,0.34)_28%,rgba(14,10,8,0.42)_58%,rgba(14,10,8,0.94)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(201,161,74,0.18),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(201,161,74,0.025)_1px,transparent_1px),linear-gradient(180deg,rgba(244,236,219,0.025)_1px,transparent_1px)] bg-[size:92px_92px] opacity-50" />

      {/* 山的第一次显影：把 hero-peak 放在"开始一圈"的视觉落点。 */}
      <motion.div
        initial={{ opacity: 0, y: 34, scale: 1.04 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="absolute inset-x-0 bottom-0 h-[42vh]"
      >
        <HeroPeakReveal />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 0.7, y: 0 }}
        transition={{ duration: 1.2, delay: 0.18, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34vh] mix-blend-screen"
      >
        <MountainSilhouette />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="pointer-events-none absolute left-1/2 top-20 z-30 w-[150vw] -translate-x-1/2 md:top-[5.5rem]"
      >
        <PrayerFlagsCurtain />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.55 }}
        className="absolute bottom-[20vh] left-0 right-0 flex justify-center"
      >
        <PilgrimSilhouette />
      </motion.div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 pb-[18vh] pt-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="max-w-3xl"
        >
          <p className="text-kora-gold/60 font-display tracking-[0.4em] text-sm mb-4">
            廓拉 · སྐོར་བ་
          </p>
          <h1 className="flex items-end justify-center gap-4 font-serif text-kora-gold text-shadow-glow leading-none md:gap-6">
            <span className="text-7xl md:text-9xl">转山</span>
            <span className="mb-2 border-l border-kora-gold/30 pl-4 text-left font-display text-xl leading-relaxed tracking-[0.16em] text-kora-gold/72 md:mb-4 md:text-3xl">
              廓拉
            </span>
          </h1>
          <p className="mt-8 text-kora-cream/80 font-serif max-w-xl text-lg md:text-xl leading-relaxed">
            围绕神圣之物而行，不只是一条物理路线，也是一种精神修行。
          </p>
          <a
            href="#saga-dawa"
            className="group mt-10 inline-flex items-center gap-3 rounded-full border border-kora-gold/35 bg-kora-black/55 px-5 py-2.5 text-[11px] tracking-[0.24em] text-kora-cream/72 backdrop-blur-sm transition hover:border-kora-gold hover:text-kora-gold md:px-7 md:py-3 md:text-sm lg:text-base"
          >
            <span className="text-kora-gold/85">年度圣月节点</span>
            <span aria-hidden className="h-3 w-px bg-kora-gold/30" />
            <span className="tabular-nums text-kora-gold">{sagaStatus}</span>
            <span aria-hidden className="h-3 w-px bg-kora-gold/30" />
            <span className="text-kora-cream/55 group-hover:text-kora-gold">查看当前详情 →</span>
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 inset-x-0 z-10 flex flex-col items-center text-kora-gold/80">
        <span className="text-xs tracking-[0.3em] mb-2">向下，开始一圈</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl"
        >
          ↓
        </motion.span>
      </div>
    </section>
  );
}

function MountainSilhouette({ glow }: { glow?: MotionValue<number> }) {
  return (
    <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="w-full h-full">
      <defs>
        <linearGradient id="kora-mountain-near" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#C7D7E4" />
          <stop offset="45%" stopColor="#71879E" />
          <stop offset="100%" stopColor="#26364E" />
        </linearGradient>
        <linearGradient id="kora-mountain-far" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#AFC5D4" />
          <stop offset="44%" stopColor="#60778E" />
          <stop offset="100%" stopColor="#213248" />
        </linearGradient>
        <linearGradient id="kora-snow-shadow" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#F0F7FA" />
          <stop offset="100%" stopColor="#8FA2B4" />
        </linearGradient>
      </defs>
      {/* 远山 */}
      <motion.path
        d="M0,400 L160,260 L300,330 L460,200 L640,300 L820,180 L1000,290 L1180,210 L1300,300 L1440,250 L1440,600 L0,600 Z"
        fill="url(#kora-mountain-far)"
        opacity={0.74}
        stroke="#C5D2DA"
        strokeWidth="1.8"
        style={{ pathLength: glow ?? 1 }}
      />
      <path
        d="M0,404 L160,263 L300,332 L460,204 L640,303 L820,183 L1000,292 L1180,214 L1300,303 L1440,253"
        fill="none"
        stroke="#EEF5F8"
        strokeOpacity="0.24"
        strokeWidth="3.6"
      />
      {/* 近山 */}
      <motion.path
        d="M0,500 L120,380 L260,440 L420,300 L600,420 L780,330 L960,420 L1140,350 L1280,430 L1440,380 L1440,600 L0,600 Z"
        fill="url(#kora-mountain-near)"
        stroke="#D9E5EC"
        strokeWidth="2.2"
        style={{ pathLength: glow ?? 1 }}
      />
      <path
        d="M0,506 L120,385 L260,445 L420,304 L600,424 L780,334 L960,424 L1140,354 L1280,434 L1440,384"
        fill="none"
        stroke="#C9A14A"
        strokeOpacity="0.18"
        strokeWidth="2"
      />
      {/* 雪峰高光 */}
      <motion.path d="M420,300 L460,200 L500,300 Z" fill="url(#kora-snow-shadow)" style={{ opacity: glow ?? 0.62 }} />
      <motion.path d="M780,330 L820,180 L860,330 Z" fill="url(#kora-snow-shadow)" style={{ opacity: glow ?? 0.62 }} />
      <path d="M460,200 L500,300 L472,300 Z" fill="#4F6278" opacity="0.22" />
      <path d="M820,180 L860,330 L832,330 Z" fill="#4F6278" opacity="0.24" />
      <motion.text
        x="720"
        y="560"
        textAnchor="middle"
        className="fill-kora-gold"
        style={{ fontSize: 18, letterSpacing: 8, opacity: glow ?? 0 }}
      >
        རི་བོ་མངོན་པ།
      </motion.text>
    </svg>
  );
}

function HeroPeakReveal() {
  return (
    <figure className="relative h-full w-full overflow-hidden border-t border-kora-gold/24">
      <KoraPhoto
        slot="hero-peak"
        className="absolute inset-0"
        imgClassName="scale-110 saturate-[0.82] contrast-[1.08]"
        overlay="none"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,8,0.18)_0%,rgba(14,10,8,0.34)_38%,rgba(14,10,8,0.88)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-kora-black to-transparent" />
    </figure>
  );
}

function PrayerFlagsCurtain() {
  // 五色经幡：蓝（天）白（云）红（火）绿（水）黄（地）
  const colors = ['#245D9A', '#E9E2D6', '#9E2C2C', '#2F8175', '#C0A35E'];
  const reduce = useReducedMotion();
  const rows = [0, 1];
  return (
    <div className="w-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.36)]">
      {rows.map((row) => (
        <motion.svg
          key={row}
          viewBox="0 0 2200 145"
          preserveAspectRatio="none"
          className={`block h-20 w-full md:h-24 ${row === 1 ? '-mt-10 translate-x-8 md:-mt-12 md:translate-x-11' : ''}`}
          aria-hidden="true"
          animate={reduce ? undefined : {
            x: row === 0 ? [0, 10, -6, 0] : [0, -8, 6, 0],
            y: row === 0 ? [0, -2, 2, 0] : [0, 2, -1, 0],
          }}
          transition={reduce ? undefined : {
            duration: row === 0 ? 9.5 : 11,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path
            d={`M-60 ${26 + row * 10} C 330 ${row === 0 ? 10 : 46}, 760 ${row === 0 ? 46 : 12}, 1120 ${28 + row * 8} S 1800 ${row === 0 ? 12 : 48}, 2260 ${25 + row * 8}`}
            fill="none"
            stroke="#1B1110"
            strokeOpacity="0.76"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d={`M-60 ${24 + row * 10} C 330 ${row === 0 ? 8 : 44}, 760 ${row === 0 ? 44 : 10}, 1120 ${26 + row * 8} S 1800 ${row === 0 ? 10 : 46}, 2260 ${23 + row * 8}`}
            fill="none"
            stroke="#C9A14A"
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {Array.from({ length: 47 }).map((_, i) => {
            const x = i * 49 - 44;
            const y = Number((26 + row * 9 + Math.sin((i + row * 2) * 0.72) * (row === 0 ? 9 : 7)).toFixed(3));
            const tall = row === 1 || i % 3 !== 0;
            const h = tall ? 70 : 56;
            const w = tall ? 30 : 27;
            const color = colors[(i + row * 2) % colors.length];
            return (
              <g
                key={`${row}-${i}`}
                transform={`translate(${x} ${y})`}
              >
                <motion.path
                  d={`M${-w / 2},0 C${-w / 2 + 2},${h * 0.24} ${-w / 2 - 2},${h * 0.58} ${-w / 2 + 2},${h - 7} Q0,${h + 2} ${w / 2 - 2},${h - 7} C${w / 2 + 2},${h * 0.58} ${w / 2 - 1},${h * 0.24} ${w / 2},0 Z`}
                  fill={color}
                  opacity={row === 0 ? 0.92 : 0.86}
                  animate={reduce ? undefined : {
                    rotate: [-2.5, 3.5, -1.5],
                    skewX: [-2, 4, -1],
                    x: [0, i % 2 === 0 ? 3 : -3, 0],
                    y: [0, -2 - row, 2, 0],
                  }}
                  transition={reduce ? undefined : {
                    duration: 3.2 + (i % 5) * 0.24 + row * 0.28,
                    repeat: Infinity,
                    delay: i * 0.055 + row * 0.22,
                    ease: 'easeInOut',
                  }}
                  style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
                />
                <path
                  d={`M${-w / 2 + 5},4 C${-w / 2 + 8},${h * 0.38} ${-w / 2 + 5},${h * 0.62} ${-w / 2 + 9},${h - 11}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.14"
                  strokeWidth="1.6"
                />
                <path
                  d={`M${w / 2 - 6},3 C${w / 2 - 2},${h * 0.36} ${w / 2 - 8},${h * 0.68} ${w / 2 - 4},${h - 11}`}
                  fill="none"
                  stroke="#0E0A08"
                  strokeOpacity="0.12"
                  strokeWidth="1.6"
                />
              </g>
            );
          })}
        </motion.svg>
      ))}
    </div>
  );
}

function PilgrimSilhouette() {
  return (
    <svg width="126" height="170" viewBox="0 0 126 170" className="drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]">
      {/* 朝圣者：保留清晰轮廓，恢复藏区色彩。 */}
      <rect x="94" y="47" width="3.4" height="112" rx="1.7" fill="#9B865C" opacity="0.9" />
      <circle cx="63" cy="22" r="10.5" fill="#211510" />
      <path d="M51 31 C56 37 69 37 75 31 L72 45 L54 45 Z" fill="#2A1712" />
      <rect x="39" y="43" width="27" height="43" rx="8" fill="#1F5D68" opacity="0.92" />
      <path d="M43 48 L62 48 L62 62 C54 57 48 58 43 65 Z" fill="#4A8B8E" opacity="0.56" />
      <path d="M48 42 C57 38 70 40 77 49 L85 91 C78 101 64 103 50 95 L43 52 Z" fill="#6D1612" />
      <path d="M58 42 C67 44 74 52 77 66 L82 90 C76 96 68 98 60 95 C65 78 64 60 58 42 Z" fill="#A8281D" opacity="0.74" />
      <path d="M46 55 C37 66 34 80 38 95" fill="none" stroke="#6D1612" strokeWidth="8" strokeLinecap="round" />
      <path d="M78 56 C88 70 91 84 92 101" fill="none" stroke="#6D1612" strokeWidth="7" strokeLinecap="round" />
      <path d="M48 58 L78 88" stroke="#C9A14A" strokeWidth="4.2" strokeLinecap="round" opacity="0.72" />
      <path d="M52 95 L48 139 L57 139 L63 101 Z" fill="#10243B" />
      <path d="M69 98 L76 139 L85 139 L80 96 Z" fill="#0D1E33" />
      <path d="M47 139 L42 160 L53 160 L57 139 Z" fill="#0A111D" />
      <path d="M77 139 L80 160 L91 160 L85 139 Z" fill="#0A111D" />
      <path d="M39 84 C46 94 58 100 72 99 C80 98 86 94 90 88 L85 116 L47 116 Z" fill="#1E2740" opacity="0.86" />
      <path d="M42 77 C50 83 62 85 75 81" fill="none" stroke="#92C3BF" strokeWidth="2" opacity="0.38" />
    </svg>
  );
}


/* ───────────────────────── 冈仁波齐 52 公里交互路线图 ───────────────────────── */

function Kailash52Map() {
  const stages = [
    {
      name: '塔尔钦', km: 0, altitude: '4,670 米', time: '第 0-1 天 · 适应与确认', stay: '镇上标间 ¥120-¥480 / 青旅床位 ¥60-¥120',
      retreat: '车辆最容易接应，任何不适都应在这里停下', culture: '经幡阵 / 龙达 / 出发祈愿', accident: '抵达当天硬走导致高反',
      accidentDetail: '常见误判是把兴奋当体力。当天睡眠、头痛、食欲比步数更重要。', emergency: '确认司机电话、氧气、同行者分组、返程窗口。',
    },
    {
      name: '哲日普寺', km: 22, altitude: '5,210 米', time: '第 1 天 · 6-8 小时', stay: '通铺床位约 ¥150-¥260 / 旺季更紧张',
      retreat: '可折返塔钦，越晚越难协调车辆', culture: '冈仁波齐北壁 / 酥油茶 / 夜间诵经', accident: '夜间失眠、头痛加重、保暖不足',
      accidentDetail: '这里是第一次过夜高点。睡不着不等于意志薄弱，而是身体在报警。', emergency: '头痛加重、反胃、步态不稳时，第二天不要冲卓玛拉。',
    },
    {
      name: '卓玛拉', km: 30, altitude: '5,630 米', time: '第 2 天 · 凌晨到黎明', stay: '不可住宿，停留越短越好',
      retreat: '山口前还能回撤；翻过后基本只能继续下撤', culture: '经幡 / 垭口祈愿 / 五体投地区', accident: '强行翻越、失温、迷路、判断力下降',
      accidentDetail: '报告里的求救焦虑，本质都集中在这里：电话可能打不通，身体和天气同时变坏。', emergency: '天气差、头痛恶心、动作变慢时，撤退优先级高于完成一圈。',
    },
    {
      name: '祖楚寺', km: 42, altitude: '4,790 米', time: '第 2 天 · 下午到傍晚', stay: '床位约 ¥120-¥220 / 条件简陋',
      retreat: '可等车辆或同行接应，但不要独自拉开距离', culture: '莲师洞 / 下撤复盘 / 补给恢复', accident: '下坡过快伤膝、失温、补给不足',
      accidentDetail: '很多风险发生在“最难的地方已经过去”之后，尤其是膝盖和体温。', emergency: '补水、保暖层、头灯继续外置，不要提前收包。',
    },
    {
      name: '塔尔钦', km: 52, altitude: '4,670 米', time: '第 3 天 · 闭环完成', stay: '回到镇上住宿，建议至少缓冲 1 晚',
      retreat: '闭环完成，但身体恢复还没完成', culture: '终点即起点 / 愿望带回日常', accident: '返程过急、忽略延迟不适',
      accidentDetail: '回到低一点的海拔不代表马上安全，疲劳和脱水会延迟出现。', emergency: '复盘身体信号，持续不适优先就医，不立刻赶长途。',
    },
  ];
  const [active, setActive] = useState(2);
  const userStoppedAuto = useRef(false);
  const stage = stages[active];
  const selectStage = (index: number) => {
    userStoppedAuto.current = true;
    setActive(index);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (userStoppedAuto.current) return;
      setActive((current) => (current + 1) % stages.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [stages.length]);

  return (
    <div className="mt-6 rounded-xl border border-kora-gold/20 bg-kora-dark/50 p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-5">
        <div>
          <p className="text-kora-gold/60 text-xs tracking-[0.3em]">གངས་རིན་པོ་ཆེ་ 52 སྤྱི་ལེ་ · ཐག་གཅོད་རིམ་པ།</p>
          <h4 className="mt-2 text-2xl font-serif text-kora-gold">冈仁波齐 52 公里交互路线图</h4>
          <p className="mt-2 text-sm text-kora-cream/55">站点会自动轮换；点击地图节点或下方站点后，自动轮换会停止。</p>
        </div>
        <a href="#prepack" className="text-sm text-kora-gold hover:underline">离线文件 + 完整撤退点 → ¥199 行前包</a>
      </div>
      <div className="overflow-x-auto pb-3 rounded-lg border border-kora-gold/12 bg-kora-blue/10">
        <svg viewBox="0 0 920 250" className="min-w-[820px] w-full h-64" aria-label="塔尔钦到卓玛拉再回塔尔钦的路线图">
          <defs>
            <linearGradient id="kailashRoute" x1="0" x2="1">
              <stop offset="0%" stopColor="#4A8B8E" stopOpacity="0.55" />
              <stop offset="48%" stopColor="#C9A14A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#A8281D" stopOpacity="0.58" />
            </linearGradient>
          </defs>
          <path d="M70 164 C178 78 274 55 382 112 C472 160 546 196 662 128 C746 78 816 88 852 154" fill="none" stroke="rgba(201,161,74,0.18)" strokeWidth="22" strokeLinecap="round" />
          <path d="M70 164 C178 78 274 55 382 112 C472 160 546 196 662 128 C746 78 816 88 852 154" fill="none" stroke="url(#kailashRoute)" strokeWidth="3" strokeDasharray="9 10" strokeLinecap="round" />
          <text x="452" y="28" textAnchor="middle" className="fill-kora-cream/45" style={{ fontSize: 12, letterSpacing: 2 }}>དར་ཆེན་ → དི་ར་པུག་ → སྒྲོལ་མ་ལ་ → ཟུ་ཏུལ་པུག་ → དར་ཆེན་</text>
          {stages.map((item, index) => {
            const coords = [[70,164],[272,72],[448,182],[658,126],[852,154]][index];
            const danger = index === 2;
            return (
              <g
                key={`${item.name}-${index}`}
                onClick={() => selectStage(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') selectStage(index);
                }}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
              >
                <circle cx={coords[0]} cy={coords[1]} r={active === index ? 17 : 11} fill={active === index ? (danger ? '#A8281D' : '#0e0a08') : '#0e0a08'} stroke={danger ? '#D97A3C' : '#C9A14A'} strokeWidth="2" />
                {active === index && <text x={coords[0]} y={coords[1] + 62} textAnchor="middle" className="fill-kora-gold" style={{ fontSize: 11, letterSpacing: 2 }}>བདམས་པ།</text>}
                {danger && <circle cx={coords[0]} cy={coords[1]} r="26" fill="none" stroke="rgba(217,122,60,0.35)" strokeDasharray="4 7" />}
                <text x={coords[0]} y={coords[1] - 25} textAnchor="middle" className="fill-kora-cream" style={{ fontSize: 13 }}>{item.name}</text>
                <text x={coords[0]} y={coords[1] + 37} textAnchor="middle" className="fill-kora-cream/60" style={{ fontSize: 11 }}>{item.km} 公里 · {item.altitude}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {stages.map((item, index) => (
          <button
            key={`${item.name}-button-${index}`}
            type="button"
            onClick={() => selectStage(index)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
              active === index
                ? 'border-kora-gold bg-kora-gold text-kora-black font-semibold'
                : 'border-kora-gold/25 text-kora-cream/62 hover:border-kora-gold/55 hover:text-kora-gold'
            }`}
          >
            {item.name}
            <span className="ml-2 text-xs opacity-70">{item.km} 公里</span>
          </button>
        ))}
      </div>
      <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-lg border border-kora-gold/16 bg-kora-black/38 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h5 className="text-2xl font-serif text-kora-cream">{stage.name} · {stage.altitude}</h5>
          <span className="text-xs tracking-[0.24em] text-kora-gold/65">{stage.time}</span>
        </div>
        <div className="mt-4 grid md:grid-cols-3 gap-3">
          <Stat label="住宿" value={stage.stay} />
          <Stat label="撤退" value={stage.retreat} />
          <Stat label="应急" value={stage.emergency} />
        </div>
      </motion.div>
      <div className="mt-5 rounded-lg border border-kora-red/35 bg-kora-red/10 p-4">
        <p className="text-kora-red/90 text-xs tracking-[0.28em] mb-2">རྒྱུན་མཐོང་ཉེན་ཁ།</p>
        <h5 className="text-xl font-serif text-kora-cream">{stage.accident}</h5>
        <p className="mt-2 text-sm leading-relaxed text-kora-cream/68">{stage.accidentDetail}</p>
      </div>
    </div>
  );
}

function FourFaithPanel() {
  const faiths = [
    { name: '藏传佛教', direction: '顺时针', symbol: '☸', line: '礼敬 / 净化' },
    { name: '苯教', direction: '逆时针', symbol: '↺', line: '另一套秩序' },
    { name: '印度教', direction: '顺时针', symbol: '△', line: '世界轴心' },
    { name: '耆那教', direction: '礼敬', symbol: '◇', line: '出离 / 克制' },
  ];
  return (
    <div className="mt-6 rounded-lg border border-kora-gold/15 bg-kora-black/35 p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
        <div>
          <p className="text-kora-gold/60 text-xs tracking-[0.28em]">དད་པ་བཞི།</p>
          <h5 className="mt-1 text-xl font-serif text-kora-gold">四教共圣，不等于一种走法</h5>
        </div>
        <span className="text-xs text-kora-cream/45">方向、礼仪和解释权都要留给当地传统</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {faiths.map((faith) => (
          <article key={faith.name} className="rounded-md border border-kora-gold/10 bg-kora-dark/45 p-3 text-center">
            <span className="block text-3xl text-kora-gold/85">{faith.symbol}</span>
            <strong className="mt-2 block text-kora-cream font-serif">{faith.name}</strong>
            <span className="mt-1 block text-[10px] tracking-[0.22em] text-kora-gold/70">{faith.direction}</span>
            <p className="mt-2 text-xs leading-relaxed text-kora-cream/56">{faith.line}</p>
          </article>
        ))}
      </div>
    </div>
  );
}


type SacredMonthId = 'chotrul' | 'saga-dawa' | 'choekhor' | 'lhabab';

type SacredMonth = {
  id: SacredMonthId;
  sequence: string;
  shortName: string;
  title: string;
  subtitle: string;
  quote: string;
  year: string;
  window: string;
  tibetanMonth: string;
  start: string;
  end: string;
  image: string;
  imageAlt: string;
  overview: string;
  activities: { title: string; body: string }[];
  milestones: { date: string; name: string; note: string; peak?: boolean }[];
  peakLabel: string;
};

const SACRED_MONTHS: SacredMonth[] = [
  {
    id: 'chotrul',
    sequence: '01',
    shortName: '神变月',
    title: '神变月，万象更新的初岁转山',
    subtitle: '在信仰的起点，以第一圈廓拉唤醒神山与古老神话',
    quote:
      '神变月不仅是新年的伊始，更是神迹显现的殊胜之月。此刻的转山，不仅仅是身体的跋涉，更是一场穿梭于神话、庙宇建筑与古老仪轨之间的修行。在初春的微寒中，信徒用坚定的脚步环绕圣地，在建筑的阴影与光芒间，种下新一年的善因。',
    year: '2026',
    window: '2.18–3.18',
    tibetanMonth: '藏历正月',
    start: '2026-02-18T00:00:00+08:00',
    end: '2026-03-18T23:59:59+08:00',
    image: '/images/kora/origin-dharma-wheel.jpg',
    imageAlt: '寺院中僧人围绕转经筒顺时针而行',
    overview: '新年、祈愿、建筑朝拜',
    activities: [
      { title: '新年首圈廓拉', body: '在凛冽的清晨，身着盛装，沿着大昭寺的八廓街或布达拉宫的孜廓，完成新年的第一圈转山。' },
      { title: '朝拜核心建筑群', body: '深入寺院内部（囊廓），感受藏地建筑在空间布局上对佛教宇宙观的具象化表达，完成对神圣空间的丈量。' },
      { title: '供奉与祈愿仪轨', body: '参与规模宏大的祈愿大法会（默朗木），在古老的诵经声与酥油灯海中，体验跨越千年的传统仪轨。' },
      { title: '煨桑与换经幡', body: '在转山途中的垭口或寺院顶端，点燃桑烟，挂上簇新的五彩经幡，让风将祈愿传向远方。' },
    ],
    milestones: [
      { date: '2.18', name: '正月初一，洛萨新年', note: '神变月启幕，信徒以最虔诚的姿态，踏上新年的首圈转山之路。' },
      { date: '2.20', name: '正月初三，祈愿大法会', note: '拉萨核心寺庙建筑群内的法会正式开启，转经道上的脚步声与诵经声交织。' },
      { date: '3.4', name: '正月十五，神变节', note: '酥油花灯节。夜间的巨型酥油花雕塑在灯火中宛如神话降临，围绕寺庙外围的转山人流在今夜达到年度顶峰。', peak: true },
      { date: '3.18', name: '正月三十，圆满回向', note: '神变月结束，信徒将这一个月转山与朝拜的功德，回向给世间万物。' },
    ],
    peakLabel: '神变节 = 初岁圣月之峰',
  },
  {
    id: 'saga-dawa',
    sequence: '02',
    shortName: '萨嘎达瓦月',
    title: '萨嘎达瓦月，转山最重要的时间窗口',
    subtitle: '一场十万倍加持的廓拉（སྐོར་བ་）',
    quote:
      '转山本身是一种极具苦行色彩的身体实践与精神净化。信徒相信，围绕神山（如神山之王冈仁波齐）进行“廓拉”，可以洗清一生的罪孽。当这种强大的空间修行，遇上萨嘎达瓦月这一特殊的时间节点，转山所积累的福报和消除的业障便达到了全年的顶峰。',
    year: '2026',
    window: '5.17–6.15',
    tibetanMonth: '藏历四月',
    start: '2026-05-17T00:00:00+08:00',
    end: '2026-06-15T23:59:59+08:00',
    image: '/images/kora/saga-dawa-month.jpg',
    imageAlt: '萨嘎达瓦月期间，寺院中转经、供灯、布施与坛城沙画交织的仪式场景',
    overview: '转经、供灯、布施、坛城',
    activities: [
      { title: '转经', body: '沿寺院、八廓街与神山顺时针而行，让身体进入同一个节奏。' },
      { title: '布施', body: '备零钱、食物或用品，向路上的陌生人递出一份无条件的善意。' },
      { title: '供灯', body: '点起酥油灯，把愿望交给光，也提醒自己慢下来。' },
      { title: '坛城沙画', body: '细沙绘成宇宙，又在仪式后归于空性。' },
    ],
    milestones: [
      { date: '5.17', name: '圣月启幕', note: '藏历四月初一，沿转经道慢行，经筒声把一个月的序幕打开。' },
      { date: '5.24', name: '佛诞日', note: '藏历四月初八，转经、供灯、布施与放生会更为密集。' },
      { date: '5.25–27', name: '金刚舞与展佛', note: '楚布寺等寺院举行大型仪式，鼓声、法衣与唐卡构成节日高峰。' },
      { date: '5.31', name: '萨嘎达瓦节', note: '藏历四月十五，纪念佛陀诞生、成道与涅槃，八廓街与寺院人流最盛。', peak: true },
      { date: '6.15', name: '圆满回向', note: '藏历四月三十，完成最后一次转经与回向，把愿望带回日常。' },
    ],
    peakLabel: '萨嘎达瓦节 = 圣月之峰',
  },
  {
    id: 'choekhor',
    sequence: '03',
    shortName: '转法轮月',
    title: '转法轮月，雪线之上的盛夏廓拉',
    subtitle: '冰雪消融的黄金转山季，用脚步丈量藏地宇宙',
    quote:
      '为了纪念佛陀初转法轮，转法轮月成为了高海拔自然神山最活跃的时刻。季风带来绿意，冰雪逐渐消融，神话传说中隐秘的圣地向信徒敞开。在这条串联起自然伟力与神圣仪轨的转山道上，每一步都在与浩瀚的宇宙同频共振。',
    year: '2026',
    window: '7.15–8.13',
    tibetanMonth: '藏历六月',
    start: '2026-07-15T00:00:00+08:00',
    end: '2026-08-13T23:59:59+08:00',
    image: '/images/kora/hero-peak.jpg',
    imageAlt: '一名朝圣者站在雪脊边缘，远处是巨大的金字塔形雪峰',
    overview: '雪线、神山、夏日仪轨',
    activities: [
      { title: '高海拔林廓转山', body: '踏上冈仁波齐、阿尼玛卿等神山的外线（林廓），穿越海拔5000米以上的垭口，体验极限环境下的身心洗礼。' },
      { title: '朝圣神话遗迹', body: '在转山途中，探访传说中格萨尔王留下的马蹄印、米拉日巴尊者的修行洞等隐秘的神话与信仰遗迹。' },
      { title: '煨桑与献供仪轨', body: '在转山道的制高点或圣湖畔，进行庄重的煨桑仪式，向山神与护法献上最纯粹的供养。' },
      { title: '夏日林卡与展佛', body: '在转山之余，于神山周边搭帐篷游林卡，或在山谷巨大的展佛台上瞻仰数十米高的巨幅唐卡，感受仪轨的盛大。' },
    ],
    milestones: [
      { date: '7.15', name: '六月初一，盛夏启幕', note: '冰雪退却，高海拔神山的黄金转山季全面开启，朝圣者开始大规模向山脚汇聚。' },
      { date: '7.18', name: '六月初四，转法轮节', note: '纪念佛陀在鹿野苑初次宣讲四圣谛。这一天在神山转经的功德成倍增长，是夏季转山道上最神圣的日子。', peak: true },
      { date: '7.29', name: '六月十五，满月高潮', note: '在月圆之夜，转山道上的信徒数量达到巅峰，白色的月光照亮连绵的雪峰与朝圣者彻夜不息的脚步。' },
      { date: '8.13', name: '六月三十，圆满回向', note: '转法轮月落下帷幕，完成洗礼的转山者带着信仰的回向陆续返程。' },
    ],
    peakLabel: '转法轮节 = 盛夏圣月之峰',
  },
  {
    id: 'lhabab',
    sequence: '04',
    shortName: '天降月',
    title: '天降月，大雪封山前的最后朝圣',
    subtitle: '诸佛重返人间之际，完成年度轮回的终极转山',
    quote:
      '相传佛陀于此月重返人间，为大地带来无上的加持。随着秋风渐起，这也是大雪封锁高海拔山口前，信众完成本年度外线转山夙愿的最后时间窗口。这不仅是一场与凛冬赛跑的修行，更是对神山、对一年来信仰历程的庄严致敬。',
    year: '2026',
    window: '10.13–11.11',
    tibetanMonth: '藏历九月',
    start: '2026-10-13T00:00:00+08:00',
    end: '2026-11-11T23:59:59+08:00',
    image: '/images/kora/alpenglow-peaks.jpg',
    imageAlt: '暮光中被染成金色的连绵雪山',
    overview: '封山前、燃灯、谢山',
    activities: [
      { title: '封山前的冲刺转山', body: '赶在卓玛拉等高海拔山口被大雪完全覆盖前，克服严寒，完成本年度的最后一次艰难转山。' },
      { title: '寺庙建筑的年度维护', body: '参与布达拉宫等各地寺院的秋季粉刷。信众自发携带红土、白灰和冰糖，在劳动中完成极具仪式感的建筑朝拜。' },
      { title: '燃灯迎佛仪轨', body: '在天降节当天，于转山途中的寺院或民居屋顶、窗台，点亮无数酥油灯，以光明指引佛陀降临，照亮整个夜空。' },
      { title: '谢山与布施', body: '在完成最后一次转山后，向神山虔诚致谢，并将秋季丰收的果实布施给沿途的苦修者与寺院。' },
    ],
    milestones: [
      { date: '10.13', name: '九月初一，秋末启幕', note: '天气转冷，各地寺庙建筑进入年度粉刷季，转山者开始抓紧最后的大规模入山窗口。' },
      { date: '10.27', name: '九月十五，满月夜', note: '封山前最后一波转山高峰，许多信众选择在满月之夜跨越危险的垭口，在雪线上留下年度最后的足迹。' },
      { date: '11.3', name: '九月二十二，天降节', note: '神仙下凡节。夜晚千灯万盏，庙宇建筑在酥油灯火中展现出极致的神圣感，也是转山沿途最温暖、最具神话色彩的一夜。', peak: true },
      { date: '11.11', name: '九月三十，圆满回向', note: '天降月结束，高海拔转山路线陆续进入大雪封山期，全年的外线转山活动圆满收束，等待来年春天的复苏。' },
    ],
    peakLabel: '天降节 = 年度外线收束之峰',
  },
];

function getSacredMonthRange(month: SacredMonth) {
  return {
    start: new Date(month.start).getTime(),
    end: new Date(month.end).getTime(),
  };
}

function getCurrentSacredMonth(now: Date) {
  const nowTime = now.getTime();
  const active = SACRED_MONTHS.find((month) => {
    const { start, end } = getSacredMonthRange(month);
    return nowTime >= start && nowTime <= end;
  });
  if (active) return active;

  return SACRED_MONTHS.find((month) => nowTime < getSacredMonthRange(month).start) ?? SACRED_MONTHS[SACRED_MONTHS.length - 1];
}

function getSacredMonthStatusLabel(month: SacredMonth, now: Date) {
  const nowTime = now.getTime();
  const { start, end } = getSacredMonthRange(month);
  const dayMs = 1000 * 60 * 60 * 24;

  if (nowTime < start) {
    return `${month.shortName} · 还有 ${Math.ceil((start - nowTime) / dayMs)} 天`;
  }

  if (nowTime <= end) {
    return `${month.shortName}进行中 · 剩 ${Math.ceil((end - nowTime) / dayMs)} 天`;
  }

  return `${month.shortName}已圆满`;
}

const SACRED_MONTH_WISHLIST_KEY = 'kora-sacred-month-wishlist';

function buildGoogleCalendarUrl(month: SacredMonth) {
  const peak = month.milestones.find((item) => item.peak) ?? month.milestones[0];
  const [m, d] = peak.date.split('–')[0].split('.').map((part) => parseInt(part, 10));
  const startDate = new Date(Date.UTC(Number(month.year), (m || 1) - 1, d || 1));
  const endDate = new Date(startDate.getTime() + 24 * 60 * 60 * 1000);
  const stamp = (date: Date) =>
    `${date.getUTCFullYear()}${String(date.getUTCMonth() + 1).padStart(2, '0')}${String(date.getUTCDate()).padStart(2, '0')}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${peak.name} · ${month.shortName}转山高峰`,
    dates: `${stamp(startDate)}/${stamp(endDate)}`,
    details: `${peak.note}\n\n圣月窗口：${month.window}（${month.tibetanMonth}）\n${month.peakLabel}`,
    location: '藏地 · 神山转山道',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function SagaDawaMonthAnchor() {
  const [expandedId, setExpandedId] = useState<SacredMonthId | null>(null);
  const [currentId, setCurrentId] = useState<SacredMonthId | null>(null);
  const [statusLabel, setStatusLabel] = useState('正在定位当下节点');
  const [wishlist, setWishlist] = useState<SacredMonthId[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const now = new Date();
    const current = getCurrentSacredMonth(now);
    setCurrentId(current.id);
    setStatusLabel(getSacredMonthStatusLabel(current, now));
    try {
      const raw = window.localStorage.getItem(SACRED_MONTH_WISHLIST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
    } catch {
      /* localStorage 不可用时静默降级 */
    }
  }, []);

  const toggleExpand = (id: SacredMonthId) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const toggleWishlist = (month: SacredMonth) => {
    const isAdding = !wishlist.includes(month.id);
    setWishlist((prev) => {
      const next = isAdding ? [...prev, month.id] : prev.filter((id) => id !== month.id);
      try {
        window.localStorage.setItem(SACRED_MONTH_WISHLIST_KEY, JSON.stringify(next));
      } catch {
        /* 忽略写入失败 */
      }
      return next;
    });
    if (isAdding) {
      window.open(buildGoogleCalendarUrl(month), '_blank', 'noopener,noreferrer');
    }
  };

  const selected = expandedId ? SACRED_MONTHS.find((month) => month.id === expandedId) ?? null : null;

  return (
    <section id="saga-dawa" className="relative scroll-mt-24 overflow-hidden border-y border-kora-gold/12 bg-gradient-to-b from-kora-black via-kora-dark to-kora-black px-6 py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(201,161,74,0.04)_1px,transparent_1px),linear-gradient(180deg,rgba(244,236,219,0.025)_1px,transparent_1px)] bg-[size:92px_92px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.34em] text-kora-gold/82">ལོ་གཅིག་ · 一年四个圣月节点</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-kora-gold md:text-5xl">在藏地的时间坐标中，四大圣月构成了完整的转山周期。</h2>
            <p className="mt-5 text-base leading-loose text-kora-cream/70">
              神变、萨嘎达瓦、转法轮与天降，精准刻画出一条从初岁发心到凛冬回向的年度朝圣轨迹。
            </p>
          </div>
          <div className="rounded-full border border-kora-gold/30 bg-kora-gold/8 px-5 py-4 text-left">
            <span className="text-[10px] tracking-[0.28em] text-kora-gold/85">ད་ལྟ་ · 当前定位</span>
            <p className="mt-2 font-serif text-xl text-kora-cream">{statusLabel}</p>
          </div>
        </div>

        <p className="mt-8 text-xs tracking-[0.16em] text-kora-cream/45">点击任一圣月展开详情 · 「加入愿望清单」会同时把当月高峰日加进你的日历</p>

        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {SACRED_MONTHS.map((month) => {
            const active = month.id === expandedId;
            const saved = wishlist.includes(month.id);
            const isCurrent = month.id === currentId;
            return (
              <div
                key={month.id}
                className={`group flex h-full flex-col rounded-lg border p-4 transition ${
                  active
                    ? 'border-kora-gold/65 bg-kora-gold/12 shadow-[0_18px_48px_rgba(201,161,74,0.12)]'
                    : 'border-kora-gold/16 bg-kora-black/36 hover:border-kora-gold/45 hover:bg-kora-gold/8'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(month.id)}
                  aria-expanded={active}
                  className="flex-1 text-left"
                >
                  <span className="flex flex-wrap items-center gap-1.5 text-[10px] tracking-[0.28em] text-kora-gold/60">
                    {month.sequence} · {month.tibetanMonth}
                    {isCurrent ? (
                      <span className="rounded-full bg-kora-gold/20 px-1.5 py-0.5 tracking-[0.12em] text-kora-gold/90">当下</span>
                    ) : null}
                  </span>
                  <strong className={`mt-2 block font-serif text-xl ${active ? 'text-kora-gold' : 'text-kora-cream'}`}>{month.shortName}</strong>
                  <span className="mt-1.5 block text-xs text-kora-cream/58">{month.window}</span>
                  <span className="mt-3 block text-xs leading-relaxed text-kora-cream/64">{month.overview}</span>
                </button>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-kora-gold/14 pt-3">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(month)}
                    aria-pressed={saved}
                    title={saved ? '已加入愿望清单，点击移除' : '加入愿望清单，并把高峰日加进日历'}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      saved
                        ? 'bg-kora-gold/20 text-kora-gold'
                        : 'border border-kora-gold/30 text-kora-cream/74 hover:border-kora-gold/60 hover:text-kora-gold'
                    }`}
                  >
                    <span aria-hidden>{saved ? '✓' : '♡'}</span>
                    {saved ? '已加入愿望清单' : '加入愿望清单'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleExpand(month.id)}
                    aria-expanded={active}
                    className="shrink-0 text-xs text-kora-gold/70 transition hover:text-kora-gold"
                  >
                    {active ? '收起 ▲' : '详情 ▾'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selected ? (
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="relative mx-auto mt-14 max-w-6xl"
        >
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <figure className="relative min-h-[420px] overflow-hidden rounded-lg border border-kora-gold/20 bg-kora-black shadow-[0_30px_90px_rgba(0,0,0,0.32)]">
            <img
              src={selected.image}
              alt={selected.imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,8,0.08)_0%,rgba(14,10,8,0.28)_42%,rgba(14,10,8,0.9)_100%)]" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-[10px] tracking-[0.34em] text-kora-gold/85">{selected.tibetanMonth}</p>
              <h3 className="mt-2 font-serif text-3xl text-kora-cream md:text-4xl">{selected.shortName}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-kora-cream/72">
                {selected.overview}
              </p>
            </figcaption>
          </figure>

          <div>
            <p className="text-xs tracking-[0.34em] text-kora-gold/82">རྟེན་ས་ · {selected.tibetanMonth}</p>
            <h3 className="mt-3 font-serif leading-tight text-kora-gold">
              <span className="block text-5xl md:text-7xl">{selected.title}</span>
              <span className="mt-3 block font-display text-base tracking-[0.16em] text-kora-gold/72 md:text-xl">
                {selected.subtitle}
              </span>
            </h3>
            <p className="mt-6 text-base leading-loose text-kora-cream/72">{selected.quote}</p>

            <div className="mt-7 grid grid-cols-3 gap-2">
              {[
                [selected.year, '年份'],
                [selected.window, '公历窗口'],
                [selected.tibetanMonth, '圣月'],
              ].map(([value, label]) => (
                <div key={value} className="border-y border-kora-gold/24 py-3 text-center">
                  <strong className="block font-serif text-xl text-kora-cream md:text-2xl">{value}</strong>
                  <span className="mt-1 block text-[10px] tracking-[0.24em] text-kora-cream/62">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.32em] text-kora-gold/82">ཆོ་ག་ · 四种具体做法</p>
              <h3 className="mt-2 font-serif text-2xl text-kora-cream md:text-3xl">把圣月落在手和脚上（主要活动）</h3>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {selected.activities.map((item, index) => (
              <article key={item.title} className="rounded-lg border border-kora-gold/18 bg-kora-black/34 p-5">
                <span className="text-[10px] tracking-[0.28em] text-kora-gold/55">0{index + 1}</span>
                <h4 className="mt-3 font-serif text-2xl text-kora-gold">{item.title}</h4>
                <p className="mt-4 text-sm leading-relaxed text-kora-cream/68">{item.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.32em] text-kora-gold/82">དུས་ཐིག་ · 关键节点</p>
              <h3 className="mt-2 font-serif text-2xl text-kora-cream md:text-3xl">{selected.tibetanMonth}，从启幕到回向（重要节点）</h3>
            </div>
            <span className="text-xs tracking-[0.18em] text-kora-cream/55">★ {selected.peakLabel}</span>
          </div>

          <div className="relative">
            <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-[14px] hidden h-px bg-gradient-to-r from-transparent via-kora-gold/35 to-transparent md:block" />
            <div className={`grid gap-3 ${selected.milestones.length === 5 ? 'md:grid-cols-5' : 'md:grid-cols-4'}`}>
              {selected.milestones.map((item) => (
                <article
                  key={`${selected.id}-${item.date}`}
                  className={`relative flex h-full flex-col overflow-hidden rounded-lg border p-5 transition ${
                    item.peak
                      ? 'border-kora-gold/55 bg-gradient-to-b from-kora-gold/14 to-kora-dark/60 shadow-[0_18px_40px_rgba(201,161,74,0.12)]'
                      : 'border-kora-gold/18 bg-kora-dark/48'
                  }`}
                >
                  <span aria-hidden className={`mb-3 inline-block h-1.5 w-1.5 rounded-full ${item.peak ? 'bg-kora-gold shadow-[0_0_12px_rgba(201,161,74,0.85)]' : 'bg-kora-gold/45'}`} />
                  <span className="text-[10px] tracking-[0.28em] text-kora-gold/82">{item.date}</span>
                  <h4 className={`mt-2 font-serif text-xl ${item.peak ? 'text-kora-gold' : 'text-kora-cream'}`}>
                    {item.peak && <span aria-hidden className="mr-1 text-kora-gold">★</span>}
                    {item.name}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-kora-cream/68">{item.note}</p>
                </article>
              ))}
            </div>
          </div>

          <p className="mt-10 text-center text-sm leading-loose text-kora-cream/55">
            一整月的节奏，是为了让脚步、呼吸和心，都回到同一个圆里。
            <span className="mt-2 block font-serif text-kora-gold/60 tracking-[0.18em]">
              ཟླ་བ་གཅིག་གི་རྟེན་འབྲེལ་ནི། གོམ་པ་དང་དབུགས། སེམས་གསུམ་སྐོར་གཅིག་ཏུ་ལོག་པའི་ཕྱིར་རོ།
            </span>
          </p>
        </div>
        </motion.div>
      ) : (
        <motion.p
          initial={reduce ? false : { opacity: 0.62, y: 4 }}
          animate={reduce ? undefined : { opacity: [0.62, 0.95, 0.62], y: [4, 0, 4] }}
          transition={reduce ? undefined : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="relative mx-auto mt-12 inline-flex w-full max-w-6xl items-center justify-center gap-2 text-center text-sm leading-loose text-kora-cream/62"
        >
          <motion.span
            aria-hidden
            animate={reduce ? undefined : { scale: [1, 1.35, 1], opacity: [0.55, 1, 0.55] }}
            transition={reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-kora-gold shadow-[0_0_14px_rgba(201,161,74,0.9)]"
          />
          <span>点击上方任一圣月，展开当月的转山详情与重要节点。</span>
          <motion.span
            aria-hidden
            animate={reduce ? undefined : { y: [-2, 3, -2] }}
            transition={reduce ? undefined : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-kora-gold/78"
          >
            ↑
          </motion.span>
        </motion.p>
      )}
    </section>
  );
}

/* ───────────────────────── Act 1 · 起源 ───────────────────────── */

const ORIGIN_IMAGES: Record<string, { src: string; alt: string; label: string }> = {
  axis: {
    src: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/origin-bon-axis.jpg',
    alt: '远古苯教视野中的神山、石堆和经幡',
    label: '苯教 · འཛམ་གླིང་གི་སྲོག་ཤིང་',
  },
  wheel: {
    src: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/origin-dharma-wheel.jpg',
    alt: '寺院中僧人围绕转经筒顺时针而行',
    label: '佛教 · གཡས་སྐོར་',
  },
  duel: {
    src: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/origin-milarepa-contest.jpg',
    alt: '米拉日巴与苯教法师传说中对峙于神山两侧',
    label: '米拉日巴 · རྩོད་པ་',
  },
  pilgrims: {
    src: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/origin-saga-dawa-pilgrims.jpg',
    alt: '萨嘎达瓦月清晨，朝圣者向冈仁波齐启程',
    label: '今天 · གནས་སྐོར་བ་',
  },
};

function Act1Origin() {
  const nodes = [
    {
      era: '远古 · 苯教',
      title: '神山是世界的轴',
      body: '在佛教传入之前，藏地的原始信仰苯教把山视为支撑天地的"宇宙轴"。绕山而行，是与天地秩序对齐的方式。苯教徒至今逆时针转山。',
      direction: '逆时针',
      visual: 'axis',
    },
    {
      era: '8 世纪 · 莲花生',
      title: '佛教进入，方向反转',
      body: '莲花生大师入藏后，藏传佛教将转山仪轨纳入修行体系，规定顺时针绕行——与法轮转动方向一致。同一座山，开始有两种走法。',
      direction: '顺时针',
      visual: 'wheel',
    },
    {
      era: '11 世纪 · 米拉日巴',
      title: '一场神山的争夺',
      body: '米拉日巴与苯教法师那若本琼在冈仁波齐斗法，最终胜出。冈仁波齐从此被佛教徒视为最高圣山——但苯教徒仍然在那里逆时针走着。',
      direction: '两种方向并存',
      visual: 'duel',
    },
    {
      era: '今天',
      title: '依然有人，走在路上',
      body: '萨嘎达瓦月（藏历四月），冈仁波齐脚下每天有数千人启程。一圈洗一生的业，十三圈可入主峰，一百零八圈即身成佛——藏人这样讲。',
      direction: '顺时针为主',
      visual: 'pilgrims',
    },
  ];

  return (
    <section id="origin" className="relative px-6 bg-gradient-kora pt-16 pb-20 md:pt-28 md:pb-24">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p
            className="mb-3 inline-flex flex-wrap items-center justify-center gap-2 text-[11px] tracking-[0.34em] md:text-xs md:tracking-[0.4em]"
            style={{ color: KORA_TONES.origin.hex }}
          >
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: KORA_TONES.origin.hex }}
            />
            སྐོར་བའི་རྒྱུ་མཚན་ · 转山之前
            <span className="text-kora-cream/40 normal-case tracking-normal">
              · {KORA_TONES.origin.name} · {KORA_TONES.origin.meaning}
            </span>
          </p>
          <h2 className="font-serif text-4xl text-kora-gold tibetan-ornament md:text-5xl">
            为什么转山？
          </h2>
          <p className="mt-3 font-display italic tracking-[0.2em] text-kora-cream/55">
            རི་བོ་དམ་པར་ཅིའི་ཕྱིར་སྐོར།
          </p>
          <span
            aria-hidden
            className="mx-auto mt-4 block h-px w-16 md:mt-5"
            style={{
              background: `linear-gradient(90deg, transparent, ${KORA_TONES.origin.hex}, transparent)`,
            }}
          />
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-kora-cream/72 md:mt-6 md:text-base">
            在回答“我适合转山吗”之后，真正的问题是：人为什么要绕一座山而行。
          </p>
        </motion.div>

        <div className="mt-16 md:mt-20">
          <ActHeader
            index="01"
            zh="起源"
            en="འབྱུང་ཁུངས།"
            sub="人为何要绕一座山而行"
            tone="origin"
            symbol="sky-ladder"
          />
        </div>

        <div className="relative mt-14 md:mt-16">
          {/* 中轴 */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-kora-gold/40 to-transparent" />
          <div className="space-y-20">
            {nodes.map((n, i) => (
              <OriginNode key={i} node={n} side={i % 2 === 0 ? 'left' : 'right'} />
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center text-kora-cream/55 font-display italic text-lg max-w-xl mx-auto md:mt-20"
        >
          <span className="block font-serif text-xl text-kora-cream/75">
            愿我如同虚空和大地，永远支持一切生命。
          </span>
          <span className="mt-4 block font-serif text-base leading-loose text-kora-cream/48">
            像大地与虚空一样，<br />
            愿我永远支持一切有情生命。
          </span>
        </motion.p>
      </div>
    </section>
  );
}

function OriginNode({
  node, side,
}: {
  node: { era: string; title: string; body: string; direction: string; visual: string };
  side: 'left' | 'right';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7 }}
      className={`relative grid md:grid-cols-2 gap-6 ${side === 'right' ? 'md:[direction:rtl]' : ''}`}
    >
      <div className={`pl-12 md:pl-0 ${side === 'left' ? 'md:pr-12 md:text-right' : 'md:pl-12'} [direction:ltr]`}>
        <p className="text-kora-gold/70 text-sm tracking-[0.25em] uppercase font-display">
          {node.era}
        </p>
        <h3 className="mt-2 text-2xl md:text-3xl font-serif text-kora-cream">
          {node.title}
        </h3>
        <p className="mt-4 text-kora-cream/70 leading-relaxed">{node.body}</p>
        <span className="inline-block mt-4 text-xs px-3 py-1 rounded-full border border-kora-gold/40 text-kora-gold/80">
          {node.direction}
        </span>
      </div>

      {/* 节点 */}
      <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 w-3 h-3 rounded-full bg-kora-gold ring-4 ring-kora-gold/15" />

      <div className="pl-12 md:pl-0 [direction:ltr]">
        <OriginIllustration kind={node.visual} />
      </div>
    </motion.div>
  );
}

function OriginIllustration({ kind }: { kind: string }) {
  const image = ORIGIN_IMAGES[kind] ?? ORIGIN_IMAGES.axis;

  return (
    <div className="relative h-64 overflow-hidden rounded-lg border border-kora-gold/22 bg-kora-dark">
      <img
        src={image.src}
        alt={image.alt}
        className="absolute inset-0 h-full w-full object-cover opacity-80"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,8,0.34)_0%,rgba(14,10,8,0.46)_50%,rgba(14,10,8,0.92)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(201,161,74,0.06)_1px,transparent_1px),linear-gradient(180deg,rgba(244,236,219,0.035)_1px,transparent_1px)] bg-[size:42px_42px] opacity-55" />
      <span className="absolute bottom-4 left-5 text-[10px] tracking-[0.28em] text-kora-gold/82">
        {image.label}
      </span>
    </div>
  );
}

/* ───────────────────────── Act 2 · 意义（X-ray 三层） ───────────────────────── */

function Act2Meaning() {
  const layers = [
    {
      key: 'body',
      label: '身体',
      labelEn: 'ལུས།',
      summary: '在缺氧中，每一步都是计算。',
      bullets: [
        '52 公里 / 海拔 5,630 米',
        '每分钟呼吸 25 次以上',
        '步速降到日常的一半',
        '体感温度可低至 -10°C',
      ],
      tint: 'from-kora-red/30 to-kora-black',
    },
    {
      key: 'culture',
      label: '文化',
      labelEn: 'རིག་གནས།',
      summary: '一万人走过同一条路，留下了同一种秩序。',
      bullets: [
        '顺时针 / 逆时针 = 佛 / 苯',
        '萨嘎达瓦月一圈抵一万圈',
        '玛尼堆只能加石头，不能取',
        '过山口要喊"嗦——拉嗦——"',
      ],
      tint: 'from-kora-gold/25 to-kora-black',
    },
    {
      key: 'spirit',
      label: '精神',
      labelEn: 'སེམས།',
      summary: '走完一圈，你是另一个人。',
      bullets: [
        '一圈消业，十三圈入峰',
        '不是征服，是臣服',
        '不是到达，是回归',
        '终点与起点重合，但人变了',
      ],
      tint: 'from-kora-turquoise/25 to-kora-black',
    },
  ];

  return (
    <section id="meaning" className="relative px-6 pt-20 pb-28 md:pt-24 md:pb-36">
      <div className="max-w-6xl mx-auto">
        <ActHeader index="02" zh="意义" en="དོན་སྙིང་།" sub="现在的你，是过去的你造就的。未来的你，是现在的你造就的。" tone="meaning" symbol="nyida" />

        <div className="mt-16 grid lg:grid-cols-[1fr_1.2fr] gap-10 items-center">
          {/* 左：闭环示意 */}
          <div className="relative aspect-square max-w-md mx-auto w-full">
            <div className="absolute inset-0 rounded-full bg-gradient-radial bg-gradient-to-br from-kora-turquoise/25 via-kora-gold/16 to-kora-black blur-2xl opacity-70" />
            <KoraRing layerKey="spirit" />
          </div>

          {/* 右：三层意义并置，不再点选切换 */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-kora-gold/20 bg-kora-gold/8 px-3 py-1 text-[10px] tracking-[0.24em] text-kora-gold/75">
              དོན་སྙིང་ · 三层并读
            </div>
            {layers.map((layer, index) => (
              <motion.article
                key={layer.key}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative overflow-hidden rounded-lg border border-kora-gold/16 bg-kora-dark/45 p-5 md:p-6"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${layer.tint} opacity-55`} />
                <div className="relative grid gap-4 md:grid-cols-[0.28fr_0.72fr] md:items-start">
                  <div>
                    <span className="text-[10px] tracking-[0.28em] text-kora-gold/55">0{index + 1}</span>
                    <h3 className="mt-2 font-serif text-2xl text-kora-gold">
                      {layer.label}
                      <span className="ml-2 font-display text-sm text-kora-cream/45">{layer.labelEn}</span>
                    </h3>
                  </div>
                  <div>
                    <p className="font-serif text-xl leading-snug text-kora-cream md:text-2xl">
                      {layer.summary}
                    </p>
                    <ul className="mt-4 grid gap-2 text-sm text-kora-cream/70 md:grid-cols-2">
                      {layer.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="text-kora-gold/78">◈</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
            <div className="rounded-lg border border-kora-gold/18 bg-kora-black/48 p-5 text-kora-cream/72">
              <p className="font-serif text-2xl leading-snug text-kora-cream">
                走完一圈，你是另一个人。
              </p>
              <p className="mt-3 leading-relaxed">
                身体知道边界，文化给出秩序，精神完成一次回归。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function KoraRing({ layerKey }: { layerKey: string }) {
  const annotations: Record<string, { angle: number; label: string }[]> = {
    body: [
      { angle: -90, label: '4,650m · 起点' },
      { angle: -10, label: '5,210m · 哲日普寺' },
      { angle: 70, label: '5,630m · 卓玛拉' },
      { angle: 170, label: '4,790m · 祖楚寺' },
    ],
    culture: [
      { angle: -90, label: '塔尔钦经幡阵' },
      { angle: 0, label: '玛尼堆' },
      { angle: 90, label: '风马旗 · 龙达' },
      { angle: 180, label: '诵六字真言' },
    ],
    spirit: [
      { angle: -90, label: '一圈 · 消业' },
      { angle: -22, label: '十三圈 · 入峰' },
      { angle: 90, label: '一百零八圈 · 即身成佛' },
      { angle: 200, label: '萨嘎达瓦 · 一万倍' },
    ],
  };
  const list = annotations[layerKey];

  return (
    <svg viewBox="-150 -150 300 300" className="w-full h-full">
      <defs>
        <radialGradient id="ringInner" r="0.5">
          <stop offset="0%" stopColor="rgba(201,161,74,0.15)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" r="60" fill="url(#ringInner)" />
      {/* 外环 */}
      <circle cx="0" cy="0" r="110" fill="none" stroke="rgba(201,161,74,0.25)" strokeDasharray="2 6" />
      <motion.circle
        cx="0" cy="0" r="110" fill="none"
        stroke="#C9A14A" strokeWidth="1.5" strokeLinecap="round"
        strokeDasharray={2 * Math.PI * 110}
        initial={{ strokeDashoffset: 2 * Math.PI * 110 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 2.5, ease: 'easeInOut' }}
      />
      {/* 中心 山 */}
      <path d="M -36 30 L -10 -20 L 6 5 L 22 -28 L 40 30 Z" fill="#1a120e" stroke="#C9A14A" strokeWidth="1" />
      <text x="0" y="56" textAnchor="middle" className="fill-kora-gold/80" style={{ fontSize: 9, letterSpacing: 2 }}>
        ⌒ རི་བོ་ ⌒
      </text>

      {/* 注释点 */}
      {list.map((a, i) => {
        const r = (a.angle * Math.PI) / 180;
        const px = 110 * Math.cos(r);
        const py = 110 * Math.sin(r);
        const lx = 132 * Math.cos(r);
        const ly = 132 * Math.sin(r);
        const anchor = Math.cos(r) < -0.2 ? 'end' : Math.cos(r) > 0.2 ? 'start' : 'middle';
        return (
          <g key={i}>
            <motion.circle
              cx={px} cy={py} r={3.5} fill="#C9A14A"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.15 }}
            />
            <motion.text
              x={lx} y={ly} textAnchor={anchor} dominantBaseline="middle"
              className="fill-kora-cream/80"
              style={{ fontSize: 9 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.15 }}
            >
              {a.label}
            </motion.text>
          </g>
        );
      })}
    </svg>
  );
}

/* ───────────────────────── Act 3 · 路线（4 条） ───────────────────────── */

type Route = {
  name: string;
  nameEn: string;
  oneLine: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  distance: string;
  duration: string;
  altitudeMax: string;
  season: string;
  highlights: string[];
  // 海拔曲线（0-100 标准化）
  profile: number[];
  startEnd: [string, string];
};

const ROUTES: Route[] = [
  {
    name: '冈仁波齐',
    nameEn: 'གངས་རིན་པོ་ཆེ་',
    oneLine: '朝圣者的"第一圈"。世界中心，四教共圣。',
    difficulty: 3,
    distance: '52 公里',
    duration: '3 天',
    altitudeMax: '5,630 米',
    season: '5–10 月',
    highlights: ['塔尔钦起点', '哲日普寺', '卓玛拉垭口', '祖楚寺'],
    profile: [40, 45, 55, 65, 78, 92, 100, 88, 70, 55, 48, 42],
    startEnd: ['塔尔钦', '塔尔钦'],
  },
  {
    name: '卡瓦格博 · 梅里外转',
    nameEn: 'ཁ་བ་དཀར་པོའི་ཕྱི་སྐོར་',
    oneLine: '最艰苦、最隐秘。藏区八大神山之首。',
    difficulty: 5,
    distance: '约 240 公里',
    duration: '7–10 天',
    altitudeMax: '4,815 米（说拉垭口）',
    season: '9–11 月',
    highlights: ['永宗垭口', '说拉垭口', '梅里水', '阿丙村'],
    profile: [30, 50, 75, 90, 60, 40, 65, 88, 55, 35, 42, 30],
    startEnd: ['德钦 / 飞来寺', '阿丙村'],
  },
  {
    name: '阿尼玛卿',
    nameEn: 'ཨ་མྱེས་རྨ་ཆེན་',
    oneLine: '果洛藏族的神山，黄河源头的守护者。',
    difficulty: 4,
    distance: '约 180 公里',
    duration: '7–9 天',
    altitudeMax: '4,800 米',
    season: '6–9 月',
    highlights: ['雪山乡', '哈龙冰川', '加桑庙', '黄河第一弯'],
    profile: [50, 60, 72, 85, 92, 78, 65, 80, 70, 55, 50, 48],
    startEnd: ['玛沁 / 雪山乡', '同点回环'],
  },
  {
    name: '八廓街 · 拉萨内转',
    nameEn: 'བར་སྐོར་',
    oneLine: '零门槛的市井版转经，城市里的廓拉。',
    difficulty: 1,
    distance: '约 1 公里',
    duration: '15–30 分钟',
    altitudeMax: '3,650 米',
    season: '全年',
    highlights: ['大昭寺金顶', '玛吉阿米', '甜茶馆', '转经筒长廊'],
    profile: [50, 52, 51, 53, 50, 52, 51, 50, 52, 51, 50, 50],
    startEnd: ['大昭寺前', '大昭寺前'],
  },
];

function Act3Routes() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="routes" className="relative py-32 md:py-44 px-6 bg-gradient-kora overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <p className="text-xs tracking-[0.4em] text-kora-gold/62">བདེ་འཇགས་ · 出发之前</p>
          <h2 className="mt-3 font-serif text-[34px] text-kora-gold tibetan-ornament">
            如何安全的去转山？
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-kora-cream/68">
            先理解线路、海拔、撤退点和身体信号，再把朝圣交给脚步。
          </p>
        </div>
        <ActHeader index="03" zh="路线" en="ལམ་ཐིག་" sub="" tone="routes" symbol="lungta" />

        <div className="mt-12 space-y-4">
          {ROUTES.map((r, i) => (
            <RouteCard
              key={r.name}
              route={r}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function RouteCard({
  route, open, onToggle,
}: { route: Route; open: boolean; onToggle: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      className="border border-kora-gold/20 rounded-xl bg-kora-black/50 overflow-hidden hover:border-kora-gold/50 transition-colors"
    >
      <button
        onClick={onToggle}
        className="w-full text-left p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div className="flex-1">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h3 className="text-2xl md:text-3xl font-serif text-kora-gold">{route.name}</h3>
            <span className="font-display italic text-kora-cream/50">{route.nameEn}</span>
          </div>
          <p className="mt-2 text-kora-cream/70">{route.oneLine}</p>
        </div>
        <div className="flex items-center gap-5 shrink-0">
          <Difficulty level={route.difficulty} />
          <span className="text-sm text-kora-cream/60">{route.duration}</span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            className="text-kora-gold text-lg"
          >
            ⌄
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-8 grid md:grid-cols-[1.4fr_1fr] gap-8">
              <div>
                <AltitudeProfile data={route.profile} startEnd={route.startEnd} />
                {route.name === '冈仁波齐' && <Kailash52Map />}
              </div>
              <div className="grid grid-cols-2 gap-4 self-center">
                <Stat label="距离" value={route.distance} />
                <Stat label="时长" value={route.duration} />
                <Stat label="最高" value={route.altitudeMax} />
                <Stat label="季节" value={route.season} />
                <div className="col-span-2 mt-2">
                  <p className="text-kora-cream/50 text-xs tracking-[0.2em] mb-2">沿途</p>
                  <div className="flex flex-wrap gap-2">
                    {route.highlights.map((h) => (
                      <span key={h} className="text-xs px-2.5 py-1 rounded-full border border-kora-gold/25 text-kora-cream/75">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Difficulty({ level }: { level: number }) {
  return (
    <span className="text-kora-gold/90 text-sm tracking-[0.15em]" aria-label={`难度 ${level} / 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < level ? 'opacity-100' : 'opacity-20'}>★</span>
      ))}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-kora-cream/50 text-xs tracking-[0.2em] mb-1">{label}</p>
      <p className="text-kora-cream font-serif text-base">{value}</p>
    </div>
  );
}

function AltitudeProfile({ data, startEnd }: { data: number[]; startEnd: [string, string] }) {
  const W = 480, H = 160;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = Math.max(1, max - min);
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * W;
      const y = H - 12 - ((v - min) / range) * (H - 30);
      return `${x},${y}`;
    })
    .join(' ');
  const area = `0,${H} ${pts} ${W},${H}`;

  return (
    <div className="bg-kora-dark/50 rounded-lg p-4 border border-kora-gold/15">
      <div className="flex justify-between items-baseline mb-2">
        <p className="text-kora-cream/50 text-xs tracking-[0.2em]">海拔剖面 · མཐོ་ཚད་</p>
        <p className="text-kora-cream/40 text-xs">{startEnd[0]} → {startEnd[1]}</p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-40">
        <defs>
          <linearGradient id="alt" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#C9A14A" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#C9A14A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.polygon
          points={area}
          fill="url(#alt)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        <motion.polyline
          points={pts}
          fill="none" stroke="#C9A14A" strokeWidth="1.5" strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
        {/* 最高点标记 */}
        {data.map((v, i) => {
          if (v !== max) return null;
          const x = (i / (data.length - 1)) * W;
          const y = H - 12 - ((v - min) / range) * (H - 30);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill="#A8281D" />
              <text x={x} y={y - 8} textAnchor="middle" style={{ fontSize: 10 }} className="fill-kora-cream/80">
                ▲ 最高点
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ExperienceBridge() {
  const checkpoints = ['塔尔钦', '哲日普寺', '卓玛拉', '祖楚寺', '塔尔钦'];

  return (
    <section className="relative px-6 py-24 md:py-32 bg-gradient-to-b from-kora-dark via-kora-black to-[#1a0e08] overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(201,161,74,0.05)_1px,transparent_1px),linear-gradient(180deg,rgba(244,236,219,0.035)_1px,transparent_1px)] bg-[size:88px_88px]" />
      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-center">
        <div>
          <p className="text-kora-gold/60 text-xs tracking-[0.4em] mb-4">ཕྱོགས་ཁྲ་ནས་ལུས་སུ།</p>
          <h2 className="text-4xl md:text-5xl font-serif text-kora-gold leading-tight">
            刚才看的是路线。下面开始把它放进身体里。
          </h2>
          <p className="mt-5 text-kora-cream/68 leading-relaxed">
            52 公里地图告诉你哪里能撤、哪里最危险；体感层告诉你，为什么人在 5,000 米上会变慢、变冷、变谨慎。
          </p>
        </div>
        <div className="rounded-2xl border border-kora-gold/20 bg-kora-black/45 p-5 md:p-7">
          <div className="flex items-center justify-between text-[10px] tracking-[0.3em] text-kora-cream/42 mb-5">
            <span>52 公里</span>
            <span>མཐོ་ཚད་ / དབུགས་ / རྒྱང་ཐག་</span>
          </div>
          <div className="relative h-20">
            <div className="absolute left-0 right-0 top-1/2 h-px bg-kora-gold/24" />
            <div className="absolute left-0 right-0 top-1/2 flex justify-between -translate-y-1/2">
              {checkpoints.map((item, index) => (
                <div key={`${item}-${index}`} className="flex flex-col items-center gap-3">
                  <span className={`h-3 w-3 rounded-full border ${index === 2 ? 'border-kora-yellow bg-kora-red' : 'border-kora-gold bg-kora-black'}`} />
                  <span className="text-xs text-kora-cream/58">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-kora-cream/62">
            进入下一段时，顶部数字不是装饰：海拔、距离和呼吸会跟滚动一起变化，成为路线图的第二种读法。
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Act 4 · 经历（POV 步行） ─────────────────────────
   外层 800vh，内层 sticky 视口。每帧推进一个时间点。
*/

type Frame = {
  hour: string;
  altitude: number;       // m
  km: number;             // 累计公里
  breath: number;         // 次/分
  caption: string;
  detail: string;
  // 视觉态：天色、雪量、风速
  sky: string;
  snow: number;           // 0-1
};

const FRAMES: Frame[] = [
  {
    hour: '第 1 天 · 上午',
    altitude: 4650, km: 0, breath: 18,
    caption: '塔尔钦出发，第一阵风把头发吹乱。',
    detail: '经幡阵在公路尽头，五色像撕碎的彩纸。藏地朝圣者起步前，要先撒一把龙达。',
    sky: 'linear-gradient(180deg, #2a160e 0%, #6D1612 60%, #C9A14A 100%)',
    snow: 0,
  },
  {
    hour: '第 1 天 · 中午',
    altitude: 4850, km: 12, breath: 22,
    caption: '河谷打开，远处出现冈仁波齐的金字塔尖。',
    detail: '止热寺在前方的高坡上。藏人此时已经开始诵六字真言，节奏跟脚步合拍。',
    sky: 'linear-gradient(180deg, #2c1a0e 0%, #6D1612 50%, #1E3A6B 100%)',
    snow: 0,
  },
  {
    hour: '第 1 天 · 黄昏',
    altitude: 5210, km: 22, breath: 25,
    caption: '哲日普寺。今晚 5,210 米。',
    detail: '寺院里有酥油茶。睡袋钻进去要花十分钟暖热——身体已经开始抗议。',
    sky: 'linear-gradient(180deg, #1a0c0a 0%, #2a0e10 50%, #6D1612 100%)',
    snow: 0.1,
  },
  {
    hour: '第 2 天 · 凌晨 4 点',
    altitude: 5210, km: 22, breath: 28,
    caption: '出发冲卓玛拉。星空压在头顶。',
    detail: '头灯的光只有三米。手指冻僵到拉不上拉链。藏人在你前方，黑影在动。',
    sky: 'linear-gradient(180deg, #000 0%, #0a0814 50%, #1E3A6B 100%)',
    snow: 0.3,
  },
  {
    hour: '第 2 天 · 黎明',
    altitude: 5630, km: 30, breath: 32,
    caption: '5,630 米 · 卓玛拉垭口。',
    detail: '风把人推向后退。挂上一面新经幡，喊一声"嗦——拉嗦——"。这是整条线的最高点，也是最难的点。',
    sky: 'linear-gradient(180deg, #1a1820 0%, #4A8B8E 50%, #F4ECDB 100%)',
    snow: 0.7,
  },
  {
    hour: '第 2 天 · 下午',
    altitude: 4790, km: 42, breath: 22,
    caption: '下到祖楚寺，膝盖在哭。',
    detail: '下山比上山更折磨。但你已经过了最高点，呼吸开始重新够用。',
    sky: 'linear-gradient(180deg, #2a160e 0%, #6D1612 60%, #D97A3C 100%)',
    snow: 0.2,
  },
  {
    hour: '第 3 天',
    altitude: 4650, km: 52, breath: 18,
    caption: '回到塔尔钦。一圈结束。',
    detail: '终点和起点是同一片经幡。但你看它的方式，已经不一样了。',
    sky: 'linear-gradient(180deg, #1a0e08 0%, #6D1612 40%, #C9A14A 100%)',
    snow: 0,
  },
];

function Act4Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [idx, setIdx] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(FRAMES.length - 1, Math.floor(v * FRAMES.length));
    if (next !== idx) setIdx(next);
  });

  const frame = FRAMES[idx];

  // 动画值
  const altMV = useTransform(scrollYProgress, (v) => {
    const p = v * (FRAMES.length - 1);
    const i = Math.min(FRAMES.length - 2, Math.floor(p));
    const t = p - i;
    return Math.round(FRAMES[i].altitude + (FRAMES[i + 1].altitude - FRAMES[i].altitude) * t);
  });
  const kmMV = useTransform(scrollYProgress, (v) => {
    const p = v * (FRAMES.length - 1);
    const i = Math.min(FRAMES.length - 2, Math.floor(p));
    const t = p - i;
    return FRAMES[i].km + (FRAMES[i + 1].km - FRAMES[i].km) * t;
  });
  const breathMV = useTransform(scrollYProgress, (v) => {
    const p = v * (FRAMES.length - 1);
    const i = Math.min(FRAMES.length - 2, Math.floor(p));
    const t = p - i;
    return Math.round(FRAMES[i].breath + (FRAMES[i + 1].breath - FRAMES[i].breath) * t);
  });

  return (
    <section id="experience" ref={ref} className="relative" style={{ height: `${FRAMES.length * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-kora-gold/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-kora-gold/25 to-transparent" />
        {/* 天色 */}
        <motion.div
          key={`sky-${idx}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
          style={{ background: frame.sky }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(201,161,74,0.035)_1px,transparent_1px),linear-gradient(180deg,rgba(244,236,219,0.035)_1px,transparent_1px)] bg-[size:96px_96px] opacity-70" />
        <div className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
          <div className="rounded-full border border-kora-gold/22 bg-kora-black/22 px-3 py-6 text-center backdrop-blur-sm">
            <p className="[writing-mode:vertical-rl] text-[10px] tracking-[0.32em] text-kora-gold/72">
              ལམ་གཅིག་ · ལུས་ཀྱིས་མྱོང་།
            </p>
          </div>
        </div>
        <div className="absolute right-6 top-1/2 z-10 hidden w-28 -translate-y-1/2 lg:block">
          <div className="space-y-3">
            {['塔钦', '哲日普', '卓玛拉', '祖楚', '回环'].map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${Math.abs(i - Math.round((idx / Math.max(1, FRAMES.length - 1)) * 4)) <= 0 ? 'bg-kora-gold' : 'bg-kora-gold/24'}`} />
                <span className="text-[10px] text-kora-cream/45">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 山影（视差） */}
        <ParallaxMountains progress={scrollYProgress} />

        {/* 雪 */}
        {frame.snow > 0 && <SnowLayer intensity={frame.snow} />}

        {/* 顶部 HUD */}
        <div className="absolute top-20 left-0 right-0 z-10 px-8 text-kora-cream/80 font-display text-sm tracking-[0.25em]">
          <div className="mx-auto mb-6 max-w-3xl text-center">
            <p className="text-[10px] tracking-[0.4em] text-kora-gold/65">ལམ་གྱི་མྱོང་བ་ · ROUTE EXPERIENCE</p>
            <h2 className="mt-2 font-serif text-2xl text-kora-cream md:text-4xl">
              冈仁波齐 52 公里体感路线
            </h2>
          </div>
          <div className="flex justify-between">
            <div>
              <p className="text-kora-gold/60 text-[10px] mb-1">མཐོ་ཚད་</p>
              <MotionNumber mv={altMV} suffix=" 米" />
            </div>
            <div className="text-center">
              <p className="text-kora-gold/60 text-[10px] mb-1">རྒྱང་ཐག་</p>
              <MotionNumber mv={kmMV} suffix=" 公里" decimal />
            </div>
            <div className="text-right">
              <p className="text-kora-gold/60 text-[10px] mb-1">དབུགས་ / 分</p>
              <MotionNumber mv={breathMV} />
            </div>
          </div>
        </div>

        {/* 章节标题 */}
        <div className="absolute top-56 left-1/2 -translate-x-1/2 text-center pointer-events-none">
          <p className="text-kora-gold/70 text-xs tracking-[0.4em]">ལེའུ་ · 04</p>
          <p className="text-kora-cream/60 text-sm mt-1 font-serif">经历 · 你将走过的 52 公里</p>
          <p className="mt-2 hidden md:block text-[11px] tracking-[0.24em] text-kora-cream/38">
            路线图的体感层 · 从数据进入身体
          </p>
        </div>

        {/* 朝圣者剪影 — 移动端往左推一点，避免和字幕区重叠 */}
        <div className="absolute bottom-[40vh] md:bottom-[30vh] left-[18%] md:left-1/2 md:-translate-x-1/2">
          <motion.div
            key={`p-${idx}`}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="scale-75 md:scale-100"
          >
            <PilgrimSilhouette />
          </motion.div>
        </div>

        {/* 字幕 */}
        <div className="absolute bottom-[6vh] md:bottom-[10vh] left-0 right-0 px-6">
          <div className="max-w-2xl mx-auto text-center rounded-2xl border border-kora-gold/12 bg-kora-black/20 px-5 py-5 backdrop-blur-[2px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-kora-gold/80 font-display text-xs tracking-[0.4em] mb-3">
                  {frame.hour}
                </p>
                <p className="text-2xl md:text-3xl font-serif text-kora-cream leading-snug mb-4">
                  {frame.caption}
                </p>
                <p className="text-kora-cream/65 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
                  {frame.detail}
                </p>
                {(idx === 2 || idx === 4) && (
                  <a
                    href="#prepack"
                    className="mt-5 inline-flex rounded-full border border-kora-gold/45 bg-kora-black/45 px-4 py-2 text-xs tracking-[0.16em] text-kora-gold hover:bg-kora-gold hover:text-kora-black transition"
                  >
                    {idx === 4 ? '卓玛拉撤退点与应急流程 → 行前包' : '今晚 5210m 如何睡得更稳 → 行前包'}
                  </a>
                )}
              </motion.div>
            </AnimatePresence>

            {/* 帧进度点 */}
            <div className="mt-8 flex justify-center gap-2">
              {FRAMES.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all ${
                    i === idx ? 'w-8 bg-kora-gold' : 'w-1.5 bg-kora-gold/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MotionNumber({
  mv, suffix = '', decimal,
}: { mv: MotionValue<number>; suffix?: string; decimal?: boolean }) {
  const [v, setV] = useState<number>(0);
  useMotionValueEvent(mv, 'change', (x) => setV(x));
  const display = decimal ? v.toFixed(1) : Math.round(v);
  return (
    <span className="text-2xl md:text-3xl font-serif text-kora-cream tabular-nums">
      {display}{suffix}
    </span>
  );
}

function ParallaxMountains({ progress }: { progress: MotionValue<number> }) {
  const x1 = useTransform(progress, [0, 1], ['0%', '-15%']);
  const x2 = useTransform(progress, [0, 1], ['0%', '-30%']);
  const photoX = useTransform(progress, [0, 1], ['0%', '-8%']);
  return (
    <>
      {/* 最远景：行者背影实拍（无图回落空，不影响山影叠层） */}
      <motion.div
        style={{ x: photoX }}
        className="absolute inset-0 opacity-45"
      >
        <KoraPhoto slot="experience-trek" className="absolute inset-0" overlay="auto" />
      </motion.div>
      <motion.div style={{ x: x1 }} className="absolute inset-x-0 bottom-0 h-[55vh] opacity-70">
        <MountainSilhouette />
      </motion.div>
      <motion.div style={{ x: x2 }} className="absolute inset-x-0 bottom-0 h-[40vh]">
        <MountainSilhouette />
      </motion.div>
    </>
  );
}

function SnowLayer({ intensity }: { intensity: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const flakes = Array.from({ length: Math.round(40 * intensity) });
  return (
    <div className="absolute inset-0 pointer-events-none">
      {flakes.map((_, i) => {
        const left = (i * 37) % 100;
        const dur = 4 + (i % 5);
        const delay = (i % 7) * 0.3;
        return (
          <motion.span
            key={i}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: '110vh', opacity: [0, 0.8, 0] }}
            transition={{ duration: dur, delay, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 w-1 h-1 rounded-full bg-kora-cream/80"
            style={{ left: `${left}%` }}
          />
        );
      })}
    </div>
  );
}

function ExperienceExitBridge() {
  return (
    <section className="relative px-6 py-20 md:py-28 bg-gradient-to-b from-[#1a0e08] via-kora-black to-kora-dark">
      <div className="max-w-5xl mx-auto rounded-2xl border border-kora-gold/18 bg-kora-black/42 p-7 md:p-9 text-center">
        <p className="text-kora-gold/60 text-xs tracking-[0.4em] mb-4">ལུས་ནས་ཆོ་ག་རུ།</p>
        <h2 className="text-3xl md:text-4xl font-serif text-kora-gold">
          你刚才是用脚走。下一段，是有人用整个身体走。
        </h2>
        <p className="mt-5 max-w-2xl mx-auto text-kora-cream/66 leading-relaxed">
          体感层讲普通旅行者的 3 天节奏；磕长头讲另一种时间尺度。两段都在回答同一件事：转山不是速度，而是如何把身体交给路。
        </p>
      </div>
    </section>
  );
}


function AnchorRecommendations() {
  const anchors = [
    {
      title: '影像', en: 'གློག་བརྙན་', symbol: '◉', href: '/themes/films',
      lead: '进藏前先看什么',
      desc: '《冈仁波齐》导读、神山纪录片、死亡教育与朝圣影像。',
      cta: '打开片单',
    },
    {
      title: '信仰', en: 'དད་པ་', symbol: '☸', href: '/themes/faith',
      lead: '看懂转经与礼仪',
      desc: '为什么顺时针、如何进入寺院、怎样拍摄朝圣者。',
      cta: '理解礼仪',
    },
    {
      title: '路线', en: 'ལམ་ཐིག་', symbol: '⤿', href: '/themes/routes',
      lead: '从拉萨到阿里',
      desc: '时间、预算、车辆、边境证和缓冲日的组合方式。',
      cta: '比较路线',
    },
    {
      title: '圣地', en: 'གནས་ཆེན་', symbol: '⛰', href: '/themes/sacred',
      lead: '神山圣湖不止一处',
      desc: '冈仁波齐、玛旁雍措、八廓街和梅里雪山的进入方式。',
      cta: '看圣地',
    },
    {
      title: '符号', en: 'རྟགས་', symbol: '◈', href: '/themes/symbols',
      lead: '经幡、法轮、八宝',
      desc: '把路上看见的颜色、图案和动作重新读懂。',
      cta: '读符号',
    },
    {
      title: '风光', en: 'ཡུལ་ལྗོངས་', symbol: '☁', href: '/themes/landscape',
      lead: '星空与雪山窗口',
      desc: '什么时候看星月夜、雪线、湖泊和日照金山。',
      cta: '看风光',
    },
  ];

  return (
    <section className="relative px-6 py-24 md:py-32 bg-gradient-to-b from-kora-dark via-kora-black to-kora-dark overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(201,161,74,0.04)_1px,transparent_1px),linear-gradient(180deg,rgba(244,236,219,0.03)_1px,transparent_1px)] bg-[size:90px_90px]" />
      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div>
            <p className="text-kora-gold/60 text-xs tracking-[0.38em]">རྟེན་ས་རྗེས་མ།</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-serif text-kora-gold">转山之外，还可以继续看这些锚点</h2>
            <p className="mt-4 max-w-2xl text-kora-cream/62 leading-relaxed">
              如果你已经知道“能不能去”，下一步就是补齐理解：影像、信仰、路线、圣地、符号与风光。
            </p>
          </div>
          <Link href="/" className="shrink-0 rounded-full border border-kora-gold/35 px-4 py-2 text-sm text-kora-gold hover:bg-kora-gold hover:text-kora-black transition">
            回到文化曼陀罗
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {anchors.map((anchor, index) => (
            <motion.div
              key={anchor.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: index * 0.04 }}
            >
              <Link href={anchor.href} className="group block h-full rounded-xl border border-kora-gold/16 bg-kora-black/42 p-5 hover:border-kora-gold/55 hover:bg-kora-gold/8 transition">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-4xl text-kora-gold/82">{anchor.symbol}</span>
                    <h3 className="mt-4 text-2xl font-serif text-kora-cream">{anchor.title}</h3>
                    <p className="font-display italic text-kora-cream/42 tracking-[0.18em] text-sm">{anchor.en}</p>
                  </div>
                  <span className="rounded-full border border-kora-gold/20 px-3 py-1 text-[10px] tracking-[0.2em] text-kora-gold/70 group-hover:bg-kora-gold group-hover:text-kora-black transition">
                    {anchor.cta}
                  </span>
                </div>
                <p className="mt-5 text-kora-gold/75 font-serif text-lg">{anchor.lead}</p>
                <p className="mt-2 text-sm leading-relaxed text-kora-cream/62">{anchor.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ThemeStudies() {
  return (
    <section className="relative px-6 py-24 md:py-32 bg-kora-black overflow-hidden" aria-labelledby="studies-title">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(201,161,74,0.08),transparent_28%),linear-gradient(270deg,rgba(74,139,142,0.08),transparent_36%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-kora-gold/20" />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-kora-gold/60 text-xs tracking-[0.38em]">བརྗོད་གཞིའི་ཁང་མིག་</p>
          <h2 id="studies-title" className="mt-4 text-4xl md:text-5xl font-serif text-kora-gold">
            当前仅开放，其余九个专题开发中
          </h2>
          <div className="mt-5 space-y-3 text-kora-cream/62 leading-relaxed">
            <p>
              黑色的大地是我用身体量过来的，白色的云彩是我用手指数过来的，陡峭的山崖我像爬梯子一样攀上，平坦的草原我像读书一样掀过。
            </p>
            <p className="font-display italic tracking-[0.08em] text-kora-cream/45">
              ས་གཞི་ནག་པོ་ལུས་ཀྱིས་ཚད་པ། སྤྲིན་པ་དཀར་པོ་མཛུབ་མོས་བགྲངས་པ། གཡང་གཟར་སྐས་ལ་འཛེགས་པ་བཞིན། རྩྭ་ཐང་ཡངས་པོ་དཔེ་ཆ་ཀློག་པ་བཞིན།
            </p>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {themeStudyRooms.map((theme, index) => (
            <motion.article
              id={theme.anchor}
              key={theme.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ delay: index * 0.035 }}
            >
              <Link
                href={theme.href}
                className="group block h-full rounded-lg border border-kora-gold/16 bg-kora-dark/46 p-5 hover:border-kora-gold/55 hover:bg-kora-gold/10 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-4xl text-kora-gold/82 leading-none">{theme.mark}</span>
                  <span className="rounded-full border border-kora-gold/18 px-3 py-1 text-[10px] tracking-[0.22em] text-kora-gold/65 group-hover:bg-kora-gold group-hover:text-kora-black transition">
                    {theme.order}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-serif text-kora-cream">{theme.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-kora-cream/62">{theme.description}</p>
                <p className="mt-5 text-xs tracking-[0.18em] text-kora-gold/55">{theme.symbol}</p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FilmCuration() {
  const [openTitle, setOpenTitle] = useState(filmPicks[0]?.title ?? '');

  useEffect(() => {
    if (openTitle && filmPicks.some((film) => film.title === openTitle)) return;
    setOpenTitle(filmPicks[0]?.title ?? '');
  }, [openTitle]);

  return (
    <section
      id="films"
      className="relative min-h-screen px-6 py-24 md:py-36 bg-[#030303] overflow-hidden"
      aria-labelledby="films-title"
    >
      <div className="relative max-w-[1720px] mx-auto grid lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-center min-h-[calc(100vh-12rem)]">
        <div className="relative rounded-lg border border-kora-cream/12 bg-kora-black overflow-hidden shadow-2xl shadow-black/60">
          <img
            src="/assets/film-mountain.svg"
            alt=""
            className="block w-full aspect-[1.58/1] object-cover"
          />
          <div className="absolute right-8 bottom-8 flex h-16 w-16 items-center justify-center rounded-full border border-kora-gold/55 bg-kora-black/58 text-kora-gold text-3xl shadow-lg shadow-black/40">
            ▶
          </div>
        </div>

        <div>
          <p className="font-display italic text-kora-gold text-base md:text-lg">གློག་བརྙན་འདེམས་སྒྲིག</p>
          <h2 id="films-title" className="mt-5 text-5xl md:text-7xl font-serif text-kora-cream leading-tight">
            影像片单，是另一种行前地图。
          </h2>
          <div className="mt-10 space-y-4">
            {filmPicks.map((film) => {
              const isOpen = film.title === openTitle;
              return (
                <motion.article
                  layout
                  key={film.title}
                  className="rounded-lg border border-kora-cream/14 bg-kora-cream/[0.055] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenTitle(isOpen ? '' : film.title)}
                    className="w-full p-5 md:p-6 text-left grid grid-cols-[8rem_1fr_auto] items-center gap-4"
                  >
                    <span className="text-kora-gold text-sm font-semibold">{film.category}</span>
                    <strong className="font-serif text-xl md:text-2xl text-kora-cream">{film.title}</strong>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-kora-cream/80 shrink-0">⌄</motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 md:px-[calc(8rem+1.5rem)] pb-6">
                          <p className="text-kora-cream/76 leading-relaxed text-base md:text-lg">{film.guide}</p>
                          <p className="mt-3 text-sm leading-relaxed text-kora-cream/42">{film.watchFor}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Act 5 · 归来 + CTA ───────────────────────── */

function Act5Return() {
  const reduce = useReducedMotion();
  const cautions = [
    { tag: '出发前', text: '到藏区先休整 2–3 天，不要下飞机就上山。' },
    { tag: '路上', text: '高反不要硬扛——身体是边界，不是敌人。' },
    { tag: '山口', text: '撒龙达，喊"嗦——拉嗦——"，别越过经幡阵中央。' },
    { tag: '玛尼堆', text: '只能加石头，不能取走任何一块。' },
    { tag: '寺院', text: '脱帽，不指佛像，绕殿一律顺时针。' },
    { tag: '相机', text: '拍朝圣者前，先看他们的眼睛。' },
  ];

  return (
    <section id="return" className="relative py-32 md:py-44 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-kora-black via-kora-dark to-kora-black" />
        <motion.div
          animate={reduce ? undefined : { rotate: 360 }}
          transition={reduce ? undefined : { duration: 240, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vh] h-[120vh] border border-kora-gold/10 rounded-full"
        />
      </div>

      <div className="max-w-5xl mx-auto">
        <ActHeader index="05" zh="归来" en="ཕྱིར་ལོག་" sub="下山的人和上山的人不是同一个" tone="ret" symbol="yungdrung" />

        {/* 暮光雪山带 —— 21:9 横条幅，象征"日照金山"的归来时刻 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative mt-12 mx-auto w-full max-w-4xl rounded-xl overflow-hidden border border-kora-gold/15"
          style={{ aspectRatio: '21 / 9' }}
        >
          <KoraPhoto slot="alpenglow-peaks" className="h-full w-full" overlay="none" />
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-20 text-center max-w-3xl mx-auto"
        >
          {/* 万字纹 · 巨型水印 · 慢转 —— 永恒圆满、循环往复 */}
          {!reduce && (
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 220, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <YungdrungMark
                size={520}
                color="#F4ECDB"
                className="opacity-[0.07]"
              />
            </motion.div>
          )}

          <p className="relative text-3xl md:text-4xl font-serif text-kora-cream leading-snug">
            转山不是征服，是臣服；<br />
            不是到达，是回归。
          </p>
          <p className="relative mt-6 text-kora-cream/50 font-display italic">
            — གངས་རིན་པོ་ཆེའི་གནས་སྐོར་བ་
          </p>
          <p className="relative mt-3 text-[11px] tracking-[0.35em] text-kora-cream/30">
            གཡུང་དྲུང་ · 雍仲 · 永恒圆满
          </p>
        </motion.blockquote>

        {/* === offerings 主推 + 副推 === */}
        <div id="offerings" className="scroll-mt-24 mt-24">
          <div className="text-center mb-16">
            <p className="text-kora-gold/60 text-xs tracking-[0.4em] mb-3">མཆོད་རྫས་ · 廓拉的出口</p>
            <h2 className="text-4xl md:text-5xl font-serif text-kora-gold tibetan-ornament">
              你能从廓拉得到的
            </h2>
            <p className="mt-3 font-display italic text-kora-cream/55 tracking-[0.2em]">
              ང་ཚོས་འབྲེལ་མཐུད་བྱེད། བར་ཚོང་མི་བྱེད།
            </p>
            <p className="mt-4 text-kora-cream/65 max-w-xl mx-auto">
              廓拉是一个热爱藏文化的汉族人，笨拙地想要宣扬藏文化的载体。<br />
              把我自己真实体验过的领队，真实喜爱的藏区周边展示给大家。
            </p>
          </div>

          {/* 主推 1：领队 */}
          <CertifiedGuides />

          {/* 主推 2：信物 */}
          <div className="mt-24">
            <Artifacts />
          </div>

        </div>

        {/* 决策器再次入口 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-kora-cream/55 text-sm mb-3">还没做过测试？</p>
          <a
            href="#wizard"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-kora-gold/40 text-kora-gold hover:bg-kora-gold/10 transition text-sm"
          >
            🔵 我适合转山吗 · 30 秒测试
          </a>
        </motion.div>

        {/* 意见箱 */}
        <div className="mt-20">
          <SuggestionBox />
        </div>

        <p className="mt-20 text-center text-kora-cream/40 text-sm">
          廓拉一圈完成。从首页继续，下一座神山在等你。
          <br />
          <Link href="/" className="text-kora-gold hover:underline">← 返回首页</Link>
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── 通用：每幕标题 ───────────────────────── */

function ActHeader({
  index, zh, en, sub, tone, symbol,
}: {
  index: string;
  zh: string;
  en: string;
  sub: string;
  /** 章节调性 —— 唐卡佛眼对应色，会染眉头与分隔线 */
  tone?: KoraToneKey;
  /** 标题旁的吉祥符号 id（lib/auspicious-symbols.ts） */
  symbol?: string;
}) {
  const t = tone ? KORA_TONES[tone] : null;
  const symColor = t ? t.hex : '#C9A14A';
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <p
        className="text-xs tracking-[0.4em] mb-3 inline-flex items-center gap-2"
        style={t ? { color: t.hex } : undefined}
      >
        {t && (
          <span
            aria-hidden
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: t.hex }}
          />
        )}
        ACT · {index}
        {t && (
          <span className="text-kora-cream/35 normal-case tracking-normal">
            · {t.name} · {t.meaning}
          </span>
        )}
      </p>

      {/* 标题 + 前置符号
          有符号时：符号自身充当左侧装饰，撤掉 tibetan-ornament 的 ◈，避免重复
          无符号时：保留原有的 ◈ ◈ 装饰 */}
      <div className="flex items-center justify-center gap-3 md:gap-4">
        {symbol && (
          <motion.span
            aria-hidden
            initial={{ opacity: 0, x: -10, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="shrink-0"
            style={{ filter: `drop-shadow(0 4px 14px ${symColor}33)` }}
          >
            <SymbolMark id={symbol} size={56} color={symColor} />
          </motion.span>
        )}
        <h2
          className={`text-[34px] font-serif text-kora-gold ${symbol ? '' : 'tibetan-ornament'}`}
        >
          {zh}
        </h2>
      </div>

      <p className="mt-3 font-display italic text-kora-cream/55 tracking-[0.2em]">{en}</p>
      {t && (
        <span
          aria-hidden
          className="mt-5 mx-auto block h-px w-16"
          style={{
            background: `linear-gradient(90deg, transparent, ${t.hex}, transparent)`,
          }}
        />
      )}
      {sub && <p className="mt-5 text-kora-cream/70 max-w-xl mx-auto">{sub}</p>}
    </motion.div>
  );
}

/* ───────────────────────── 六字真言 · 横向滚动条 ─────────────────────────
   章节之间的呼吸。藏文 ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ་ 缓慢漂移。
*/

function MantraRibbon({ variant = 'normal' }: { variant?: 'normal' | 'dim' }) {
  const reduce = useReducedMotion();
  const mantra = 'ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ་';
  const piece = `${mantra}     ◈     སྤྱན་རས་གཟིགས་ཀྱི་སྙིང་པོ་     ◈     `;
  // 重复成长字符串保证无缝
  const text = piece.repeat(8);
  const dimRow = variant === 'dim' ? 'opacity-40' : 'opacity-60';

  return (
    <div
      className="relative overflow-hidden border-y border-kora-gold/15 bg-kora-black py-10 md:py-14"
      aria-hidden="true"
    >
      {/* 中段一行真言 —— 在两枚喜旋之间 */}
      <div className={`relative z-0 ${dimRow}`}>
        <motion.div
          className="whitespace-nowrap text-kora-gold/75 font-serif tracking-[0.3em] text-sm md:text-base"
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={reduce ? undefined : { duration: 90, repeat: Infinity, ease: 'linear' }}
        >
          {text}{text}
        </motion.div>
      </div>

      {/* 喜旋下方的小印 —— 释义 */}
      <p className="relative z-10 mt-3 text-center text-[11px] tracking-[0.4em] text-kora-cream/40">
        དགའ་འཁྱིལ་ · 喜旋 · 圆融、圆满、圆觉
      </p>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════════════
   v2 新增组件
   决策器 / 三档行前包 / 邮件 / 中阴 / FAQ / 萨嘎达瓦倒计时
   ═════════════════════════════════════════════════════════════════════ */

/* ───────────────────────── 决策器「我适合转山吗」 ───────────────────────── */

type Verdict = 'platinum' | 'green' | 'yellow' | 'orange' | 'red';

type WizardStep = {
  key: string;
  title: string;
  sub: string;
  type: 'radio' | 'multi';
  options: [string, string][];
};

// 选项一律按 A/B/C/D 顺序，分别对应 0 / 3 / 7 / 10 分。Q1 = A 或 Q4 = A 触发硬否决。
const WIZARD_QUESTIONS: WizardStep[] = [
  {
    key: 'health',
    title: '身体状况',
    sub: '高血压 / 心脏病 / 哮喘 / 严重贫血 / 在感冒，都属于高反高危。',
    type: 'radio',
    options: [
      ['A', '有基础病，或正感冒/发烧'],
      ['B', '亚健康，平时少运动'],
      ['C', '基本健康，体能一般'],
      ['D', '体能良好，无基础病'],
    ],
  },
  {
    key: 'altitude',
    title: '高海拔经历',
    sub: '冈仁波齐主体在 4500–5700 米。',
    type: 'radio',
    options: [
      ['A', '没去过高原，或上次严重高反'],
      ['B', '去过但需要吸氧'],
      ['C', '3000–4000 米能适应'],
      ['D', '4000+ 米多次，基本无高反'],
    ],
  },
  {
    key: 'fitness',
    title: '体能与徒步经验',
    sub: '全程约 54 公里、2–3 天。',
    type: 'radio',
    options: [
      ['A', '几乎不运动，或关节伤未愈'],
      ['B', '能走 5 公里以内平路'],
      ['C', '规律运动，10 公里徒步轻松'],
      ['D', '负重 15 公里 +、登过 3000 米'],
    ],
  },
  {
    key: 'age',
    title: '年龄与恢复力',
    sub: '高反恢复速度与年龄、生理状态强相关。',
    type: 'radio',
    options: [
      ['A', '60+ 少运动，或孕期/术后半年内'],
      ['B', '50–60 岁，恢复较慢'],
      ['C', '25–50 岁，恢复正常'],
      ['D', '18–35 岁，巅峰期'],
    ],
  },
  {
    key: 'mindset',
    title: '心态与底线',
    sub: '不下撤是转山事故的主要诱因之一。',
    type: 'radio',
    options: [
      ['A', '"冒险求刺激"，或易恐慌'],
      ['B', '一般，遇事易动摇'],
      ['C', '较稳，不适会想下撤'],
      ['D', '安全第一，能果断下撤'],
    ],
  },
  {
    key: 'gear',
    title: '装备准备',
    sub: '夜间气温常低于 -10°C。',
    type: 'radio',
    options: [
      ['A', '只有普通运动鞋 + 普通外套'],
      ['B', '部分装备，不齐全'],
      ['C', '基本齐全，但睡袋温标存疑'],
      ['D', '全套专业（含 -10°C 睡袋）'],
    ],
  },
  {
    key: 'acclimate',
    title: '高原适应计划',
    sub: '直飞 + 次日出发是事故高发组合。',
    type: 'radio',
    options: [
      ['A', '到拉萨次日就出发'],
      ['B', '拉萨适应 1–2 天'],
      ['C', '拉萨/日喀则适应 3–4 天'],
      ['D', '提前 1 周以上 + 中海拔活动'],
    ],
  },
  {
    key: 'team',
    title: '行程与团队',
    sub: '独行 + 无预案，是最危险的组合。',
    type: 'radio',
    options: [
      ['A', '独行，没有明确计划'],
      ['B', '同伴全是新手，行程较赶'],
      ['C', '有经验同伴，2–3 天，有预案'],
      ['D', '资深向导 + 卫星电话 + 保险'],
    ],
  },
  {
    key: 'awareness',
    title: '风险认知',
    sub: '"别人能行我也能行"是侥幸，不是判断。',
    type: 'radio',
    options: [
      ['A', '"有腿就行"，不了解高反'],
      ['B', '知道有难度，但低估风险'],
      ['C', '了解挑战，做好吃苦准备'],
      ['D', '路线/天气/补给已研究'],
    ],
  },
  {
    key: 'response',
    title: '突发不适的态度',
    sub: '高反不可逆，硬扛会致死。',
    type: 'radio',
    options: [
      ['A', '"来都来了"，硬扛到底'],
      ['B', '会犹豫，怕留遗憾'],
      ['C', '不适会下撤，可能需提醒'],
      ['D', '严重症状立刻下撤'],
    ],
  },
];

const SCORES: Record<string, number> = { A: 0, B: 3, C: 7, D: 10 };

const REASONS_LOW: Record<string, Record<string, string>> = {
  health:    { A: '有基础病或上呼吸道感染', B: '体能基础偏弱' },
  altitude:  { A: '高原经验空白或有严重高反史', B: '此前高反需要吸氧' },
  fitness:   { A: '几乎不运动 / 关节伤未愈', B: '体能储备不够支撑 54 公里' },
  age:       { A: '60+/孕期/术后半年内', B: '体能下降，恢复较慢' },
  mindset:   { A: '心理底线不足，有冒险心态', B: '面对困难易动摇' },
  gear:      { A: '装备远低于高原标准', B: '装备不齐，温标存疑' },
  acclimate: { A: '直飞次日就出发，无适应期', B: '高原适应时间不足' },
  team:      { A: '独行 + 无明确预案', B: '团队全是新手，行程过紧' },
  awareness: { A: '对高反/极端气候缺乏认知', B: '低估转山风险' },
  response:  { A: '不愿下撤，硬扛到底', B: '下撤态度犹豫' },
};

type Answers = Record<string, string | string[] | undefined>;

function classifyAnswers(a: Answers): {
  verdict: Verdict;
  label: string;
  headline: string;
  reasons: string[];
  suggest: string[];
} {
  // 累计分（A=0 / B=3 / C=7 / D=10），同时记录低分项作为"我们看到的"
  let score = 0;
  const reasons: string[] = [];
  for (const q of WIZARD_QUESTIONS) {
    const v = (a[q.key] as string) || '';
    score += SCORES[v] ?? 0;
    if (v === 'A' || v === 'B') {
      const r = REASONS_LOW[q.key]?.[v];
      if (r) reasons.push(r);
    }
  }

  // 硬否决：基础病/感冒（Q1=A）或孕期/术后/60+少运动（Q4=A） → 强制 red
  const hardVeto = a.health === 'A' || a.age === 'A';
  // 安全底线：不愿下撤（Q10=A） → 至少压到 orange
  const noRetreat = a.response === 'A';

  let verdict: Verdict;
  if (hardVeto) verdict = 'red';
  else if (score <= 25) verdict = 'red';
  else if (score <= 45) verdict = 'orange';
  else if (score <= 65) verdict = 'yellow';
  else if (score <= 85) verdict = 'green';
  else verdict = 'platinum';
  if (noRetreat && (verdict === 'green' || verdict === 'platinum' || verdict === 'yellow')) {
    verdict = 'orange';
  }

  const reasonShort = reasons.slice(0, 4);

  if (verdict === 'red') {
    return {
      verdict,
      label: '🔴 强烈不建议本次出发',
      headline: hardVeto
        ? '存在硬否决项（基础病 / 感冒 / 孕期 / 术后），高海拔会显著放大风险。'
        : '准备远未到位，转山对你是不可控的风险。',
      reasons: reasonShort.length ? reasonShort : ['多项关键准备严重不足'],
      suggest: [
        '本季不出发，先咨询专科医生',
        '替代：5 部纪录片片单（免费）建立认知',
        '订阅廓拉信件，等准备好再来',
      ],
    };
  }
  if (verdict === 'orange') {
    return {
      verdict,
      label: '🟠 不建议，需大幅准备',
      headline: noRetreat
        ? '态度上不愿下撤，是高反致死的最大单一变量。'
        : '存在多个明显短板，按当前状态出发风险偏高。',
      reasons: reasonShort,
      suggest: [
        '提前 3–6 个月做有氧 + 力量训练',
        '先去 3000–4000 米地区拉练一次',
        '1v1 咨询（¥299）做完整适配性评估',
      ],
    };
  }
  if (verdict === 'yellow') {
    return {
      verdict,
      label: '🟡 谨慎考虑，跟团可行',
      headline: '具备基本条件，但还有需要补齐的方面。',
      reasons: reasonShort,
      suggest: [
        '提前 2–3 个月专项训练 + 1 周以上高原适应',
        '匹配廓拉认证领队（推荐 8–12 天行程）',
        '对照清单补齐睡袋、登山鞋、护膝',
      ],
    };
  }
  if (verdict === 'green') {
    return {
      verdict,
      label: '🟢 基本适合，做好准备即可',
      headline: '身体、经验、心态整体到位，转山是可完成的挑战。',
      reasons: reasonShort.length ? reasonShort : ['整体准备到位'],
      suggest: [
        '出发前一周减量训练，让身体回到峰值',
        '预留 3–4 天高原适应，不直飞阿里',
        '购买含高海拔救援的户外保险',
      ],
    };
  }
  // platinum
  return {
    verdict,
    label: '🌟 高度适合，仍需保持敬畏',
    headline: '各维度准备充分，转山对你是安全可控的挑战。',
    reasons: reasonShort.length ? reasonShort : ['整体准备充分'],
    suggest: [
      '出发前一周休息为主，恢复巅峰状态',
      '即便准备充分，仍要带好下撤预案',
      '可作为团队"定海神针"，留意同伴症状',
    ],
  };
}

function DecisionWizard() {
  const [step, setStep] = useState<number>(-1); // -1 intro
  const [answers, setAnswers] = useState<Answers>({});
  const wrapRef = useRef<HTMLDivElement>(null);

  const total = WIZARD_QUESTIONS.length;
  const onAnswer = (key: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setStep(-1);
    setAnswers({});
    wrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="wizard"
      ref={wrapRef}
      className="relative py-24 md:py-32 px-6"
      style={{ background: 'linear-gradient(180deg, #0e0a08 0%, #1a120e 50%, #0e0a08 100%)' }}
    >
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {step === -1 && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p
                className="text-xs tracking-[0.4em] mb-3 inline-flex items-center gap-2"
                style={{ color: KORA_TONES.wizard.hex }}
              >
                <span
                  aria-hidden
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: KORA_TONES.wizard.hex }}
                />
                འགྲོ་སྔོན་ · 出发前
                <span className="text-kora-cream/35 normal-case tracking-normal">
                  · {KORA_TONES.wizard.name} · {KORA_TONES.wizard.meaning}
                </span>
              </p>
              <h2 className="text-4xl md:text-5xl font-serif text-kora-gold tibetan-ornament">
                我适合转山吗？
              </h2>
              <p className="mt-3 font-display italic text-kora-cream/55 tracking-[0.2em]">
                སྐར་ཆ་ 30 རང་ཉིད་དཔྱད་པ།
              </p>
              <span
                aria-hidden
                className="mt-5 mx-auto block h-px w-16"
                style={{
                  background: `linear-gradient(90deg, transparent, ${KORA_TONES.wizard.hex}, transparent)`,
                }}
              />
              <p className="mt-6 text-kora-cream/75 max-w-xl mx-auto leading-relaxed">
                10 题 · 30 秒。<br />
                根据你的经验、健康、独行情况，告诉你这一次该去八廓街还是冈仁波齐，
                <br className="hidden md:block" />
                会不会有事，需要什么准备。
              </p>
              <button
                onClick={() => setStep(0)}
                className="mt-10 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-kora-gold text-kora-black font-semibold hover:bg-kora-gold/90 transition"
              >
                开始 30 秒测试 →
              </button>
              <p className="mt-5 text-kora-cream/40 text-xs">
                · 完全免费 · 不会留存任何信息 · 结果可保存为文件
              </p>
            </motion.div>
          )}

          {step >= 0 && step < total && (
            <motion.div
              key={`q-${step}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            >
              <WizardQuestionView
                step={step}
                total={total}
                question={WIZARD_QUESTIONS[step]}
                value={answers[WIZARD_QUESTIONS[step].key]}
                onAnswer={onAnswer}
                onNext={() => setStep(step + 1)}
                onPrev={() => setStep(Math.max(-1, step - 1))}
              />
            </motion.div>
          )}

          {step >= total && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <WizardResultView
                result={classifyAnswers(answers)}
                onRestart={reset}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function WizardQuestionView({
  step, total, question, value, onAnswer, onNext, onPrev,
}: {
  step: number;
  total: number;
  question: WizardStep;
  value: string | string[] | undefined;
  onAnswer: (key: string, value: string | string[]) => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const isMulti = question.type === 'multi';
  const arrVal = (value as string[]) || [];
  const canProceed = isMulti ? arrVal.length > 0 : !!value;

  const handlePick = (v: string) => {
    if (isMulti) {
      let next: string[];
      if (v === 'none') {
        next = arrVal.includes('none') ? [] : ['none'];
      } else {
        const without = arrVal.filter((x) => x !== 'none');
        next = without.includes(v) ? without.filter((x) => x !== v) : [...without, v];
      }
      onAnswer(question.key, next);
    } else {
      onAnswer(question.key, v);
      // Auto-advance for radio
      setTimeout(() => onNext(), 280);
    }
  };

  return (
    <div className="rounded-2xl border border-kora-gold/20 bg-kora-black/60 p-7 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <p className="text-kora-gold/60 text-xs tracking-[0.3em]">
          དྲི་བ་ {step + 1} / {total}
        </p>
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all ${
                i < step ? 'w-3 bg-kora-gold/70' : i === step ? 'w-7 bg-kora-gold' : 'w-1.5 bg-kora-gold/15'
              }`}
            />
          ))}
        </div>
      </div>

      <h3 className="text-2xl md:text-3xl font-serif text-kora-cream mb-2">{question.title}</h3>
      <p className="text-kora-cream/55 text-sm mb-8">{question.sub}</p>

      <div className="space-y-2.5">
        {question.options.map(([v, label]) => {
          const active = isMulti ? arrVal.includes(v) : value === v;
          return (
            <button
              key={v}
              onClick={() => handlePick(v)}
              className={`w-full text-left px-5 py-3.5 rounded-lg border transition-all flex items-center gap-3 ${
                active
                  ? 'border-kora-gold bg-kora-gold/10 text-kora-cream'
                  : 'border-kora-gold/20 bg-kora-black/40 text-kora-cream/75 hover:border-kora-gold/50 hover:bg-kora-gold/5'
              }`}
            >
              <span
                className={`shrink-0 w-4 h-4 ${isMulti ? 'rounded' : 'rounded-full'} border ${
                  active ? 'border-kora-gold bg-kora-gold' : 'border-kora-gold/40'
                } flex items-center justify-center`}
              >
                {active && <span className="text-kora-black text-[9px] leading-none font-bold">✓</span>}
              </span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-8">
        <button
          onClick={onPrev}
          className="text-kora-cream/55 hover:text-kora-cream text-sm flex items-center gap-1"
        >
          ← 上一题
        </button>
        {isMulti && (
          <button
            onClick={onNext}
            disabled={!canProceed}
            className={`px-6 py-2.5 rounded-full font-semibold text-sm transition ${
              canProceed
                ? 'bg-kora-gold text-kora-black hover:bg-kora-gold/90'
                : 'bg-kora-gold/10 text-kora-gold/40 cursor-not-allowed'
            }`}
          >
            {step === total - 1 ? '看结果 →' : '下一题 →'}
          </button>
        )}
      </div>
    </div>
  );
}

function WizardResultView({
  result, onRestart,
}: { result: ReturnType<typeof classifyAnswers>; onRestart: () => void }) {
  const palette: Record<Verdict, {
    ring: string;
    bg: string;
    cta: { href: string; label: string };
    note?: string;
  }> = {
    platinum: {
      ring: 'border-kora-cream/55',
      bg: 'from-kora-cream/12 to-kora-black',
      cta: { href: '#guides', label: '匹配认证领队，开启廓拉 →' },
      note: '建议仍购买高海拔救援保险',
    },
    green: {
      ring: 'border-kora-turquoise/60',
      bg: 'from-kora-turquoise/15 to-kora-black',
      cta: { href: '#guides', label: '匹配认证领队 →' },
      note: '出发前两周保持训练即可',
    },
    yellow: {
      ring: 'border-kora-gold/60',
      bg: 'from-kora-gold/15 to-kora-black',
      cta: { href: '#guides', label: '匹配认证领队 →' },
      note: '另可考虑：廓拉手册 ¥299 / 1v1 咨询 ¥299',
    },
    orange: {
      ring: 'border-kora-yellow/60',
      bg: 'from-kora-yellow/15 to-kora-black',
      cta: { href: '#consultation', label: '预约 1v1 咨询 ¥299 →' },
      note: '另可考虑：廓拉手册 ¥299 / 高原训练计划（免费）',
    },
    red: {
      ring: 'border-kora-red/60',
      bg: 'from-kora-red/15 to-kora-black',
      cta: { href: '#theme-films', label: '替代体验：影像主题（免费）→' },
      note: '订阅廓拉信件，等你康复',
    },
  };
  const p = palette[result.verdict];

  return (
    <div className="space-y-8">
      <div className={`rounded-2xl border-2 ${p.ring} bg-gradient-to-br ${p.bg} p-8 md:p-10`}>
        <p className="text-xs tracking-[0.3em] text-kora-cream/50 mb-2">ཁྱེད་ཀྱི་འབྲས་བུ།</p>
        <h2 className="text-3xl md:text-4xl font-serif text-kora-cream mb-3">{result.label}</h2>
        <p className="text-xl md:text-2xl text-kora-cream/85 font-serif leading-snug mb-8">
          {result.headline}
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <p className="text-kora-gold/70 text-xs tracking-[0.2em] mb-3">我们看到的</p>
            <ul className="space-y-2">
              {result.reasons.map((r, i) => (
                <li key={i} className="flex gap-2 text-kora-cream/85 text-sm">
                  <span className="text-kora-gold mt-1 shrink-0">·</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-kora-gold/70 text-xs tracking-[0.2em] mb-3">我们建议</p>
            <ul className="space-y-2">
              {result.suggest.map((r, i) => (
                <li key={i} className="flex gap-2 text-kora-cream/85 text-sm">
                  <span className="text-kora-gold mt-1 shrink-0">→</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={p.cta.href}
            className="flex-1 text-center bg-kora-gold text-kora-black font-semibold py-3 rounded-md hover:bg-kora-gold/90 transition"
          >
            {p.cta.label}
          </a>
          <button
            onClick={onRestart}
            className="px-5 py-3 rounded-md border border-kora-gold/30 text-kora-cream/70 text-sm hover:border-kora-gold/60 hover:text-kora-cream transition"
          >
            ↻ 重新测试
          </button>
        </div>

        {p.note && (
          <p className="mt-5 text-center text-kora-cream/55 text-xs tracking-[0.1em]">
            {p.note}
          </p>
        )}
      </div>

      <p className="text-center text-kora-cream/50 text-sm">
        想看完整产品对比？ <a href="#offerings" className="text-kora-gold hover:underline">↓ 滚到底部 · 廓拉的所有出口</a>
      </p>
    </div>
  );
}

/* ───────────────────────── 廓拉认证领队（主推 1） ───────────────────────── */

const GUIDES = [
  {
    id: 'dorje',
    name: '多吉',
    nameEn: 'རྡོ་རྗེ་',
    base: '阿里 · 普兰',
    years: 7,
    rounds: 28,
    bio: '普兰人，会汉语 + 藏语 + 简单英语。专带文化型转山团，对寺院仪轨与垭口节奏熟悉。',
    color: '#A8281D',
    initial: '多',
  },
  {
    id: 'sonam',
    name: '索朗',
    nameEn: 'བསོད་ནམས་',
    base: '拉萨 · 定居',
    years: 5,
    rounds: 18,
    bio: '汉族，定居拉萨 5 年。善长解读格鲁派寺院、阿里王朝史。适合"想看懂神山而不只是登顶"的人。',
    color: '#C9A14A',
    initial: '索',
  },
  {
    id: 'drolma',
    name: '卓玛',
    nameEn: 'སྒྲོལ་མ་',
    base: '川西 · 甘孜',
    years: 4,
    rounds: 12,
    bio: '藏族女性领队，专长女性团 / 家庭团 / 第一次进藏者。节奏更慢，细节更细。',
    color: '#4A8B8E',
    initial: '卓',
  },
];

function CertifiedGuides() {
  return (
    <section id="guides" className="scroll-mt-24">
      <div className="text-center mb-10">
        <p className="text-kora-gold/60 text-xs tracking-[0.4em] mb-3">གཙོ་བོ་ · 主推</p>
        <h3 className="text-3xl md:text-4xl font-serif text-kora-gold tibetan-ornament">
          廓拉认证领队
        </h3>
        <p className="mt-3 font-display italic text-kora-cream/55 tracking-[0.2em]">
          ང་ཚོས་ལམ་མི་གཉེར། མི་ལ་ཁས་ལེན་བྱེད།
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {GUIDES.map((g) => (
          <GuideCard key={g.id} guide={g} />
        ))}
      </div>

      <div className="mt-8 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
        <TrustBadge label="廓拉团队亲自访谈" sub="不靠简历，靠面对面" />
        <TrustBadge label="每月限 12 团" sub="保证每次都是认真状态" />
        <TrustBadge label="行程后廓拉评价" sub="不达标会下架" />
      </div>

      <div className="mt-10 text-center">
        <a
          href="#contact-guide"
          onClick={(e) => {
            e.preventDefault();
            openXhsContact();
          }}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-kora-gold text-kora-black font-semibold hover:bg-kora-gold/90 transition"
        >
          ✉ 我想找一位领队 · 对接
        </a>
      </div>
    </section>
  );
}

function GuideCard({ guide }: { guide: typeof GUIDES[number] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-xl p-6 border border-kora-gold/20 bg-kora-black/45 hover:border-kora-gold/55 transition"
    >
      <div className="flex items-center gap-4 mb-5">
        <span
          className="shrink-0 w-14 h-14 rounded-full flex items-center justify-center font-serif text-2xl"
          style={{
            backgroundColor: `${guide.color}1f`,
            border: `1.5px solid ${guide.color}cc`,
            color: guide.color,
          }}
        >
          {guide.initial}
        </span>
        <div className="min-w-0">
          <h4 className="text-xl font-serif text-kora-gold leading-tight">{guide.name}</h4>
          <p className="text-kora-cream/45 text-xs font-display italic">{guide.nameEn}</p>
          <p className="text-kora-cream/65 text-xs mt-1">{guide.base}</p>
        </div>
      </div>

      <div className="flex gap-3 mb-4 text-xs">
        <span className="px-2 py-1 rounded-full border border-kora-gold/25 text-kora-cream/75">
          {guide.years} 年
        </span>
        <span className="px-2 py-1 rounded-full border border-kora-gold/45 text-kora-gold bg-kora-gold/10">
          走过 {guide.rounds} 圈
        </span>
      </div>

      <p className="text-kora-cream/75 text-sm leading-relaxed">{guide.bio}</p>
    </motion.div>
  );
}

function TrustBadge({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="text-center px-4 py-3 rounded-lg border border-kora-gold/15 bg-kora-black/30">
      <p className="text-kora-gold text-sm font-serif">✓ {label}</p>
      <p className="text-kora-cream/50 text-xs mt-1">{sub}</p>
    </div>
  );
}

/* ───────────────────────── 廓拉的信物（主推 2） ───────────────────────── */

const ARTIFACTS = [
  {
    id: 'potala-incense-holder',
    name: '布达拉宫手工藏香香座',
    nameEn: 'བོད་སྤོས་ · སྤོས་སྣོད་',
    price: '48.86+',
    limit: '淘宝 · 布达拉宫官方文创',
    story: '布达拉宫西藏手工藏香珐琅彩九宫八卦坛城线香香插、香座、香托盘，可作为家中焚香接灰的文化用品。',
    accent: '#C9A14A',
    image: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/藏香盘.jpg',
    imageAlt: '藏香盘商品图',
    action: '去淘宝查看 →',
    href: 'https://e.tb.cn/h.iyz5tFaHnMesmEu?tk=t6SG5L3BTjY',
  },
  {
    id: 'tsampa-mahua-snack',
    name: '藏族信纸，永恒的文字',
    nameEn: 'རྩམ་པ་ · ནས་',
    price: '16.9',
    limit: '西宁 · 线下文创店铺',
    story: '甄选优质非遗藏纸，纸张厚实微涩，带有天然的古朴肌理感。提取藏族传统文化中的“吉祥八宝”、唐卡经典配色与祥云图腾，色彩浓郁复古。',
    accent: '#1E3A6B',
    image: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/藏纸信纸.jpg',
    imageAlt: '藏纸信纸商品图',
    action: '查看联系方式 →',
    onClickMessage: '打开小红书二维码查看联系方式。',
  },
  {
    id: 'thangka-fortune-pendant',
    name: '看客唐卡五部财神法眼吊坠',
    nameEn: 'ཐང་ཀ་ · ནོར་ལྷ་',
    price: '128+',
    limit: '淘宝 · 多年唐卡老店',
    story: '看客唐卡五部财神法眼手绘唐卡，矿物颜料手绘财神佛眼吊坠、车挂，适合作为随身或车内悬挂的唐卡小件。',
    accent: '#A8281D',
    image: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/唐卡.jpg',
    imageAlt: '唐卡商品图',
    action: '去淘宝查看 →',
    href: 'https://e.tb.cn/h.iBpoua2foFuczef?tk=kRE35L3HdHl',
  },
  {
    id: 'chaimen-xiaohongshu',
    name: '马年年历，新年艺术礼物',
    nameEn: 'ཚོང་ཁང་ · གསར་པ་',
    price: '26.8',
    limit: '小红书好店 · 柴门',
    story: '若你要问春风何时启程？\n“不急，我们等雪化了再赶路”。\n2026，蹄印为信，新春吉祥',
    accent: '#D97A3C',
    image: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/藏族日历.jpg',
    imageAlt: '藏族日历商品图',
    action: '去小红书查看 →',
    href: 'https://xhslink.com/m/5ADO28tvvZK',
  },
];

const SECONDARY_OFFERINGS = [
  {
    id: 'manual',
    name: '廓拉手册',
    nameEn: 'ལག་དེབ་',
    price: '29.9',
    limit: '一次性',
    story: '不是又一份冈仁波齐攻略。包含海拔节奏、撤退点全图、装备清单、纪录片延伸阅读与萨嘎达瓦窗口出发指引。',
    image: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/bardo-key-door.jpg',
    imageAlt: '廓拉手册与行前资料意象',
    action: '解锁手册 ¥29.9 →',
    onClickMessage: 'v1 · 支付通道开发中。可联系廓拉微信预订。',
  },
  {
    id: 'consultation',
    name: '1v1 咨询',
    nameEn: 'གཅིག་དང་གཅིག་ · བློ་འདྲི་',
    price: '29.9',
    limit: '提前 3 天',
    story: '由廓拉团队亲自做。30 分钟视频或微信，包含体能与健康风险评估、装备清单审查、出发月份建议和紧急方案讲解。',
    image: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/experience-trek.jpg',
    imageAlt: '高原行前咨询与徒步意象',
    action: '预约咨询 ¥29.9 →',
    onClickMessage: 'v1 · 已记录预约意向。请添加廓拉微信完成排期：kora-pilgrim',
  },
  {
    id: 'image-store',
    name: '高清影像',
    nameEn: 'མཐོང་སྣང་རྫས་',
    price: '9.9',
    limit: '壁纸包',
    story: '星月夜、神山、经幡。4K 壁纸包，12 张手机 / 桌面影像。',
    image: 'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/hero-peak_副本.jpg',
    imageAlt: '冈仁波齐雪峰影像示例',
    action: '进入影像库 →',
    onClickMessage: 'v1 · 影像商城开发中。',
  },
];

const ALL_OFFERING_CARDS = [
  ...ARTIFACTS.map((item) => ({
    ...item,
    price: String(item.price),
    action: item.action ?? '查看详情 →',
    onClickMessage: '复制商品名或点击按钮，在对应平台完成下单与售后。',
  })),
  ...SECONDARY_OFFERINGS,
];

function Artifacts() {
  return (
    <section
      id="artifacts"
      className="scroll-mt-24 relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#F4ECDB] px-6 py-16 text-[#160908] md:px-8 md:py-20"
      aria-labelledby="artifacts-title"
    >
      <div className="absolute inset-0 opacity-70 bg-[url('/assets/paper-grain.svg')] bg-[length:220px_220px]" />
      <div className="relative mx-auto grid max-w-[1720px] items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <img
            src="/assets/kora-window.svg"
            alt=""
            className="w-full rounded-2xl shadow-2xl shadow-[#6D1612]/10"
          />
          <p className="mt-8 font-display italic text-base text-kora-red-dark md:text-lg">གཙོ་བོ་ · 主推</p>
          <h3 id="artifacts-title" className="mt-5 text-5xl font-serif leading-tight text-[#160908] md:text-7xl">
            廓拉的信物
          </h3>
          <p className="mt-3 font-display italic tracking-[0.2em] text-[#160908]/55">
            རི་བོའི་དྲན་རྟེན་ཁྱིམ་དུ་ཁྱེར།
          </p>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed text-[#160908]/70">
            把转山带回家。这里收录来自淘宝与小红书的真实商品入口，价格、库存与售后以第三方平台为准。
          </p>
        </div>

        <div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {ALL_OFFERING_CARDS.map((item, index) => (
              <OfferingCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-md bg-[#160908] px-7 py-6 text-kora-cream shadow-xl shadow-[#160908]/12 md:flex-row md:items-center md:justify-between md:px-8 lg:col-span-2">
          <div>
            <span className="font-display italic text-base text-kora-gold">ཚོང་ཁང་ / ཞབས་ཞུ་</span>
            <strong className="mt-3 block font-serif text-xl md:text-2xl">
              所有信物在第三方电商发货 · 文化用品类 · 不作功效宣称
            </strong>
          </div>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              openXhsContact();
            }}
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-kora-gold px-6 py-3 text-sm font-semibold text-[#160908] transition hover:bg-kora-yellow"
          >
            预约了解 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function OfferingCard({ item, index }: { item: typeof ALL_OFFERING_CARDS[number]; index: number }) {
  const href = 'href' in item && typeof item.href === 'string' ? item.href : undefined;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.05 }}
      className="flex min-h-[520px] flex-col rounded-lg border border-[#160908]/12 bg-[#fffaf0]/82 p-6 shadow-sm transition hover:bg-[#fffaf0]"
    >
      <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-md border border-[#160908]/12 bg-[#160908]">
        <img
          src={item.image}
          alt={item.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160908]/40 via-transparent to-[#fffaf0]/10" />
        <span className="absolute right-4 top-4 rounded-full border border-[#160908]/10 bg-[#fffaf0]/75 px-3 py-1 text-xs text-[#160908]/56 backdrop-blur-sm">
          {item.limit}
        </span>
      </div>

      <p className="font-display text-xs italic tracking-[0.2em] text-[#160908]/42">{item.nameEn}</p>
      <h4 className="mt-2 text-2xl font-serif text-kora-red-dark">{item.name}</h4>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <strong className="block font-serif text-xl text-kora-red-dark">
          {'showCurrency' in item && item.showCurrency === false ? item.price : `¥${item.price}`}
        </strong>
        <span className="text-xs text-[#160908]/42">{item.limit}</span>
      </div>
      <p className="mt-5 text-base leading-relaxed text-[#160908]/66">{item.story}</p>

      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-md bg-kora-gold px-4 py-3 text-sm font-semibold text-[#160908] transition hover:bg-kora-yellow"
        >
          {item.action.replace(' →', '')} <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <button
          onClick={openXhsContact}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-md bg-kora-gold px-4 py-3 text-sm font-semibold text-[#160908] transition hover:bg-kora-yellow"
        >
          {item.action.replace(' →', '')} <span aria-hidden="true">↗</span>
        </button>
      )}
    </motion.article>
  );
}

/* ───────────────────────── 廓拉手册 · 单档 ¥29.9（承诺装置） ───────────────────────── */

/* ───────────────────────── 页脚（含隐私政策 / 用户协议） ───────────────────────── */

function KoraFooter() {
  return (
    <footer className="relative px-6 py-12 border-t border-kora-gold/15 bg-kora-black">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-8">
          <div>
            <Link href="/" className="text-kora-gold text-2xl font-serif tracking-wide">
              廓拉 <span className="text-kora-cream/55 text-base">སྐོར་བ་</span>
            </Link>
            <p className="mt-3 text-kora-cream/55 text-sm leading-relaxed">
              去藏区之前，先学会如何进入它。
            </p>
            <p className="mt-2 text-kora-cream/35 text-xs">
              滚动即朝圣
            </p>
          </div>

          <div>
            <p className="text-kora-gold/60 text-xs tracking-[0.3em] mb-3">导航</p>
            <ul className="space-y-2 text-sm text-kora-cream/65">
              <li><a href="#wizard" className="hover:text-kora-gold transition">我适合转山吗</a></li>
              {/* <li><a href="#bardo" className="hover:text-kora-gold transition">中阴 · བར་དོ་</a></li> */}
              <li><a href="#routes" className="hover:text-kora-gold transition">四条路线</a></li>
              <li><a href="#faq" className="hover:text-kora-gold transition">真实问答</a></li>
              <li><a href="#offerings" className="hover:text-kora-gold transition">廓拉的出口</a></li>
            </ul>
          </div>

          <div>
            <p className="text-kora-gold/60 text-xs tracking-[0.3em] mb-3">法律 · 联系</p>
            <ul className="space-y-2 text-sm text-kora-cream/65">
              <li><Link href="/legal/privacy" className="hover:text-kora-gold transition">隐私政策</Link></li>
              <li><Link href="/legal/terms" className="hover:text-kora-gold transition">用户协议</Link></li>
              <li><a href="mailto:hello@kora.example" className="hover:text-kora-gold transition">hello@kora.example</a></li>
              <li><span className="text-kora-cream/35 text-xs">微信：kora-pilgrim</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-kora-gold/10 flex flex-col md:flex-row justify-between gap-3 text-xs text-kora-cream/40">
          <p>© {COPYRIGHT_YEAR} 廓拉 སྐོར་བ་ · 内容仅供文化交流和经验分享</p>
          <p className="md:text-right">
            非旅行社 / 非医疗机构 · 进藏旅行风险由用户自行评估与承担
          </p>
        </div>

        <p className="mt-3 text-center text-kora-cream/30 text-[10px] tracking-[0.2em]">
          ICP 备案号 · 待补充 &nbsp;|&nbsp; 公安联网备案 · 待补充
        </p>
      </div>
    </footer>
  );
}

/* ───────────────────────── 意见箱 / 联系入口 ───────────────────────── */

function SuggestionBox() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    const existing = JSON.parse(window.localStorage.getItem('kora-suggestions') || '[]') as string[];
    window.localStorage.setItem('kora-suggestions', JSON.stringify([...existing, value.trim()]));
    setSubmitted(true);
    setValue('');
  };

  return (
    <div className="max-w-2xl mx-auto rounded-2xl border border-kora-gold/25 bg-gradient-to-br from-kora-red-dark/15 to-kora-black p-8 md:p-10 text-center">
      <p className="text-kora-gold/60 text-xs tracking-[0.4em] mb-3">བསམ་འཆར་ · 意见箱</p>
      <h3 className="text-2xl md:text-3xl font-serif text-kora-cream leading-snug">把你的建议留给廓拉</h3>
      <p className="mt-3 text-kora-cream/65 max-w-md mx-auto">
        你想看的专题、想买的信物、想补充的藏区经验，都可以先写在这里；也可以直接联系我。
      </p>

      {submitted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 inline-block px-5 py-3 rounded-lg bg-kora-gold/10 border border-kora-gold/30 text-kora-gold text-sm"
        >
          ✓ 已保存到本机意见箱。
        </motion.div>
      )}
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 max-w-md mx-auto">
        <textarea
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="写下你的建议"
          rows={4}
          className="resize-none rounded-md border border-kora-gold/25 bg-kora-black/60 px-4 py-3 text-kora-cream placeholder:text-kora-cream/35 transition focus:border-kora-gold/60 focus:outline-none"
        />
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="submit"
            className="rounded-md bg-kora-gold px-5 py-3 text-sm font-semibold text-kora-black transition hover:bg-kora-gold/90"
          >
            保存建议
          </button>
          <button
            type="button"
            onClick={openXhsContact}
            className="rounded-md border border-kora-gold/35 px-5 py-3 text-sm font-semibold text-kora-gold transition hover:bg-kora-gold/10"
          >
            直接联系我
          </button>
        </div>
      </form>
    </div>
  );
}

/* ───────────────────────── 萨嘎达瓦倒计时 ───────────────────────── */

function SagaDawaCountdown({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60 * 1000);
    return () => clearInterval(t);
  }, []);

  // 2026 萨嘎达瓦：藏历 4 月 ≈ 公历 5 月 17 日 – 6 月 15 日
  const start = new Date('2026-05-17T00:00:00');
  const end = new Date('2026-06-15T23:59:59');

  let phase: 'before' | 'during' | 'after' = 'before';
  let days = 0;
  let label = '';
  let mood = '';

  if (now) {
    if (now < start) {
      phase = 'before';
      days = Math.ceil((start.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      label = '距离 2026 萨嘎达瓦开启';
      mood = '一年中转山功德最高的一个月。一圈抵万圈。';
    } else if (now <= end) {
      phase = 'during';
      days = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      label = '萨嘎达瓦进行中 · 距离结束';
      mood = '此刻冈仁波齐脚下每天数千人启程。';
    } else {
      phase = 'after';
      days = Math.ceil(
        (new Date('2027-05-12T00:00:00').getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
      );
      label = '今年已结束 · 距离 2027 萨嘎达瓦';
      mood = '把这一年用来准备。';
    }
  }

  return (
    <div className={`${compact ? 'max-w-5xl grid md:grid-cols-[0.75fr_1.25fr] gap-6 items-center text-left' : 'max-w-3xl text-center'} mx-auto rounded-2xl border border-kora-gold/25 bg-gradient-to-br from-kora-gold/8 to-kora-black p-8 md:p-10`}>
      <div className={compact ? '' : ''}>
      <p className="text-kora-gold/60 text-xs tracking-[0.4em] mb-3">ས་ག་ཟླ་བ་ · 萨嘎达瓦</p>
      <h3 className="text-2xl md:text-3xl font-serif text-kora-cream mb-2">{label}</h3>
      <p className="text-kora-cream/55 text-sm mb-8">藏历四月 · 5 月 17 日 – 6 月 15 日</p>
      </div>

      <div className={compact ? 'flex flex-col md:items-end' : ''}>
      <div className={`${compact ? 'justify-start md:justify-end' : 'justify-center'} flex items-baseline gap-3`}>
        <span className="text-6xl md:text-7xl font-serif text-kora-gold tabular-nums">
          {now ? days : '—'}
        </span>
        <span className="text-kora-cream/55 text-lg">天</span>
      </div>

      <p className={`${compact ? 'max-w-md md:text-right' : ''} mt-6 text-kora-cream/70 italic font-serif`}>{mood}</p>

      {phase === 'before' && (
        <p className={`${compact ? 'md:text-right' : ''} mt-4 text-kora-gold/70 text-sm`}>
          ⚠ 萨嘎达瓦窗口期路线最拥挤，提前 30 天预订住宿
        </p>
      )}
      </div>
    </div>
  );
}

/* ───────────────────────── Act 2.5 · 中阴 · Bardo ───────────────────────── */

const BARDO_ACCENTS = ['#C9A14A', '#A8281D', '#4A8B8E', '#D97A3C', '#F4ECDB'];

const BARDO_PHOTOS = [
  'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/bardo-key-door.jpg',
  'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/bardo-stone-gap.jpg',
  'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/bardo-life-lake.jpg',
  'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/bardo-stone-houses.jpg',
  'https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/bardo-cave.jpg',
];

const BARDO_NODES = [
  {
    n: '01',
    action: '进入圣地',
    title: '帕姆拉康 · 取钥匙',
    sub: '金刚亥母庙 · 帕姆拉康',
    body: '转山开始前，朝圣者会先到帕姆拉康，在悬崖旁的小庙焚香、跪拜，以额头触碰碑状的圣石。所谓"取钥匙"，不是拿到一把真实的钥匙，而是向圣地表明：我已经准备好进入这条路。',
    visual: '一扇低矮的门，门外是江风，门内是暗金色的酥油灯。',
    reversal: '钥匙不是打开山门，而是让人先放下主人的姿态。',
  },
  {
    n: '02',
    action: '穿过关口',
    title: '中阴道 · 巴度称仁',
    sub: '巴度称仁 · 中阴隘道',
    body: '巴度称仁，是转山路上象征"中阴"的狭窄岩道。朝圣者要从岩石洞穴和缝隙中钻过，像是用身体穿过生死之间的关口。传说若被卡住，便有灾病袭扰之忧。',
    note: '中阴 = 佛教所谓人死后七七四十九天中要度过的阈限期。',
    visual: '岩石缝隙像一条窄到不能回头的通道，身体必须先回答。',
    reversal: '真正难穿过的，往往不是石头，而是恐惧。',
  },
  {
    n: '03',
    action: '照见自己',
    title: '拉措 · 命湖',
    sub: '拉措 · 命湖',
    body: '从岩缝中钻出后，视线会落到下方江水里的金刚亥母命湖。藏族相信，每个人都有与自己相应的"命湖"，能在那里照见过去与未来。穿过狭道之后看见湖，就像穿过恐惧之后，第一次回望自己的一生。',
    visual: '暗绿色的水面不解释任何事，只把人的影子收进去。',
    reversal: '你以为你在看湖，其实是在看自己。',
  },
  {
    n: '04',
    action: '面对来世',
    title: '来世石屋',
    sub: '石滩上的来世',
    body: '江边石滩上，朝圣者会搭一座小小的石头房子，祈愿来世转生善趣。它不是景观装置，而是一个朴素的死亡练习：承认生命会结束，也为未来的自己留一个去处。',
    visual: '石头房子矮得像影子，密密地站在风里。',
    reversal: '面对死亡，不是为了沉重，而是为了知道该怎样活。',
  },
  {
    n: '05',
    action: '重新上路',
    title: '莲花生禅洞',
    sub: '莲花生禅洞',
    body: '离开圣地、前往下一个朝圣点的途中，会遇到莲花生大师入藏后修行的山洞。这是整条路上最安静的地方。',
    visual: '洞口没有宏大的标识，只有风、石壁和突然低下来的声音。',
    reversal: '圣地不留人，它只让人继续走。',
  },
];

function BardoChapter() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // 天梯爬升：随章节滚动进度从 0 → 1
  const ladderClimb = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);
  const ladderOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 0.55, 0.55, 0]);

  return (
    <section
      id="bardo"
      ref={ref}
      className="relative overflow-hidden bg-kora-dark"
    >
      {/* 章节大背景：雾中山脊（无图时回落渐变）。压暗到能让正文可读。 */}
      <KoraPhoto
        slot="bardo-fog"
        className="absolute inset-0 opacity-35"
        overlay="dim"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(201,161,74,0.05)_1px,transparent_1px),linear-gradient(180deg,rgba(244,236,219,0.04)_1px,transparent_1px)] bg-[size:96px_96px]" />

      {/* 天梯 · 横跨全章节的高大水印。随章节滚动进度，亮起来的一截在向上爬。 */}
      <div className="pointer-events-none absolute inset-y-0 right-[6%] hidden lg:flex items-stretch">
        <BardoSkyLadder progress={ladderClimb} opacity={ladderOpacity} />
      </div>
      <div className="relative min-h-[68vh] px-6 py-20 md:py-24 flex items-center">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs tracking-[0.5em] mb-4 inline-flex items-center gap-2 text-kora-gold/75">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: `linear-gradient(135deg, ${BARDO_ACCENTS.join(', ')})` }}
            />
            བར་དོ་ · 02.5 · སྐྱེ་འཆིའི་བར་མཚམས་
            <span className="text-kora-cream/35 normal-case tracking-normal">
              · 五色 · 生死与自律
            </span>
          </p>
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <motion.span
              aria-hidden
              initial={{ opacity: 0, x: -10, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="shrink-0"
              style={{ filter: `drop-shadow(0 4px 14px ${BARDO_ACCENTS[1]}55)` }}
            >
              <SymbolMark id="sky-ladder" size={64} color={BARDO_ACCENTS[0]} />
            </motion.span>
            <h2 className="text-[34px] font-serif text-kora-cream">中阴</h2>
          </div>
          <p className="mx-auto mt-6 max-w-3xl font-serif text-xl leading-relaxed text-kora-cream/70 md:text-2xl">
            转山前，需要先理解的一次“生死穿越”
          </p>
          <span
            aria-hidden
            className="mt-6 mx-auto block h-px w-20"
            style={{
              background: `linear-gradient(90deg, transparent, ${BARDO_ACCENTS[0]}, ${BARDO_ACCENTS[2]}, ${BARDO_ACCENTS[3]}, transparent)`,
            }}
          />
          <p className="mx-auto mt-8 max-w-4xl text-xl md:text-2xl font-serif text-kora-cream/85 leading-relaxed">
            在藏传佛教里，中阴指旧生命结束、新生命尚未开始之间的过渡状态。
          </p>
          <p className="mx-auto mt-5 max-w-4xl text-xl md:text-2xl font-serif text-kora-cream/85 leading-relaxed">
            放到转山里，它不只是一个概念，而是一条被走出来的路：朝圣者先在帕姆拉康取得进入圣地的许可，再穿过巴度称仁的狭窄岩道，面对命湖、来世与修行，像是活着提前演练一次死亡与重生。
          </p>
        </div>
      </div>

      <div className="relative">
        {BARDO_NODES.map((node, index) => (
          <motion.article
            key={node.n}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.7 }}
            className="relative min-h-[78vh] px-6 py-18 md:py-24 flex items-center overflow-hidden"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  index % 2 === 0
                    ? `radial-gradient(circle at 24% 22%, ${BARDO_ACCENTS[index % BARDO_ACCENTS.length]}42, transparent 25%), radial-gradient(circle at 78% 68%, rgba(74,139,142,0.22), transparent 28%), linear-gradient(145deg, #2a120d 0%, #1a120e 48%, #0e0a08 100%)`
                    : `radial-gradient(circle at 72% 18%, ${BARDO_ACCENTS[index % BARDO_ACCENTS.length]}38, transparent 24%), radial-gradient(circle at 22% 74%, rgba(30,58,107,0.25), transparent 30%), linear-gradient(145deg, #1E3A6B 0%, #1a120e 46%, #160907 100%)`,
              }}
            />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-kora-gold/30 to-transparent" />
            <div className="absolute left-[8%] top-[16%] h-64 w-40 rounded-t-full border-x border-t border-kora-gold/18" />
            <div className="absolute right-[10%] bottom-[16%] h-32 w-56 rounded-full border border-kora-turquoise/18" />
            <div className="relative z-10 max-w-5xl mx-auto grid lg:grid-cols-[0.78fr_1fr] gap-8 items-center">
              <div className="mx-auto w-full max-w-md rounded-2xl border border-kora-gold/20 bg-kora-black/25 p-4 backdrop-blur-sm md:p-5">
                <BardoVisual index={index} caption={node.visual} />
              </div>

              <div className="rounded-2xl border border-kora-gold/18 bg-kora-black/38 p-7 md:p-9 backdrop-blur-sm shadow-2xl">
                <p className="mb-3 flex items-baseline gap-3" style={{ color: BARDO_ACCENTS[index % BARDO_ACCENTS.length] }}>
                  <span className="font-display text-xs tracking-[0.4em]">{node.n}</span>
                  <span className="text-base md:text-lg font-serif tracking-[0.18em] text-kora-cream/85">{node.action}</span>
                </p>
                <h3 className="text-3xl md:text-5xl font-serif text-kora-cream mb-2">{node.title}</h3>
                <p className="text-kora-gold/62 text-sm font-display tracking-wider mb-6">{node.sub}</p>
                <p className="text-kora-cream/78 leading-loose">{node.body}</p>
                {node.note && <p className="mt-4 pl-3 border-l-2 text-kora-cream/62 text-sm italic" style={{ borderColor: `${BARDO_ACCENTS[index % BARDO_ACCENTS.length]}66` }}>{node.note}</p>}
                <p className="mt-8 text-2xl font-serif leading-snug" style={{ color: BARDO_ACCENTS[index % BARDO_ACCENTS.length] }}>{node.reversal}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="relative px-6 py-16 md:py-20 bg-gradient-to-b from-kora-black to-kora-black">
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-kora-gold/20 bg-kora-black shadow-2xl"
        >
          <p className="px-6 py-5 text-center font-serif text-lg tracking-[0.18em] text-kora-gold/82 md:text-2xl">
            《冈仁波齐》 · 片尾词
          </p>
          <div className="relative">
            <img
              src="https://sheying-1258534340.cos.ap-shanghai.myqcloud.com/images/IMG_2913.JPG"
              alt="高原途中拍摄的廓拉影像"
              className="block aspect-[16/9] w-full object-cover opacity-78"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,8,0.22)_0%,rgba(14,10,8,0.5)_48%,rgba(14,10,8,0.88)_100%)]" />
          </div>
          <blockquote className="absolute inset-x-0 bottom-0 px-6 pb-8 text-center md:px-12 md:pb-12">
            <p className="mx-auto max-w-3xl text-kora-cream/88 font-serif text-lg leading-loose md:text-2xl">
              这个世界上没有什么生活方式是完全正确的。我们修行是为了安定自己，而不是改变别人。随缘不攀缘。你只是恰好路过别人的世界，并不能主宰。
            </p>
          </blockquote>
        </motion.figure>
      </div>
    </section>
  );
}

/* ───────────────────────── 中阴 · 宇宙观四联屏 ─────────────────────────
   黑底 · 星雾 · 藏文 · 大字 · 低声注解。
   走完五个朝圣站，把目光从地面抬到星空，再回到这一句生死书的伦理宣言。
*/

const COSMIC_PANELS = [
  {
    id: 'five-elements',
    bg: 'vortex' as const,
    tibetan: ['藏医的世界观', '生命与元素的内在联系'],
    eyebrow: '藏医世界观 · འཇིག་རྟེན་ལྟ་བ་',
    title: ['宇宙', '与人体的内在联系'],
    body: '五源 —— 土、水、火、风、空，是形成情器世间万物的源泉。外器世间的成、驻、灭因五源而至；内情世间的生、老、病、死，仍是五源相生相克所致。',
  },
  {
    id: 'karma',
    bg: 'wave' as const,
    tibetan: ['现在的你，由过去的你造就', '未来的你，由现在的你造就'],
    eyebrow: '业力与缘起 · ལས་དང་རྟེན་འབྲེལ་',
    title: ['现在的你，是过去的你所造就的', '未来的你，是现在的你所造就的'],
    body: '过去的行为 → 形成现在的处境；现在的行为 → 影响未来的结果。这是对佛教"业力与因果"的现代哲学化。',
  },
  {
    id: 'plateau',
    bg: 'tunnel' as const,
    tibetan: ['从此刻开始', '青藏高原便是你的靠山'],
    eyebrow: '高原 · ཁ་ཁུ་སིམ་པའི་རྒྱབ་རྟེན་',
    title: ['此刻开始，', '青藏高原便是你的靠山'],
    body: '它不是一块地理的高地，而是一种缓慢抬升的意识边界。青藏高原在这里不再是地貌，而成为一种沉默的支撑：既不回答，也不离开，只是以极高的空白，托住一切正在发生的脆弱。',
  },
  {
    id: 'great-vow',
    bg: 'cosmos' as const,
    tibetan: [
      '愿我如同虚空和大地',
      '长久支持一切众生',
      '愿一切生命安稳',
    ],
    eyebrow: '《西藏生死书》 · ཁྱབ་ཆེའི་སྨོན་ལམ་',
    title: ['愿我如同虚空和大地，', '永远支持一切无遍众生的生命'],
    body: '像虚空一样无边，像大地一样承载万物，永远利益一切众生。它不是一句"诗"，而是一种宇宙伦理宣言。',
  },
];

function CosmicMeditation() {
  return (
    <div className="relative bg-black">
      {/* 章节眉头 —— 像电影中段插字幕 */}
      <div className="relative z-10 px-6 pt-28 md:pt-36 pb-6 text-center">
        <p className="text-kora-cream/45 text-[11px] tracking-[0.5em] mb-3">
          ◈ འཇིག་རྟེན་ལྟ་བ་ · 宇宙观四联屏 ◈
        </p>
        <p className="text-kora-cream/55 font-serif text-sm md:text-base max-w-xl mx-auto leading-loose">
          所谓世界观，不是解释世界是什么，
          <br />而是训练你如何与世界共处。
        </p>
      </div>

      {COSMIC_PANELS.map((p, i) => (
        <CosmicPanel key={p.id} panel={p} index={i} />
      ))}
    </div>
  );
}

function CosmicPanel({
  panel, index,
}: { panel: typeof COSMIC_PANELS[number]; index: number }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-15%' }}
      transition={{ duration: 1 }}
      className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center"
    >
      {/* 宇宙背景 —— 不同 panel 用不同的星雾形态 */}
      <CosmicBackdrop variant={panel.bg} seed={index} />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 md:py-32 text-center">
        {/* 顶部：藏文 */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="mb-16 md:mb-24 text-kora-cream/85 font-serif tracking-wider leading-[2] text-base md:text-xl"
        >
          {panel.tibetan.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </motion.div>

        {/* 中段：眉头 + 主标题 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.45 }}
        >
          <p className="text-[10px] md:text-[11px] tracking-[0.45em] text-kora-cream/45 mb-7">
            {panel.eyebrow}
          </p>
          <h3 className="font-serif text-3xl md:text-5xl text-kora-cream leading-[1.5]">
            {panel.title.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h3>
        </motion.div>

        {/* 底部：低声注解 */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.72 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.85 }}
          className="mt-20 md:mt-28 text-kora-cream/65 text-sm md:text-base leading-loose font-serif max-w-xl mx-auto"
        >
          {panel.body}
        </motion.p>

        {/* 角落页码 —— 微弱，像投影片 */}
        <p className="mt-16 text-[10px] tracking-[0.5em] text-kora-cream/25">
          {String(index + 1).padStart(2, '0')} / {String(COSMIC_PANELS.length).padStart(2, '0')}
        </p>
      </div>
    </motion.section>
  );
}

/**
 * 4 种宇宙星雾背景，纯 SVG / 算法生成的点阵
 *  - vortex:  俯视黑洞螺旋
 *  - wave:    横向尘雾波
 *  - tunnel:  透视隧道（向中心汇聚）
 *  - cosmos:  广角星空 + 远端微弱地平线
 */
function CosmicBackdrop({
  variant, seed,
}: { variant: 'vortex' | 'wave' | 'tunnel' | 'cosmos'; seed: number }) {
  const reduce = useReducedMotion();

  // 用确定性的伪随机，避免 SSR 不一致
  const rand = (i: number, salt = 1) => {
    const v = Math.sin((i + 1) * (seed + salt) * 13.37) * 9999;
    return v - Math.floor(v);
  };
  const svgNumber = (value: number) => value.toFixed(4);

  // 点阵
  let dots: Array<{ x: number; y: number; r: number; o: number }> = [];

  if (variant === 'vortex') {
    // 螺旋：r 随 i 增加，θ = i * 0.32
    const N = 380;
    dots = Array.from({ length: N }, (_, i) => {
      const t = i / N;
      const angle = i * 0.34;
      const radius = 6 + t * 46 + rand(i) * 2.4;
      return {
        x: 50 + Math.cos(angle) * radius,
        y: 52 + Math.sin(angle) * radius * 0.78,
        r: 0.32 + rand(i, 2) * 0.55,
        o: 0.18 + (1 - t) * 0.55,
      };
    });
  } else if (variant === 'wave') {
    const N = 300;
    dots = Array.from({ length: N }, (_, i) => {
      const x = (i / N) * 100;
      const baseY = 48 + Math.sin(x * 0.18) * 14;
      const jitter = (rand(i) - 0.5) * 28;
      return {
        x,
        y: baseY + jitter,
        r: 0.3 + rand(i, 3) * 0.5,
        o: 0.2 + rand(i, 5) * 0.55,
      };
    });
  } else if (variant === 'tunnel') {
    const N = 360;
    dots = Array.from({ length: N }, (_, i) => {
      const angle = rand(i) * Math.PI * 2;
      // 距中心：从 8% 到 60%，但密度更靠中心
      const t = Math.pow(rand(i, 7), 1.6);
      const radius = 6 + t * 56;
      return {
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius * 0.62,
        r: 0.28 + (1 - t) * 0.7,
        o: 0.15 + (1 - t) * 0.7,
      };
    });
  } else {
    // cosmos —— 全屏星点 + 底部 18% 的"地平线"
    const N = 320;
    dots = Array.from({ length: N }, (_, i) => ({
      x: rand(i) * 100,
      y: rand(i, 2) * 82, // 底部 18% 留给地平线
      r: 0.25 + rand(i, 3) * 0.55,
      o: 0.18 + rand(i, 4) * 0.55,
    }));
  }

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* 中央微弱辐射光晕 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === 'tunnel'
              ? 'radial-gradient(circle at 50% 50%, rgba(244,236,219,0.08) 0%, rgba(0,0,0,0) 38%)'
              : variant === 'cosmos'
              ? 'radial-gradient(ellipse at 50% 70%, rgba(244,236,219,0.06) 0%, rgba(0,0,0,0) 55%)'
              : variant === 'vortex'
              ? 'radial-gradient(circle at 50% 52%, rgba(244,236,219,0.07) 0%, rgba(0,0,0,0) 30%)'
              : 'radial-gradient(ellipse at 50% 50%, rgba(244,236,219,0.05) 0%, rgba(0,0,0,0) 60%)',
        }}
      />

      <motion.svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        animate={reduce ? undefined : variant === 'vortex' ? { rotate: 360 } : undefined}
        transition={
          reduce ? undefined : variant === 'vortex' ? { duration: 240, repeat: Infinity, ease: 'linear' } : undefined
        }
      >
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={svgNumber(d.x)}
            cy={svgNumber(d.y)}
            r={svgNumber(d.r)}
            fill="#F4ECDB"
            opacity={svgNumber(d.o)}
          />
        ))}
      </motion.svg>

      {/* cosmos 变体：底部地平线 + 一个极小的人形剪影 */}
      {variant === 'cosmos' && (
        <>
          <div
            className="absolute inset-x-0 bottom-0 h-[28%]"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 35%, rgba(0,0,0,0.85) 100%)',
            }}
          />
          <svg
            viewBox="0 0 100 30"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-[6%] h-[18%] w-full"
          >
            {/* 起伏的山脊 */}
            <path
              d="M0 30 L 12 22 L 22 26 L 36 18 L 50 24 L 64 16 L 78 22 L 90 18 L 100 24 L 100 30 Z"
              fill="#000"
              opacity="0.92"
            />
            {/* 远端一个小人 */}
            <g transform="translate(50,17)">
              <circle cx="0" cy="-1.4" r="0.45" fill="#F4ECDB" opacity="0.85" />
              <line x1="0" y1="-1" x2="0" y2="1.4" stroke="#F4ECDB" strokeWidth="0.45" opacity="0.85" />
            </g>
          </svg>
        </>
      )}

      {/* tunnel 变体：中心一个极小的人影，呼应"靠山" */}
      {variant === 'tunnel' && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 w-full h-full"
        >
          <g transform="translate(50, 60)" opacity="0.85">
            <circle cx="0" cy="-0.7" r="0.45" fill="#F4ECDB" />
            <line x1="0" y1="-0.4" x2="0" y2="1.6" stroke="#F4ECDB" strokeWidth="0.4" />
          </g>
        </svg>
      )}
    </div>
  );
}

/**
 * Bardo 章节的"天梯水印"
 * SVG 高度 100%，宽度 ~140px，灰白线条；随 progress 0→1 从底端到顶端逐级亮起。
 */
function BardoSkyLadder({
  progress, opacity,
}: { progress: MotionValue<number>; opacity: MotionValue<number> }) {
  const RUNG_COUNT = 18;
  return (
    <motion.svg
      style={{ opacity }}
      viewBox={`0 0 120 ${RUNG_COUNT * 60 + 60}`}
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-[140px]"
      aria-hidden
    >
      {/* 两根立柱 */}
      <line x1="36" y1="0" x2="36" y2="100%" stroke="#F4ECDB" strokeWidth="3" strokeOpacity="0.35" strokeLinecap="round" />
      <line x1="84" y1="0" x2="84" y2="100%" stroke="#F4ECDB" strokeWidth="3" strokeOpacity="0.35" strokeLinecap="round" />
      {/* 横档 —— 一半暗一半亮，亮的随 progress 上爬 */}
      {Array.from({ length: RUNG_COUNT }).map((_, i) => {
        const y = 40 + i * 60;
        // 第 i 根从下往上的归一化位置（0 = 顶，1 = 底）
        const norm = 1 - i / (RUNG_COUNT - 1);
        return (
          <Rung key={i} y={y} progress={progress} norm={norm} />
        );
      })}
    </motion.svg>
  );
}

function Rung({ y, progress, norm }: { y: number; progress: MotionValue<number>; norm: number }) {
  // 当 progress >= norm 时，这根横档应该亮起来
  const op = useTransform(progress, [norm - 0.06, norm], [0.18, 0.95]);
  const stroke = useTransform(op, (v) => (v > 0.5 ? '#E8C66A' : '#F4ECDB'));
  return (
    <motion.line
      x1={28} y1={y} x2={92} y2={y}
      stroke={stroke}
      strokeWidth="3"
      strokeOpacity={op}
      strokeLinecap="round"
    />
  );
}

function BardoVisual({ index, caption }: { index: number; caption: string }) {
  const labels = ['ལྡེ་མིག་', 'རྡོ་བར་གསེང་', 'ཚེ་མཚོ་', 'བྱ་གཏོར་ས་', 'ཕུག་པ་'];
  const photo = BARDO_PHOTOS[index % BARDO_PHOTOS.length];

  return (
    <div className="relative mx-auto aspect-[4/5] max-h-[560px] rounded-xl border border-kora-gold/20 overflow-hidden">
      <img
        src={photo}
        alt={caption}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,8,0.2),rgba(14,10,8,0.08)_48%,rgba(14,10,8,0.84))]" />
      <span className="absolute left-5 top-5 text-[10px] tracking-[0.28em] text-kora-gold/62">{labels[index]}</span>
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-kora-black/82 to-transparent">
        <p className="text-center text-sm leading-relaxed text-kora-cream/75">{caption}</p>
      </div>
    </div>
  );
}

/* ───────────────────────── Act 4.6 · 真实问题库 ───────────────────────── */

const FAQ_ITEMS = [
  {
    q: '第一次去能转吗？',
    a: '可以，但建议先去拉萨。第一次进藏直接上 5,000 米风险高——先在拉萨 + 八廓街做 3–4 天高原适应，看自己的反应再决定。如果在拉萨已经头痛严重，就不要再上阿里。',
    hook: '完整版在《行前包·标准》第 1 章「海拔节奏」',
  },
  {
    q: '几月最合适？萨嘎达瓦是什么时候？',
    a: '5–10 月最稳定。其中 5 月中到 6 月中（藏历四月，2026 = 公历 5 月 17 日–6 月 15 日）是萨嘎达瓦月，藏人相信此时一圈抵万圈，也是路线最拥挤、最具仪式感的时候。7–8 月降雨多，9–10 月最稳定但开始冷。11–4 月封山。',
    hook: '完整版在《行前包·进阶》第 4 章「萨嘎达瓦窗口出发指引」',
  },
  {
    q: '一个人可以转吗？',
    a: '不建议独行。卓玛拉垭口（5,630 米）一旦发生失温、跌倒、剧烈高反，独行几乎没有救援机会。手机信号在大部分路段是没有的。最低标准是 2 人同行，最好加入 4 人以上小队或跟团。',
    hook: '完整版在《行前包·标准》第 3 章「7 个最易出事点」',
  },
  {
    q: '高反怎么办？药什么时候吃？',
    a: '红景天提前 7 天开始，到藏前一天停。乙酰唑胺（Diamox）125mg×2/天，进藏前一天开始，连吃 3 天。布洛芬应对头痛。重要的是：感觉头痛、恶心、严重失眠就立刻下撤，不要硬扛——肺水肿和脑水肿是会致命的。',
    hook: '完整版在《行前包·标准》第 5 章「应急流程图」（含医生审定剂量表）',
  },
  {
    q: '需要请向导吗？',
    a: '冈仁波齐转山路标清晰，理论上不需要，但实际操作中 95% 的国人都跟队或请向导，原因是：① 应急时需要熟悉当地的人；② 涉及边境证、车辆调度等手续；③ 突发宗教节庆时寺院开门时间会变。八廓街内转完全不需要向导。',
    hook: '即将开放：人文领队预约',
  },
  {
    q: '一天走完是不是危险？',
    a: '可以，但只有体能极强 + 高原经验丰富的人才建议。50+ 公里 + 翻越 5,630 米垭口 + 海拔总落差 2,000 米——18 小时连续行走在缺氧环境下，对膝盖和心肺都是高风险。常规路线是 3 天 2 夜，让身体有时间适应。',
    hook: '完整版在《行前包·标准》第 2 章「3 种行程节奏对比」',
  },
  {
    q: '卓玛拉垭口真的那么难吗？',
    a: '5,630 米是这条路最高点，凌晨出发冲顶时风大、缺氧、坡度陡。但走过的藏族朝圣者会告诉你："困难是身体的事，不是垭口的事。" 提前 60 天有氧训练 + 不在拉萨之前直接上阿里 + 凌晨慢行，绝大多数人能过。',
    hook: '体感版在 ↑ 第 4 幕 · 经历段「第 2 天 · 黎明」',
  },
  {
    q: '撤退点在哪？路上能撤吗？',
    a: '冈仁波齐有 3 个常用撤退点：哲日普寺（第 1 天终点）、卓玛拉垭口前 2 公里、祖楚寺（第 2 天终点）。从哲日普寺撤退最容易，从卓玛拉之后只能继续走完。撤退方式：找当地人骑马或徒步返回塔尔钦。',
    hook: '完整版在《行前包·标准》第 4 章「撤退点全图」',
  },
  {
    q: '路上能洗澡吗？住宿什么样？',
    a: '不能。哲日普寺、祖楚寺都是简陋的朝圣者旅店，多人通铺，没有热水，电力只够照明。¥40–80/床位。带干洗巾、湿纸巾，回到塔尔钦再洗澡。睡袋必须自带（旅店的被子不一定干净也不一定够暖）。',
    hook: '完整版在《行前包·基础》第 1 章「装备清单」',
  },
  {
    q: '走完膝盖会怎样？',
    a: '85% 的人下山后膝盖会疼 1–3 天，这是正常的。下坡比上坡更伤膝。准备：① 登山杖 2 根（一定要 2 根，不是 1 根）；② 髌骨带；③ 出发前 30 天加强股四头肌训练；④ 下坡时主动控速，不要"放飞"。',
    hook: '完整版在《行前包·标准》第 6 章「身体准备 60 天计划」',
  },
];

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-32 md:py-40 px-6 bg-gradient-kora">
      <div className="max-w-3xl mx-auto">
        <ActHeader index="04.6" zh="问答" en="དྲི་བ་དངོས་" sub="评论区里 1,000 条真实焦虑的浓缩答案" tone="faq" symbol="gakyil" />

        <div className="mt-16 space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <FAQRow
              key={i}
              item={item}
              open={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </div>

        <p className="mt-12 text-center text-kora-cream/45 text-sm">
          还有问题？ <a href="#wizard" className="text-kora-gold hover:underline">↑ 做一次决策器测试</a>，
          它会告诉你的远比 10 个问题多。
        </p>
      </div>
    </section>
  );
}

function FAQRow({
  item, open, onToggle,
}: {
  item: typeof FAQ_ITEMS[number];
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      className="border border-kora-gold/15 rounded-lg bg-kora-black/40 overflow-hidden hover:border-kora-gold/40 transition-colors"
    >
      <button
        onClick={onToggle}
        className="w-full text-left p-5 flex items-center justify-between gap-4"
      >
        <span className="text-kora-cream font-serif text-base md:text-lg">{item.q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          className="text-kora-gold text-lg shrink-0"
        >
          ⌄
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 pt-1">
              <p className="text-kora-cream/80 leading-relaxed">{item.a}</p>
              <p className="mt-4 text-kora-gold/65 text-xs tracking-[0.15em]">
                → {item.hook}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
