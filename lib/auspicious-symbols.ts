/**
 * 藏地吉祥符号
 *
 * 整理自藏区民俗中最具代表性的符号系列。
 * 每条包含：藏语名 / 汉译 / 寓意 / 民间运用 / 渊源 / 一个简笔 SVG（在 SymbolMarks.tsx）。
 *
 * 用法：
 *   - /themes/symbols 页：完整卡片墙
 *   - /themes/kora 页：在意象贴近的章节里以"符号注脚"出现
 */

export type AuspiciousSymbol = {
  id: string;
  name: string;        // 中文名（汉译）
  tibetan: string;     // 藏语转写
  symbolMeaning: string; // 寓意短句
  meaning: string;     // 寓意完整段
  usage: string;       // 民间运用
  origin: string;      // 渊源
  /** 抒情版（可选）—— 每个内层数组是一段，每段若干行；用于在卡片中以诗的节奏呈现 */
  poem?: string[][];
  /** 抒情版的题款 / 收尾短句 */
  poemTagline?: string;
  /** 在 kora 页出现的章节键，用于反查 */
  koraSection?:
    | 'wizard' | 'origin' | 'meaning' | 'bardo' | 'routes'
    | 'prostration' | 'faq' | 'ret' | 'mantra';
};

/**
 * 章节键 → 多个符号
 * 同一章节可以挂多个吉祥符号，按出现顺序排列。
 */
export function symbolsForSection(
  section: NonNullable<AuspiciousSymbol['koraSection']>
): AuspiciousSymbol[] {
  return AUSPICIOUS_SYMBOLS.filter((s) => s.koraSection === section);
}

export const AUSPICIOUS_SYMBOLS: AuspiciousSymbol[] = [
  {
    id: 'lungta',
    name: '风马',
    tibetan: 'LUNG-TA · 隆达',
    symbolMeaning: '天、地、人、畜、稼的祥和与兴旺',
    meaning:
      '风马旗上可见一匹宝马，驮着燃着烈焰的宝珠，四围环列着虎、狮、鹏、龙。虎代表火、狮代表土、大鹏代表风、龙代表水，看似普通的风马族实际上蕴含着五行阴阳相生循环的寓意，与人与事物的气数、命运相关。',
    usage: '神山圣湖、寺院屋顶、民居房顶、桥梁山口，也是祈福庆典的重要元素。',
    origin:
      '藏语"隆"为风，"达"为马。其上还绘有狮、鹏、虎、龙、马五种动物，是藏区最具代表性的民俗符号。',
    koraSection: 'routes',
  },
  {
    id: 'mani-pile',
    name: '玛尼堆',
    tibetan: 'DUO-BANG · 朵帮 / MANI DO-BUN',
    symbolMeaning: '平安守护、顺遂无忧',
    meaning:
      '拉则（LA-TSE）多见于山口、山顶，最初是游牧生活的"指南针"和地界，是人与山神沟通的媒介；玛尼堆（MANI DO-BUN）意为"神堆"，刻有六字真言或佛像的石堆，是信仰的凝聚，也是移动的经书。',
    usage: '山口、垭口、寺院周围、转经道两旁。',
    origin:
      '藏语"朵帮"意为"垒起来的石头"，"玛尼"源自梵文佛经《六字真言经》的简称，最初可作为行路路标，后逐渐成为雪域大地的"祈福印记"。',
    koraSection: 'prostration',
  },
  {
    id: 'sky-ladder',
    name: '天梯',
    tibetan: 'MU-TA · 穆塔',
    symbolMeaning: '顺遂安康、连接美好、寄托思念',
    meaning:
      '传说中"天赤七王"等神灵通过天梯往返天地，藏族人民便延续了这一文化，用白灰或白漆在石头、岩壁上画天梯，以此寄托对逝者的哀思与祝福。',
    usage: '神山圣湖岩壁绘画、玛尼堆周边、民俗仪式相关装饰。',
    origin:
      '源自古老的"天梯神话"。在西藏阿里日土县的苯教岩画里，人们寻到天梯的雏形——形似"目"字的符号，是古代象雄人崇拜天地的具象体现。',
    koraSection: 'bardo',
  },
  {
    id: 'nyida',
    name: '日月（尼达）',
    tibetan: 'NYI-DA · 日月 / 日月永固符（与雍仲合称）',
    symbolMeaning: '日月同辉，阴阳和谐；觉行圆满',
    meaning:
      '太阳常呈圆形，月亮呈镰钩状，二者并列相依，构成高原文化中最具辨识度的图符之一。常与"雍仲"一起出现，合称"日月永固符"。三层寓意：光明与秩序——昼夜轮转、阴阳平衡，对自然运行规律的尊崇；吉祥与守护——在民居门楣、厨房灶壁、传统服饰上寓意家宅兴旺、生活温暖、福泽绵长；智慧与慈悲——太阳借指明澈的洞察力，月亮借指清净的利他心，二者相合喻示觉行圆满。',
    usage:
      '唐卡佛像装饰、寺院屋顶、民居门楣、厨房灶壁、藏袍头饰、地毯家具、哈达纹样、法轮装饰。藏族老人 80 白衣上的图案，也是日月。',
    origin:
      '西藏纳木错、阿里日土等地古老岩画中，距今两千至三千年的日月凿刻痕迹清晰可见。贯穿高原岩画创作的早、中、晚各阶段，与狩猎、畜牧场景共存，印证其史前渊源。常与象征"永恒"的雍仲符共同出现，表达对宇宙秩序与自然运行的朴素认知；苯教与藏传佛教均将其视为重要星象符号。',
    poem: [
      ['世界上有两样东西是亘古不变的', '一是日月星辰，二是心底信念'],
      [
        '这是过去岁月里，近乎永恒的存在',
        '先民以日月的出没来制定历法',
        '得以在迁徙生活中找到锚点',
      ],
      [
        '尼（ཉི）是太阳，达（ཟླ）是月亮',
        '紧密相依，成为人们心中的',
        '日月同辉——尼达',
      ],
      [
        '太阳是源头',
        '光芒万丈，代表智慧',
        '月亮反射太阳的光芒',
        '温和轻柔，代表慈悲',
      ],
      [
        '后来，人们将它刻入岩画',
        '日月同辉成为一种隐喻',
        '象征人们追寻光芒与内心能量',
        '永不停歇',
      ],
      [
        '新年时家家在门扉画上尼达',
        '象征辞旧迎新、吉祥永恒',
        '人们相信，日月守门',
        '护得住全家的安稳',
      ],
      [
        '也印上陶器、衣服，做成饰品',
        '把对光的渴望揉进了日常器物里',
      ],
    ],
    poemTagline: '让每一寸生活，都有光可循',
    koraSection: 'meaning',
  },
  {
    id: 'gakyil',
    name: '喜旋',
    tibetan: 'DGAV-VKHYIL · 噶奇',
    symbolMeaning: '喜乐永恒、顺遂无忧，圆融、圆满、圆觉',
    meaning:
      '代表藏民对美好日子的期盼，藏着温柔的生活智慧。常与吉祥结、万字符（雍珠）并称"三大圆满符号"。圆形结构象征无始无终、周而复始。',
    usage: '藏毯、氆氇、法器、神鼓、唐卡边框、建筑装饰、服饰纹样。',
    origin:
      '根植于藏族"圆融、圆满、圆觉"的本源哲学，体现对轮回不息、万物相生、和谐统一的宇宙观与生命观的追求。',
    koraSection: 'mantra',
  },
  {
    id: 'cross',
    name: '十字纹',
    tibetan: 'JIA-LUO · 加洛',
    symbolMeaning: '四方安宁、八方顺遂，天地相融、四方共生',
    meaning:
      '十字纹线条简洁却藏着深厚内涵，横竖交错间暗合"天地相融、四方共生"的理念，承载着茶马古道上多民族文化交融的痕迹，最早见于藏式氆氇织物。',
    usage: '民居碉楼门窗、藏袍织物、地毯家具、首饰纹样。',
    origin:
      '早在距今 3500–4000 年的山南昌果沟新石器时代遗址中，出土的陶片上就已出现大量十字纹，后逐渐融入藏式织物，成为辨识度极高的传统纹样。',
    koraSection: 'origin',
  },
  {
    id: 'yungdrung',
    name: '万字纹',
    tibetan: 'YUNG-DRUNG · 雍仲',
    symbolMeaning: '永恒圆满、万福汇聚，循环往复、生生不息',
    meaning:
      '藏着"循环往复、生生不息"的美好期许，跨越千年，融合了上古民俗与藏族审美。既是寺院建筑上的庄重装饰，也是藏民日常器物上的吉祥印记。',
    usage: '唐卡壁画、寺院建筑、玛尼石、服饰地毯、哈达装饰。',
    origin:
      '阿里日土岩画中的雍仲符号源自太阳图案演变而来，是原始苯教的吉祥标志。后融入藏族传统审美与生活哲学，是藏区最古老的吉祥符号之一。',
    koraSection: 'ret',
  },
  {
    id: 'mani-wheel',
    name: '转经筒',
    tibetan: 'MANI KHORLO · 嘛呢廓罗',
    symbolMeaning: '每转一圈，就是一次诵经；向内、向上、向心',
    meaning:
      '上方圆筒、下方握把，由金属、木材、石料制作，中心可镶嵌绿松石、红玛瑙。筒里卷有经书，筒外刻着六字真言——所以也称"嘛呢廓罗"。顺时针旋转（即"右旋"）是向内、向上、向心的方向，使能量向内汇聚、向上生长。',
    usage:
      '寺院转经廊、八廓街、转经道两旁；藏民日常随身携带的手转经筒，也常见于桑烟之上的风转经筒、水转经筒。',
    origin:
      '藏地独特的"冥想训练"。转动它，仿若日升日落、星河流转——使人对天地虔诚、对自我诚恳，为亲人祈愿，也为众生祈福。',
    koraSection: 'meaning',
  },
];

/** 通过章节键反查符号（kora 页用） */
export function symbolForSection(
  section: NonNullable<AuspiciousSymbol['koraSection']>
): AuspiciousSymbol | undefined {
  return AUSPICIOUS_SYMBOLS.find((s) => s.koraSection === section);
}
