'use client';

import { useState } from 'react';
import { KORA_PHOTOS } from '@/lib/kora-photos';

/**
 * 影像插槽 —— 找不到图就优雅回落到深色山影渐变。
 *
 * 用法：
 *   <KoraPhoto slot="hero-peak" className="absolute inset-0" />
 *
 * 你只需把生成 / 拍摄好的文件按 lib/kora-photos.ts 里的 file 字段命名，
 * 放到 /public/images/kora/ 即可，不需要改这里。
 */
export default function KoraPhoto({
  slot,
  className,
  imgClassName,
  overlay = 'auto',
  priority = false,
}: {
  slot: keyof typeof KORA_PHOTOS;
  className?: string;
  imgClassName?: string;
  /** 'auto' = 顶部到底部的暗色渐变；'none' = 无叠加；'dim' = 整张压暗 */
  overlay?: 'auto' | 'none' | 'dim';
  priority?: boolean;
}) {
  const cfg = KORA_PHOTOS[slot];
  const [errored, setErrored] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      {!errored && (
        <img
          src={cfg.file}
          alt={cfg.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setErrored(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName ?? ''}`}
          style={{ objectPosition: cfg.focal ?? 'center' }}
        />
      )}

      {/* fallback：与现有 Hero 风格一致的暗色渐变 + 微弱山影 */}
      {errored && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(201,161,74,0.18),transparent_55%),linear-gradient(180deg,#0e0a08_0%,#1a120e_60%,#3a1a14_100%)]">
          <svg
            viewBox="0 0 1440 600"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-2/3 w-full opacity-60"
            aria-hidden
          >
            <path
              d="M0 600 L 240 360 L 360 420 L 540 240 L 720 340 L 920 280 L 1200 380 L 1440 320 L 1440 600 Z"
              fill="#0e0a08"
              stroke="#C9A14A"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          </svg>
          <div className="absolute inset-x-0 bottom-3 text-center text-[10px] tracking-[0.3em] text-kora-cream/30 uppercase">
            slot · {cfg.id}
          </div>
        </div>
      )}

      {overlay === 'auto' && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,10,8,0.4) 0%, rgba(14,10,8,0.0) 32%, rgba(14,10,8,0.0) 60%, rgba(14,10,8,0.85) 100%)',
          }}
        />
      )}
      {overlay === 'dim' && (
        <div className="pointer-events-none absolute inset-0 bg-kora-black/45" />
      )}
    </div>
  );
}
