/**
 * 唐卡佛眼 · 六位佛/菩萨的颜色与象征
 *
 * 数据来源：传统藏传佛教文化中的常见象征意义
 * 用法：在 /themes/symbols 页用作"佛眼"模块的核心内容
 *
 * 颜色字段说明：
 *   bg     —— 卡片主背景（贴近唐卡原色）
 *   accent —— 文字/装饰强调色，用于关键词与分隔点
 *   ink    —— 标题与正文颜色，与 bg 形成对比
 */

export type BuddhaEye = {
  id: string;
  name: string;       // 中文名称
  nameEn: string;     // 英文/转写
  symbol: string;     // 一句话象征
  description: string; // 文化解读
  keywords: [string, string, string]; // 关键词三联
  color: {
    bg: string;
    accent: string;
    ink: string;
  };
};

export const BUDDHA_EYES: BuddhaEye[] = [
  {
    id: 'black-jambhala',
    name: '黑财神',
    nameEn: 'Black Jambhala',
    symbol: '守护与责任感',
    description:
      '在传统文化中，黑财神代表守护与责任，提醒我们以稳健的态度面对生活，珍惜资源，脚踏实地创造价值。',
    keywords: ['守护', '稳健', '珍惜'],
    color: {
      bg: '#1E3A6B',     // 深蓝
      accent: '#C9A14A', // 金
      ink: '#F4ECDB',
    },
  },
  {
    id: 'white-tara',
    name: '白度母',
    nameEn: 'White Tara',
    symbol: '慈悲与包容',
    description:
      '白度母在文化中象征慈悲与包容，提醒我们以平和、善意的心对待自己与他人，培养内在的温柔与同理心。',
    keywords: ['慈悲', '包容', '平和'],
    color: {
      bg: '#F4ECDB',     // 米白
      accent: '#C9A14A',
      ink: '#1a120e',
    },
  },
  {
    id: 'yellow-jambhala',
    name: '黄财神',
    nameEn: 'Yellow Jambhala',
    symbol: '富足与分享',
    description:
      '黄财神在传统文化中象征富足与分享，提醒我们通过勤奋与智慧创造稳定的生活，并乐于分享，共同成长。',
    keywords: ['富足', '分享', '成长'],
    color: {
      bg: '#D4A93C',     // 暖金黄
      accent: '#1a120e',
      ink: '#1a120e',
    },
  },
  {
    id: 'manjushri',
    name: '文殊菩萨',
    nameEn: 'Manjushri',
    symbol: '智慧与洞察力',
    description:
      '文殊菩萨在文化中代表智慧与洞察，提醒我们保持好奇心，通过学习与思考，不断提升认知，找到更清晰的方向。',
    keywords: ['智慧', '学习', '洞察'],
    color: {
      bg: '#E8B844',     // 亮黄
      accent: '#1a120e',
      ink: '#1a120e',
    },
  },
  {
    id: 'green-tara',
    name: '绿度母',
    nameEn: 'Green Tara',
    symbol: '行动与关怀',
    description:
      '绿度母在文化中象征行动力与关怀，鼓励我们以善行利益他人，在生活中践行慈悲与担当，让善意成为日常。',
    keywords: ['行动', '关怀', '担当'],
    color: {
      bg: '#2F6E5C',     // 沉绿
      accent: '#E8C66A',
      ink: '#F4ECDB',
    },
  },
  {
    id: 'medicine-buddha',
    name: '药师佛',
    nameEn: 'Medicine Buddha',
    symbol: '健康与自律',
    description:
      '药师佛在文化中代表对健康与自律的重视，提醒我们关爱身心，保持良好的生活习惯，追求内外的平衡与和谐。',
    keywords: ['健康', '自律', '平衡'],
    color: {
      bg: '#1F3F86',     // 药师琉璃蓝
      accent: '#E8C66A',
      ink: '#F4ECDB',
    },
  },
];
