'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { type ReactNode, useMemo, useRef, useState } from 'react';
import {
  buildKoraProfileResult,
  KORA_PROFILE_QUESTIONS,
  type KoraProfileResult,
  type ProfileAnswerMap,
  type ProfileOption,
} from '@/lib/kora-personality';
import KoraPhoto from '@/components/KoraPhoto';

const OPEN_XHS_CONTACT_EVENT = 'kora:open-xhs-contact';

function openXhsContact() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_XHS_CONTACT_EVENT));
  }
}

export default function KoraPersonalityWizard() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<ProfileAnswerMap>({});
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLElement>(null);

  const total = KORA_PROFILE_QUESTIONS.length;
  const question = KORA_PROFILE_QUESTIONS[step];
  const answeredCount = Object.keys(answers).length;
  const finished = started && step >= total;
  const selected = question ? answers[question.id] : undefined;
  const selectedIds = Array.isArray(selected) ? selected : selected ? [selected] : [];
  const result = useMemo(() => buildKoraProfileResult(answers), [answers]);

  const goForward = () => {
    if (step < total - 1) {
      setStep((current) => Math.min(current + 1, total));
      return;
    }
    setStep(total);
    wrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const pickAnswer = (option: ProfileOption) => {
    if (question.multiple) {
      setAnswers((prev) => {
        const currentValue = prev[question.id];
        const current = Array.isArray(currentValue) ? currentValue : [];
        if (option.exclusive) return { ...prev, [question.id]: [option.id] };

        const withoutExclusive = current.filter((id) => {
          const currentOption = question.options.find((item) => item.id === id);
          return !currentOption?.exclusive;
        });
        const next = withoutExclusive.includes(option.id)
          ? withoutExclusive.filter((id) => id !== option.id)
          : [...withoutExclusive, option.id];

        return { ...prev, [question.id]: next.length > 0 ? next : undefined };
      });
      return;
    }

    setAnswers((prev) => ({ ...prev, [question.id]: option.id }));
    window.setTimeout(() => {
      goForward();
    }, 140);
  };

  const previous = () => {
    if (step > 0) setStep((current) => current - 1);
  };

  const restart = () => {
    setStarted(false);
    setStep(0);
    setAnswers({});
    setCopied(false);
    requestAnimationFrame(() => {
      wrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const copySummary = async () => {
    const text = [
      `我的藏地转山人格：${result.personality.name}`,
      `适不适合去：${result.decision.fit}`,
      `什么时候去：${result.decision.timing}`,
      `当前推荐：${result.decision.routeNow}`,
      `准备后：${result.decision.routeLater}`,
      `暂不建议：${result.decision.routeAvoid}`,
      `以什么强度去：${result.decision.intensity}`,
      `需不需要人带：${result.decision.guide}`,
      `下一步：${result.decision.nextStep}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="wizard"
      ref={wrapRef}
      className="relative overflow-hidden bg-[#0e0a08] px-6 py-24 text-kora-cream md:py-32"
      aria-labelledby="kora-profile-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(201,161,74,0.18),transparent_28%),radial-gradient(circle_at_82%_16%,rgba(74,139,142,0.16),transparent_30%),linear-gradient(180deg,#0e0a08_0%,#1a120e_52%,#0e0a08_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-kora-gold/40 to-transparent" />
      <div className="absolute left-1/2 top-16 h-[520px] w-[520px] -translate-x-1/2 rounded-full border border-kora-gold/10 opacity-45" />
      <div className="absolute left-1/2 top-28 h-[360px] w-[360px] -translate-x-1/2 rounded-full border border-kora-turquoise/10 opacity-50" />

      <div className="relative mx-auto max-w-6xl">
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="mx-auto max-w-5xl"
            >
              <div className="rounded-xl border border-kora-gold/28 bg-[linear-gradient(135deg,rgba(168,40,29,0.24),rgba(14,10,8,0.82)_42%,rgba(30,58,107,0.36))] p-5 shadow-2xl shadow-black/35 backdrop-blur md:p-8">
                <div className="grid gap-7">
                  <div className="text-left">
                    <p className="inline-flex items-center gap-2 rounded-full border border-kora-gold/28 bg-kora-black/35 px-3 py-1.5 text-[10px] tracking-[0.28em] text-kora-gold/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-kora-gold" />
                      རང་ཉིད་ཀྱི་ལམ་ · QUIZ
                    </p>
                    <h2
                      id="kora-profile-title"
                      className="mt-5 font-serif text-4xl leading-tight text-kora-gold md:text-6xl"
                    >
                      藏地转山人格测试
                    </h2>
                    <p className="mt-4 max-w-2xl font-serif text-2xl leading-snug text-kora-cream md:text-3xl">
                      测出你是哪一种转山人格，以及现在该不该去。
                    </p>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-kora-cream/68 md:text-lg">
                      生成你的藏地旅行画像：判断你适不适合去、什么时候去、去哪条线、
                      以什么强度去，以及需不需要当地陪伴。
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {[`${total} 题`, '约 3 分钟'].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-kora-gold/24 bg-kora-gold/8 px-3 py-1 text-xs text-kora-cream/76"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setStarted(true)}
                      className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-kora-gold px-8 py-3.5 text-sm font-semibold text-[#160908] transition hover:bg-kora-yellow sm:w-auto"
                    >
                      开始测试 · 生成我的画像 →
                    </button>
                    <p className="mt-4 text-xs text-kora-cream/42">
                      免费测试 · 不替代医生诊断 · 结果可截图保存
                    </p>
                  </div>

                </div>
              </div>

              <div className="mt-7 grid gap-3 text-left md:grid-cols-3">
                <IntroPillar
                  index="01"
                  title="人格 IP"
                  body="雪线行者、节令寻灯者、湖畔慢行者等，会成为你的分享卡片。"
                />
                <IntroPillar
                  index="02"
                  title="安全等级"
                  body="单独判断高原经历、身体状态、体能、下撤意识和同行方式。"
                />
                <IntroPillar
                  index="03"
                  title="路线建议"
                  body="给出适合入口、强度、注意事项和下一步咨询方向。"
                />
              </div>
            </motion.div>
          ) : finished || step >= total ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <ProfileResult
                result={result}
                copied={copied}
                onCopy={copySummary}
                onRestart={restart}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`question-${step}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
              className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]"
            >
              <div className="rounded-lg border border-kora-gold/20 bg-kora-black/58 p-6 shadow-2xl shadow-black/20 backdrop-blur md:p-8">
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs tracking-[0.3em] text-kora-gold/62">
                      {question.eyebrow} · {question.section}
                    </p>
                    <p className="mt-2 text-xs text-kora-cream/40">
                      {step + 1} / {total}
                    </p>
                  </div>
                  <ProgressDots total={total} current={step} answers={answers} />
                </div>

                <h3 className="font-serif text-3xl leading-tight text-kora-cream md:text-4xl">
                  {question.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-kora-cream/58">
                  {question.subtitle}
                </p>

                <div className="mt-8 grid gap-3">
                  {question.options.map((option) => {
                    const optionSelected = selectedIds.includes(option.id);
                    return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => pickAnswer(option)}
                      className={`group w-full rounded-md border px-5 py-4 text-left transition ${
                        optionSelected
                          ? 'border-kora-gold bg-kora-gold/12 text-kora-cream shadow-[0_0_0_1px_rgba(201,161,74,0.28)]'
                          : 'border-kora-gold/16 bg-kora-black/44 text-kora-cream/76 hover:border-kora-gold/46 hover:bg-kora-gold/6'
                      }`}
                    >
                      <span className="flex items-start gap-4">
                        <span
                          className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center border ${
                            question.multiple ? 'rounded-[4px]' : 'rounded-full'
                          } ${
                            optionSelected
                              ? 'border-kora-gold bg-kora-gold'
                              : 'border-kora-gold/35 group-hover:border-kora-gold/70'
                          }`}
                        >
                          {optionSelected ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#160908]" />
                          ) : null}
                        </span>
                        <span>
                          <span className="block text-base leading-relaxed">{option.label}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-kora-cream/48">
                            {option.detail}
                          </span>
                        </span>
                      </span>
                    </button>
                    );
                  })}
                </div>

                {question.multiple ? (
                  <div className="mt-8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={previous}
                      disabled={step === 0}
                      className="rounded-full border border-kora-gold/20 px-5 py-2.5 text-sm text-kora-cream/60 transition hover:border-kora-gold/45 hover:text-kora-cream disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      ← 上一题
                    </button>
                    <div className="flex items-center gap-3">
                      <span className="hidden text-xs tracking-[0.18em] text-kora-cream/38 sm:inline">
                        {selectedIds.length > 0 ? `可多选 · 已选 ${selectedIds.length} 项` : '可多选一项或多项'}
                      </span>
                      <button
                        type="button"
                        onClick={goForward}
                        disabled={selectedIds.length === 0}
                        className="inline-flex items-center gap-1.5 rounded-full bg-kora-gold px-6 py-2.5 text-sm font-semibold text-[#160908] transition hover:bg-kora-yellow disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        继续
                        <span aria-hidden>→</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={previous}
                      disabled={step === 0}
                      className="rounded-full border border-kora-gold/20 px-5 py-2.5 text-sm text-kora-cream/60 transition hover:border-kora-gold/45 hover:text-kora-cream disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      ← 上一题
                    </button>
                    <span className="text-xs tracking-[0.18em] text-kora-cream/38">选择后自动进入下一题</span>
                  </div>
                )}
              </div>

              <LivePreview result={result} answeredCount={answeredCount} total={total} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function IntroPillar({ index, title, body }: { index: string; title: string; body: string }) {
  return (
    <div className="rounded-lg border border-kora-gold/16 bg-kora-black/42 p-5">
      <p className="text-xs tracking-[0.28em] text-kora-gold/62">{index}</p>
      <h3 className="mt-3 font-serif text-xl text-kora-cream">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-kora-cream/58">{body}</p>
    </div>
  );
}

function ProgressDots({
  total,
  current,
  answers,
}: {
  total: number;
  current: number;
  answers: ProfileAnswerMap;
}) {
  return (
    <div className="flex max-w-full flex-wrap gap-1.5">
      {Array.from({ length: total }).map((_, index) => {
        const questionId = KORA_PROFILE_QUESTIONS[index]?.id;
        const answered = questionId ? Boolean(answers[questionId]) : false;
        return (
          <span
            key={index}
            className={`h-1.5 rounded-full transition-all ${
              index === current
                ? 'w-8 bg-kora-gold'
                : answered
                  ? 'w-4 bg-kora-gold/55'
                  : 'w-2 bg-kora-gold/14'
            }`}
          />
        );
      })}
    </div>
  );
}

function LivePreview({
  result,
  answeredCount,
  total,
}: {
  result: KoraProfileResult;
  answeredCount: number;
  total: number;
}) {
  const topScores = result.dominantScores.slice(0, 3);

  return (
    <aside className="rounded-lg border border-kora-gold/16 bg-kora-black/42 p-5 backdrop-blur lg:sticky lg:top-24">
      <p className="text-xs tracking-[0.28em] text-kora-gold/58">画像正在生成</p>
      <div className="mt-4 flex items-center gap-4">
        <span
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border text-3xl"
          style={{
            borderColor: `${result.personality.colors.primary}88`,
            color: result.personality.colors.primary,
            backgroundColor: `${result.personality.colors.secondary}22`,
          }}
        >
          {result.personality.symbol}
        </span>
        <div>
          <p className="font-serif text-xl text-kora-cream">{result.personality.name}</p>
          <p className="mt-1 text-xs text-kora-cream/45">{result.safety.badge}</p>
        </div>
      </div>

      <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-kora-gold/12">
        <div
          className="h-full rounded-full bg-kora-gold transition-all"
          style={{ width: `${Math.round((answeredCount / total) * 100)}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-kora-cream/42">
        已完成 {answeredCount} / {total}
      </p>

      <div className="mt-6 space-y-3">
        {topScores.map((item) => (
          <div key={item.id}>
            <div className="flex items-center justify-between text-xs">
              <span className="text-kora-cream/68">{item.name}</span>
              <span className="text-kora-gold/62">{item.score}</span>
            </div>
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-kora-cream/10">
              <div
                className="h-full rounded-full bg-kora-gold/70"
                style={{ width: `${Math.min(100, item.score * 12)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 border-t border-kora-gold/12 pt-5 text-sm leading-relaxed text-kora-cream/56">
        最终结果会把“人格 IP”和“安全等级”分开显示：好玩归好玩，能不能去要认真判断。
      </p>
    </aside>
  );
}

function ProfileResult({
  result,
  copied,
  onCopy,
  onRestart,
}: {
  result: KoraProfileResult;
  copied: boolean;
  onCopy: () => void;
  onRestart: () => void;
}) {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-5 xl:grid-cols-[340px_minmax(0,1fr)] xl:items-start">
        <div className="xl:pt-0">
          <ProfileShareCard result={result} />
        </div>
        <div className="space-y-4">
          <ResultHero result={result} />
          <ReasonAnalysis result={result} />
          <RouteGuidance result={result} />
          <ActionPlan result={result} />

          <div className="flex flex-col gap-3 rounded-lg border border-kora-gold/16 bg-kora-black/42 p-4 sm:flex-row">
            <button
              type="button"
              onClick={openXhsContact}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-kora-gold px-5 py-3 text-sm font-semibold text-[#160908] transition hover:bg-kora-yellow"
            >
              <span aria-hidden>△</span>
              {result.safety.ctaLabel}
            </button>
            <a
              href="#routes"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-kora-gold/26 px-5 py-3 text-center text-sm text-kora-cream/72 transition hover:border-kora-gold/60 hover:text-kora-cream"
            >
              <span aria-hidden>⌖</span>
              查看适合我的路线
            </a>
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-kora-gold/26 px-5 py-3 text-sm text-kora-cream/72 transition hover:border-kora-gold/60 hover:text-kora-cream"
            >
              <span aria-hidden>⇩</span>
              {copied ? '已复制结果卡片' : '保存结果卡片'}
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-kora-cream/14 px-5 py-3 text-sm text-kora-cream/50 transition hover:border-kora-cream/34 hover:text-kora-cream/82"
            >
              <span aria-hidden>↻</span>
              重新测试
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileShareCard({ result }: { result: KoraProfileResult }) {
  const { personality, safety } = result;
  const grade = safety.badge.replace('安全等级 ', '');

  return (
    <div
      className="relative overflow-hidden rounded-lg border border-kora-cream/16 p-5 shadow-2xl sm:p-6"
      style={{
        color: personality.colors.ink,
        background: `linear-gradient(154deg, ${personality.colors.primary} 0%, ${personality.colors.secondary} 100%)`,
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.24),transparent_34%),radial-gradient(circle_at_88%_12%,rgba(255,255,255,0.24),transparent_24%)]" />
      <div className="relative flex flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] opacity-65">KORA PROFILE</p>
            <p className="mt-2 text-xs opacity-60">转山之前，先认识自己</p>
          </div>
          <div className="grid h-16 w-16 place-items-center rounded-full border border-current/22 bg-white/10 text-center sm:h-18 sm:w-18">
            <div>
              <p className="text-[10px] font-semibold opacity-62">安全等级</p>
              <p className="font-serif text-3xl leading-none sm:text-4xl">{grade}</p>
            </div>
          </div>
        </div>

        <div className="py-5 text-center sm:py-6">
          <p className="mx-auto text-4xl leading-none opacity-78 sm:text-5xl">{personality.symbol}</p>
          <h3 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{personality.name}</h3>
          <p className="mx-auto mt-3 max-w-[270px] text-sm font-medium leading-relaxed opacity-78">{personality.oneLine}</p>
        </div>

        <div className="relative z-10 mt-auto">
          <div className="grid grid-cols-2 gap-2">
            {personality.keywords.map((keyword) => (
              <span key={keyword} className="rounded-full bg-white/16 px-3 py-1.5 text-center text-xs font-medium opacity-76">
                {keyword}
              </span>
            ))}
          </div>

          <div className="mt-4 rounded-md border border-current/18 bg-white/12 p-4">
            <p className="text-xs font-semibold opacity-58">当前建议</p>
            <p className="mt-2 text-sm font-semibold leading-relaxed">{safety.label}</p>
          </div>

          <div className="relative mt-4 h-24 overflow-hidden rounded-md border border-current/14 sm:h-28">
            <KoraPhoto slot="alpenglow-peaks" className="h-full w-full" overlay="none" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,236,219,0.06),rgba(14,10,8,0.22)_52%,rgba(14,10,8,0.58))]" />
            <p className="absolute inset-x-0 bottom-4 text-center text-[10px] uppercase tracking-[0.24em] text-kora-cream/66">
              廓拉 KORA · 行前画像
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function getSafetyVisual(level: KoraProfileResult['safety']['level']) {
  if (level === 'ready') return { color: '#4A8B8E', track: '82%', label: '适合' };
  if (level === 'guided') return { color: '#C9A14A', track: '66%', label: '可评估' };
  if (level === 'prepare') return { color: '#D97A3C', track: '46%', label: '需准备' };
  return { color: '#E24B48', track: '28%', label: '暂停' };
}

function ResultHero({ result }: { result: KoraProfileResult }) {
  const visual = getSafetyVisual(result.safety.level);
  const grade = result.safety.badge.replace('安全等级 ', '');

  return (
    <section className="rounded-lg border border-kora-gold/18 bg-[linear-gradient(135deg,rgba(14,10,8,0.84),rgba(35,22,14,0.72))] p-5 shadow-xl shadow-black/20 md:p-7">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_148px] lg:items-center">
        <div className="min-w-0">
          <p className="text-xs tracking-[0.26em] text-kora-gold/68">你的测试结果</p>
          <div
            className="mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
            style={{ borderColor: `${visual.color}59`, color: visual.color, backgroundColor: `${visual.color}1f` }}
          >
            <span>{result.safety.badge}</span>
            <span className="opacity-45">·</span>
            <span>{visual.label}</span>
          </div>
          <h2 className="mt-3 font-serif text-2xl leading-snug text-kora-cream md:text-3xl">{result.safety.label}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-loose text-kora-cream/74 md:text-base">{result.safety.summary}</p>
        </div>

        <div
          className="mx-auto grid h-32 w-32 place-items-center rounded-full lg:h-36 lg:w-36"
          style={{ background: `conic-gradient(${visual.color} ${visual.track}, rgba(244,236,219,0.1) 0)` }}
        >
          <div className="grid h-[86%] w-[86%] place-items-center rounded-full bg-[#1b120c]">
            <div className="text-center">
              <p className="font-serif text-5xl leading-none lg:text-6xl" style={{ color: visual.color }}>{grade}</p>
              <p className="mt-1 text-[11px] text-kora-cream/58">安全等级</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {[
          { label: '时间窗口', value: result.decision.timing },
          { label: '强度控制', value: result.decision.intensity },
          { label: '陪伴建议', value: result.decision.guide },
          { label: '推荐入口', value: result.personality.suitedEntry },
        ].map((item) => (
          <div key={item.label} className="rounded-md border border-kora-gold/12 bg-kora-gold/6 p-4">
            <p className="text-xs tracking-[0.16em] text-kora-cream/58">{item.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-kora-cream/80">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CollapsibleResultSection({
  title,
  hint,
  defaultOpen = false,
  collapsedHint = '点击展开查看详细内容',
  children,
}: {
  title: string;
  hint: string;
  defaultOpen?: boolean;
  collapsedHint?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="overflow-hidden rounded-lg border border-kora-gold/16 bg-kora-black/48">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-kora-gold/[0.04] md:p-6"
      >
        <div className="min-w-0">
          <h3 className="font-serif text-2xl text-kora-cream">{title}</h3>
          <p className="mt-1.5 text-sm text-kora-cream/52">{hint}</p>
          {!open ? <p className="mt-2 text-xs tracking-[0.12em] text-kora-gold/64">{collapsedHint}</p> : null}
        </div>
        <span className="flex shrink-0 items-center gap-2 text-xs tracking-[0.16em] text-kora-gold/68">
          <span className="hidden sm:inline">{open ? '收起' : '展开'}</span>
          <span
            className={`grid h-8 w-8 place-items-center rounded-full border border-kora-gold/30 text-sm transition group-hover:border-kora-gold/60 ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden
          >
            ▾
          </span>
        </span>
      </button>
      {open ? <div className="border-t border-kora-gold/12 p-5 md:p-6">{children}</div> : null}
    </section>
  );
}

function ReasonAnalysis({ result }: { result: KoraProfileResult }) {
  const safety = result.safety;
  const reasons = [
    { icon: '△', title: result.personality.name, tag: result.personality.keywords[0], body: result.personality.deepRead },
    { icon: '♡', title: '身体状态', tag: safety.level === 'ready' ? '通过' : '待确认', body: safety.summary },
    { icon: '歩', title: '路线强度', tag: result.timing === 'now' ? '近期' : '规划中', body: result.decision.intensity },
    { icon: '◇', title: '风险判断', tag: safety.level === 'pause' ? '需暂停' : '需预案', body: result.riskNotes[0] ?? safety.cautions[0] ?? result.decision.nextStep },
  ];

  return (
    <CollapsibleResultSection
      title="为什么会得到这个结果？"
      hint="基于你的回答，我们从 4 个维度做判断"
      collapsedHint="点击展开，看系统如何判断你的结果"
    >
      <div className="divide-y divide-kora-gold/10 overflow-hidden rounded-md border border-kora-gold/14 bg-kora-cream/[0.03]">
        {reasons.map((item) => (
          <div key={item.title} className="flex items-start gap-4 p-4">
            <span
              className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-kora-gold/24 bg-kora-gold/8 text-base text-kora-gold/80"
              aria-hidden
            >
              {item.icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-serif text-base text-kora-cream">{item.title}</h4>
                <span className="rounded-full bg-kora-gold/14 px-2 py-0.5 text-[11px] text-kora-gold/82">{item.tag}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-kora-cream/68">{item.body}</p>
            </div>
          </div>
        ))}
      </div>

      {result.riskNotes.length > 1 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {result.riskNotes.slice(1).map((note) => (
            <span key={note} className="rounded-full border border-[#A8281D]/24 bg-[#A8281D]/10 px-3 py-1.5 text-xs text-kora-cream/68">
              {note}
            </span>
          ))}
        </div>
      ) : null}
    </CollapsibleResultSection>
  );
}

function RouteGuidance({ result }: { result: KoraProfileResult }) {
  const routes = [
    { tone: '#4A8B8E', icon: '✓', title: '适合你现在', items: [result.decision.routeNow, ...result.personality.suitedRoutes.slice(0, 2)] },
    { tone: '#C9A14A', icon: '−', title: '准备后再考虑', items: [result.decision.routeLater, result.routeLine] },
    { tone: '#1E3A6B', icon: '◇', title: '建议先避开', items: [result.decision.routeAvoid, result.personality.avoid] },
  ];

  return (
    <CollapsibleResultSection
      title="你现在更适合怎样进入藏地？"
      hint="打开后查看适合现在、准备后再考虑、建议先避开的路线"
      collapsedHint="点击展开，查看你的路线进入方式"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <a href="#routes" className="text-sm text-kora-gold/74 transition hover:text-kora-gold">查看全部路线库 ›</a>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {routes.map((route) => (
          <div key={route.title} className="rounded-md border border-kora-gold/12 bg-kora-cream/[0.035] p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center rounded-full border text-sm" style={{ borderColor: `${route.tone}88`, color: route.tone }}>
                {route.icon}
              </span>
              <h4 className="font-serif text-lg" style={{ color: route.tone }}>{route.title}</h4>
            </div>
            <ul className="mt-4 space-y-3">
              {route.items.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-kora-cream/68">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: route.tone }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </CollapsibleResultSection>
  );
}

function ActionPlan({ result }: { result: KoraProfileResult }) {
  const steps = [
    { title: '做一次基础健康确认', body: result.safety.cautions[0] ?? '了解自己的身体状况，排除潜在风险。' },
    { title: '体验低风险路线', body: result.personality.suitedRoutes[0] ?? result.decision.routeNow },
    { title: '观察状态，持续训练', body: result.safety.safeSteps[0] ?? result.decision.intensity },
    { title: '等状态稳定后再评估', body: result.decision.nextStep },
  ];

  return (
    <CollapsibleResultSection
      title="你接下来可以先做这 4 件事"
      hint="打开后查看行前确认、路线体验、训练观察和下一步评估"
      collapsedHint="点击展开，查看你的第一步行动清单"
    >
      <ol>
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
            {i < steps.length - 1 ? (
              <span className="absolute left-[17px] top-9 bottom-1 w-px bg-kora-gold/22" aria-hidden />
            ) : null}
            <span className="z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-kora-gold/40 bg-[linear-gradient(135deg,rgba(201,161,74,0.2),rgba(14,10,8,0.4))] font-serif text-sm text-kora-gold">
              {i + 1}
            </span>
            <div className="flex-1 pt-1">
              <h4 className="font-serif text-base text-kora-cream">{step.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-kora-cream/66">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-4 rounded-md border border-kora-gold/14 bg-kora-gold/8 p-4">
        <p className="text-sm leading-relaxed text-kora-cream/74">咨询方向：{result.personality.consultAngle}</p>
        <p className="mt-3 text-xs leading-relaxed text-kora-cream/52">
          本测试仅供旅行判断和行前准备参考，不替代医疗建议。高反、慢性病、用药和出发决策，请咨询医生和有资质旅行服务方。
        </p>
      </div>
    </CollapsibleResultSection>
  );
}
