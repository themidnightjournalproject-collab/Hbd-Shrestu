import React, { useEffect, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
} from 'lucide-react';
import { LightboxPhotoEntry } from '../types/scrapbook';
import { ScrapbookVideoFrame } from './ScrapbookMedia';
import { isVideoSrc } from '../utils/mediaStorage';
import { FoodRecipeReceipt } from '../data/foodRecipes';
import {
  AnimatedHogwartsInterior,
  resolveHogwartsRoomFromSrc,
} from './AnimatedHogwartsInterior';

function playKirigamiSound(type: 'unfold' | 'blow' | 'celebrate') {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === 'unfold') {
      const freqs = [392, 523.25, 659.25];
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.001, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.06, now + i * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.3);
      });
    } else if (type === 'blow') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    } else {
      const chord = [523.25, 659.25, 783.99, 1046.5];
      chord.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.001, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.07 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.65);
      });
    }
  } catch {
    // Ignore audio context blocks
  }
}

interface PhotoLightboxModalProps {
  photos: LightboxPhotoEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}

export const PhotoLightboxModal: React.FC<PhotoLightboxModalProps> = ({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        onSelectIndex((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null) return null;
  const current = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged scrapbook photograph"
      onClick={onClose}
      className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[#141524]/82 backdrop-blur-xs p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-[#f5efe2] border border-[#c7b99e] p-5 sm:p-7 pb-8 shadow-2xl rounded-[2px] paper-fibers max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between text-xs text-[#5d5563] mb-3">
          <span className="font-mono-tabular uppercase tracking-wider">
            {current.spreadTitle}
            {current.date ? ` · ${current.date}` : ''}
          </span>
          <div className="flex items-center gap-3">
            <span className="font-mono-tabular">
              {activeIndex + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph"
              className="p-1.5 text-[#433d4f] hover:text-[#1e1b29] hover:bg-[#e5dcc9] rounded-xs transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative w-full aspect-[4/3] bg-[#e6ddcc] border border-[#cfc2a8] overflow-hidden flex items-center justify-center">
          {(() => {
            const hpRoom = resolveHogwartsRoomFromSrc(current.imageSrc);
            if (hpRoom) {
              return <AnimatedHogwartsInterior roomId={hpRoom} className="w-full h-full" />;
            }
            if (current.imageSrc) {
              if (isVideoSrc(current.imageSrc, current.mediaType)) {
                return (
                  <ScrapbookVideoFrame
                    src={current.imageSrc}
                    alt={current.caption || 'Scrapbook video clipping'}
                    variant="lightbox"
                  />
                );
              }
              return (
                <img
                  src={current.imageSrc}
                  alt={current.caption || 'Scrapbook photograph'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-[#1e1e26]"
                />
              );
            }
            return (
              <div className="flex flex-col items-center justify-center gap-2 text-[#6b6570] p-6 text-center">
                <Camera className="w-8 h-8 opacity-65" />
                <p className="font-handwriting text-xl">No photograph attached yet</p>
              </div>
            );
          })()}

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + photos.length) % photos.length)
                }
                aria-label="Previous photograph"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#f7f2e6]/90 hover:bg-white border border-[#bfb29b] text-[#242230] flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#f7f2e6]/90 hover:bg-white border border-[#bfb29b] text-[#242230] flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <div className="mt-4 text-center space-y-1.5">
          <p className="font-handwriting text-2xl sm:text-3xl text-[#24202c]">
            {current.caption || 'Favorite Memory'}
          </p>
          {current.memoryNote && (
            <p className="font-handwriting text-lg text-[#554e5e] max-w-md mx-auto">
              {current.memoryNote}
            </p>
          )}
          {current.foodNote && (
            <div className="relative mt-3 mx-auto max-w-md bg-[#efe7d5] border border-[#c7b89c] p-3.5 pt-4 text-left torn-paper-edge shadow-sm paper-fibers space-y-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3 bg-[#dfd2b7]/90 border-y border-[#b5a382]/45 tape-crinkle -rotate-1"
              />
              <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-[#bfb094] pb-1">
                <span className="font-display italic font-semibold text-base text-[#2b2340]">
                  {current.foodNote.dish}
                </span>
                {current.foodNote.badge && (
                  <span className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#5e526b]">
                    {current.foodNote.badge}
                  </span>
                )}
              </div>
              <p className="font-handwriting text-xl leading-snug text-[#332b3d]">
                {current.foodNote.note}
              </p>
              {current.foodNote.funFact && (
                <div className="bg-[#f8f3e8] border border-[#d4c6ab] px-3 py-2 text-left">
                  <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#493b6b] mb-0.5">
                    Little Culinary Fact
                  </p>
                  <p className="font-serif-body text-xs leading-relaxed text-[#383145]">
                    {current.foodNote.funFact}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export type SecretModalPayload =
  | {
      kind: 'owl_acceptance_delivery';
      startFlying?: boolean;
      hedwigHeadline: string;
      hedwigMessage: string;
      recipientLine: string;
      body: string;
      signOff: string;
      supplies: string[];
      onSaveLetter?: (patch: { recipientLine?: string; body?: string; signOff?: string }) => void;
      onSaveHedwig?: (patch: { headline?: string; message?: string }) => void;
    }
  | {
      kind: 'hogwarts_letter';
      recipientLine: string;
      body: string;
      signOff: string;
      supplies: string[];
      onSave?: (patch: { recipientLine?: string; body?: string; signOff?: string }) => void;
    }
  | {
      kind: 'hedwig_secret';
      headline: string;
      message: string;
      onSave?: (patch: { headline?: string; message?: string }) => void;
    }
  | {
      kind: 'floating_letter';
      label: string;
      whisper: string;
      onSave?: (patch: { label?: string; whisper?: string }) => void;
    }
  | {
      kind: 'food_treat';
      dish: string;
      treatName: string;
      funnyMessage: string;
      funFact?: string;
      tag: string;
      onSave?: (patch: {
        dish?: string;
        treatName?: string;
        funnyMessage?: string;
        funFact?: string;
      }) => void;
    }
  | {
      kind: 'food_recipe';
      recipe: FoodRecipeReceipt;
      stickerSrc?: string;
    }
  | {
      kind: 'easter_egg';
      secretTitle: string;
      secretBody: string;
      label: string;
      onSave?: (patch: { label?: string; secretTitle?: string; secretBody?: string }) => void;
    }
  | {
      kind: 'ticket_surprise';
      label: string;
      headline: string;
      stamp: string;
      title: string;
      subtitle?: string;
      body: string;
      onSave?: (patch: {
        label?: string;
        headline?: string;
        stamp?: string;
        title?: string;
        subtitle?: string;
        body?: string;
      }) => void;
    }
  | {
      kind: 'final_envelope';
      toLabel: string;
      fromLabel: string;
      letterHeading: string;
      letterBody: string;
      signOff: string;
      onSave?: (patch: {
        toLabel?: string;
        fromLabel?: string;
        letterHeading?: string;
        letterBody?: string;
        signOff?: string;
      }) => void;
    };

interface SecretRevealModalProps {
  payload: SecretModalPayload | null;
  isEditMode: boolean;
  onClose: () => void;
}

type EnvelopeAnimStage = 'sealed' | 'flap_open' | 'letter_sliding' | 'unfolded';
type OwlDeliveryStage = 'flying' | 'dropping' | 'unfolded';

export const SecretRevealModal: React.FC<SecretRevealModalProps> = ({
  payload,
  isEditMode,
  onClose,
}) => {
  const [envStage, setEnvStage] = useState<EnvelopeAnimStage>('unfolded');
  const [owlStage, setOwlStage] = useState<OwlDeliveryStage>('unfolded');
  const [noteUnfolded, setNoteUnfolded] = useState<boolean>(false);

  const startEnvelopeAnimation = () => {
    setEnvStage('sealed');
  };

  const startOwlFlight = () => {
    setOwlStage('flying');
  };

  useEffect(() => {
    if (payload?.kind === 'final_envelope' && !isEditMode) {
      setEnvStage('sealed');
    } else {
      setEnvStage('unfolded');
    }

    if (payload?.kind === 'owl_acceptance_delivery' && !isEditMode && payload.startFlying !== false) {
      setOwlStage('flying');
    } else {
      setOwlStage('unfolded');
    }

    setNoteUnfolded(false);
  }, [payload, isEditMode]);

  useEffect(() => {
    if (payload?.kind !== 'final_envelope' || isEditMode) return;
    if (envStage === 'sealed') {
      const t = window.setTimeout(() => setEnvStage('flap_open'), 420);
      return () => window.clearTimeout(t);
    }
    if (envStage === 'flap_open') {
      const t = window.setTimeout(() => setEnvStage('letter_sliding'), 540);
      return () => window.clearTimeout(t);
    }
    if (envStage === 'letter_sliding') {
      const t = window.setTimeout(() => setEnvStage('unfolded'), 640);
      return () => window.clearTimeout(t);
    }
  }, [payload, isEditMode, envStage]);

  useEffect(() => {
    if (payload?.kind !== 'owl_acceptance_delivery' || isEditMode) return;
    if (owlStage === 'flying') {
      const t = window.setTimeout(() => setOwlStage('dropping'), 1400);
      return () => window.clearTimeout(t);
    }
    if (owlStage === 'dropping') {
      const t = window.setTimeout(() => setOwlStage('unfolded'), 780);
      return () => window.clearTimeout(t);
    }
  }, [payload, isEditMode, owlStage]);

  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [payload, onClose]);

  if (!payload) return null;

  const isAnimatingEnvelope =
    payload.kind === 'final_envelope' && !isEditMode && envStage !== 'unfolded';

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[#141524]/78 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg paper-parchment paper-crease-lines border border-[#bfae90] shadow-2xl rounded-[2px] ${
          isAnimatingEnvelope ? 'overflow-visible' : 'overflow-hidden'
        }`}
      >
        {/* Top Folded Ribbon / Wax Edge */}
        <div className="h-1.5 w-full bg-[#363d61]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Fold and close paper"
          className="absolute top-3.5 right-3.5 p-1.5 rounded-xs text-[#4b4459] hover:bg-[#e3dac6] transition-colors z-30"
        >
          <X className="w-4 h-4" />
        </button>

        <div
          className={`p-6 sm:p-8 ${
            isAnimatingEnvelope ? 'overflow-visible' : 'max-h-[84vh] overflow-y-auto'
          }`}
        >
          {/* ================= FLYING OWL & ACCEPTANCE LETTER CEREMONY ================= */}
          {payload.kind === 'owl_acceptance_delivery' && (
            <div className="space-y-4 text-[#25212d]">
              {!isEditMode && owlStage !== 'unfolded' ? (
                <div
                  onClick={() => setOwlStage('unfolded')}
                  title="Click to open acceptance letter immediately"
                  className="space-y-4 cursor-pointer select-none"
                >
                  <div className="relative w-full h-56 bg-gradient-to-b from-[#1a1f3a] via-[#2b264d] to-[#3f3561] border border-[#564b7d] overflow-hidden flex flex-col items-center justify-center shadow-inner">
                    {/* Starry Twilight Sky */}
                    <span className="absolute top-5 left-8 w-1 h-1 rounded-full bg-[#f4ecd8]/80" />
                    <span className="absolute top-9 right-14 w-1.5 h-1.5 rounded-full bg-[#f4ecd8]/70" />
                    <span className="absolute top-14 left-24 w-1 h-1 rounded-full bg-[#cfc4e8]/75" />
                    <span className="absolute top-7 left-1/2 w-1 h-1 rounded-full bg-[#f4ecd8]/75" />
                    <span className="absolute bottom-14 right-8 w-1 h-1 rounded-full bg-[#cfc4e8]/70" />
                    {/* Moon */}
                    <div className="absolute top-4 right-5 w-8 h-8 rounded-full bg-[#f3ead6]/85 shadow-[0_0_18px_rgba(243,234,214,0.45)]" />

                    {/* Die-Cut Hedwig Sticker Flying In Carrying Sealed Envelope Sticker */}
                    <div
                      className={`relative flex flex-col items-center ${
                        owlStage === 'flying'
                          ? 'animate-owl-swoop'
                          : 'animate-owl-ascend pointer-events-none'
                      }`}
                    >
                      <img
                        src="/assets/stickers/hp_hedwig_sticker.png"
                        alt="Hedwig the snowy owl delivering Hogwarts mail"
                        referrerPolicy="no-referrer"
                        className="w-28 h-28 object-contain sticker-cutout-shadow"
                      />
                      {owlStage === 'flying' && (
                        <img
                          src="/assets/stickers/hp_envelope_sticker.png"
                          alt="Wax-sealed Hogwarts envelope"
                          referrerPolicy="no-referrer"
                          className="-mt-4 w-20 h-14 object-contain sticker-cutout-shadow -rotate-6"
                        />
                      )}
                    </div>

                    {/* Dropped Die-Cut Hogwarts Acceptance Envelope */}
                    {owlStage === 'dropping' && (
                      <div className="animate-envelope-drop absolute bottom-3 flex flex-col items-center">
                        <img
                          src="/assets/stickers/hp_envelope_sticker.png"
                          alt="Dropped Hogwarts acceptance letter"
                          referrerPolicy="no-referrer"
                          className="w-32 h-22 object-contain sticker-cutout-shadow"
                        />
                        <span className="-mt-2 px-2 py-0.5 bg-[#f4ebd8] border border-[#c3b395] font-handwriting text-xs text-[#2d2440] shadow-xs">
                          {payload.recipientLine}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="text-center font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#554a6b]">
                    {owlStage === 'flying'
                      ? 'Hedwig Swooping In With Hogwarts Owl Post…'
                      : 'Dropping Wax-Sealed Acceptance Letter…'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-center border-b border-dashed border-[#bca988] pb-3">
                    <div
                      className="mx-auto w-11 h-11 bg-[#41345e] text-[#efe8f5] flex items-center justify-center border border-[#776699] shadow-md mb-2"
                      style={{ borderRadius: '48% 52% 49% 51% / 51% 47% 53% 49%' }}
                    >
                      <span className="font-display italic font-bold text-lg">H</span>
                    </div>
                    <p className="font-display uppercase tracking-[0.16em] text-sm font-semibold text-[#2d2745]">
                      Hogwarts School of Witchcraft &amp; Wizardry
                    </p>
                    <p className="text-[11px] font-mono-tabular text-[#61586e] mt-0.5">
                      Delivered by Snowy Owl · Special Acceptance Dispatch
                    </p>
                  </div>

                  {/* Hedwig Dispatch Whisper */}
                  <div className="flex items-start gap-3 bg-[#faf6ec] border border-[#cfc1a5] p-3 paper-fibers">
                    <div className="w-11 h-12 overflow-hidden border border-[#c7b89c] bg-[#22274a] shrink-0 flex items-center justify-center p-1">
                      <img
                        src="/assets/stickers/hp_hedwig_sticker.png"
                        alt="Snowy owl sticker"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain sticker-cutout-shadow"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#564c6b]">
                        {payload.hedwigHeadline}
                      </p>
                      <p className="font-handwriting text-lg leading-snug text-[#2b2540]">
                        “{payload.hedwigMessage}”
                      </p>
                    </div>
                  </div>

                  {isEditMode && payload.onSaveLetter ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={payload.recipientLine}
                        onChange={(e) =>
                          payload.onSaveLetter?.({ recipientLine: e.target.value })
                        }
                        className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-handwriting text-2xl focus:outline-none"
                      />
                      <textarea
                        value={payload.body}
                        onChange={(e) => payload.onSaveLetter?.({ body: e.target.value })}
                        rows={5}
                        className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-2 font-serif-body text-sm leading-relaxed focus:outline-none"
                      />
                      <textarea
                        value={payload.signOff}
                        onChange={(e) => payload.onSaveLetter?.({ signOff: e.target.value })}
                        rows={2}
                        className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-handwriting text-xl text-right focus:outline-none"
                      />
                    </div>
                  ) : (
                    <>
                      <p className="font-handwriting text-2xl font-bold text-[#2b2442]">
                        {payload.recipientLine}
                      </p>
                      <p className="font-serif-body text-[14.5px] leading-relaxed whitespace-pre-line text-[#332d3b]">
                        {payload.body}
                      </p>

                      <div className="bg-[#e8e1d2]/70 border border-[#c9bc9f] p-3.5 space-y-1.5">
                        <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#483e63]">
                          Enclosed Birthday Requisites
                        </p>
                        <ul className="space-y-1 text-xs font-serif-body text-[#352f42]">
                          {payload.supplies.map((item, i) => (
                            <li key={i}>— {item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-end justify-between gap-4 pt-1">
                        <button
                          type="button"
                          onClick={startOwlFlight}
                          className="inline-flex items-center gap-1.5 font-mono-tabular text-[10px] uppercase tracking-wider text-[#554a6b] hover:text-[#2a2142] cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Replay Owl Delivery</span>
                        </button>
                        <p className="font-handwriting text-xl text-right whitespace-pre-line text-[#2d2542]">
                          {payload.signOff}
                        </p>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          )}

          {payload.kind === 'hogwarts_letter' && (
            <div className="space-y-4 text-[#25212d]">
              <div className="text-center border-b border-dashed border-[#bca988] pb-3">
                <div
                  className="mx-auto w-11 h-11 bg-[#41345e] text-[#efe8f5] flex items-center justify-center border border-[#776699] shadow-md mb-2"
                  style={{ borderRadius: '48% 52% 49% 51% / 51% 47% 53% 49%' }}
                >
                  <span className="font-display italic font-bold text-lg">H</span>
                </div>
                <p className="font-display uppercase tracking-[0.16em] text-sm font-semibold text-[#2d2745]">
                  Hogwarts School of Witchcraft &amp; Wizardry
                </p>
                <p className="text-[11px] font-mono-tabular text-[#61586e] mt-0.5">
                  Owl Post Dispatch · Personal Keepsake
                </p>
              </div>

              {isEditMode && payload.onSave ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={payload.recipientLine}
                    onChange={(e) => payload.onSave?.({ recipientLine: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-handwriting text-2xl focus:outline-none"
                  />
                  <textarea
                    value={payload.body}
                    onChange={(e) => payload.onSave?.({ body: e.target.value })}
                    rows={5}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-2 font-serif-body text-sm leading-relaxed focus:outline-none"
                  />
                  <textarea
                    value={payload.signOff}
                    onChange={(e) => payload.onSave?.({ signOff: e.target.value })}
                    rows={2}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-handwriting text-xl text-right focus:outline-none"
                  />
                </div>
              ) : (
                <>
                  <p className="font-handwriting text-2xl font-bold text-[#2b2442]">
                    {payload.recipientLine}
                  </p>
                  <p className="font-serif-body text-[14.5px] leading-relaxed whitespace-pre-line text-[#332d3b]">
                    {payload.body}
                  </p>

                  <div className="bg-[#e8e1d2]/70 border border-[#c9bc9f] p-3.5 space-y-1.5">
                    <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#483e63]">
                      Enclosed Birthday Requisites
                    </p>
                    <ul className="space-y-1 text-xs font-serif-body text-[#352f42]">
                      {payload.supplies.map((item, i) => (
                        <li key={i}>— {item}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="font-handwriting text-xl text-right whitespace-pre-line text-[#2d2542]">
                    {payload.signOff}
                  </p>
                </>
              )}
            </div>
          )}

          {payload.kind === 'hedwig_secret' && (
            <div className="space-y-4 text-[#25212d]">
              <div className="flex items-center gap-3 border-b border-dashed border-[#bca988] pb-3">
                <div className="w-12 h-14 overflow-hidden border border-[#c7b89c] bg-[#22274a] shrink-0 flex items-center justify-center p-1">
                  <img
                    src="/assets/stickers/hp_hedwig_sticker.png"
                    alt="Snowy owl sticker"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain sticker-cutout-shadow"
                  />
                </div>
                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#564c6b]">
                    Midnight Owl Post
                  </p>
                  <h2 className="font-display font-semibold text-xl text-[#242038]">
                    {payload.headline}
                  </h2>
                </div>
              </div>

              {isEditMode && payload.onSave ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={payload.headline}
                    onChange={(e) => payload.onSave?.({ headline: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-display text-lg focus:outline-none"
                  />
                  <textarea
                    value={payload.message}
                    onChange={(e) => payload.onSave?.({ message: e.target.value })}
                    rows={4}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-2 font-handwriting text-2xl leading-snug focus:outline-none"
                  />
                </div>
              ) : (
                <p className="font-handwriting text-2xl leading-snug text-[#2b2540]">
                  “{payload.message}”
                </p>
              )}
            </div>
          )}

          {payload.kind === 'floating_letter' && (
            <div className="space-y-3 text-center py-2">
              {isEditMode && payload.onSave ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={payload.label}
                    onChange={(e) => payload.onSave?.({ label: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1 font-mono-tabular text-xs uppercase text-center focus:outline-none"
                  />
                  <textarea
                    value={payload.whisper}
                    onChange={(e) => payload.onSave?.({ whisper: e.target.value })}
                    rows={4}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-2 font-handwriting text-2xl leading-snug text-center focus:outline-none"
                  />
                </div>
              ) : (
                <>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#59506b]">
                    {payload.label}
                  </p>
                  <p className="font-handwriting text-3xl leading-snug text-[#272238] max-w-md mx-auto">
                    “{payload.whisper}”
                  </p>
                </>
              )}
            </div>
          )}

          {payload.kind === 'food_treat' && (
            <div className="space-y-4 text-[#25212d]">
              {isEditMode && payload.onSave ? (
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={payload.dish}
                    onChange={(e) => payload.onSave?.({ dish: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-display text-xl focus:outline-none"
                  />
                  <input
                    type="text"
                    value={payload.treatName}
                    onChange={(e) => payload.onSave?.({ treatName: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-display italic text-base focus:outline-none"
                  />
                  <textarea
                    value={payload.funnyMessage}
                    onChange={(e) => payload.onSave?.({ funnyMessage: e.target.value })}
                    rows={2}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-handwriting text-xl focus:outline-none"
                  />
                  <textarea
                    value={payload.funFact || ''}
                    onChange={(e) => payload.onSave?.({ funFact: e.target.value })}
                    rows={2}
                    placeholder="Fun food fact..."
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-serif-body text-xs focus:outline-none"
                  />
                </div>
              ) : (
                <>
                  <div className="border-b border-dashed border-[#bca988] pb-3">
                    <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#5d526b]">
                      Kitchen Ticket · {payload.tag}
                    </p>
                    <h2 className="font-display font-semibold text-2xl text-[#262238] mt-0.5">
                      {payload.dish}
                    </h2>
                  </div>

                  <div className="bg-[#faf6ec] border border-[#cfc1a5] p-3.5">
                    <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#584b73] mb-1">
                      Birthday Voucher Issued
                    </p>
                    <p className="font-display italic font-semibold text-lg text-[#2c2545]">
                      {payload.treatName}
                    </p>
                  </div>

                  <p className="font-handwriting text-2xl leading-snug text-[#342d3d]">
                    {payload.funnyMessage}
                  </p>

                  {payload.funFact && (
                    <div className="bg-[#f8f3e8] border border-[#cfc1a5] p-3.5 paper-fibers">
                      <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#4a3c6b] mb-1">
                        Little Culinary Fact
                      </p>
                      <p className="font-serif-body text-xs leading-relaxed text-[#352f42]">
                        {payload.funFact}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {payload.kind === 'food_recipe' && (
            <div className="space-y-4 text-[#25212d]">
              {/* Thermal Kitchen Receipt Header */}
              <div className="relative bg-[#fbf7ed] border border-dashed border-[#a69880] p-4 shadow-sm torn-paper-edge paper-fibers">
                <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#bfb094] pb-3">
                  <div className="min-w-0">
                    <p className="font-mono-tabular text-[9px] uppercase tracking-[0.2em] text-[#5e5078]">
                      {payload.recipe.kitchenName} · {payload.recipe.cuisine}
                    </p>
                    <h2 className="font-display font-bold text-2xl text-[#211d36] leading-tight mt-0.5">
                      {payload.recipe.dish}
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono-tabular text-[10px] text-[#5c5368]">
                      <span>ORDER #{payload.recipe.orderNo}</span>
                      <span>PREP: {payload.recipe.prepTime}</span>
                      <span>{payload.recipe.servings}</span>
                    </div>
                  </div>
                  {payload.stickerSrc && (
                    <div className="w-18 h-18 shrink-0 bg-[#f0e8d7] border border-[#cabba0] p-1 flex items-center justify-center rotate-3 shadow-xs">
                      <img
                        src={payload.stickerSrc}
                        alt={payload.recipe.dish}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain sticker-cutout-shadow"
                      />
                    </div>
                  )}
                </div>

                {/* Ingredients Tally */}
                <div className="mt-3">
                  <p className="font-mono-tabular text-[9.5px] uppercase tracking-[0.18em] text-[#453a63] mb-1.5">
                    Ingredients Receipt
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 font-serif-body text-xs text-[#2d2738]">
                    {payload.recipe.ingredients.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="font-mono-tabular text-[10px] text-[#614e87] mt-0.5">
                          □
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick Steps */}
                <div className="mt-3.5 pt-3 border-t border-dashed border-[#bfb094]">
                  <p className="font-mono-tabular text-[9.5px] uppercase tracking-[0.18em] text-[#453a63] mb-1.5">
                    Chef Method
                  </p>
                  <ol className="space-y-1.5 font-serif-body text-xs leading-relaxed text-[#2f293b] list-decimal list-inside">
                    {payload.recipe.steps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="mt-3 pt-2 border-t border-dashed border-[#bfb094] flex items-center justify-between font-mono-tabular text-[9px] uppercase tracking-widest text-[#685c75]">
                  <span>COMPLIMENTARY BIRTHDAY ORDER</span>
                  <span>PAID WITH LOVE ★</span>
                </div>
              </div>

              {/* Handwritten Chef Note */}
              <div className="bg-[#f3ecf9] border border-[#c0b2d9] px-3.5 py-2.5 paper-fibers">
                <p className="font-handwriting text-xl leading-snug text-[#2d2147]">
                  “{payload.recipe.chefNote}”
                </p>
              </div>

              {/* Fun Culinary Fact */}
              <div className="bg-[#f8f3e8] border border-[#cfc1a5] px-3.5 py-2.5 paper-fibers">
                <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#4a3c6b] mb-0.5">
                  Little Food Fact
                </p>
                <p className="font-serif-body text-xs leading-relaxed text-[#352f42]">
                  {payload.recipe.funFact}
                </p>
              </div>
            </div>
          )}

          {payload.kind === 'easter_egg' && (
            <div className="space-y-3 text-center py-2">
              {isEditMode && payload.onSave ? (
                <div className="space-y-2.5 text-left">
                  <input
                    type="text"
                    value={payload.label}
                    onChange={(e) => payload.onSave?.({ label: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1 font-mono-tabular text-xs uppercase focus:outline-none"
                  />
                  <input
                    type="text"
                    value={payload.secretTitle}
                    onChange={(e) => payload.onSave?.({ secretTitle: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-display text-xl focus:outline-none"
                  />
                  <textarea
                    value={payload.secretBody}
                    onChange={(e) => payload.onSave?.({ secretBody: e.target.value })}
                    rows={4}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-2 font-handwriting text-2xl leading-snug focus:outline-none"
                  />
                </div>
              ) : !noteUnfolded ? (
                <button
                  type="button"
                  onClick={() => {
                    setNoteUnfolded(true);
                    playKirigamiSound('unfold');
                  }}
                  className="group w-full max-w-sm mx-auto block relative bg-gradient-to-br from-[#f2e8d4] via-[#eadcc0] to-[#dfd0af] border-2 border-[#b8a27c] p-6 shadow-xl cursor-pointer transition-transform hover:-translate-y-0.5 focus:outline-none"
                >
                  {/* Origami Crease Lines & Double Stitched Frame */}
                  <div className="pointer-events-none absolute inset-2 border border-dashed border-[#a6906b]/60" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-16 bg-[#dfd1b2]/80 border-b border-[#b09a75]/55"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  />
                  <div className="relative pt-8 pb-2 flex flex-col items-center">
                    <div
                      className="w-11 h-11 bg-gradient-to-br from-[#6e548f] via-[#4a3769] to-[#2e2247] border border-[#a996cc] shadow-md flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
                      style={{ borderRadius: '48% 52% 49% 51% / 51% 47% 53% 49%' }}
                    >
                      <span className="font-display italic font-bold text-base text-[#f6f0fc]">
                        S
                      </span>
                    </div>
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#5c4c70]">
                      Folded Keepsake Note
                    </p>
                    <h3 className="font-display font-bold text-xl text-[#271f3b] mt-1">
                      {payload.label}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#3e315c] text-[#f7f2ff] font-mono-tabular text-[10px] uppercase tracking-wider shadow-xs">
                      Tap to Unfold Secret Note →
                    </span>
                  </div>
                </button>
              ) : (
                <div className="animate-origami-unfold relative bg-[#faf4e4] border border-[#cab998] p-5 shadow-md torn-paper-edge paper-fibers">
                  <div className="pointer-events-none absolute inset-1.5 border border-dashed border-[#c7b593]/55" />
                  <div className="relative space-y-2.5">
                    <div className="flex items-center justify-center gap-2">
                      <span className="h-px w-8 bg-[#bfa983]" />
                      <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#5b526e]">
                        Unfolded Secret Note · {payload.label}
                      </p>
                      <span className="h-px w-8 bg-[#bfa983]" />
                    </div>
                    <h2 className="font-display font-semibold text-2xl text-[#262238]">
                      {payload.secretTitle}
                    </h2>
                    <p className="font-handwriting text-2xl leading-snug text-[#352d45] max-w-md mx-auto whitespace-pre-line">
                      {payload.secretBody}
                    </p>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setNoteUnfolded(false)}
                        className="inline-flex items-center gap-1 font-mono-tabular text-[9.5px] uppercase tracking-wider text-[#5b4d73] hover:text-[#2a2142] cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Refold Note</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {payload.kind === 'ticket_surprise' && (
            <div className="space-y-4 text-[#25212d]">
              {isEditMode && payload.onSave ? (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={payload.label}
                      onChange={(e) => payload.onSave?.({ label: e.target.value })}
                      className="bg-[#faf6ec] border border-[#c9baa0] px-2 py-1 font-mono-tabular text-xs uppercase focus:outline-none"
                    />
                    <input
                      type="text"
                      value={payload.stamp}
                      onChange={(e) => payload.onSave?.({ stamp: e.target.value })}
                      className="bg-[#faf6ec] border border-[#c9baa0] px-2 py-1 font-mono-tabular text-xs uppercase focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={payload.title}
                    onChange={(e) => payload.onSave?.({ title: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-display text-xl focus:outline-none"
                  />
                  <input
                    type="text"
                    value={payload.subtitle || ''}
                    onChange={(e) => payload.onSave?.({ subtitle: e.target.value })}
                    placeholder="Ticket subtitle..."
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1 font-serif-body italic text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    value={payload.headline}
                    onChange={(e) => payload.onSave?.({ headline: e.target.value })}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1 font-mono-tabular text-xs uppercase focus:outline-none"
                  />
                  <textarea
                    value={payload.body}
                    onChange={(e) => payload.onSave?.({ body: e.target.value })}
                    rows={3}
                    className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-2 font-handwriting text-2xl focus:outline-none"
                  />
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#bca988] pb-3">
                    <div>
                      <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#544c69]">
                        {payload.label}
                      </p>
                      <h2 className="font-display font-semibold text-2xl text-[#242038] mt-0.5">
                        {payload.title}
                      </h2>
                      {payload.subtitle && (
                        <p className="font-serif-body italic text-xs text-[#645a6e] mt-0.5">
                          {payload.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[#3e466e] text-[#2c345c] -rotate-3 shrink-0 mt-1">
                      {payload.stamp}
                    </span>
                  </div>

                  <div className="bg-[#faf6ec] border border-[#cfc1a5] p-3.5">
                    <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#564d6e] mb-1">
                      {payload.headline}
                    </p>
                    <p className="font-handwriting text-2xl leading-snug text-[#2b2540]">
                      “{payload.body}”
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          {payload.kind === 'final_envelope' && (
            <div className="space-y-4 text-[#25212d]">
              {!isEditMode && envStage !== 'unfolded' ? (
                <div
                  onClick={() => setEnvStage('unfolded')}
                  title="Click to unfold immediately"
                  className="pt-28 pb-6 flex flex-col items-center justify-center cursor-pointer select-none"
                >
                  {/* 3D Matte Cardstock Envelope Stage with Full Headroom & Double-Sided Flap */}
                  <div className="relative w-80 h-48 bg-[#232945] border border-[#4c557a] shadow-2xl overflow-visible [perspective:1100px]">
                    {/* Inner Cream Letter Sheet Sliding Cleanly Out from Behind the Front Pocket */}
                    <div
                      style={{ zIndex: 15 }}
                      className={`absolute inset-x-4 bottom-2 h-40 bg-[#f6efe0] border border-[#cabba0] p-3.5 shadow-xl transition-all duration-600 ease-out paper-fibers ${
                        envStage === 'letter_sliding'
                          ? '-translate-y-24 scale-100 opacity-100'
                          : envStage === 'flap_open'
                            ? '-translate-y-4 scale-[0.97] opacity-95'
                            : 'translate-y-1 scale-[0.95] opacity-0'
                      }`}
                    >
                      <p className="font-handwriting text-xl font-bold text-[#2b2442]">
                        {payload.letterHeading}
                      </p>
                      <div className="mt-2 space-y-1.5 opacity-45">
                        <div className="h-2 bg-[#9c8c78]/45 w-4/5" />
                        <div className="h-2 bg-[#9c8c78]/45 w-full" />
                        <div className="h-2 bg-[#9c8c78]/45 w-3/4" />
                      </div>
                    </div>

                    {/* Lower Envelope Front Pocket Overlay (Covers Letter Bottom Cleanly) */}
                    <div
                      aria-hidden="true"
                      style={{
                        zIndex: 20,
                        clipPath: 'polygon(0 24%, 50% 60%, 100% 24%, 100% 100%, 0 100%)',
                      }}
                      className="absolute inset-0 bg-gradient-to-b from-[#2c3457] to-[#232a47] border-t border-[#4c557a]"
                    />

                    {/* Double-Sided 3D Rotating Top Flap (Drops from z-30 to z-5 Once Opened) */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-28 origin-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        zIndex: envStage === 'sealed' ? 30 : 5,
                        transformStyle: 'preserve-3d',
                        transform:
                          envStage === 'sealed' ? 'rotateX(0deg)' : 'rotateX(176deg)',
                      }}
                    >
                      {/* Outer Flap Face (Front Side When Sealed) */}
                      <div
                        className="absolute inset-0 bg-gradient-to-b from-[#3d4670] to-[#31395c]"
                        style={{
                          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                        }}
                      />
                      {/* Inner Cream Envelope Lining (Back Side Revealed When Opened Upward) */}
                      <div
                        className="absolute inset-0 bg-[#efe7d5] border-t border-[#cfc2a8]"
                        style={{
                          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                          transform: 'rotateX(180deg)',
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                        }}
                      />
                    </div>

                    {/* Cracking / Lifting Wax Seal */}
                    <div
                      style={{
                        zIndex: 40,
                        borderRadius: '48% 52% 49% 51% / 51% 47% 53% 49%',
                      }}
                      className={`absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br from-[#6e588f] via-[#4a396b] to-[#2c2247] border border-[#9683b8]/70 shadow-lg flex items-center justify-center transition-all duration-300 ${
                        envStage === 'sealed'
                          ? 'scale-100 opacity-100'
                          : 'scale-125 -translate-y-10 opacity-0'
                      }`}
                    >
                      <span className="font-display italic font-bold text-lg text-[#f2ecf8]">
                        S
                      </span>
                    </div>
                  </div>

                  <p className="mt-7 font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#554a6b]">
                    {envStage === 'sealed'
                      ? 'Breaking Lavender Wax Seal…'
                      : envStage === 'flap_open'
                        ? 'Unfolding Envelope Flap…'
                        : 'Sliding Out Birthday Letter…'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between border-b border-dashed border-[#bca988] pb-3">
                    <div>
                      {isEditMode && payload.onSave ? (
                        <div className="space-y-1">
                          <input
                            type="text"
                            value={payload.toLabel}
                            onChange={(e) => payload.onSave?.({ toLabel: e.target.value })}
                            className="w-56 bg-[#faf6ec] border border-[#c9baa0] px-2 py-0.5 font-mono-tabular text-[10px] uppercase focus:outline-none"
                          />
                          <input
                            type="text"
                            value={payload.fromLabel}
                            onChange={(e) => payload.onSave?.({ fromLabel: e.target.value })}
                            className="w-56 bg-[#faf6ec] border border-[#c9baa0] px-2 py-0.5 font-serif-body italic text-xs focus:outline-none"
                          />
                        </div>
                      ) : (
                        <>
                          <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#574f68]">
                            {payload.toLabel}
                          </p>
                          <p className="text-xs font-serif-body italic text-[#6b6078] mt-0.5">
                            {payload.fromLabel}
                          </p>
                        </>
                      )}
                    </div>
                    <div
                      className="w-10 h-10 bg-[#433661] text-[#efe8f5] flex items-center justify-center border border-[#79679c]"
                      style={{ borderRadius: '48% 52% 49% 51% / 51% 47% 53% 49%' }}
                    >
                      <span className="font-display italic font-bold text-lg">S</span>
                    </div>
                  </div>

                  {isEditMode && payload.onSave ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={payload.letterHeading}
                        onChange={(e) => payload.onSave?.({ letterHeading: e.target.value })}
                        className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-handwriting text-2xl focus:outline-none"
                      />
                      <textarea
                        value={payload.letterBody}
                        onChange={(e) => payload.onSave?.({ letterBody: e.target.value })}
                        rows={8}
                        className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-2 font-handwriting text-xl leading-snug focus:outline-none"
                      />
                      <textarea
                        value={payload.signOff}
                        onChange={(e) => payload.onSave?.({ signOff: e.target.value })}
                        rows={2}
                        className="w-full bg-[#faf6ec] border border-[#c9baa0] px-2.5 py-1.5 font-handwriting text-xl text-right focus:outline-none"
                      />
                    </div>
                  ) : (
                    <>
                      <p className="font-handwriting text-3xl font-bold text-[#2b2442]">
                        {payload.letterHeading}
                      </p>
                      <p className="font-handwriting text-[22px] leading-relaxed whitespace-pre-line text-[#2f2938]">
                        {payload.letterBody}
                      </p>
                      <div className="flex items-end justify-between gap-4 pt-2">
                        <button
                          type="button"
                          onClick={startEnvelopeAnimation}
                          className="inline-flex items-center gap-1.5 font-mono-tabular text-[10px] uppercase tracking-wider text-[#554a6b] hover:text-[#2a2142] cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Replay Unsealing</span>
                        </button>
                        <p className="font-handwriting text-2xl text-right whitespace-pre-line text-[#2d2542]">
                          {payload.signOff}
                        </p>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   INTERACTIVE 3D KIRIGAMI POP-UP 16TH BIRTHDAY CAKE CARD MODAL
============================================================================ */
interface PopupCakeModalProps {
  isOpen: boolean;
  recipientName: string;
  isEditMode: boolean;
  cakeHeadline: string;
  wishMessage: string;
  onSave?: (patch: { cakeHeadline?: string; wishMessage?: string }) => void;
  onClose: () => void;
}

const KIRIGAMI_CANDLE_SLOTS = [
  // Back tier / outer left & right flanking slim striped candles (14 slim candles + 2 centerpiece 1-6 flames = 16 total!)
  { id: 0, x: 96, y: 184, h: 32, tier: 'bottom' },
  { id: 1, x: 112, y: 170, h: 34, tier: 'bottom' },
  { id: 2, x: 129, y: 156, h: 36, tier: 'mid' },
  { id: 3, x: 146, y: 143, h: 34, tier: 'mid' },
  { id: 4, x: 163, y: 132, h: 32, tier: 'top' },
  { id: 5, x: 179, y: 124, h: 30, tier: 'top' },
  { id: 6, x: 194, y: 119, h: 28, tier: 'top' },
  // Centerpiece "1" and "6" flames (indices 7 and 8)
  { id: 7, x: 207, y: 100, h: 0, tier: 'center-one' },
  { id: 8, x: 231, y: 104, h: 0, tier: 'center-six' },
  // Right symmetrical arc
  { id: 9, x: 246, y: 119, h: 28, tier: 'top' },
  { id: 10, x: 261, y: 124, h: 30, tier: 'top' },
  { id: 11, x: 277, y: 132, h: 32, tier: 'top' },
  { id: 12, x: 294, y: 143, h: 34, tier: 'mid' },
  { id: 13, x: 311, y: 156, h: 36, tier: 'mid' },
  { id: 14, x: 328, y: 170, h: 34, tier: 'bottom' },
  { id: 15, x: 344, y: 184, h: 32, tier: 'bottom' },
] as const;

export const PopupCakeModal: React.FC<PopupCakeModalProps> = ({
  isOpen,
  recipientName,
  isEditMode,
  cakeHeadline,
  wishMessage,
  onSave,
  onClose,
}) => {
  const [litCandles, setLitCandles] = useState<boolean[]>(() => Array(16).fill(true));
  const [cardStage, setCardStage] = useState<'envelope' | 'open'>('envelope');
  const [popSeed, setPopSeed] = useState(0);

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  useEffect(() => {
    if (!isOpen) return;
    setLitCandles(Array(16).fill(true));
    setCardStage(isEditMode ? 'open' : 'envelope');
    setPopSeed((s) => s + 1);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, isEditMode, onClose]);

  if (!isOpen) return null;

  const litCount = litCandles.filter(Boolean).length;
  const allBlownOut = litCount === 0;

  const toggleCandle = (idx: number) => {
    setLitCandles((prev) => {
      const next = prev.map((val, cIdx) => (cIdx === idx ? !val : val));
      const remaining = next.filter(Boolean).length;
      if (remaining === 0) {
        playKirigamiSound('celebrate');
      } else {
        playKirigamiSound('blow');
      }
      return next;
    });
  };

  const blowAllCandles = () => {
    setLitCandles(Array(16).fill(false));
    playKirigamiSound('celebrate');
  };

  const openKeepsakeCard = () => {
    setCardStage('open');
    setPopSeed((s) => s + 1);
    playKirigamiSound('unfold');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D Kirigami Pop-Up Sweet 16 Birthday Cake"
      onClick={onClose}
      className="no-print fixed inset-0 z-[85] flex items-center justify-center bg-[#141322]/84 backdrop-blur-xs p-3 sm:p-5"
    >
      <div
        key={popSeed}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[96vw] max-w-4xl paper-parchment border-2 border-[#c8a349] shadow-2xl rounded-[4px] overflow-hidden max-h-[94vh] overflow-y-auto"
      >
        <div className="h-2 w-full bg-gradient-to-r from-[#b88628] via-[#f0c75e] to-[#b88628]" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pop-up birthday cake"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#493e59] hover:bg-[#eadcb8] rounded-xs transition-colors z-30"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 text-[#25202e]">
          <div className="text-center border-b border-dashed border-[#c4af84] pb-3 pr-6">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#78591c]">
              3D Kirigami Keepsake Card · {16 - litCount} / 16 Candles Blown Out
            </p>
            {isEditMode && onSave ? (
              <input
                type="text"
                value={cakeHeadline}
                onChange={(e) => onSave({ cakeHeadline: e.target.value })}
                className="mt-1 w-full bg-[#faf6ec] border border-[#c7b99e] px-2.5 py-1 font-display font-bold text-xl text-center text-[#241c38] focus:outline-none"
              />
            ) : (
              <h2 className="font-display font-bold text-2xl text-[#2b2016] mt-0.5">
                {cakeHeadline || `Make a Sweet 16 Wish, ${cleanName}!`}
              </h2>
            )}
          </div>

          {cardStage === 'envelope' ? (
            /* ================= STAGE 1: MINIMAL HANDMADE STAR CARD COVER (MATCHING REFERENCE) ================= */
            <div className="mt-5 flex flex-col items-center">
              <button
                type="button"
                onClick={openKeepsakeCard}
                className="group relative w-full max-w-[300px] aspect-[3/4] rounded-[4px] border-2 border-[#4d3b80] shadow-[0_24px_44px_-12px_rgba(24,18,56,0.52)] overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-1 focus:outline-none bg-gradient-to-br from-[#6d54a8] via-[#594294] to-[#3f4b99] flex flex-col items-center justify-center p-6"
              >
                {/* Layered Hand-Cut Star Sticker Centered on Solid Cover */}
                <div className="relative w-32 h-32 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span
                    className="absolute inset-0 bg-white shadow-md"
                    style={{ clipPath: 'polygon(50% 0%, 62% 34%, 98% 36%, 69% 58%, 79% 94%, 50% 72%, 21% 94%, 31% 58%, 2% 36%, 38% 34%)' }}
                  />
                  <span
                    className="absolute inset-3 bg-[#c8b8f0]"
                    style={{ clipPath: 'polygon(50% 0%, 62% 34%, 98% 36%, 69% 58%, 79% 94%, 50% 72%, 21% 94%, 31% 58%, 2% 36%, 38% 34%)' }}
                  />
                  <span
                    className="absolute inset-6 bg-[#f59f3d]"
                    style={{ clipPath: 'polygon(50% 0%, 62% 34%, 98% 36%, 69% 58%, 79% 94%, 50% 72%, 21% 94%, 31% 58%, 2% 36%, 38% 34%)' }}
                  />
                </div>
                <span className="mt-5 px-4 py-1.5 bg-white/95 border border-[#7362ab] text-[#281e47] font-mono-tabular text-[10px] font-bold uppercase tracking-[0.18em] shadow-md group-hover:bg-white">
                  Open Pop-Up Card →
                </span>
              </button>
              <p className="mt-3 font-handwriting text-xl text-[#2d3866]">
                Tap the star card to unfold the 3D corner-crease birthday cake!
              </p>
            </div>
          ) : (
            /* ================= STAGE 2: ACTUAL FOLDED 3D CORNER-CREASE POP-UP CAKE CARD ================= */
            <div className="mt-4 space-y-4">
              <div className="animate-card-unfold-3d relative mx-auto max-w-2xl bg-[#efe9f7] p-3 sm:p-5 border border-[#b4a8d4] rounded-[4px] shadow-inner overflow-hidden">
                {allBlownOut && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
                    {[
                      { left: '12%', top: '16%' },
                      { left: '84%', top: '14%' },
                      { left: '18%', top: '68%' },
                      { left: '82%', top: '64%' },
                    ].map((dot, idx) => (
                      <img
                        key={idx}
                        src="/assets/stickers/holo_star_single.png"
                        alt=""
                        referrerPolicy="no-referrer"
                        style={{ left: dot.left, top: dot.top }}
                        className="absolute w-7 h-7 object-contain animate-wand-spark"
                      />
                    ))}
                  </div>
                )}

                {/* Folded Greeting Card Frame (Purple & Royal Blue Border + White Inside + Center Crease) */}
                <div className="relative mx-auto w-full max-w-[540px] aspect-[4/3] bg-white border-[10px] border-[#664fa3] shadow-[0_18px_36px_rgba(28,22,56,0.32)] flex overflow-hidden">
                  {/* Left & Right Angled Paper Panels */}
                  <div className="relative flex-1 bg-gradient-to-l from-[#ece8f5] via-white to-white border-r border-[#c8bede]" />
                  <div className="relative flex-1 bg-gradient-to-r from-[#e3dcf2] via-white to-white" />

                  {/* Center Spine Fold Shadow Line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-[#7d68b0]/65 via-[#9a88c4]/45 to-[#7d68b0]/65 z-10"
                  />

                  {/* Hand-Lettered "HAPPY BIRTHDAY!" on Left Panel */}
                  <div className="pointer-events-none absolute top-[12%] left-[6%] z-20 -rotate-[12deg] text-left">
                    <p className="font-display font-black text-xl sm:text-2xl leading-[0.98] tracking-wide text-[#5a3f94]">
                      HAPPY
                      <br />
                      BIRTHDAY!
                    </p>
                  </div>

                  {/* Hand-Drawn Layered Stars & Confetti Rays Across Card Panels */}
                  {[
                    { left: '8%', top: '52%', size: 42, rot: -12 },
                    { left: '82%', top: '12%', size: 44, rot: 14 },
                    { left: '72%', top: '70%', size: 48, rot: -8 },
                  ].map((st, i) => (
                    <div
                      key={i}
                      aria-hidden="true"
                      style={{ left: st.left, top: st.top, width: `${st.size}px`, height: `${st.size}px`, transform: `rotate(${st.rot}deg)` }}
                      className="pointer-events-none absolute z-15 flex items-center justify-center"
                    >
                      <span
                        className="absolute inset-0 bg-[#c2b2eb]"
                        style={{ clipPath: 'polygon(50% 0%, 62% 34%, 98% 36%, 69% 58%, 79% 94%, 50% 72%, 21% 94%, 31% 58%, 2% 36%, 38% 34%)' }}
                      />
                      <span
                        className="absolute inset-2 bg-white"
                        style={{ clipPath: 'polygon(50% 0%, 62% 34%, 98% 36%, 69% 58%, 79% 94%, 50% 72%, 21% 94%, 31% 58%, 2% 36%, 38% 34%)' }}
                      />
                      <span
                        className="absolute inset-3.5 bg-[#f2a23a]"
                        style={{ clipPath: 'polygon(50% 0%, 62% 34%, 98% 36%, 69% 58%, 79% 94%, 50% 72%, 21% 94%, 31% 58%, 2% 36%, 38% 34%)' }}
                      />
                    </div>
                  ))}
                  {/* Small Accent Stars & Pastel Marker Dots */}
                  <span aria-hidden="true" className="pointer-events-none absolute top-[40%] left-[72%] text-lg text-[#3f64b5] z-15">★</span>
                  <span aria-hidden="true" className="pointer-events-none absolute top-[80%] left-[22%] text-base text-[#f0a541] z-15">★</span>
                  <span aria-hidden="true" className="pointer-events-none absolute top-[22%] left-[76%] w-2.5 h-2.5 rounded-full bg-[#b7a3e6] z-15" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-[58%] left-[12%] w-3 h-3 rounded-full bg-[#9eb8ed] z-15" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-[38%] left-[24%] w-5 h-1 rounded-full bg-[#9c82d6] rotate-[35deg] z-15" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-[28%] left-[64%] w-5 h-1 rounded-full bg-[#5b7ec9] -rotate-[28deg] z-15" />

                  {/* ========== POP-UP 3-TIER CORNER-FOLDED 3D PAPER CAKE AT CENTER CREASE ========== */}
                  <div className="absolute inset-x-0 bottom-[14%] flex flex-col items-center justify-end z-25">
                    {/* 16 Interactive Blowable Candles Perched Along Center Fold */}
                    <div
                      style={{ animationDelay: '0.28s' }}
                      className="animate-fold-pop-tier flex items-end justify-center gap-1 sm:gap-1.5 mb-0 relative z-30"
                    >
                      {KIRIGAMI_CANDLE_SLOTS.map((slot, idx) => {
                        const isLit = litCandles[idx];
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCandle(idx);
                            }}
                            title={isLit ? `Blow out candle ${idx + 1}` : `Relight candle ${idx + 1}`}
                            className="flex flex-col items-center cursor-pointer hover:scale-125 transition-transform focus:outline-none"
                          >
                            {isLit ? (
                              <span className="w-2 h-2.5 rounded-full bg-gradient-to-t from-[#ff7a2b] via-[#ffd34d] to-[#fffad1] shadow-[0_0_8px_rgba(255,196,64,0.95)] animate-candle-flame mb-0.5" />
                            ) : (
                              <span className="w-1.5 h-2 rounded-full bg-[#c9c6d8]/70 blur-[1px] mb-0.5" />
                            )}
                            <span
                              className={`w-1.5 h-6 rounded-t-[2px] border border-[#4d387a]/40 ${
                                idx % 3 === 0 ? 'bg-[#f29b4b]' : idx % 3 === 1 ? 'bg-[#8f74cc]' : 'bg-[#5c84d6]'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    {/* TOP FOLDED TIER (Left face brighter / Right face slightly shaded) */}
                    <div
                      style={{ animationDelay: '0.18s', transformStyle: 'preserve-3d' }}
                      className="animate-fold-pop-tier relative flex w-[132px] h-[44px] shadow-[0_4px_10px_rgba(32,24,64,0.22)]"
                    >
                      <div className="relative flex-1 bg-gradient-to-br from-[#e7dcf9] to-[#c9b4ed] border border-r-[#8e74c2] border-[#967fd1] overflow-hidden -skew-y-[4deg] origin-right">
                        <div className="h-3.5 w-full cake-scallop-drip-purple" />
                        <div className="mt-1 flex justify-around px-1">
                          <span className="w-1 h-2 bg-[#f29b4b] rotate-12 rounded-full" />
                          <span className="w-1 h-2 bg-[#4a70bd] -rotate-12 rounded-full" />
                          <span className="w-1 h-2 bg-[#7e5cc2] rotate-45 rounded-full" />
                        </div>
                      </div>
                      <div className="relative flex-1 bg-gradient-to-bl from-[#ccb6f0] to-[#a98fd9] border border-l-[#7a5fb3] border-[#846cb8] overflow-hidden skew-y-[4deg] origin-left">
                        <div className="h-3.5 w-full cake-scallop-drip-purple opacity-90" />
                        <div className="mt-1 flex justify-around px-1">
                          <span className="w-1 h-2 bg-[#f29b4b] -rotate-12 rounded-full" />
                          <span className="w-1 h-2 bg-white/90 rotate-24 rounded-full" />
                        </div>
                      </div>
                    </div>

                    {/* MIDDLE FOLDED TIER */}
                    <div
                      style={{ animationDelay: '0.09s' }}
                      className="animate-fold-pop-tier relative flex w-[198px] h-[52px] -mt-0.5 shadow-[0_6px_14px_rgba(24,30,68,0.24)]"
                    >
                      <div className="relative flex-1 bg-gradient-to-br from-[#dce6fc] to-[#a7c0f2] border border-r-[#4e72bd] border-[#668ad4] overflow-hidden -skew-y-[4deg] origin-right">
                        <div className="h-4 w-full cake-scallop-drip-blue" />
                        <div className="mt-1.5 flex justify-around px-2">
                          <span className="w-1 h-2.5 bg-[#f29b4b] rotate-24 rounded-full" />
                          <span className="w-1 h-2.5 bg-[#6e4eb3] -rotate-12 rounded-full" />
                          <span className="w-1 h-2.5 bg-[#f2d068] rotate-45 rounded-full" />
                          <span className="w-1 h-2.5 bg-[#6e4eb3] rotate-12 rounded-full" />
                        </div>
                      </div>
                      <div className="relative flex-1 bg-gradient-to-bl from-[#b6ccf7] to-[#7c9fe0] border border-l-[#3d5fa6] border-[#5274b8] overflow-hidden skew-y-[4deg] origin-left">
                        <div className="h-4 w-full cake-scallop-drip-blue opacity-90" />
                        <div className="mt-1.5 flex justify-around px-2">
                          <span className="w-1 h-2.5 bg-[#f29b4b] -rotate-24 rounded-full" />
                          <span className="w-1 h-2.5 bg-white rotate-12 rounded-full" />
                          <span className="w-1 h-2.5 bg-[#533a91] -rotate-45 rounded-full" />
                        </div>
                      </div>
                    </div>

                    {/* BOTTOM FOLDED TIER */}
                    <div className="animate-fold-pop-tier relative flex w-[268px] h-[60px] -mt-0.5 shadow-[0_12px_22px_rgba(24,20,58,0.28)]">
                      <div className="relative flex-1 bg-gradient-to-br from-[#e2d6f7] to-[#bfa8e6] border border-r-[#7559ad] border-[#8c70c4] overflow-hidden -skew-y-[4deg] origin-right">
                        <div className="h-4 w-full cake-scallop-drip-purple" />
                        <div className="mt-2 flex justify-around px-3">
                          <span className="w-1 h-2.5 bg-[#36549c] rotate-12 rounded-full" />
                          <span className="w-1 h-2.5 bg-[#f29b4b] -rotate-12 rounded-full" />
                          <span className="w-1 h-2.5 bg-white rotate-45 rounded-full" />
                          <span className="w-1 h-2.5 bg-[#36549c] -rotate-24 rounded-full" />
                        </div>
                      </div>
                      <div className="relative flex-1 bg-gradient-to-bl from-[#c8b2eb] to-[#987ad1] border border-l-[#5f4399] border-[#7559ad] overflow-hidden skew-y-[4deg] origin-left">
                        <div className="h-4 w-full cake-scallop-drip-purple opacity-90" />
                        <div className="mt-2 flex justify-around px-3">
                          <span className="w-1 h-2.5 bg-[#f29b4b] rotate-24 rounded-full" />
                          <span className="w-1 h-2.5 bg-white -rotate-12 rounded-full" />
                          <span className="w-1 h-2.5 bg-[#2c52a3] rotate-12 rounded-full" />
                          <span className="w-1 h-2.5 bg-[#f2d068] -rotate-45 rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Bar Inside Card */}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 relative z-20">
                  <button
                    type="button"
                    onClick={blowAllCandles}
                    className="px-3.5 py-1.5 bg-[#2d3b75] hover:bg-[#553c91] text-white text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm transition-colors"
                  >
                    Blow Out All 16 Candles
                  </button>
                  <button
                    type="button"
                    onClick={() => setLitCandles(Array(16).fill(true))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f6f4fb] hover:bg-white text-[#1e2d5c] border border-[#8e9ec7] text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Relight
                  </button>
                  {!isEditMode && (
                    <button
                      type="button"
                      onClick={() => setCardStage('envelope')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#e6e9f5] hover:bg-[#d8def2] text-[#1e2d5c] border border-[#8e9ec7] text-xs font-medium cursor-pointer"
                    >
                      Close Card
                    </button>
                  )}
                </div>
              </div>

              {/* Revealed Birthday Wish Card */}
              <div className="bg-[#faf5e8] border border-[#cbbd9e] p-3.5 text-center paper-fibers">
                {isEditMode && onSave ? (
                  <textarea
                    value={wishMessage}
                    onChange={(e) => onSave({ wishMessage: e.target.value })}
                    rows={2}
                    className="w-full bg-[#fffdf7] border border-[#c7b99e] px-2.5 py-1.5 font-handwriting text-xl text-center text-[#2c2345] focus:outline-none"
                  />
                ) : (
                  <p className="font-handwriting text-2xl leading-snug text-[#2c2345]">
                    {allBlownOut ? `Wish Locked In! “${wishMessage}”` : wishMessage}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   INTERACTIVE 3D KIRIGAMI BLOOMING BOUQUET & BUTTERFLY POP-UP CARD MODAL
============================================================================ */
interface PopupBouquetModalProps {
  isOpen: boolean;
  recipientName: string;
  isEditMode: boolean;
  headline: string;
  wishMessage: string;
  onSave?: (patch: { cakeHeadline?: string; wishMessage?: string }) => void;
  onClose: () => void;
}

const BOUQUET_BLOOMS = [
  {
    id: 0,
    x: 138,
    y: 162,
    stemCtrlX: 174,
    stemCtrlY: 222,
    petalFill: '#d87a9c',
    petalStroke: '#8d3659',
    coreFill: '#f9d46e',
    scale: 1,
    wishTag: 'Main Character Energy ✨',
  },
  {
    id: 1,
    x: 170,
    y: 130,
    stemCtrlX: 194,
    stemCtrlY: 206,
    petalFill: '#8d74c7',
    petalStroke: '#4c3880',
    coreFill: '#fbe496',
    scale: 1.08,
    wishTag: 'Endless Inside Jokes 😂',
  },
  {
    id: 2,
    x: 220,
    y: 112,
    stemCtrlX: 220,
    stemCtrlY: 196,
    petalFill: '#e8b648',
    petalStroke: '#9c6c15',
    coreFill: '#7a4526',
    scale: 1.18,
    wishTag: 'Iconic Year 16 🌟',
  },
  {
    id: 3,
    x: 270,
    y: 130,
    stemCtrlX: 246,
    stemCtrlY: 206,
    petalFill: '#5d86c7',
    petalStroke: '#2b4b82',
    coreFill: '#fff2b2',
    scale: 1.08,
    wishTag: 'Late-Night Treat Runs 🧋',
  },
  {
    id: 4,
    x: 302,
    y: 162,
    stemCtrlX: 266,
    stemCtrlY: 222,
    petalFill: '#e5886c',
    petalStroke: '#9b432a',
    coreFill: '#fce083',
    scale: 1,
    wishTag: 'Unstoppable Hustle 🏀',
  },
  {
    id: 5,
    x: 185,
    y: 176,
    stemCtrlX: 204,
    stemCtrlY: 225,
    petalFill: '#a68fd9',
    petalStroke: '#57428c',
    coreFill: '#fff4cb',
    scale: 0.94,
    wishTag: 'Everyday Magic 🪄',
  },
  {
    id: 6,
    x: 255,
    y: 176,
    stemCtrlX: 236,
    stemCtrlY: 225,
    petalFill: '#e396b8',
    petalStroke: '#914368',
    coreFill: '#ffe794',
    scale: 0.94,
    wishTag: 'Pure Sunshine 💛',
  },
] as const;

export const PopupBouquetModal: React.FC<PopupBouquetModalProps> = ({
  isOpen,
  recipientName,
  isEditMode,
  headline,
  wishMessage,
  onSave,
  onClose,
}) => {
  const [bloomed, setBloomed] = useState<boolean[]>(() => Array(7).fill(false));
  const [cardStage, setCardStage] = useState<'envelope' | 'open'>('envelope');
  const [popSeed, setPopSeed] = useState(0);
  const [bloomRunId, setBloomRunId] = useState(0);
  const [lastWishTag, setLastWishTag] = useState<string>('Unfold to watch the Sweet 16 bouquet bloom!');

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  useEffect(() => {
    if (!isOpen) return;
    setBloomed(Array(7).fill(false));
    setCardStage(isEditMode ? 'open' : 'envelope');
    setPopSeed((s) => s + 1);
    setBloomRunId((r) => r + 1);
    setLastWishTag('Blooming your Sweet 16 wishes...');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, isEditMode, onClose]);

  useEffect(() => {
    if (!isOpen || cardStage !== 'open') return;
    setBloomed(Array(7).fill(false));
    setLastWishTag('Watching your Sweet 16 bouquet bloom...');
    const timers: number[] = [];

    BOUQUET_BLOOMS.forEach((b, idx) => {
      const t = window.setTimeout(() => {
        setBloomed((prev) => prev.map((v, i) => (i === idx ? true : v)));
        if (idx === BOUQUET_BLOOMS.length - 1) {
          setLastWishTag('Full Bouquet in Bloom · Happy Sweet 16! 🌸✨');
          playKirigamiSound('celebrate');
        } else {
          setLastWishTag(b.wishTag);
          if (idx % 2 === 0) playKirigamiSound('blow');
        }
      }, 320 + idx * 240);
      timers.push(t);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [isOpen, cardStage, bloomRunId]);

  if (!isOpen) return null;

  const bloomCount = bloomed.filter(Boolean).length;
  const allBloomed = bloomCount === BOUQUET_BLOOMS.length;

  const inspectBloom = (idx: number) => {
    setBloomed((prev) => prev.map((v, i) => (i === idx ? true : v)));
    setLastWishTag(BOUQUET_BLOOMS[idx].wishTag);
    playKirigamiSound('blow');
  };

  const replayBloomAnimation = () => {
    setBloomRunId((r) => r + 1);
  };

  const openBouquetCard = () => {
    setCardStage('open');
    setPopSeed((s) => s + 1);
    setBloomRunId((r) => r + 1);
    playKirigamiSound('unfold');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D Kirigami Blooming Bouquet Pop-Up Card"
      onClick={onClose}
      className="no-print fixed inset-0 z-[85] flex items-center justify-center bg-[#141921]/84 backdrop-blur-xs p-3 sm:p-5"
    >
      <div
        key={popSeed}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl paper-parchment border-2 border-[#7b9478] shadow-2xl rounded-[4px] overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        <div className="h-2 w-full bg-gradient-to-r from-[#587556] via-[#9ab894] to-[#685791]" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pop-up bouquet card"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#354434] hover:bg-[#e1eadf] rounded-xs transition-colors z-30"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 text-[#242b23]">
          <div className="text-center border-b border-dashed border-[#a6b8a0] pb-3 pr-6">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#456143]">
              3D Kirigami Floral Keepsake · {bloomCount} / 7 Blooms Opened
            </p>
            {isEditMode && onSave ? (
              <input
                type="text"
                value={headline}
                onChange={(e) => onSave({ cakeHeadline: e.target.value })}
                className="mt-1 w-full bg-[#faf7ef] border border-[#b2bfa9] px-2.5 py-1 font-display font-bold text-xl text-center text-[#243223] focus:outline-none"
              />
            ) : (
              <h2 className="font-display font-bold text-2xl text-[#222f21] mt-0.5">
                {headline || `A Sweet 16 Bouquet for ${cleanName}!`}
              </h2>
            )}
          </div>

          {cardStage === 'envelope' ? (
            /* ================= STAGE 1: EMBOSSED BOTANICAL LINEN SLEEVE ================= */
            <div className="mt-5 flex flex-col items-center">
              <button
                type="button"
                onClick={openBouquetCard}
                className="group relative w-full max-w-md aspect-[5/4] rounded-[6px] border-2 border-[#6e80b5] shadow-[0_20px_40px_-10px_rgba(16,18,44,0.55)] overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus:outline-none bg-gradient-to-br from-[#233c73] via-[#3d3073] to-[#1e2d5c]"
              >
                <div className="pointer-events-none absolute inset-3.5 border border-[#d6def8]/55" />
                <div className="relative z-10 flex flex-col items-center justify-between h-full p-5">
                  <span className="font-mono-tabular text-[9px] uppercase tracking-[0.22em] text-[#dde5ff]">
                    Blue &amp; Purple Floral Keepsake
                  </span>
                  <div className="relative w-32 h-36 flex flex-col items-center justify-end group-hover:scale-105 transition-transform duration-300">
                    {/* Mini Stargazer Lily Bouquet Emblem on Cover */}
                    <div className="relative w-32 h-24">
                      {[
                        { l: '22%', t: '46%', s: 0.72, r: -18 },
                        { l: '50%', t: '24%', s: 0.94, r: 0 },
                        { l: '78%', t: '46%', s: 0.74, r: 18 },
                        { l: '36%', t: '64%', s: 0.68, r: -8 },
                        { l: '64%', t: '64%', s: 0.68, r: 8 },
                      ].map((fl, i) => (
                        <div
                          key={i}
                          style={{
                            left: fl.l,
                            top: fl.t,
                            transform: `translate(-50%, -50%) rotate(${fl.r}deg) scale(${fl.s})`,
                          }}
                          className="absolute w-12 h-12 flex items-center justify-center drop-shadow-md"
                        >
                          {[0, 60, 120, 180, 240, 300].map((deg) => (
                            <span
                              key={deg}
                              aria-hidden="true"
                              style={{
                                transform: `rotate(${deg}deg) translateY(-9px)`,
                                clipPath: 'polygon(50% 0%, 84% 40%, 66% 100%, 34% 100%, 16% 40%)',
                                background:
                                  deg % 120 === 0
                                    ? 'linear-gradient(to top, #f9f3fc 14%, #e38fe6 62%, #b660c9 100%)'
                                    : 'linear-gradient(to top, #f6f0fb 12%, #cca0ec 64%, #9062cf 100%)',
                              }}
                              className="absolute w-4 h-7 border border-white/35"
                            />
                          ))}
                          <span className="relative z-10 w-2.5 h-2.5 rounded-full bg-[#4a1829] border border-[#e3d398]" />
                        </div>
                      ))}
                    </div>
                    <div
                      className="w-16 h-14 bg-gradient-to-b from-[#ebe6f7] to-[#cfc6e8] border border-[#8a7db8] shadow-md -mt-2"
                      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 68% 100%, 32% 100%)' }}
                    />
                  </div>
                  <div className="text-center space-y-2">
                    <p className="font-display font-bold text-xl tracking-[0.16em] text-white">
                      FOR {cleanName.toUpperCase()}
                    </p>
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#f6f4fb] border border-[#8e9ec7] text-[#1e2d5c] font-mono-tabular text-[11px] font-bold uppercase tracking-wider shadow-md group-hover:bg-white">
                      Tap to Unfold &amp; Bloom →
                    </span>
                  </div>
                </div>
              </button>
              <p className="mt-3 font-handwriting text-xl text-[#2d3866]">
                Wrapped royal blue &amp; purple pop-up bouquet · unfold to watch all 7 flowers bloom open!
              </p>
            </div>
          ) : (
            /* ================= STAGE 2: 90° L-FOLD 3D KIRIGAMI BLOOMING BOUQUET ================= */
            <div className="mt-4 space-y-4">
              <div className="animate-card-unfold-3d relative mx-auto max-w-xl bg-gradient-to-b from-[#202754]/12 via-[#e3e5f5]/50 to-[#d4d8ee]/60 p-3 border border-[#8a98c9] rounded-[3px] shadow-inner overflow-hidden">
                {allBloomed && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
                    {[
                      { left: '10%', top: '14%' },
                      { left: '85%', top: '16%' },
                      { left: '16%', top: '62%' },
                      { left: '82%', top: '60%' },
                    ].map((dot, idx) => (
                      <img
                        key={idx}
                        src="/assets/stickers/holo_star_single.png"
                        alt=""
                        referrerPolicy="no-referrer"
                        style={{ left: dot.left, top: dot.top }}
                        className="absolute w-7 h-7 object-contain animate-wand-spark"
                      />
                    ))}
                  </div>
                )}

                {/* Animated Pop-Up Blooming Stargazer Lily Bouquet Stage (Zero Flat Photo, Zero SVG) */}
                <div className="relative w-full max-w-lg mx-auto h-[356px] rounded-[6px] overflow-hidden border-2 border-[#7b8fd1] bg-gradient-to-b from-[#171836] via-[#272357] to-[#342f6e] shadow-xl">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hp-tile-night-stars opacity-55"
                  />
                  <p className="relative z-10 pt-3 inset-x-0 text-center font-display font-bold text-xs tracking-[0.22em] text-[#ede7ff]">
                    SWEET SIXTEEN · STARGAZER LILIES
                  </p>

                  {/* Arching Deep Sage Stems Rising Into Bouquet */}
                  {[
                    { rot: -30, h: 128, l: '43%' },
                    { rot: -14, h: 152, l: '47%' },
                    { rot: 0, h: 170, l: '50%' },
                    { rot: 14, h: 152, l: '53%' },
                    { rot: 30, h: 128, l: '57%' },
                  ].map((st, idx) => (
                    <div
                      key={idx}
                      style={{
                        left: st.l,
                        bottom: '76px',
                        height: `${st.h}px`,
                        transform: `translateX(-50%) rotate(${st.rot}deg)`,
                        transformOrigin: 'bottom center',
                      }}
                      className="pointer-events-none absolute w-1.5 rounded-full bg-gradient-to-t from-[#2a4a46] to-[#5e967d]"
                    >
                      <span className="absolute top-8 -left-4 w-3 h-10 rounded-full bg-[#4a826c]/90 -rotate-40" />
                      <span className="absolute top-14 -right-4 w-3 h-10 rounded-full bg-[#3f7560]/90 rotate-40" />
                    </div>
                  ))}

                  {/* 7 Pointed, Speckled Purple-Pink Stargazer Lilies Blooming Open Like the Reference */}
                  {[
                    { id: 0, left: '26%', top: '44%', scale: 0.92, outer: '#db74e0', mid: '#f3d4fc' },
                    { id: 1, left: '38%', top: '28%', scale: 1.0, outer: '#c76fe6', mid: '#eed8fa' },
                    { id: 2, left: '50%', top: '34%', scale: 1.24, outer: '#e072d8', mid: '#f9e3fc' },
                    { id: 3, left: '62%', top: '28%', scale: 1.0, outer: '#a878e8', mid: '#eae0fc' },
                    { id: 4, left: '74%', top: '44%', scale: 0.92, outer: '#cf74e0', mid: '#f5dcfa' },
                    { id: 5, left: '36%', top: '52%', scale: 0.86, outer: '#9b82e8', mid: '#e8e3fc' },
                    { id: 6, left: '64%', top: '52%', scale: 0.86, outer: '#d984e3', mid: '#f5e4fa' },
                  ].map((lily, idx) => {
                    const isOpenBloom = bloomed[idx];
                    const wishTag = BOUQUET_BLOOMS[idx]?.wishTag || 'Sweet 16 Wish';
                    return (
                      <button
                        key={`${bloomRunId}-${lily.id}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          inspectBloom(idx);
                        }}
                        style={{
                          left: lily.left,
                          top: lily.top,
                          transform: `translate(-50%, -50%) scale(${isOpenBloom ? lily.scale : 0.25})`,
                          opacity: isOpenBloom ? 1 : 0.3,
                        }}
                        aria-label={`Read birthday wish from lily ${idx + 1}: ${wishTag}`}
                        className="absolute w-24 h-24 cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.2,0.9,0.28,1)] hover:scale-115 focus:outline-none z-20"
                      >
                        {/* 6 Pointed Arching Stargazer Lily Petals with Cream Throat & Dark Plum Freckles */}
                        {[0, 60, 120, 180, 240, 300].map((deg, pIdx) => (
                          <span
                            key={deg}
                            style={
                              {
                                '--petal-deg': `${deg}deg`,
                                animationDelay: `${pIdx * 0.06}s`,
                                background: `linear-gradient(to top, #9db867 0%, #f9f0e1 18%, ${lily.mid} 40%, ${lily.outer} 84%, #b54ec2 100%)`,
                                clipPath: 'polygon(50% 0%, 74% 32%, 88% 66%, 50% 100%, 12% 66%, 26% 32%)',
                                transformOrigin: 'bottom center',
                              } as React.CSSProperties
                            }
                            className={`absolute left-1/2 top-1/2 w-[26px] h-[44px] shadow-[0_2px_8px_rgba(24,10,44,0.35)] ${
                              isOpenBloom ? 'animate-lily-petal' : 'opacity-20'
                            }`}
                          >
                            {/* Delicate Speckled Dark-Plum Lily Spots */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-1.5 bottom-2.5 h-4 opacity-75"
                              style={{
                                backgroundImage:
                                  'radial-gradient(circle, #5e1d4a 1.2px, transparent 1.6px)',
                                backgroundSize: '5px 5px',
                              }}
                            />
                            {/* Center Lily Rib Stripe */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-2 bottom-1 w-0.5 bg-white/45"
                            />
                          </span>
                        ))}

                        {/* Radiating Stargazer Lily Stamens & Dark Burgundy Anthers */}
                        <div
                          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 pointer-events-none ${
                            isOpenBloom ? 'animate-lily-stamen' : 'opacity-0'
                          }`}
                        >
                          {[-52, -26, 0, 26, 52, 180].map((sDeg) => (
                            <span
                              key={sDeg}
                              style={{
                                transform: `translate(-50%, -100%) rotate(${sDeg}deg)`,
                                transformOrigin: 'bottom center',
                              }}
                              className="absolute left-1/2 top-1/2 w-[1.5px] h-5 bg-[#f2e2ca]"
                            >
                              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-2.5 rounded-full bg-[#5c0d24] rotate-12" />
                            </span>
                          ))}
                          {/* Bright Lime-Cream Lily Center */}
                          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#c9db7a] to-[#6b8a3f] border border-white/80 shadow" />
                        </div>
                      </button>
                    );
                  })}

                  {/* Wrapped Lavender-Blue Paper Bouquet Cone */}
                  <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-24 z-25 flex flex-col items-center">
                    <div
                      className="w-40 h-24 bg-gradient-to-br from-[#ebe6f7] via-[#cfc6e8] to-[#aeb6de] border-t-2 border-[#7b88bd] shadow-[0_10px_24px_rgba(12,14,38,0.42)]"
                      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 66% 100%, 34% 100%)' }}
                    />
                    <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-0.5">
                      <span className="w-7 h-4 rounded-full bg-[#5a3f94] border border-[#d6c7fa] -rotate-12 shadow-sm" />
                      <span className="w-3.5 h-3.5 rounded-full bg-[#2c52a3] border border-white shadow z-10" />
                      <span className="w-7 h-4 rounded-full bg-[#5a3f94] border border-[#d6c7fa] rotate-12 shadow-sm" />
                    </div>
                  </div>
                </div>

                {/* Live Petal Wish Tag Display */}
                <div className="mt-2.5 text-center">
                  <span className="inline-block px-3.5 py-1 bg-[#f6f4fb] border border-[#7282b5] font-handwriting text-lg text-[#1e2d5c] shadow-xs">
                    {lastWishTag}
                  </span>
                </div>

                {/* Action Bar Inside Bouquet Card */}
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 relative z-20">
                  <button
                    type="button"
                    onClick={replayBloomAnimation}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1e2d5c] hover:bg-[#4f367a] text-white text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Replay Wishes
                  </button>
                  {!isEditMode && (
                    <button
                      type="button"
                      onClick={() => setCardStage('envelope')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#e4ecdf] hover:bg-[#d6e2cf] text-[#354c33] border border-[#8fa88a] text-xs font-medium cursor-pointer"
                    >
                      Fold Back Into Sleeve
                    </button>
                  )}
                </div>
              </div>

              {/* Revealed Keepsake Note */}
              <div className="bg-[#faf6ea] border border-[#a8b8a0] p-3.5 text-center paper-fibers">
                {isEditMode && onSave ? (
                  <textarea
                    value={wishMessage}
                    onChange={(e) => onSave({ wishMessage: e.target.value })}
                    rows={2}
                    className="w-full bg-[#fffdf7] border border-[#b4c2ab] px-2.5 py-1.5 font-handwriting text-xl text-center text-[#243223] focus:outline-none"
                  />
                ) : (
                  <p className="font-handwriting text-2xl leading-snug text-[#263624]">
                    {allBloomed ? `All 7 Wishes Blooming! “${wishMessage}”` : wishMessage}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

