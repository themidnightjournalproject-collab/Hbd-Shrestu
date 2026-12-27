import React, { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { FriendshipQuizData } from '../types/scrapbook';
import { SortingHatIllustration } from './InteractiveScrapbookFeatures';
import storybookGreatHallImg from '../assets/images/storybook_great_hall_1798356016908.jpg';

const RAVENCLAW_CREST_IMG = '/assets/aistudio/ravenclaw_3914ecb9.webp';

interface FriendshipQuizModalProps {
  isOpen: boolean;
  quiz: FriendshipQuizData;
  recipientName: string;
  onClose: () => void;
}

export const FriendshipQuizModal: React.FC<FriendshipQuizModalProps> = ({
  isOpen,
  quiz,
  recipientName,
  onClose,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setCurrentIdx(0);
      setSelectedOpt(null);
      setScore(0);
      setCompleted(false);
    }
  }, [isOpen]);

  if (!isOpen || quiz.questions.length === 0) return null;

  const q = quiz.questions[currentIdx];
  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  const handleChoose = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === q.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= quiz.questions.length) {
      setCompleted(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setCompleted(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={quiz.title}
      onClick={onClose}
      className="no-print fixed inset-0 z-[75] flex items-center justify-center bg-[#141626]/82 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg paper-ruled border border-[#c7b89c] shadow-2xl rounded-[2px] overflow-hidden"
      >
        {/* Top Patterned Washi Header Strip */}
        <div className="h-3 w-full paper-gingham-red border-b border-[#9c423b]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close friendship quiz"
          className="absolute top-4 right-3.5 p-1.5 text-[#494257] hover:bg-[#e5dcc9] rounded-xs transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8 max-h-[84vh] overflow-y-auto text-[#25212d]">
          <div className="border-b border-dashed border-[#bfb094] pb-3 mb-5 pr-8">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#8f2e28]">
              Index Card Quiz · Keepsake Edition
            </p>
            <h2 className="font-display font-semibold text-2xl text-[#2b2017] mt-0.5">
              {quiz.title}
            </h2>
            <p className="font-serif-body italic text-xs text-[#6b533e] mt-0.5">
              {quiz.subtitle}
            </p>
          </div>

          {!completed ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-wider text-[#554c66]">
                <span>
                  Card {currentIdx + 1} of {quiz.questions.length}
                </span>
                <span>Score: {score}</span>
              </div>

              <div className="bg-[#faf6ec]/90 border border-[#cfc1a5] p-4 shadow-xs paper-fibers">
                <p className="font-display font-semibold text-lg leading-snug text-[#231f33]">
                  {q.prompt}
                </p>
              </div>

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const isPicked = selectedOpt === idx;
                  const isCorrect = idx === q.correctIndex;
                  let rowStyle =
                    'bg-[#f5efe1] border-[#cabca1] text-[#282336] hover:bg-[#ece4d2] hover:-translate-y-0.5';

                  if (selectedOpt !== null) {
                    if (isCorrect) {
                      rowStyle =
                        'bg-[#dfe7f4] border-[#4d628a] text-[#1c2640] font-medium shadow-sm';
                    } else if (isPicked) {
                      rowStyle =
                        'bg-[#f5e2de] border-[#b8463e] text-[#691c18]';
                    } else {
                      rowStyle = 'bg-[#f4eee0]/60 border-[#d6cab2] text-[#6d6575] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={selectedOpt !== null}
                      onClick={() => handleChoose(idx)}
                      className={`w-full text-left px-3.5 py-2.5 border transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${rowStyle}`}
                    >
                      <span className="font-serif-body text-sm">{opt}</span>
                      <span className="font-mono-tabular text-[10px] uppercase tracking-wider shrink-0">
                        {selectedOpt !== null && isCorrect
                          ? 'Right Answer'
                          : isPicked
                            ? 'Picked'
                            : String.fromCharCode(65 + idx)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="bg-[#ede5d4] border-l-4 border-[#8f2e28] p-3.5 space-y-3 paper-fibers">
                  <p className="font-mono-tabular text-[9.5px] uppercase tracking-widest text-[#8f2e28]">
                    {selectedOpt === q.correctIndex
                      ? 'Spot On · +1 Point'
                      : 'Nice Try · Official Note'}
                  </p>
                  <p className="font-handwriting text-xl leading-snug text-[#2b2017]">
                    {q.reaction}
                  </p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-4 py-1.5 bg-[#2b2017] hover:bg-[#3d2e21] text-[#f5efe2] text-xs font-medium tracking-wide transition-colors cursor-pointer"
                    >
                      {currentIdx + 1 >= quiz.questions.length
                        ? 'See Final Verdict →'
                        : 'Next Card →'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5 text-center py-2">
              <div className="inline-block border-2 border-[#3f3561] px-4 py-1 -rotate-2 bg-[#ebe3f4] text-[#2b2245]">
                <span className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em]">
                  Final Score · {score} / {quiz.questions.length}
                </span>
              </div>

              <h3 className="font-display italic font-semibold text-3xl text-[#25203a]">
                {score === quiz.questions.length
                  ? `100% Iconic Match!`
                  : score >= Math.ceil(quiz.questions.length / 2)
                    ? `Peak Memory Instincts!`
                    : `Honorary Pass Granted!`}
              </h3>

              <div className="relative bg-[#faf6ec] border border-[#c7b89c] p-5 text-left torn-paper-edge shadow-md paper-fibers">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-[#dfd3b8]/90 border-y border-[#b5a382]/50 tape-crinkle -rotate-1"
                />
                <p className="font-mono-tabular text-[9.5px] uppercase tracking-widest text-[#564c6b] mb-1.5">
                  Unlocked Friendship Keepsake Note
                </p>
                <p className="font-handwriting text-2xl leading-snug text-[#2b2440]">
                  “{quiz.rewardNote}”
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#efe7d5] hover:bg-[#e4dac4] border border-[#bfb094] text-xs font-medium text-[#2c263b] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-[#2e3554] hover:bg-[#222842] text-[#f5efe2] text-xs font-medium cursor-pointer"
                >
                  Back to Scrapbook
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ================= ANIMATED SORTING HAT -> RAVENCLAW CEREMONY MODAL ================= */
const RAVENCLAW_PROFILE = {
  name: 'Ravenclaw',
  crestInitial: 'R',
  motto: 'Wit beyond measure is man’s greatest treasure.',
  tribute:
    'Quick-witted, endlessly curious, and always the first to spot every hidden detail and turn midnight talks into pure magic. Midnight blue & bronze suit you effortlessly!',
  commonRoomSpot:
    'Star-lit Astronomy Tower window alcove with warm cocoa, books & golden ink notes',
};

function playRavenclawFanfare() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    // Ascending celestial Ravenclaw chord: D4 -> F#4 -> A4 -> D5
    [293.66, 369.99, 440.0, 587.33].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 3 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.055, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.85);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.9);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1400);
  } catch {
    // Ignore audio context restrictions
  }
}

interface SortingSpark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
}

interface HogwartsHouseModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

export const HogwartsHouseModal: React.FC<HogwartsHouseModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [ceremonySeed, setCeremonySeed] = useState(0);
  const [stage, setStage] = useState<'lowering' | 'deliberating' | 'ravenclaw'>('lowering');
  const [clockSec, setClockSec] = useState(0);
  const [sparks, setSparks] = useState<SortingSpark[]>([]);

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStage('ravenclaw');
      setClockSec(4.2);
      setSparks([]);
      playRavenclawFanfare();
      return;
    }

    setStage('lowering');
    setClockSec(0);
    setSparks([]);

    let currentStage: 'lowering' | 'deliberating' | 'ravenclaw' = 'lowering';
    let fanfarePlayed = false;
    let sparkId = 1;
    let liveSparks: SortingSpark[] = [];
    const startMs = performance.now();
    let prevMs = startMs;
    let rafId = 0;

    const tick = (nowMs: number) => {
      const elapsedSec = (nowMs - startMs) / 1000;
      const dt = Math.min(0.05, (nowMs - prevMs) / 1000);
      prevMs = nowMs;

      const nextStage: 'lowering' | 'deliberating' | 'ravenclaw' =
        elapsedSec < 0.85 ? 'lowering' : elapsedSec < 3.45 ? 'deliberating' : 'ravenclaw';

      if (nextStage !== currentStage) {
        currentStage = nextStage;
        setStage(nextStage);

        if (nextStage === 'ravenclaw' && !fanfarePlayed) {
          fanfarePlayed = true;
          playRavenclawFanfare();
          const colors = ['#5b86db', '#9cbcf7', '#e6b865', '#c8b8f5', '#ffffff'];
          for (let i = 0; i < 30; i += 1) {
            const ang = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.2;
            const spd = 48 + Math.random() * 105;
            liveSparks.push({
              id: sparkId++,
              x: 210,
              y: 108,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 26,
              r: 1.8 + Math.random() * 2.6,
              alpha: 1,
              color: colors[i % colors.length],
            });
          }
        }
      }

      if (liveSparks.length > 0) {
        liveSparks = liveSparks
          .map((sp) => ({
            ...sp,
            x: sp.x + sp.vx * dt,
            y: sp.y + sp.vy * dt,
            vy: sp.vy + 75 * dt,
            alpha: sp.alpha - dt * 0.72,
          }))
          .filter((sp) => sp.alpha > 0.04);
      }

      setClockSec(elapsedSec);
      setSparks(liveSparks);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, ceremonySeed]);

  if (!isOpen) return null;

  // Derived animated Hat & Great Hall geometry
  const dropProgress = Math.min(1, clockSec / 0.85);
  const hatDropEase = 1 - Math.pow(1 - dropProgress, 3);
  const hatYOffset =
    stage === 'lowering'
      ? -64 * (1 - hatDropEase)
      : stage === 'deliberating'
        ? Math.sin(clockSec * 5.2) * 3.2
        : -6 + Math.sin(clockSec * 2.4) * 2.2;

  const hatTiltDeg =
    stage === 'lowering'
      ? -8 * (1 - hatDropEase)
      : stage === 'deliberating'
        ? Math.sin(clockSec * 6.4) * 7.5
        : -4;

  const mouthOpen =
    stage === 'deliberating'
      ? Math.max(0.15, Math.abs(Math.sin(clockSec * 11.5)))
      : stage === 'ravenclaw'
        ? clockSec < 4.5
          ? Math.max(0.25, Math.abs(Math.sin(clockSec * 9)))
          : 0.2
        : 0;

  const spokenLine =
    stage === 'lowering'
      ? `“Ah, ${cleanName}… hold still while I take a look inside that bright mind…”`
      : stage === 'deliberating'
        ? clockSec < 1.85
          ? '“Hmm… bold spirit, fierce heart… yet something shines even brighter…”'
          : '“Aha! Endless curiosity, starlight wonder, and wit beyond measure!”'
        : '“BETTER BE… RAVENCLAW!!”';

  const houses = [
    { id: 'G', x: 74, y: 84, color: '#9c363e', activeAt: 1.0, fadeOutAt: 2.1 },
    { id: 'H', x: 346, y: 84, color: '#a88432', activeAt: 1.35, fadeOutAt: 2.35 },
    { id: 'S', x: 96, y: 156, color: '#2b6b53', activeAt: 1.7, fadeOutAt: 2.55 },
    { id: 'R', x: 324, y: 156, color: '#2b4d8f', activeAt: 2.0, fadeOutAt: 999 },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hogwarts Sorting Hat Ceremony for Ravenclaw"
      onClick={onClose}
      className="no-print fixed inset-0 z-[75] flex items-center justify-center bg-[#101428]/84 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg paper-parchment paper-crease-lines border-2 border-[#a89270] shadow-2xl rounded-[2px] overflow-hidden"
      >
        {/* Ravenclaw Midnight Blue & Bronze Ribbon Top */}
        <div className="h-2.5 w-full bg-gradient-to-r from-[#1d2d57] via-[#b88b4a] to-[#263f78]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sorting ceremony"
          className="absolute top-4 right-3.5 p-1.5 text-[#3f3754] hover:bg-[#e5dcc9] rounded-xs transition-colors z-30 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 max-h-[88vh] overflow-y-auto text-[#25202e]">
          <div className="text-center border-b border-dashed border-[#bca988] pb-3 mb-4 pr-6">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#3a4a78]">
              Hogwarts Great Hall · Sorting Ceremony
            </p>
            <h2 className="font-display font-bold text-2xl text-[#1e2847] mt-0.5">
              The Great Hall Sorting Ceremony
            </h2>
          </div>

          {/* Hogwarts Great Hall Dramatic Sorting Stage */}
          <div className="relative mx-auto w-full h-60 border-2 border-[#4f367a] bg-[#090d22] overflow-hidden shadow-2xl select-none">
            <img
              src={storybookGreatHallImg}
              alt="Storybook Great Hall Candlelit Sorting Stage"
              referrerPolicy="no-referrer"
              draggable={false}
              style={{
                transform:
                  stage === 'lowering'
                    ? 'scale(1.06)'
                    : stage === 'deliberating'
                      ? `scale(${1.08 + Math.sin(clockSec * 2.5) * 0.025})`
                      : 'scale(1.0)',
              }}
              className="pointer-events-none absolute inset-0 w-full h-full object-cover transition-transform duration-700"
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-all duration-700 ${
                stage === 'ravenclaw'
                  ? 'bg-gradient-to-t from-[#060918]/92 via-[#101c4a]/48 to-[#070b1a]/62'
                  : 'bg-gradient-to-t from-[#090b1b]/90 via-[#151838]/42 to-[#0b0e24]/58'
              }`}
            />

            {/* Dramatic Spotlight Halo Behind Hat / Crest */}
            <div
              aria-hidden="true"
              style={{
                opacity: stage === 'deliberating' ? 0.55 + mouthOpen * 0.35 : stage === 'ravenclaw' ? 0.85 : 0.3,
                transform: `translate(-50%, -50%) scale(${stage === 'ravenclaw' ? 1.25 : 0.9 + mouthOpen * 0.25})`,
              }}
              className={`pointer-events-none absolute left-1/2 top-[48%] w-52 h-52 rounded-full blur-2xl transition-all duration-500 ${
                stage === 'ravenclaw'
                  ? 'bg-radial from-[#4e85e8]/65 via-[#d8ab54]/30 to-transparent'
                  : 'bg-radial from-[#f5c45e]/45 via-[#7356bd]/25 to-transparent'
              }`}
            />

            {/* Floating House Crest Emblems During Deliberation */}
            {stage === 'deliberating' &&
              houses.map((h) => {
                const isRavenclaw = h.id === 'R';
                if (clockSec < h.activeAt) return null;
                const op = clockSec >= h.fadeOutAt ? 0.22 : 0.95;
                const leftPct = (h.x / 420) * 100;
                const topPct = (h.y / 210) * 100;
                return (
                  <div
                    key={h.id}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      opacity: op,
                      backgroundColor: h.color,
                      transform: `translate(-50%, -50%) scale(${isRavenclaw ? 1.15 : 0.95})`,
                    }}
                    className={`absolute w-9 h-9 rounded-full border-2 flex items-center justify-center font-display font-bold text-sm text-white shadow-lg transition-all duration-300 z-10 ${
                      isRavenclaw ? 'border-[#e8c36b]' : 'border-white/65'
                    }`}
                  >
                    {h.id}
                  </div>
                );
              })}

            {/* Ravenclaw Golden & Sapphire Spark Burst */}
            {sparks.map((sp) => (
              <span
                key={sp.id}
                aria-hidden="true"
                style={{
                  left: `${(sp.x / 420) * 100}%`,
                  top: `${(sp.y / 210) * 100}%`,
                  width: `${sp.r * 2.4}px`,
                  height: `${sp.r * 2.4}px`,
                  opacity: sp.alpha,
                  backgroundColor: sp.color,
                  boxShadow: `0 0 8px ${sp.color}`,
                }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full z-20"
              />
            ))}

            {/* Stage 1 & 2: Dramatic Animated Sorting Hat; Stage 3: Sorting Hat Slides Left + Full Ravenclaw Crest Reveal */}
            <div
              style={{
                left: stage === 'ravenclaw' ? '28%' : '50%',
                transform: `translate(-50%, -50%) translateY(${hatYOffset * 0.65}px) rotate(${hatTiltDeg}deg) scale(${
                  stage === 'ravenclaw' ? 0.86 : 1.05
                })`,
              }}
              className="absolute top-[48%] z-10 transition-all duration-700 ease-out"
            >
              {mouthOpen > 0.05 && (
                <span
                  aria-hidden="true"
                  style={{
                    opacity: Math.min(0.88, mouthOpen * 0.88),
                    transform: `translate(-50%, -50%) scale(${0.85 + mouthOpen * 0.48})`,
                  }}
                  className="pointer-events-none absolute left-1/2 top-[72%] w-16 h-6 rounded-full bg-radial from-[#9ebeff] via-[#e6c167]/60 to-transparent blur-xs"
                />
              )}
              <img
                src="/assets/stickers/hp_sorting_hat_sticker.png"
                alt="Sorting Hat"
                referrerPolicy="no-referrer"
                draggable={false}
                className="relative w-32 h-32 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.8)]"
              />
            </div>

            {stage === 'ravenclaw' && (
              <div className="animate-card-unfold-3d absolute right-[7%] top-1/2 -translate-y-1/2 w-[50%] max-w-[235px] h-[168px] bg-[#070b1a]/95 border-2 border-[#c99e4e] p-2.5 shadow-[0_14px_34px_rgba(8,14,38,0.85)] z-20 flex flex-col items-center justify-center">
                <img
                  src={RAVENCLAW_CREST_IMG}
                  alt="Ravenclaw House Crest Emblem"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(74,132,235,0.45)]"
                />
              </div>
            )}

            {/* Stage Label Badge */}
            <span className="absolute bottom-2 right-2.5 px-2.5 py-0.5 bg-[#0a0f26]/92 border border-[#7288cc] font-mono-tabular text-[8.5px] uppercase tracking-wider text-[#e2e9ff] z-20">
              {stage === 'lowering'
                ? 'Placing Sorting Hat…'
                : stage === 'deliberating'
                  ? 'Reading Your Mind…'
                  : '✦ Sorted Into Ravenclaw!'}
            </span>
          </div>

          {/* Animated Sorting Hat Voice Bubble */}
          <div className="mt-3.5 bg-[#f7f2e6] border border-[#bcae90] px-4 py-2.5 text-center shadow-xs paper-fibers">
            <p
              className={`font-display italic leading-snug ${
                stage === 'ravenclaw'
                  ? 'text-2xl font-bold text-[#1e3569]'
                  : 'text-lg text-[#2c233d]'
              }`}
            >
              {spokenLine}
            </p>
          </div>

          {/* Ravenclaw House Unfurl Reveal */}
          {stage === 'ravenclaw' ? (
            <div className="mt-4 space-y-3 text-center animate-card-unfold-3d">
              <div className="flex items-center justify-center gap-3.5">
                <div className="w-24 h-16 bg-[#050711] border-2 border-[#c99e4e] p-1 flex items-center justify-center shadow-lg shrink-0">
                  <img
                    src={RAVENCLAW_CREST_IMG}
                    alt="Ravenclaw Shield"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-left">
                  <p className="font-mono-tabular text-[9.5px] uppercase tracking-[0.18em] text-[#334b80]">
                    Official House Assignment
                  </p>
                  <h3 className="font-display font-bold text-3xl text-[#192c59] leading-none">
                    Ravenclaw House
                  </h3>
                  <p className="font-serif-body italic text-xs text-[#4b5875] mt-0.5">
                    “{RAVENCLAW_PROFILE.motto}”
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-[#e3eaf7] border border-[#8ba4cf] text-left space-y-2 paper-fibers torn-paper-edge">
                <p className="font-handwriting text-xl leading-snug text-[#1c2747]">
                  {RAVENCLAW_PROFILE.tribute}
                </p>
                <div className="border-t border-dashed border-[#8ba4cf]/60 pt-1.5">
                  <p className="font-mono-tabular text-[8.5px] uppercase tracking-widest text-[#34497a]">
                    Common Room Spot
                  </p>
                  <p className="font-serif-body text-xs text-[#223054] mt-0.5">
                    {RAVENCLAW_PROFILE.commonRoomSpot}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setCeremonySeed((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#e8dfd0] hover:bg-[#ddd2be] border border-[#bcae94] text-xs font-medium text-[#222945] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay Sorting Ceremony</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-[#21386b] hover:bg-[#18294f] text-[#f5efe2] text-xs font-medium cursor-pointer"
                >
                  Return to Spread
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-mono-tabular uppercase tracking-widest text-[#4c5475]">
              <SortingHatIllustration speaking className="w-6 h-5" />
              <span>Listening to the Sorting Hat…</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
