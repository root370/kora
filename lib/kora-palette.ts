/**
 * 廓拉 · 章节调性
 *
 * 把 6 位唐卡佛眼的颜色与意涵，对应到 kora 页每一幕。
 * 用作 ActHeader / 章节眉头 / 分隔线的 accent。
 *
 * 取舍：只用色彩做隐喻，不替换原有的 kora-gold 主调；
 * 同一颜色可在意境贴近的几幕共用（如药师佛之于"中阴"和"磕长头"）。
 */

import { BUDDHA_EYES } from './buddha-eyes';

export type KoraTone = {
  hex: string;
  name: string;        // 中文佛眼名
  meaning: string;     // 一句象征
};

const eye = (id: string) => BUDDHA_EYES.find((e) => e.id === id)!;

const make = (id: string): KoraTone => {
  const e = eye(id);
  return { hex: e.color.bg, name: e.name, meaning: e.symbol };
};

/** 章节键 → 佛眼调性 */
export const KORA_TONES = {
  /** 决策器：智慧 · 洞察 */
  wizard:      make('manjushri'),
  /** 起源：守护 · 责任 */
  origin:      make('black-jambhala'),
  /** 意义：慈悲 · 包容 */
  meaning:     make('white-tara'),
  /** 中阴：健康 · 自律 */
  bardo:       make('medicine-buddha'),
  /** 路线：行动 · 关怀 */
  routes:      make('green-tara'),
  /** 磕长头：身体的自律 */
  prostration: make('medicine-buddha'),
  /** 真实问答：智慧 · 学习 */
  faq:         make('manjushri'),
  /** 归来：慈悲 · 平和 */
  ret:         make('white-tara'),
  /** 信物 / 商品：富足 · 分享 */
  commerce:    make('yellow-jambhala'),
} as const;

export type KoraToneKey = keyof typeof KORA_TONES;
