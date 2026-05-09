'use client';

import { motion } from 'framer-motion';
import { AUSPICIOUS_SYMBOLS, type AuspiciousSymbol } from '@/lib/auspicious-symbols';
import { SymbolMark } from '@/components/SymbolMarks';

/**
 * 藏地吉祥符号 · 卡片墙
 *
 * 视觉参考：小红书"吉祥符号"系列拼贴
 *   - 深蓝底（药师琉璃色），白色简笔图，金色名号
 *   - 顶部带"JI XIANG FU HAO"小英文行
 *   - 底部一段竖排式渊源（这里用淡米白边框线代替）
 */
export default function AuspiciousSymbolsGrid() {
  return (
    <section className="relative px-6 py-24 md:py-32 bg-kora-black">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 text-[14rem] text-kora-gold leading-none">༄</div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-20"
        >
          <p className="text-kora-gold/60 text-xs tracking-[0.5em] mb-4">
            JI · XIANG · FU · HAO
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-kora-gold tibetan-ornament">
            藏地吉祥符号
          </h2>
          <p className="mt-5 text-kora-cream/70 leading-relaxed max-w-2xl mx-auto">
            它们不是装饰，
            <br className="sm:hidden" />
            是藏地人对美好生活的全部期许 —— 八种祝福，八种美好。
          </p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {AUSPICIOUS_SYMBOLS.map((sym, i) => (
            <SymbolCard key={sym.id} sym={sym} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SymbolCard({ sym, index }: { sym: AuspiciousSymbol; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="relative overflow-hidden rounded-2xl border border-kora-gold/15 transition-shadow duration-300 hover:border-kora-gold/40 hover:shadow-[0_24px_60px_-24px_rgba(31,63,134,0.6)]"
      style={{
        // 药师琉璃蓝（与图片底色接近）
        backgroundColor: '#0F2A52',
      }}
    >
      {/* 顶部 eyebrow */}
      <div className="px-6 pt-6 flex items-center justify-between text-[10px] tracking-[0.4em] text-kora-cream/55">
        <span>JI · XIANG · FU · HAO</span>
        <span className="font-serif text-[11px] text-kora-cream/40">藏 · 地 · 符 · 号</span>
      </div>

      <div className="px-6 pt-7 pb-6 flex gap-5">
        {/* 简笔图 */}
        <div className="shrink-0">
          <SymbolMark id={sym.id} size={72} color="#F4ECDB" />
          <div className="mt-3">
            <p className="font-serif text-xl text-kora-gold tracking-wide">{sym.name}</p>
            <p className="text-[10px] tracking-[0.25em] text-kora-cream/45 mt-1">藏地符号</p>
          </div>
        </div>

        {/* 文字内容 */}
        <div className="min-w-0 flex-1 text-kora-cream/85 text-[13px] leading-relaxed">
          <p className="text-kora-gold/80 text-xs tracking-widest mb-1">寓意</p>
          <p className="mb-3">{sym.symbolMeaning}</p>

          <p className="text-kora-gold/80 text-xs tracking-widest mb-1">民间运用</p>
          <p className="mb-3 text-kora-cream/70 line-clamp-3">{sym.usage}</p>

          <p className="text-kora-cream/55 text-[12px] leading-relaxed">{sym.meaning}</p>
        </div>
      </div>

      {/* 抒情版（可选）—— 像在卡片里夹了一页诗 */}
      {sym.poem && (
        <div className="mx-6 mb-6 rounded-lg border border-kora-cream/12 bg-black/20 px-5 py-5">
          <p className="text-center text-[10px] tracking-[0.5em] text-kora-cream/40 mb-4">
            ◈ A POEM
          </p>
          <div className="space-y-3.5">
            {sym.poem.map((stanza, i) => (
              <div key={i} className="text-kora-cream/85 font-serif text-[13px] leading-[2] text-center">
                {stanza.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </div>
            ))}
          </div>
          {sym.poemTagline && (
            <>
              <span className="mt-5 mx-auto block h-px w-12 bg-kora-gold/40" />
              <p className="mt-3 text-center font-serif text-[14px] tracking-wide text-kora-gold/95">
                {sym.poemTagline}
              </p>
            </>
          )}
        </div>
      )}

      {/* 底部渊源条 */}
      <div className="mx-6 mb-6 border-t border-dashed border-kora-cream/25 pt-3">
        <p className="text-[11px] text-kora-cream/55 leading-relaxed">
          <span className="text-kora-gold/70 mr-2">渊源</span>
          {sym.origin}
        </p>
        <p className="mt-2 text-[10px] tracking-[0.3em] text-kora-cream/35">
          {sym.tibetan}
        </p>
      </div>
    </motion.article>
  );
}
