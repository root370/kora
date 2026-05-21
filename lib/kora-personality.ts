export type PersonalityId =
  | 'snowline'
  | 'festivalLamp'
  | 'lakeWalker'
  | 'cartographer'
  | 'windHorse'
  | 'guardian';

export type SafetyLevel = 'ready' | 'guided' | 'prepare' | 'pause';

export type ProfileAnswerValue = string | string[];
export type ProfileAnswerMap = Record<string, ProfileAnswerValue | undefined>;

type PersonalityScores = Partial<Record<PersonalityId, number>>;

export type ProfileOption = {
  id: string;
  label: string;
  detail: string;
  personality?: PersonalityScores;
  safety?: number;
  hardPause?: boolean;
  forcePrepare?: boolean;
  guideNeed?: number;
  timing?: 'now' | 'seasonal' | 'later';
  exclusive?: boolean;
};

export type ProfileQuestion = {
  id: string;
  section: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  multiple?: boolean;
  options: ProfileOption[];
};

export type Personality = {
  id: PersonalityId;
  name: string;
  nameEn: string;
  symbol: string;
  colors: {
    primary: string;
    secondary: string;
    ink: string;
  };
  keywords: string[];
  oneLine: string;
  deepRead: string;
  suitedEntry: string;
  suitedRoutes: string[];
  avoid: string;
  blindSpot: string;
  consultAngle: string;
};

export type SafetyProfile = {
  level: SafetyLevel;
  label: string;
  badge: string;
  summary: string;
  guideNeed: string;
  intensity: string;
  safeSteps: string[];
  cautions: string[];
  ctaLabel: string;
};

export type ResultDecision = {
  fit: string;
  timing: string;
  route: string;
  routeNow: string;
  routeLater: string;
  routeAvoid: string;
  intensity: string;
  guide: string;
  nextStep: string;
};

export type KoraProfileResult = {
  personality: Personality;
  safety: SafetyProfile;
  dominantScores: Array<{ id: PersonalityId; name: string; score: number }>;
  timing: 'now' | 'seasonal' | 'later';
  decision: ResultDecision;
  consultationPrompts: string[];
  riskNotes: string[];
  shareLine: string;
  routeLine: string;
  reportIntro: string;
};

export const KORA_PERSONALITIES: Record<PersonalityId, Personality> = {
  snowline: {
    id: 'snowline',
    name: '雪线行者',
    nameEn: 'Snowline Walker',
    symbol: '△',
    colors: {
      primary: '#F4ECDB',
      secondary: '#4A8B8E',
      ink: '#160908',
    },
    keywords: ['目标感', '体能', '挑战', '敬畏'],
    oneLine: '你不是只想看见神山，你想用身体确认自己走到了那里。',
    deepRead:
      '你对藏地的向往带着清晰目标，容易被高海拔、长距离和完成感吸引。你的优势是行动力和训练意识，真正需要被提醒的是：转山不是征服，安全下撤也是完成的一部分。',
    suitedEntry: '高强度转山前的安全评估',
    suitedRoutes: ['冈仁波齐 3 天经典转山', '梅里外转的入门段', '阿尼玛卿需谨慎评估'],
    avoid: '不要第一次进藏就直奔 5,000 米以上强转山，也不要把一天走完当作荣誉。',
    blindSpot: '容易低估睡眠、高反、失温和同伴状态对判断力的影响。',
    consultAngle: '适合做体能与装备审查、海拔节奏评估、强度路线咨询。',
  },
  festivalLamp: {
    id: 'festivalLamp',
    name: '节令寻灯者',
    nameEn: 'Festival Lamp Seeker',
    symbol: '✦',
    colors: {
      primary: '#C9A14A',
      secondary: '#A8281D',
      ink: '#160908',
    },
    keywords: ['节日', '仪式', '时间窗口', '现场'],
    oneLine: '你不是为了抵达某座山，而是为了赶上一段正在发生的时间。',
    deepRead:
      '你会被节日、法会、灯火、转经的人群和地方时间吸引。你适合用节令作为入口进入藏地，但越是重大节日，住宿、交通和拥挤程度越需要提前判断。',
    suitedEntry: '围绕藏地节日设计低到中强度旅行',
    suitedRoutes: ['萨嘎达瓦月的冈仁波齐周边', '拉萨燃灯节与寺院线路', '雪顿节与拉萨人文线'],
    avoid: '不要只盯着“值得去”的日期，忽略节日期间的住宿、交通和身体适应。',
    blindSpot: '容易被现场感打动，但对行程复杂度和人流压力估计不足。',
    consultAngle: '适合做节日窗口判断、住宿交通预案、当地陪伴与讲解匹配。',
  },
  lakeWalker: {
    id: 'lakeWalker',
    name: '湖畔慢行者',
    nameEn: 'Lake-Side Drifter',
    symbol: '≈',
    colors: {
      primary: '#4A8B8E',
      secondary: '#1E3A6B',
      ink: '#F4ECDB',
    },
    keywords: ['风景', '情绪', '舒适', '慢节奏'],
    oneLine: '你想去藏地，不是为了证明什么，而是想让身心慢慢安静下来。',
    deepRead:
      '你对湖泊、光线、风和缓慢移动更敏感。你适合从低强度、审美和舒适度相对可控的路线进入藏地，先建立高原经验，再决定是否走向真正的转山。',
    suitedEntry: '第一次进藏的慢节奏路线',
    suitedRoutes: ['拉萨 + 羊湖轻行程', '纳木错谨慎适应线', '川西低强度转山体验'],
    avoid: '不要被照片直接带到高海拔强路线，真实住宿、路况和缺氧会改变体验。',
    blindSpot: '容易对高原生活条件有浪漫化想象。',
    consultAngle: '适合做第一次进藏路线咨询、舒适型行程规划、低强度路线筛选。',
  },
  cartographer: {
    id: 'cartographer',
    name: '经纬观察者',
    nameEn: 'Cultural Cartographer',
    symbol: '⌖',
    colors: {
      primary: '#D97A3C',
      secondary: '#C9A14A',
      ink: '#160908',
    },
    keywords: ['人文', '历史', '解释', '脉络'],
    oneLine: '你想看的不是景点本身，而是景点背后的来龙去脉。',
    deepRead:
      '你更在意“为什么”。寺院空间、地方历史、仪式顺序、古道与王朝遗迹，会比单纯打卡更能打动你。你适合有人解释的深度线路，也适合把转山放进更大的文化地图里理解。',
    suitedEntry: '文化讲解型深度旅行',
    suitedRoutes: ['八廓街与拉萨寺院线', '古格王朝与阿里人文线', '冈仁波齐文化理解线'],
    avoid: '不要把行程排得太满，信息过载会让真正的现场感变薄。',
    blindSpot: '容易研究很多资料，却迟迟不能形成出发决策。',
    consultAngle: '适合做文化路线咨询、讲解型地陪匹配、节奏和主题取舍。',
  },
  windHorse: {
    id: 'windHorse',
    name: '风马旅人',
    nameEn: 'Wind Horse Roamer',
    symbol: '〰',
    colors: {
      primary: '#1E3A6B',
      secondary: '#4A8B8E',
      ink: '#F4ECDB',
    },
    keywords: ['自由', '未知', '弹性', '边界'],
    oneLine: '你喜欢把路留给风，但高原需要你提前画好边界。',
    deepRead:
      '你有很强的临场好奇心，也愿意接受未知。这样的能量适合藏地，但高原最怕“临时加码”。你需要的不是被管住，而是一条最低安全线：何时停、何时撤、何时找人。',
    suitedEntry: '弹性旅行的安全边界设计',
    suitedRoutes: ['川西/甘南弹性路线', '拉萨周边开放式探索', '低强度转山体验'],
    avoid: '不要临时决定上强度、独自进无人区或把天气窗口当作小事。',
    blindSpot: '容易不爱做计划，等问题发生时才发现没有退路。',
    consultAngle: '适合做最低安全预案、弹性路线边界、地陪兜底咨询。',
  },
  guardian: {
    id: 'guardian',
    name: '同行守护者',
    nameEn: 'Companion Guardian',
    symbol: '◎',
    colors: {
      primary: '#A8281D',
      secondary: '#C9A14A',
      ink: '#F4ECDB',
    },
    keywords: ['谨慎', '陪伴', '安全', '安心'],
    oneLine: '你真正需要的不是被说服出发，而是知道自己会被认真照看。',
    deepRead:
      '你想去，但你也清楚高原不是普通旅行。你对陪伴、可靠信息、应急预案和被理解的节奏很敏感。你适合从有人解释、有人照应、强度可控的方式进入藏地。',
    suitedEntry: '有人陪伴的第一次进藏或轻转山',
    suitedRoutes: ['第一次进藏安心路线', '女性友好/家庭友好小队', '八廓街内转与轻朝圣'],
    avoid: '不要因为害怕踩坑就无限拖延，也不要被低价团替你做决定。',
    blindSpot: '容易把所有不确定都交给外部安排，忘了建立自己的判断。',
    consultAngle: '适合做 1v1 行前安心咨询、靠谱当地陪伴匹配、避坑清单。',
  },
};

export const KORA_PROFILE_QUESTIONS: ProfileQuestion[] = [
  {
    id: 'pull',
    section: '动机',
    eyebrow: 'Step 01 · Why',
    title: '你最初为什么想去藏地？',
    subtitle: '先别想攻略，选最接近你心里那个画面的答案。',
    options: [
      {
        id: 'mountain',
        label: '想亲自走到神山脚下，完成一次真正的挑战',
        detail: '目标感强，愿意用身体进入这件事。',
        personality: { snowline: 4 },
      },
      {
        id: 'festival',
        label: '想赶上一场节日、法会或转经人群',
        detail: '你被“正在发生的时间”吸引。',
        personality: { festivalLamp: 4 },
        timing: 'seasonal',
      },
      {
        id: 'landscape',
        label: '想看湖、风、云和高原上慢下来的自己',
        detail: '你更在意情绪和风景的密度。',
        personality: { lakeWalker: 4 },
      },
      {
        id: 'culture',
        label: '想看懂寺院、历史和转山背后的脉络',
        detail: '你需要解释，而不只是抵达。',
        personality: { cartographer: 4 },
      },
      {
        id: 'unknown',
        label: '想离开熟悉生活，去一条不太确定的路上',
        detail: '你享受开放感，但需要边界。',
        personality: { windHorse: 4 },
      },
      {
        id: 'companions',
        label: '想去，但希望有人帮我判断、陪我走稳',
        detail: '你需要安心，而不是被催着勇敢。',
        personality: { guardian: 4 },
        guideNeed: 2,
      },
    ],
  },
  {
    id: 'travelStyle',
    section: '方式',
    eyebrow: 'Step 02 · How',
    title: '你更喜欢怎样旅行？',
    subtitle: '不是判断好坏，而是判断你适合怎样进入藏地。',
    options: [
      {
        id: 'goal',
        label: '有明确目标，愿意为它提前训练',
        detail: '适合把转山当成一项认真准备的挑战。',
        personality: { snowline: 3 },
        safety: 8,
      },
      {
        id: 'date',
        label: '围绕一个重要日期安排行程',
        detail: '节日和时间窗口会给你行动理由。',
        personality: { festivalLamp: 3 },
        timing: 'seasonal',
      },
      {
        id: 'slow',
        label: '每天少一点行程，多一点停留',
        detail: '你需要余量和舒适度。',
        personality: { lakeWalker: 3 },
        safety: 7,
      },
      {
        id: 'guide',
        label: '希望有人讲解，我不想只看热闹',
        detail: '适合人文讲解型路线。',
        personality: { cartographer: 3 },
        guideNeed: 1,
      },
      {
        id: 'loose',
        label: '大方向有就行，现场再决定',
        detail: '弹性强，但需要安全红线。',
        personality: { windHorse: 3 },
        safety: 4,
      },
      {
        id: 'stable',
        label: '希望行程清楚，有人能兜底',
        detail: '更适合有人陪伴和明确预案。',
        personality: { guardian: 3 },
        guideNeed: 2,
        safety: 6,
      },
    ],
  },
  {
    id: 'altitude',
    section: '安全',
    eyebrow: 'Step 03 · Altitude',
    title: '你的高原经历大概是哪一档？',
    subtitle: '冈仁波齐转山主体在 4,500-5,600 米以上。',
    options: [
      {
        id: 'none',
        label: '没去过高原，或曾经严重高反',
        detail: '需要先做低海拔/中海拔适应判断。',
        safety: 1,
        forcePrepare: true,
        guideNeed: 2,
      },
      {
        id: 'oxygen',
        label: '去过，但明显头痛/吸氧/睡不着',
        detail: '不能把上一次扛过去当成安全证明。',
        safety: 3,
        guideNeed: 2,
      },
      {
        id: 'mid',
        label: '到过 3,000-4,000 米，反应可控',
        detail: '有基础，但仍要看上升速度。',
        safety: 7,
      },
      {
        id: 'high',
        label: '多次到过 4,000 米以上，基本能适应',
        detail: '这是很好的基础，但不等于可以冒进。',
        safety: 10,
      },
    ],
  },
  {
    id: 'body',
    section: '安全',
    eyebrow: 'Step 04 · Body',
    title: '最近的身体状态更接近哪一种？',
    subtitle: '这里会影响“是否建议本次出发”。',
    options: [
      {
        id: 'risk',
        label: '有心肺/血压等基础病，或正在感冒发烧',
        detail: '高海拔会显著放大风险，先咨询医生。',
        safety: 0,
        hardPause: true,
      },
      {
        id: 'weak',
        label: '长期少运动，最近睡眠和恢复也一般',
        detail: '需要先把身体状态拉回稳定。',
        safety: 3,
        forcePrepare: true,
      },
      {
        id: 'normal',
        label: '基本健康，能完成普通城市步行',
        detail: '可以从低强度路线开始评估。',
        safety: 6,
      },
      {
        id: 'strong',
        label: '规律运动，最近状态稳定',
        detail: '适合继续看体能和路线强度。',
        safety: 9,
      },
    ],
  },
  {
    id: 'trek',
    section: '安全',
    eyebrow: 'Step 05 · Trek',
    title: '你的徒步和体能经验如何？',
    subtitle: '这决定你适合轻转山、经典转山还是先准备。',
    options: [
      {
        id: 'little',
        label: '几乎不徒步，5 公里平路都会累',
        detail: '不建议直接挑战高海拔长距离。',
        safety: 2,
        guideNeed: 2,
        forcePrepare: true,
      },
      {
        id: 'city',
        label: '能走 8-10 公里平路，但很少爬升/负重',
        detail: '有基础，但距离转山强度还有差距。',
        safety: 5,
      },
      {
        id: 'regular',
        label: '有 10 公里以上徒步经验，但主要是轻装',
        detail: '有条件进入经典路线准备，但仍要补负重和海拔适应。',
        safety: 7,
      },
      {
        id: 'mountain',
        label: '有负重 10-15 公里以上，或单日 20 公里以上徒步经验',
        detail: '更适合高强度路线，但仍要看高反。',
        personality: { snowline: 1 },
        safety: 10,
      },
    ],
  },
  {
    id: 'preparation',
    section: '安全',
    eyebrow: 'Step 06 · Prep',
    title: '为了这次转山，你已经做了哪些准备？',
    subtitle: '可多选。训练、装备和路线熟悉度，会直接影响结果判断。',
    multiple: true,
    options: [
      {
        id: 'training',
        label: '做过 4 周以上规律有氧/爬坡/力量训练',
        detail: '身体已经开始为高原强度做准备。',
        safety: 8,
      },
      {
        id: 'loadedTrek',
        label: '有负重徒步或长距离徒步训练',
        detail: '这比普通运动更接近转山路上的真实压力。',
        personality: { snowline: 1 },
        safety: 8,
      },
      {
        id: 'clothing',
        label: '已购买并试穿登山鞋、保暖层、防风防水外套',
        detail: '装备不是面子，是失温和脚伤的边界。',
        safety: 7,
      },
      {
        id: 'gear',
        label: '已准备登山杖、睡袋/睡袋内胆等基础装备',
        detail: '说明你开始按真实环境准备。',
        safety: 7,
      },
      {
        id: 'routeStudy',
        label: '已熟悉路线海拔、住宿点、撤退点和大致里程',
        detail: '路线熟悉度会直接影响现场判断。',
        personality: { cartographer: 1 },
        safety: 8,
      },
      {
        id: 'none',
        label: '还没有开始系统准备',
        detail: '建议至少预留准备期，不要直接进入强路线。',
        safety: 2,
        forcePrepare: true,
        exclusive: true,
      },
    ],
  },
  {
    id: 'sleep',
    section: '安全',
    eyebrow: 'Step 07 · Reality',
    title: '你能接受真实转山路上的住宿和条件吗？',
    subtitle: '这题很现实，但很重要。',
    options: [
      {
        id: 'comfort',
        label: '不太能接受，热水、睡眠、卫生都很重要',
        detail: '更适合舒适型或低强度路线。',
        personality: { lakeWalker: 2, guardian: 1 },
        safety: 5,
      },
      {
        id: 'some',
        label: '可以将就 1-2 晚，但需要提前知道细节',
        detail: '适合有清单、有预期的路线。',
        personality: { guardian: 1 },
        safety: 7,
        guideNeed: 1,
      },
      {
        id: 'basic',
        label: '能接受多人间、冷、简陋和不稳定',
        detail: '心理预期比较接近真实环境。',
        safety: 8,
      },
      {
        id: 'hard',
        label: '能吃苦，住宿不是问题',
        detail: '注意不要把能吃苦等同于能安全。',
        personality: { snowline: 1 },
        safety: 8,
      },
    ],
  },
  {
    id: 'retreat',
    section: '安全',
    eyebrow: 'Step 08 · Boundary',
    title: '如果到了高原后状态不对，你会怎么做？',
    subtitle: '愿意下撤，是转山安全里最关键的边界。',
    options: [
      {
        id: 'push',
        label: '来都来了，除非完全走不动，否则想硬撑',
        detail: '这是明显风险项。',
        personality: { windHorse: 1, snowline: 1 },
        safety: 0,
        forcePrepare: true,
      },
      {
        id: 'hesitate',
        label: '会犹豫，怕遗憾，也怕影响同伴',
        detail: '需要有人帮你在现场做判断。',
        safety: 4,
        guideNeed: 2,
      },
      {
        id: 'observe',
        label: '会观察症状，必要时调整路线',
        detail: '这是比较成熟的态度。',
        safety: 8,
      },
      {
        id: 'retreat',
        label: '严重头痛、呕吐、失眠或胸闷就立刻下撤',
        detail: '安全边界清楚。',
        safety: 10,
      },
    ],
  },
  {
    id: 'team',
    section: '方式',
    eyebrow: 'Step 09 · People',
    title: '你更可能和谁一起去？',
    subtitle: '同行方式会影响是否需要人带。',
    options: [
      {
        id: 'solo',
        label: '一个人，想自由一点',
        detail: '自由度高，但高原安全冗余低。',
        personality: { windHorse: 2 },
        safety: 4,
        guideNeed: 2,
      },
      {
        id: 'newFriends',
        label: '朋友一起，但大家都是新手',
        detail: '需要更明确的节奏和预案。',
        personality: { guardian: 1 },
        safety: 5,
        guideNeed: 2,
      },
      {
        id: 'experienced',
        label: '有高原或户外经验的同伴',
        detail: '这是比较稳妥的组合。',
        safety: 8,
      },
      {
        id: 'local',
        label: '希望有当地人/熟悉路线的人带',
        detail: '适合把精力放在体验和理解上。',
        personality: { guardian: 2, cartographer: 1 },
        safety: 8,
        guideNeed: 2,
      },
    ],
  },
  {
    id: 'safeguards',
    section: '安全',
    eyebrow: 'Step 10 · Backup',
    title: '关于安全保障，你的准备情况是？',
    subtitle: '可多选。这题会影响“需不需要人带”和行前咨询建议。',
    multiple: true,
    options: [
      {
        id: 'signal',
        label: '已了解转山途中大部分路段无手机信号',
        detail: '知道失联可能发生，才会提前做预案。',
        safety: 7,
      },
      {
        id: 'family',
        label: '已告知家人可能失联的时间窗口',
        detail: '这是非常基础但经常被忽略的安全动作。',
        safety: 7,
      },
      {
        id: 'insurance',
        label: '已购买高原户外专项保险',
        detail: '高海拔救援和普通旅行保险不是一回事。',
        safety: 8,
      },
      {
        id: 'none',
        label: '还没想过这些',
        detail: '说明行前安全预案还没有建立。',
        safety: 3,
        guideNeed: 1,
        forcePrepare: true,
        exclusive: true,
      },
    ],
  },
  {
    id: 'time',
    section: '决策',
    eyebrow: 'Step 11 · Time',
    title: '你现在离出发有多近？',
    subtitle: '这会决定结果页给你“现在去”还是“先准备”。',
    options: [
      {
        id: 'soon',
        label: '1 个月内就想走',
        detail: '需要快速排查风险和行程可行性。',
        safety: 4,
        guideNeed: 1,
        timing: 'now',
      },
      {
        id: 'quarter',
        label: '2-4 个月内，希望赶上某个窗口',
        detail: '适合做节日/季节窗口判断。',
        safety: 7,
        timing: 'seasonal',
      },
      {
        id: 'year',
        label: '半年到一年内，先收藏和准备',
        detail: '有时间建立体能和认知。',
        safety: 9,
        timing: 'later',
      },
      {
        id: 'unknown',
        label: '还不确定，只是想先了解',
        detail: '适合先获得一份个人画像。',
        safety: 6,
        timing: 'later',
      },
    ],
  },
  {
    id: 'help',
    section: '决策',
    eyebrow: 'Step 12 · Help',
    title: '如果有人能帮你，你最需要什么？',
    subtitle: '这题帮助结果页给出下一步动作。',
    options: [
      {
        id: 'safetyCheck',
        label: '判断我现在到底适不适合去',
        detail: '你需要的是风险评估。',
        personality: { guardian: 1 },
        guideNeed: 1,
      },
      {
        id: 'routePick',
        label: '帮我选路线、强度和时间',
        detail: '你需要的是路线决策。',
        personality: { cartographer: 1 },
      },
      {
        id: 'festivalPlan',
        label: '帮我判断节日窗口和现场安排',
        detail: '你需要的是节令规划。',
        personality: { festivalLamp: 2 },
        timing: 'seasonal',
      },
      {
        id: 'localMatch',
        label: '如果需要，帮我找靠谱当地陪伴',
        detail: '你已经接近咨询/匹配需求。',
        personality: { guardian: 2 },
        guideNeed: 3,
      },
      {
        id: 'notYet',
        label: '暂时不需要，我只是想先玩一玩',
        detail: '先保存画像，之后再回来。',
        personality: { windHorse: 1 },
      },
    ],
  },
];

const safetyProfiles: Record<SafetyLevel, SafetyProfile> = {
  ready: {
    level: 'ready',
    label: '准备表现良好，但仍要敬畏高原',
    badge: '安全等级 A',
    summary: '你的准备在评估中表现良好，但海拔 4,600 米以上任何人都可能高反，请保持敬畏。',
    guideNeed: '不一定必须有人带，但建议保留应急联系人和明确撤退方案。',
    intensity: '中到高强度可评估，仍不建议第一次就压缩成极限行程。',
    safeSteps: [
      '出发前 7-10 天减量训练，保证睡眠和恢复',
      '预留 3-4 天高原适应，不直飞高海拔后立刻上强度',
      '购买覆盖高海拔救援的旅行/户外保险',
    ],
    cautions: [
      '不要把既往经验等同于本次安全',
      '遇到持续头痛、呕吐、胸闷或严重失眠，应停止上升并下撤',
    ],
    ctaLabel: '带着画像做一次路线强度确认',
  },
  guided: {
    level: 'guided',
    label: '可以考虑去，但需要补短板',
    badge: '安全等级 B',
    summary: '你可以考虑去，但有几个短板需要在出发前补足，建议降低强度或请人带。',
    guideNeed: '建议选择有经验同伴、小队或当地熟悉路线的人，不建议独行。',
    intensity: '适合低到中强度，先避开一天走完、连续高海拔硬冲。',
    safeSteps: [
      '把高原适应日写进行程，不要用“到了再看”替代计划',
      '提前确认住宿、车辆、撤退点和同行人的体力差异',
      '准备基础药品和保暖装备，用医生建议替代网上偏方',
    ],
    cautions: [
      '如果近期状态不佳，宁愿换低强度路线',
      '节日期间人流和住宿压力会放大不确定性',
    ],
    ctaLabel: '预约一次行前判断',
  },
  prepare: {
    level: 'prepare',
    label: '目前条件不支持安全转山',
    badge: '安全等级 C',
    summary: '你目前的条件不支持安全转山。这些不是小问题，而是需要 4-6 个月准备去补的短板。',
    guideNeed: '如果近期一定要去，建议只做低强度路线，并让熟悉当地的人陪同判断。',
    intensity: '适合先从拉萨、八廓街内转、低海拔/中海拔轻路线开始。',
    safeSteps: [
      '先做 8-12 周有氧和下肢力量训练',
      '用一次 3,000-4,000 米地区旅行测试高原反应',
      '把“愿意下撤”写成明确底线，而不是临场再决定',
    ],
    cautions: [
      '不要被“别人都能走”影响判断',
      '不要在感冒、恢复差、睡眠差时进入高海拔强路线',
    ],
    ctaLabel: '先做路线替代和准备计划',
  },
  pause: {
    level: 'pause',
    label: '暂不建议本次出发',
    badge: '安全等级 D',
    summary: '你目前不适合前往。这不是否定你，而是让你活着等到真正准备好的那一天。',
    guideNeed: '目前不建议用“找人带”来抵消健康风险，应先做医学和身体状态确认。',
    intensity: '建议先选择城市内转、影像/文化学习或低海拔替代体验。',
    safeSteps: [
      '先咨询医生，确认心肺、血压、贫血、近期感染等风险',
      '等身体恢复稳定后，再从低强度路线重新评估',
      '保留愿望清单，把出发从“立刻”改成“准备好之后”',
    ],
    cautions: [
      '高反不是靠意志力克服的问题',
      '硬撑可能导致高原肺水肿或脑水肿等严重后果',
    ],
    ctaLabel: '先保存画像，等状态稳定后再咨询',
  },
};

const defaultScores: Record<PersonalityId, number> = {
  snowline: 0,
  festivalLamp: 0,
  lakeWalker: 0,
  cartographer: 0,
  windHorse: 0,
  guardian: 0,
};

function lowerSafety(level: SafetyLevel, steps = 1): SafetyLevel {
  const levels: SafetyLevel[] = ['ready', 'guided', 'prepare', 'pause'];
  return levels[Math.min(levels.length - 1, levels.indexOf(level) + steps)] ?? level;
}

function capSafety(level: SafetyLevel, cap: SafetyLevel): SafetyLevel {
  const levels: SafetyLevel[] = ['ready', 'guided', 'prepare', 'pause'];
  return levels[Math.max(levels.indexOf(level), levels.indexOf(cap))] ?? level;
}

function resolveSafety(scoreTotal: number, safetyCount: number, hardPause: boolean, forcePrepare: boolean): SafetyLevel {
  if (hardPause) return 'pause';
  const average = safetyCount > 0 ? scoreTotal / safetyCount : 6;
  if (forcePrepare && average < 7.5) return 'prepare';
  if (average >= 8) return 'ready';
  if (average >= 6) return 'guided';
  if (average >= 3.8) return 'prepare';
  return 'pause';
}

function resolveTiming(answers: ProfileAnswerMap): 'now' | 'seasonal' | 'later' {
  const timings = KORA_PROFILE_QUESTIONS.flatMap((question) => {
    const answerId = answers[question.id];
    const answerIds = Array.isArray(answerId) ? answerId : [answerId];
    return question.options
      .filter((item) => answerIds.includes(item.id))
      .flatMap((option) => option.timing ? [option.timing] : []);
  });
  if (timings.includes('now')) return 'now';
  if (timings.includes('seasonal')) return 'seasonal';
  return 'later';
}

function getRouteRange(personality: Personality, safety: SafetyProfile) {
  if (safety.level === 'pause') {
    return {
      now: '拉萨周边寺院、八廓街内转、林芝低海拔雪山视野，或先做人文纪录片和路线学习。',
      later: '身体恢复、医疗评估和体能基础建立后，再重新评估低强度路线。',
      avoid: '本次不建议进入冈仁波齐、梅里外转等高海拔转山路线。',
    };
  }

  if (personality.id === 'lakeWalker' || personality.id === 'guardian') {
    return {
      now: safety.level === 'prepare'
        ? '拉萨周边低强度转经路线，如八廓街、色拉寺、帕邦喀。'
        : '拉萨周边低强度转经路线，或羊湖、林芝等舒缓路线。',
      later: '准备后再考虑拉姆拉措短途、川西低强度转山体验。',
      avoid: '暂不建议冈仁波齐、梅里外转等高海拔高强度路线。',
    };
  }

  if (personality.id === 'snowline') {
    return {
      now: safety.level === 'ready'
        ? '冈仁波齐 3 天经典转山，或梅里外转的入门段。'
        : '先做冈仁波齐周边低强度版本或拉萨周边训练型路线。',
      later: '准备完成后再评估梅里外转、阿尼玛卿等更高强度路线。',
      avoid: '不建议一天走完、无适应日强冲卓玛拉。',
    };
  }

  if (personality.id === 'festivalLamp') {
    return {
      now: '围绕萨嘎达瓦月、拉萨寺院和冈仁波齐周边做低到中强度节日路线。',
      later: '准备后可评估节日窗口内的冈仁波齐经典转山。',
      avoid: '不要只为赶日期而压缩适应日或住宿交通预案。',
    };
  }

  if (personality.id === 'cartographer') {
    return {
      now: '八廓街、拉萨寺院线、冈仁波齐文化理解线的低到中强度版本。',
      later: '准备后可延伸到古格王朝、阿里人文线或稻城亚丁转山。',
      avoid: '不要把路线排得过满，导致现场理解和身体恢复都变薄。',
    };
  }

  return {
    now: '川西/甘南弹性路线、拉萨周边开放式探索，先控制在低强度。',
    later: '准备后再做低到中强度转山体验。',
    avoid: '不要临时加码、独自进无人区或把天气窗口当小事。',
  };
}

function makeRouteLine(personality: Personality, safety: SafetyProfile) {
  const routeRange = getRouteRange(personality, safety);
  if (safety.level === 'pause') {
    return routeRange.now;
  }
  if (safety.level === 'prepare') {
    return `${routeRange.now} 准备完成后再考虑：${routeRange.later}`;
  }
  return routeRange.now;
}

function makeTimingLine(timing: KoraProfileResult['timing'], safety: SafetyProfile) {
  if (safety.level === 'pause') return '这次先不要赶出发日期，等身体和高原适应条件稳定后再重新评估。';
  if (timing === 'now') return '如果 1 个月内出发，先做风险排查和路线降级，不要临时加高强度。';
  if (timing === 'seasonal') return '适合围绕节日或季节窗口规划，但要提前锁住宿、交通和适应日。';
  return '你还有准备时间，适合先建立高原经验、体能和路线判断，再决定是否转山。';
}

function makeFitLine(safety: SafetyProfile) {
  return safety.summary;
}

function makeNextStep(personality: Personality, safety: SafetyProfile, timing: KoraProfileResult['timing']) {
  if (safety.level === 'pause') return '先做身体状态确认，再把路线换成城市内转或低海拔文化体验。';
  if (safety.level === 'prepare') return `先把${personality.suitedRoutes[0]}改成低强度版本，并做 8-12 周准备。`;
  if (timing === 'now') return '把出发日期、海拔节奏、住宿和撤退点列出来，先判断能不能安全落地。';
  if (timing === 'seasonal') return '围绕节日窗口做一版 A/B 行程：一个现场感版本，一个安全降级版本。';
  return '先收藏路线，补高原经验和体能，再把转山放进更稳的时间窗口。';
}

function makeRiskNotes(personality: Personality, safety: SafetyProfile, answers: ProfileAnswerMap) {
  const notes: string[] = [];
  if (answers.retreat === 'push') {
    notes.push('你倾向在不适时硬撑，这是转山路上最危险的心态。即使其他条件达标，也请务必结伴并给自己设明确的撤退线。');
  }
  if (answers.time === 'soon' && safety.level === 'prepare') {
    notes.push('你目前的准备程度不足以在 1 个月内安全出发。建议至少预留 3-4 个月训练、适应和路线准备周期。');
  } else if (answers.time === 'soon' && safety.level === 'guided') {
    notes.push('你的条件勉强可行，但 1 个月窗口太紧，建议至少延到 2 个月后，把装备、适应日和撤退方案补齐。');
  }
  if (answers.body === 'risk' && safety.level === 'pause') {
    notes.push('如果你只是感冒、发烧或近期恢复不佳，等完全恢复后重新评估，结果可能会不同；如果涉及心肺、血压等基础病，请先做医疗评估。');
  }
  if (personality.id === 'snowline' && (safety.level === 'prepare' || safety.level === 'pause')) {
    notes.push('你的心已经翻过了卓玛拉山口，但你的身体还需要留在海拔 3,000 米磨合。不要用一次莽撞的硬撑，毁掉你和神山真正相遇的机会。');
  }
  if (personality.id === 'lakeWalker' && safety.level === 'ready') {
    notes.push('你有着硬核的体能面板，却选择了一种最温柔的凝视方式。你可以走更野的线，但你会把大部分时间留给看云。');
  }
  return notes;
}

function makeConsultationPrompts(
  personality: Personality,
  safety: SafetyProfile,
  timing: KoraProfileResult['timing'],
) {
  if (safety.level === 'pause') {
    return [
      '我现在有哪些答案说明不适合直接去？',
      '如果不转山，有没有低风险替代路线？',
      '我需要恢复到什么状态，才适合重新评估？',
    ];
  }

  const timingPrompt =
    timing === 'seasonal'
      ? '我适合赶哪个节日窗口，住宿和交通要提前注意什么？'
      : timing === 'now'
        ? '我 1 个月内出发，哪些行程必须删掉或降级？'
        : '我应该用接下来几个月怎么准备体能和高原适应？';

  return [
    `我的结果是${personality.name}，最适合从哪条路线开始？`,
    `按我的${safety.badge}，强度应该控制到什么程度？`,
    timingPrompt,
  ];
}

export function buildKoraProfileResult(answers: ProfileAnswerMap): KoraProfileResult {
  const scores = { ...defaultScores };
  let safetyTotal = 0;
  let safetyCount = 0;
  let hardPause = false;
  let forcePrepare = false;
  let guideNeed = 0;

  for (const question of KORA_PROFILE_QUESTIONS) {
    const answerId = answers[question.id];
    const answerIds = Array.isArray(answerId) ? answerId : [answerId];
    const selectedOptions = question.options.filter((item) => answerIds.includes(item.id));

    for (const option of selectedOptions) {
      if (option.personality) {
        for (const [id, value] of Object.entries(option.personality) as Array<[PersonalityId, number]>) {
          scores[id] += value;
        }
      }
      if (typeof option.safety === 'number') {
        safetyTotal += option.safety;
        safetyCount += 1;
      }
      if (option.hardPause) hardPause = true;
      if (option.forcePrepare) forcePrepare = true;
      guideNeed += option.guideNeed ?? 0;
    }
  }

  const hardPush = answers.retreat === 'push';
  const noAltitudeExperience = answers.altitude === 'none';
  const soon = answers.time === 'soon';
  const preparationAnswers = Array.isArray(answers.preparation) ? answers.preparation : [];
  const safeguardsAnswers = Array.isArray(answers.safeguards) ? answers.safeguards : [];

  if (preparationAnswers.includes('none') && (answers.altitude === 'none' || answers.altitude === 'oxygen' || answers.trek === 'little' || answers.trek === 'city')) {
    forcePrepare = true;
  }
  if (safeguardsAnswers.includes('none') && (answers.team === 'solo' || soon)) {
    guideNeed += 2;
    forcePrepare = true;
  }

  if (guideNeed >= 5) scores.guardian += 2;
  if (guideNeed >= 3) scores.cartographer += 1;

  const dominantScores = (Object.entries(scores) as Array<[PersonalityId, number]>)
    .map(([id, score]) => ({ id, name: KORA_PERSONALITIES[id].name, score }))
    .sort((a, b) => b.score - a.score);

  const personality = KORA_PERSONALITIES[dominantScores[0]?.id ?? 'guardian'];
  let safetyLevel = resolveSafety(safetyTotal, safetyCount, hardPause, forcePrepare);

  if (hardPush) {
    safetyLevel = capSafety(safetyLevel, 'prepare');
    if (noAltitudeExperience) safetyLevel = 'pause';
  }
  if (soon) {
    if (safetyLevel === 'guided') safetyLevel = lowerSafety(safetyLevel);
    else if (safetyLevel === 'prepare') safetyLevel = lowerSafety(safetyLevel);
  }

  const safety = safetyProfiles[safetyLevel];
  const timing = resolveTiming(answers);
  const routeRange = getRouteRange(personality, safety);
  const routeLine = makeRouteLine(personality, safety);
  const decision: ResultDecision = {
    fit: makeFitLine(safety),
    timing: makeTimingLine(timing, safety),
    route: routeLine,
    routeNow: routeRange.now,
    routeLater: routeRange.later,
    routeAvoid: routeRange.avoid,
    intensity: safety.intensity,
    guide: safety.guideNeed,
    nextStep: makeNextStep(personality, safety, timing),
  };
  const timingText =
    timing === 'now'
      ? '你已经接近出发窗口，最重要的是快速排查风险，而不是继续加愿望。'
      : timing === 'seasonal'
        ? '你适合围绕节日和季节窗口规划，提前锁定住宿、交通和高原适应。'
        : '你还有时间准备，适合先收藏路线、建立体能和高原认知。';
  const riskNotes = makeRiskNotes(personality, safety, answers);

  return {
    personality,
    safety,
    dominantScores,
    timing,
    decision,
    consultationPrompts: makeConsultationPrompts(personality, safety, timing),
    riskNotes,
    shareLine: `${personality.name} · ${safety.badge}`,
    routeLine,
    reportIntro: `${personality.deepRead} ${timingText}`,
  };
}
