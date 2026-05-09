import Link from 'next/link';
import BuddhaEyesGrid from '@/components/BuddhaEyesGrid';
import AuspiciousSymbolsGrid from '@/components/AuspiciousSymbolsGrid';

export default function SymbolsPage() {
  return (
    <main className="min-h-screen bg-gradient-kora">
      {/* 顶部导航回链 */}
      <div className="px-6 pt-8">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="text-xs tracking-[0.3em] text-kora-cream/50 hover:text-kora-gold transition"
          >
            ← BACK · 返回首页
          </Link>
        </div>
      </div>

      {/* 章节标题 */}
      <section className="px-6 pt-10 pb-6 text-center">
        <p className="text-kora-gold/60 text-xs tracking-[0.4em] mb-4">
          THEME · SYMBOLS
        </p>
        <h1 className="text-5xl md:text-6xl font-serif text-kora-gold mb-3 tibetan-ornament">
          符号
        </h1>
        <p className="text-base md:text-lg text-kora-cream/65 max-w-2xl mx-auto">
          经幡、法轮、八宝、唐卡色彩、佛眼……
          <br />
          先从"看得见的图案"开始，理解一种文化看待世界的方式。
        </p>
      </section>

      {/* 模块 1 · 佛眼 */}
      <BuddhaEyesGrid />

      {/* 模块 2 · 吉祥符号 */}
      <AuspiciousSymbolsGrid />

      {/* 占位：其他符号系列 */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto rounded-2xl border border-kora-gold/15 bg-kora-black/60 p-8 text-center">
          <p className="text-kora-cream/60">
            下一组：
            <span className="text-kora-gold mx-2">经幡 · 法轮 · 八吉祥（雍仲、吉祥结、宝瓶……）</span>
            正在整理中
          </p>
        </div>
      </section>
    </main>
  );
}
