/**
 * 廓拉 · 影像插槽
 *
 * 每个 slot 描述：
 *   - file:        放在 /public/images/kora/ 下的文件名
 *   - aspect:      建议宽高比 (w/h)，用于占位与最终图片的视觉一致
 *   - placement:   使用位置（仅作记号，便于检索）
 *   - alt:         无障碍文本
 *   - prompt:      可直接喂给 Midjourney / Sora / Flux 的英文 prompt
 *   - cnHint:      生成时一句中文方向提示
 *   - focal:       图片重点位置（用作 object-position；'center top' / 'center bottom' 等）
 *
 * 使用：<KoraPhoto slot="hero-peak" />
 *  - 文件存在 → 直接展示
 *  - 文件不存在 → 优雅回落到 SVG 山影
 */

export type KoraPhotoSlot = {
  id: string;
  file: string;
  aspect: number;
  placement: string;
  alt: string;
  cnHint: string;
  prompt: string;
  focal?: string;
};

const ROOT = '/images/kora';

export const KORA_PHOTOS: Record<string, KoraPhotoSlot> = {
  /** Act 0 · Hero —— 标志性"孤身行者 + 雪峰"竖图，作为标题背后的远景 */
  'hero-peak': {
    id: 'hero-peak',
    file: `${ROOT}/hero-peak.jpg`,
    aspect: 2 / 3, // 竖构图
    placement: 'Act0Hero · 标题背景',
    alt: '一名朝圣者站在雪脊边缘，远处是巨大的金字塔形雪峰',
    cnHint:
      '竖构图。一名穿橙红冲锋衣的朝圣者站在前景雪脊上，远景一座金字塔形的巨大雪峰高耸如刀刻。冷蓝色调，戏剧性侧光，清晨。',
    prompt:
      'Lone Tibetan pilgrim standing on a snowy ridge in the lower foreground, gazing at a massive pyramidal snow peak filling the upper frame, side morning light, ultra-deep dynamic range, cool blue shadow on the peak, sense of immense scale, photographic, vertical 2:3, cinematic, similar to Jimmy Chin / Renan Ozturk style, no text, no logo',
    focal: 'center 60%',
  },

  /** 高清影像卡片示例图 —— 使用本地神山图副本 */
  'hero-peak-copy': {
    id: 'hero-peak-copy',
    file: `${ROOT}/hero-peak_副本.jpg`,
    aspect: 2 / 3,
    placement: 'Offerings · 高清影像示例图',
    alt: '一名朝圣者站在雪脊边缘，远处是巨大的金字塔形雪峰',
    cnHint: '高清影像示例图，使用本地 hero-peak 副本。',
    prompt: 'Local hero peak copy image for storefront preview.',
    focal: 'center 60%',
  },

  /** Act 4 · 经历 —— 背包客行走的中景 */
  'experience-trek': {
    id: 'experience-trek',
    file: `${ROOT}/experience-trek.jpg`,
    aspect: 16 / 9,
    placement: 'Act4Experience · 视差背景顶层',
    alt: '一名背着大背包的行者沿草坡走向雪山缺口',
    cnHint: '横构图。背影中景，行者背着登山包沿着高山草甸坡向上走，前方是雾中雪山。',
    prompt:
      'Cinematic mid-shot from behind, a trekker with a large backpack walking up an alpine grass slope toward a misty wall of snow mountains, overcast soft light, muted earth tones with a touch of cool grey, 16:9, photographic, no text',
    focal: 'center 55%',
  },

  /** Act 2.5 · 中阴 —— 浓雾中的雪峰边缘，半隐半现 */
  'bardo-fog': {
    id: 'bardo-fog',
    file: `${ROOT}/bardo-fog.jpg`,
    aspect: 16 / 9,
    placement: 'BardoChapter · 章节背景顶部弱化叠加',
    alt: '云雾中的雪山山脊，金黄色经幡被风吹起',
    cnHint: '雾中山脊，前景一面经幡被风扯开，神山半隐半现。',
    prompt:
      'Misty alpine ridge, a yellow-and-grey prayer flag whipped by wind in the foreground, snow peaks half-veiled in cloud behind, dim daylight, painterly fog, 16:9, photographic, contemplative atmosphere, no text',
    focal: 'center 40%',
  },

  /** MantraRibbon 上方 / Act 5 · 归来 —— 暮光中染金的雪峰 */
  'alpenglow-peaks': {
    id: 'alpenglow-peaks',
    file: `${ROOT}/alpenglow-peaks.jpg`,
    aspect: 21 / 9,
    placement: 'Act5Return · 顶部条幅 / 章节过渡',
    alt: '暮光中被染成金色的连绵雪山',
    cnHint: '日照金山。雪山在暮色里被夕阳染成橙金色，远处天空深蓝。',
    prompt:
      'Himalayan snow peaks at sunset alpenglow, ridgeline glowing warm orange and gold against deep blue twilight sky, distant clouds with pink underlight, ultra-wide 21:9 panorama, photographic, no text',
    focal: 'center 50%',
  },

  /** Act 4 末尾 / 邮件捕获区背景 —— 星空帐篷 */
  'starry-tent': {
    id: 'starry-tent',
    file: `${ROOT}/starry-tent.jpg`,
    aspect: 16 / 9,
    placement: 'EmailCapture / Act5 倒计时区背景',
    alt: '高原营地，发着暖光的帐篷与漫天银河',
    cnHint: '高原星空。暖黄色帐篷在前景发光，远处银河与雪山。',
    prompt:
      'Glowing yellow dome tent on a high-altitude camp, milky way galaxy arching overhead, snow mountains silhouetted in cold blue, very long exposure, deep night, 16:9 cinematic, photographic, no text',
    focal: 'center 65%',
  },
};

export type KoraPhotoId = keyof typeof KORA_PHOTOS;
