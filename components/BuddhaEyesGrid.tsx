'use client';

import { motion } from 'framer-motion';
import { BUDDHA_EYES, type BuddhaEye } from '@/lib/buddha-eyes';

/**
 * 唐卡佛眼 · 六联屏
 *
 * 视觉参考：唐卡佛眼海报的 3×2 卡片布局
 * 设计取舍：
 *   - 卡片用各自的"唐卡色"做背景，避免被站点深色基调吃掉
 *   - 顶部用极简 SVG 画"佛眼"，比文字更直接
 *   - 标题/象征/正文/关键词四层信息，由疏到密
 *   - hover 微抬 + 金色描边，与 ThemeGrid 卡片节奏一致
 */
export default function BuddhaEyesGrid() {
  return (
    <section className="relative px-6 py-24 md:py-32 bg-kora-dark">
      {/* 背景符饰 */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div className="absolute top-16 left-12 text-9xl text-kora-gold">༄</div>
        <div className="absolute bottom-16 right-12 text-9xl text-kora-gold">༄</div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-20"
        >
          <p className="text-kora-gold/60 text-xs tracking-[0.4em] mb-4">
            THANGKA · BUDDHA EYES
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-kora-gold tibetan-ornament">
            唐卡中的佛眼
          </h2>
          <p className="mt-5 text-kora-cream/70 leading-relaxed max-w-2xl mx-auto">
            有些文化符号之所以被反复使用，并非"神秘"，
            而是它们刚好对应了我们内心熟悉的状态。
            这六位佛与菩萨，在传统文化中更多是一种性格与价值的隐喻。
          </p>
        </motion.header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {BUDDHA_EYES.map((eye, i) => (
            <EyeCard key={eye.id} eye={eye} index={i} />
          ))}
        </div>

        <p className="mt-14 text-center text-sm text-kora-cream/50 leading-relaxed max-w-xl mx-auto">
          换个角度看，这些并不是"外在的力量"，
          <br className="hidden sm:inline" />
          而是我们每个人都可以慢慢培养的能力。
        </p>
      </div>
    </section>
  );
}

function EyeCard({ eye, index }: { eye: BuddhaEye; index: number }) {
  const { bg, accent, ink } = eye.color;
  const isLight = ink === '#1a120e';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-kora-gold/20 transition-shadow duration-300 hover:shadow-[0_18px_60px_-20px_rgba(201,161,74,0.45)]"
      style={{ backgroundColor: bg, color: ink }}
    >
      {/* 边角装饰 */}
      <span
        className="pointer-events-none absolute top-3 left-3 h-2 w-2 rounded-full"
        style={{ backgroundColor: accent, opacity: 0.6 }}
      />
      <span
        className="pointer-events-none absolute top-3 right-3 h-2 w-2 rounded-full"
        style={{ backgroundColor: accent, opacity: 0.6 }}
      />

      <div className="px-7 pt-9 pb-8 flex flex-col items-center text-center">
        <BuddhaEyeMark accent={accent} ink={ink} />

        <h3
          className="mt-7 font-serif text-2xl md:text-[26px] tracking-wide"
          style={{ color: ink }}
        >
          {eye.name}
        </h3>
        <p
          className="mt-1 text-[11px] tracking-[0.3em] uppercase"
          style={{ color: isLight ? '#7a6a4a' : accent, opacity: 0.85 }}
        >
          {eye.nameEn}
        </p>

        <p
          className="mt-3 text-sm font-medium"
          style={{ color: ink, opacity: 0.85 }}
        >
          象征 · {eye.symbol}
        </p>

        <div
          className="my-5 h-px w-12"
          style={{ backgroundColor: accent, opacity: 0.5 }}
        />

        <p
          className="text-sm leading-relaxed max-w-[28ch]"
          style={{ color: ink, opacity: 0.78 }}
        >
          {eye.description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-xs tracking-wider">
          {eye.keywords.map((kw, i) => (
            <span key={kw} className="flex items-center gap-2">
              <span style={{ color: ink, opacity: 0.9 }}>{kw}</span>
              {i < eye.keywords.length - 1 && (
                <span style={{ color: accent }}>·</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* hover 时金色光带 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
           style={{ backgroundColor: accent }} />
    </motion.article>
  );
}

/**
 * 极简佛眼 SVG —— 受唐卡"慧眼"图形启发
 * 不画具体五官，仅保留眉眼 + 中央火焰／urna 与下方旋纹（nose curl）
 */
function BuddhaEyeMark({ accent, ink }: { accent: string; ink: string }) {
  return (
    <svg
      width="120"
      height="62"
      viewBox="0 0 120 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* 眉 */}
      <path
        d="M8 16 Q26 4 46 14"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M112 16 Q94 4 74 14"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* 左眼 */}
      <ellipse cx="30" cy="26" rx="16" ry="9" stroke={ink} strokeWidth="2" fill="none" />
      <circle cx="30" cy="26" r="4.2" fill={ink} />

      {/* 右眼 */}
      <ellipse cx="90" cy="26" rx="16" ry="9" stroke={ink} strokeWidth="2" fill="none" />
      <circle cx="90" cy="26" r="4.2" fill={ink} />

      {/* 中央 urna · 智慧之火 */}
      <path
        d="M60 6 C 56 12, 56 18, 60 22 C 64 18, 64 12, 60 6 Z"
        fill={accent}
      />
      <circle cx="60" cy="26" r="2.2" fill={accent} />

      {/* 鼻旋（藏式问号状） */}
      <path
        d="M60 32 Q60 42 54 44 Q48 46 50 52 Q52 56 58 54"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
