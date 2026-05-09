/**
 * 藏地吉祥符号 · 简笔标识
 *
 * 与 lib/auspicious-symbols.ts 一一对应。
 * 全部用单色描边，跟着传入的 color 走，方便在不同背景下复用。
 */

type MarkProps = {
  size?: number;
  color?: string;
  className?: string;
};

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 64 64',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  className,
  'aria-hidden': true,
});

export function LungtaMark({ size = 64, color = 'currentColor', className }: MarkProps) {
  // 风马：奔马 + 头顶火焰宝珠
  return (
    <svg {...baseProps(size, className)}>
      {/* 火焰宝珠 */}
      <path
        d="M30 6 C 28 10, 28 13, 32 14 C 36 13, 36 10, 34 6 Q 32 3 30 6 Z"
        stroke={color} strokeWidth="1.6" strokeLinejoin="round"
      />
      <circle cx="32" cy="18" r="2" fill={color} />
      {/* 鬃 */}
      <path d="M16 30 L 13 26 M 19 28 L 17 23 M 22 27 L 21 22"
        stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      {/* 头与身 */}
      <path
        d="M14 32 Q 20 24 30 26 Q 38 27 44 32 Q 50 36 52 42"
        stroke={color} strokeWidth="1.8" strokeLinecap="round" fill="none"
      />
      {/* 腹 */}
      <path d="M22 36 Q 32 42 46 38" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* 四腿 */}
      <path d="M22 36 L 18 50 M 28 38 L 26 52 M 38 39 L 40 52 M 46 38 L 50 50"
        stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      {/* 尾 */}
      <path d="M52 42 Q 58 44 56 50" stroke={color} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* 眼 */}
      <circle cx="18" cy="32" r="0.9" fill={color} />
    </svg>
  );
}

export function ManiPileMark({ size = 64, color = 'currentColor', className }: MarkProps) {
  // 玛尼堆：石头堆叠
  return (
    <svg {...baseProps(size, className)}>
      <path d="M22 50 L 42 50" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      {/* 底层 3 块 */}
      <path d="M16 44 L 22 38 L 30 38 L 32 44 Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M32 44 L 36 38 L 44 38 L 48 44 Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      {/* 中层 2 块 */}
      <path d="M22 38 L 26 32 L 34 32 L 36 38 Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M36 38 L 40 32 L 46 32 L 44 38 Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      {/* 顶 */}
      <path d="M28 32 L 32 24 L 38 24 L 40 32 Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      {/* 真言 ❀ */}
      <text x="32" y="30" textAnchor="middle" fontSize="6" fill={color} opacity="0.85">ༀ</text>
    </svg>
  );
}

export function SkyLadderMark({ size = 64, color = 'currentColor', className }: MarkProps) {
  // 天梯：竖梯
  return (
    <svg {...baseProps(size, className)}>
      <path d="M24 8 L 24 56" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M40 8 L 40 56" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      {[12, 20, 28, 36, 44, 52].map((y) => (
        <path key={y} d={`M24 ${y} L 40 ${y}`} stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      ))}
      {/* 顶端微微上扬，呼应"通天" */}
      <path d="M24 8 Q 32 4 40 8" stroke={color} strokeWidth="1.4" fill="none" />
    </svg>
  );
}

export function NyidaMark({ size = 64, color = 'currentColor', className }: MarkProps) {
  // 尼达：弯月托日
  return (
    <svg {...baseProps(size, className)}>
      {/* 月牙 */}
      <path
        d="M14 38 Q 16 56 36 56 Q 56 56 54 38 Q 50 50 34 50 Q 18 50 14 38 Z"
        stroke={color} strokeWidth="1.8" strokeLinejoin="round"
      />
      {/* 日 */}
      <circle cx="40" cy="30" r="9" stroke={color} strokeWidth="1.8" />
      <circle cx="40" cy="30" r="3" fill={color} />
      {/* 火苗 */}
      <path
        d="M40 16 Q 38 12 40 8 Q 42 12 40 16 Z"
        stroke={color} strokeWidth="1.4" strokeLinejoin="round"
      />
    </svg>
  );
}

export function GakyilMark({ size = 64, color = 'currentColor', className }: MarkProps) {
  // 喜旋：三弧旋
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="32" cy="32" r="22" stroke={color} strokeWidth="1.6" />
      {/* 三个内旋弧 */}
      <path
        d="M32 14 Q 38 22 32 32 Q 22 32 14 26"
        stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round"
      />
      <path
        d="M50 38 Q 40 38 32 32 Q 32 42 38 50"
        stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round"
      />
      <path
        d="M26 50 Q 26 40 32 32 Q 22 32 16 38"
        stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.85"
      />
      <circle cx="32" cy="32" r="2.4" fill={color} />
    </svg>
  );
}

export function CrossMark({ size = 64, color = 'currentColor', className }: MarkProps) {
  // 十字纹：粗笔横竖 + 四端微收（呼应织物笔触）
  return (
    <svg {...baseProps(size, className)}>
      <path
        d="M32 8 L 32 56"
        stroke={color}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M8 32 L 56 32"
        stroke={color}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* 四角小点 —— 织物质感 */}
      <circle cx="14" cy="14" r="0.9" fill={color} opacity="0.45" />
      <circle cx="50" cy="14" r="0.9" fill={color} opacity="0.45" />
      <circle cx="14" cy="50" r="0.9" fill={color} opacity="0.45" />
      <circle cx="50" cy="50" r="0.9" fill={color} opacity="0.45" />
    </svg>
  );
}

export function YungdrungMark({ size = 64, color = 'currentColor', className }: MarkProps) {
  // 万字纹（雍仲）—— 苯教左旋"卐"，四肢钩回
  // 路径用粗描边模拟手绘笔触
  return (
    <svg {...baseProps(size, className)}>
      <g
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* 中央十字 */}
        <path d="M32 12 L 32 52" />
        <path d="M12 32 L 52 32" />
        {/* 四个钩 —— 左旋（雍仲方向） */}
        <path d="M32 12 L 20 12" />
        <path d="M52 32 L 52 20" />
        <path d="M32 52 L 44 52" />
        <path d="M12 32 L 12 44" />
      </g>
    </svg>
  );
}

export function ManiWheelMark({ size = 64, color = 'currentColor', className }: MarkProps) {
  // 转经筒：顶端宝顶 + 主体圆筒（带六字真言竖向条纹）+ 握把 + 旁边一颗悬挂的"擦擦"小球
  return (
    <svg {...baseProps(size, className)}>
      {/* 顶端宝顶（火焰宝珠） */}
      <path
        d="M32 4 C 30 8, 30 11, 32 12 C 34 11, 34 8, 32 4 Z"
        stroke={color} strokeWidth="1.4" strokeLinejoin="round"
      />
      <line x1="32" y1="13" x2="32" y2="16" stroke={color} strokeWidth="1.4" />
      {/* 顶盖 */}
      <ellipse cx="32" cy="17" rx="12" ry="2.4" stroke={color} strokeWidth="1.6" />
      {/* 主体圆筒 */}
      <path
        d="M20 17 L 20 40 Q 20 43 32 43 Q 44 43 44 40 L 44 17"
        stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill="none"
      />
      {/* 顶部一圈彩边（用淡色环模拟） */}
      <path d="M20 21 L 44 21" stroke={color} strokeWidth="1.2" opacity="0.55" />
      <path d="M20 38 L 44 38" stroke={color} strokeWidth="1.2" opacity="0.55" />
      {/* 中段六字真言条纹 */}
      {[24.5, 28, 31.5, 35].map((x) => (
        <line
          key={x}
          x1={x} y1="24" x2={x} y2="35"
          stroke={color} strokeWidth="1.1" strokeLinecap="round" opacity="0.85"
        />
      ))}
      {/* 中心宝石（绿松石/红玛瑙的位置） */}
      <circle cx="32" cy="29.5" r="1.6" fill={color} />
      {/* 底盘 */}
      <ellipse cx="32" cy="43" rx="12" ry="2.4" stroke={color} strokeWidth="1.6" />
      {/* 握把 */}
      <line x1="32" y1="44" x2="32" y2="58" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="60" r="2" stroke={color} strokeWidth="1.4" />
      {/* 悬挂坠：从底盘右侧一截链子 + 小球（让人一眼认出旋转坠） */}
      <path
        d="M44 41 Q 50 44 52 50"
        stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round"
      />
      <circle cx="53.5" cy="52" r="2.6" stroke={color} strokeWidth="1.4" />
    </svg>
  );
}

/** 按 id 渲染对应符号 */
export function SymbolMark({
  id,
  size = 64,
  color = 'currentColor',
  className,
}: MarkProps & { id: string }) {
  switch (id) {
    case 'lungta':     return <LungtaMark size={size} color={color} className={className} />;
    case 'mani-pile':  return <ManiPileMark size={size} color={color} className={className} />;
    case 'sky-ladder': return <SkyLadderMark size={size} color={color} className={className} />;
    case 'nyida':      return <NyidaMark size={size} color={color} className={className} />;
    case 'gakyil':     return <GakyilMark size={size} color={color} className={className} />;
    case 'cross':      return <CrossMark size={size} color={color} className={className} />;
    case 'yungdrung':  return <YungdrungMark size={size} color={color} className={className} />;
    case 'mani-wheel': return <ManiWheelMark size={size} color={color} className={className} />;
    default:           return null;
  }
}
