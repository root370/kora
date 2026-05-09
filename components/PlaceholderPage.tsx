'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PlaceholderPage({
  title,
  titleEn,
  symbol,
  description,
}: {
  title: string;
  titleEn: string;
  symbol: string;
  description: string;
}) {
  return (
    <div className="min-h-screen bg-gradient-kora flex flex-col items-center justify-center px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl"
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-9xl text-kora-gold mb-8"
        >
          {symbol}
        </motion.div>

        <h1 className="text-5xl md:text-6xl font-serif text-kora-gold mb-4 tibetan-ornament">
          {title}
        </h1>
        <p className="text-2xl font-display italic text-kora-cream/60 mb-8">
          {titleEn}
        </p>
        <p className="text-xl text-kora-cream/70 mb-12 leading-relaxed">
          {description}
        </p>

        <div className="bg-kora-dark/50 border border-kora-gold/20 rounded-lg p-8 mb-8">
          <p className="text-kora-cream/60 mb-4">
            此主题内容正在精心策划中，敬请期待...
          </p>
          <p className="text-sm text-kora-cream/40">
            我们正在收集资料、整理内容、设计交互体验，<br />
            为你呈现最完整、最美的藏区文化展厅
          </p>
        </div>

        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-kora-gold text-kora-black px-8 py-3 rounded-lg font-semibold hover:bg-kora-gold/90 transition-colors"
          >
            返回首页
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}
