import React, { useRef, useState } from 'react';
import {
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Gift,
  Mail,
  Move,
  Pencil,
  Plus,
  RotateCcw,
  StickyNote,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  BasketballCardData,
  EasterEggData,
  FilmFrame,
  FinalEnvelopeData,
  FloatingLetterData,
  FoodMenuData,
  FoodMenuItem,
  HedwigSecretData,
  HiddenNoteItem,
  HogwartsLetterData,
  MediaFitConfig,
  PocketCustomItem,
  PopupCakeConfig,
} from '../types/scrapbook';
import { ScrapbookVideoFrame } from './ScrapbookMedia';
import { isMediaFile, isVideoSrc, processUploadedMedia } from '../utils/mediaStorage';

const BUTTERFLY_POPUP_IMG = '/assets/aistudio/71RD_qvt5XL_8f561f79.webp';

/* ================= 1. FOLDED PARCHMENT ACCEPTANCE ENVELOPE ================= */
export const HogwartsAcceptanceCard: React.FC<{
  data: HogwartsLetterData;
  isEditMode?: boolean;
  onUpdateRecipient?: (val: string) => void;
  onOpen: () => void;
}> = ({ data, isEditMode = false, onUpdateRecipient, onOpen }) => (
  <button
    type="button"
    data-no-drag="true"
    onClick={(e) => {
      e.stopPropagation();
      const target = e.target as HTMLElement;
      if (target.closest('input')) return;
      onOpen();
    }}
    className="group relative w-52 text-left bg-[#efe6d2] border border-[#c3b395] p-3 pt-4 shadow-[0_7px_16px_rgba(24,18,12,0.28)] hover:-translate-y-1 hover:shadow-xl transition-all duration-200 cursor-pointer select-none paper-fibers"
  >
    {/* Triangular Folded Envelope Flap */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 h-5 bg-[#e5dac2] border-b border-[#bfae8f]"
      style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
    />

    {/* Wax Seal on Flap */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#473866] text-[#ece4f5] border border-[#726096] flex items-center justify-center shadow-sm"
      style={{ borderRadius: '46% 54% 48% 52% / 52% 46% 54% 48%' }}
    >
      <span className="font-display italic text-[11px] font-bold">H</span>
    </div>

    {/* Corner Postage Mark */}
    <div className="flex items-center justify-between mt-3 mb-1">
      <span className="font-mono-tabular text-[8px] uppercase tracking-widest text-[#5d536b]">
        Owl Post · London
      </span>
      <span className="font-mono-tabular text-[8px] uppercase border border-[#746885]/50 px-1 text-[#483e5c]">
        9¾d
      </span>
    </div>

    {isEditMode && onUpdateRecipient ? (
      <input
        type="text"
        value={data.recipientLine}
        onChange={(e) => onUpdateRecipient(e.target.value)}
        onClick={(e) => e.stopPropagation()}
        className="w-full bg-[#faf6ec] border border-[#c7b99e] px-1 font-handwriting text-lg font-bold text-[#272230] focus:outline-none"
      />
    ) : (
      <p className="font-handwriting text-lg font-bold leading-tight text-[#272230] truncate">
        {data.recipientLine}
      </p>
    )}
    <p className="font-serif-body italic text-[10px] text-[#574f5e] mt-0.5">
      Acceptance Letter &amp; Enclosure
    </p>
    <p className="mt-1.5 font-mono-tabular text-[9px] uppercase tracking-wider text-[#463869] group-hover:underline">
      Unseal envelope →
    </p>
  </button>
);

/* ================= 2. VINTAGE SNOWY OWL ARCHIVAL POSTCARD (HEDWIG) ================= */
export const HedwigOwlDeliverer: React.FC<{
  data: HedwigSecretData;
  onOpen: () => void;
}> = ({ data, onOpen }) => {
  const [delivering, setDelivering] = useState(false);

  return (
    <button
      type="button"
      data-no-drag="true"
      onClick={(e) => {
        e.stopPropagation();
        if (delivering) return;
        setDelivering(true);
        window.setTimeout(() => {
          setDelivering(false);
          onOpen();
        }, 420);
      }}
      title={data.headline}
      className={`group relative w-32 bg-[#f3ecdc] border border-[#c9ba9e] p-1.5 pb-2 scrap-shadow text-left select-none cursor-pointer transition-all duration-300 paper-fibers hover:-translate-y-1 hover:shadow-xl ${
        delivering ? '-translate-y-4 -rotate-3 scale-[1.06] shadow-2xl' : ''
      }`}
    >
      {/* Crinkled Masking Tape Holding Postcard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#dfd2b7]/85 border-y border-[#b5a382]/45 tape-crinkle -rotate-2 z-10"
      />

      {/* Sliding Mini Owl Letter Corner During Delivery */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-2 -right-2 bg-[#f5efe0] border border-[#b5a385] px-1.5 py-0.5 shadow-sm transition-all duration-300 z-20 ${
          delivering ? 'translate-x-2 -translate-y-4 rotate-6 opacity-100' : 'opacity-90'
        }`}
      >
        <span className="font-mono-tabular text-[7.5px] uppercase tracking-wider text-[#3f3161]">
          {delivering ? 'Flying…' : 'Owl Post'}
        </span>
      </div>

      <div className="w-full h-32 overflow-hidden bg-gradient-to-br from-[#233263] via-[#342c66] to-[#1b2242] border border-[#6e7db3] flex items-center justify-center p-1.5">
        <img
          src="/assets/stickers/hp_hedwig_sticker.png"
          alt="Snowy owl Hedwig sticker"
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(10,12,30,0.45)] transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <p className="mt-1 font-handwriting text-sm leading-none text-[#2c2536] text-center truncate">
        Tap Hedwig · Fly Letter
      </p>
    </button>
  );
};

/* ================= 3. MINIATURE HOGWARTS ENVELOPES (FLOATING LETTERS) ================= */
export const FloatingLettersCluster: React.FC<{
  letters: FloatingLetterData[];
  isEditMode?: boolean;
  onUpdateLabel?: (id: string, label: string) => void;
  onOpenLetter: (letter: FloatingLetterData) => void;
}> = ({ letters, isEditMode = false, onUpdateLabel, onOpenLetter }) => (
  <div className="flex items-center gap-2">
    {letters.map((letter, idx) => (
      <button
        key={letter.id}
        type="button"
        data-no-drag="true"
        onClick={(e) => {
          e.stopPropagation();
          const target = e.target as HTMLElement;
          if (target.closest('input')) return;
          onOpenLetter(letter);
        }}
        style={{
          animationDelay: `${idx * 0.7}s`,
          transform: `rotate(${idx === 0 ? -5 : idx === 1 ? 3 : -2}deg)`,
        }}
        title={`Open ${letter.label}`}
        className={`group relative w-18 h-12 ${
          idx === 1
            ? 'bg-[#e6dff0] border-[#a596c4]'
            : idx === 2
              ? 'bg-[#dce4f0] border-[#96a9c9]'
              : 'bg-[#f2ead8] border-[#c2b398]'
        } border shadow-[0_4px_9px_rgba(24,18,12,0.26)] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col items-center justify-end pb-1 px-0.5 paper-fibers`}
      >
        {/* Envelope Folded Flap Seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-5 bg-black/5 border-b border-black/20"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />
        {/* Tiny Plum Wax Dot */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#4b3a70] border border-[#8a76b5] shadow-xs"
        />
        {isEditMode && onUpdateLabel ? (
          <input
            type="text"
            value={letter.label}
            onChange={(e) => onUpdateLabel(letter.id, e.target.value)}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white/80 text-center font-handwriting text-[10px] leading-none text-[#2c2540] focus:outline-none"
          />
        ) : (
          <span className="font-handwriting text-[11px] leading-none text-[#2c2540] truncate max-w-full">
            {letter.label || `Owl #${idx + 1}`}
          </span>
        )}
      </button>
    ))}
  </div>
);

/* ================= 4. GRAPH-PAPER COURTSIDE PLAYBOOK CLIPPING ================= */
export const MiniBasketballCourtIllustration: React.FC<{
  isEditMode?: boolean;
  headerText?: string;
  subtitleText?: string;
  badgeText?: string;
  onChangeHeader?: (val: string) => void;
  onChangeSubtitle?: (val: string) => void;
  onChangeBadge?: (val: string) => void;
  onOpenPlaybook?: () => void;
}> = ({
  isEditMode = false,
  headerText = 'Playbook · Curry #30',
  subtitleText = 'Tap to Draw Plays for #30',
  badgeText = 'Strategize →',
  onChangeHeader,
  onChangeSubtitle,
  onChangeBadge,
  onOpenPlaybook,
}) => (
  <div
    role="button"
    tabIndex={0}
    data-no-drag="true"
    onClick={(e) => {
      e.stopPropagation();
      const target = e.target as HTMLElement;
      if (target.closest('input, textarea')) return;
      onOpenPlaybook?.();
    }}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const target = e.target as HTMLElement;
        if (target.closest('input, textarea')) return;
        e.preventDefault();
        onOpenPlaybook?.();
      }
    }}
    title="Click to open interactive Playbook Strategist"
    className="group relative w-48 bg-[#ebeff5] border border-[#96a6c7] p-2 pb-2.5 scrap-shadow text-left select-none paper-fibers cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-200 focus:outline-none"
  >
    {/* Masking Tape */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 left-4 w-10 h-3 bg-[#dfd3b8]/85 border-y border-[#b5a382]/40 tape-crinkle -rotate-3 z-10"
    />
    <div className="flex items-center justify-between gap-1 mb-1">
      {isEditMode && onChangeHeader ? (
        <input
          type="text"
          data-no-drag="true"
          value={headerText}
          onChange={(e) => onChangeHeader(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-28 bg-white/95 border border-[#889ac4] px-1 font-mono-tabular text-[7.5px] uppercase tracking-wider text-[#233c73] focus:outline-none"
        />
      ) : (
        <p className="font-mono-tabular text-[7.5px] uppercase tracking-widest text-[#233c73] truncate">
          {headerText}
        </p>
      )}
      {isEditMode && onChangeBadge ? (
        <input
          type="text"
          data-no-drag="true"
          value={badgeText}
          onChange={(e) => onChangeBadge(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-16 bg-white/95 border border-[#889ac4] px-1 font-mono-tabular text-[7px] uppercase text-right text-[#4f367a] focus:outline-none"
        />
      ) : (
        <span className="font-mono-tabular text-[7px] uppercase tracking-wider text-[#4f367a] group-hover:underline shrink-0">
          {badgeText}
        </span>
      )}
    </div>
    <div className="relative w-full h-[94px] overflow-hidden border border-[#5d71a8] bg-[#1d2b57]">
      {/* Illustrated Blueprint Grid Paper Half-Court Diagram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(195,212,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(195,212,255,0.16) 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      />
      {/* Half-Court Perimeter */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-2 border-2 border-[#e4ecff]/85 rounded-[2px]" />
      {/* Center Line & Circle */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-2 bottom-2 w-0.5 bg-[#e4ecff]/70" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-[#e4ecff]/70 bg-[#5b4294]/35" />
      {/* Left Key / Paint & Three-Point Arc */}
      <div aria-hidden="true" className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#4f367a]/55 border border-[#e4ecff]/75" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[-10px] top-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-dashed border-[#c7b5f0]/80" />
      {/* Right Key / Paint & Three-Point Arc */}
      <div aria-hidden="true" className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#294d96]/60 border border-[#e4ecff]/75" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10px] top-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-dashed border-[#9cbdf5]/80" />
      {/* Drawn Chalk Play Markers */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[34%] top-[28%] w-10 h-0.5 border-t-2 border-dashed border-[#f7d87c]/90 rotate-12" />
      <div className="absolute top-2.5 left-3 flex items-center gap-1">
        <span className="w-4 h-4 rounded-full bg-[#1d428a] border border-[#ffc72c] text-[#ffc72c] font-mono-tabular text-[7px] font-black flex items-center justify-center shadow-sm">
          30
        </span>
        <span className="font-mono-tabular text-[6.5px] font-bold uppercase tracking-wider text-[#f3f0ff]">
          PG
        </span>
      </div>
      <span className="absolute bottom-2.5 right-3 w-4 h-4 rounded-full bg-[#5b4294] border border-white text-white font-mono-tabular text-[7px] font-bold flex items-center justify-center shadow-sm">
        3P
      </span>
      <span className="absolute top-3 right-9 w-3.5 h-3.5 rounded-full bg-[#3f5ea3] border border-[#e4ecff] text-white font-mono-tabular text-[6px] font-bold flex items-center justify-center">
        X
      </span>
      <span className="absolute bottom-2.5 left-9 font-mono-tabular text-[6.5px] uppercase tracking-wider text-[#d9e2ff]/90">
        Coach Board
      </span>
    </div>
    {isEditMode && onChangeSubtitle ? (
      <input
        type="text"
        data-no-drag="true"
        value={subtitleText}
        onChange={(e) => onChangeSubtitle(e.target.value)}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        className="mt-1 w-full bg-white/95 border border-[#889ac4] px-1 text-center font-handwriting text-sm leading-none text-[#1e2d5c] focus:outline-none"
      />
    ) : (
      <p className="mt-1 font-handwriting text-sm leading-none text-[#1e2d5c] text-center group-hover:text-[#4f367a]">
        {subtitleText}
      </p>
    )}
  </div>
);

/* ================= 5. VINTAGE CARDBOARD 3D FLIPPING COLLECTOR CARD ================= */
export const FlippingBasketballCard: React.FC<{
  data: BasketballCardData;
  isEditMode: boolean;
  onUpdate: (patch: Partial<BasketballCardData>) => void;
}> = ({ data, isEditMode, onUpdate }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      data-no-drag="true"
      onClick={(e) => {
        e.stopPropagation();
        const target = e.target as HTMLElement;
        if (target.closest('input, textarea')) return;
        setFlipped((prev) => !prev);
      }}
      className="card-flip-perspective w-44 h-56 cursor-pointer select-none group"
    >
      <div
        className="card-flip-inner relative w-full h-full"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* FRONT FACE (Vintage Collector Card Stock) */}
        <div className="card-flip-face absolute inset-0 bg-[#f2ead8] border-2 border-[#313d63] p-2 shadow-[0_8px_18px_rgba(20,18,28,0.34)] flex flex-col justify-between text-[#232840] paper-fibers group-hover:-translate-y-0.5 transition-transform">
          <div className="border border-[#7b86a8] p-1.5 flex-1 flex flex-col justify-between bg-[#f7f2e6]">
            <div className="flex items-center justify-between text-[8.5px] font-mono-tabular tracking-widest text-[#3b476e]">
              <span>ALL-STAR EDITION</span>
              {isEditMode ? (
                <input
                  type="text"
                  data-no-drag="true"
                  value={data.jerseyNo}
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onChange={(e) => onUpdate({ jerseyNo: e.target.value })}
                  className="w-8 bg-white border border-[#9aa7cf] px-0.5 text-right font-mono-tabular text-[8.5px] text-[#21263d] focus:outline-none"
                />
              ) : (
                <span>#{data.jerseyNo}</span>
              )}
            </div>

            <div className="relative h-24 w-full overflow-hidden border border-[#5f73a8] my-1 bg-gradient-to-br from-[#1d428a] via-[#26336b] to-[#4f367a] flex flex-col items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.45) 1px, transparent 1px)',
                  backgroundSize: '14px 14px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-dashed border-[#ffc72c]/55"
              />
              <div className="relative z-10 flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#172f66] border-2 border-[#ffc72c] shadow-[0_4px_12px_rgba(12,16,38,0.5)] flex items-center justify-center">
                  <span className="font-display italic font-black text-xl text-[#ffc72c] leading-none">
                    {data.jerseyNo}
                  </span>
                </div>
                <span className="mt-1 font-mono-tabular text-[6.5px] uppercase tracking-[0.22em] text-[#e6ecff]">
                  Splash Edition
                </span>
              </div>
            </div>

            <div className="text-center space-y-0.5">
              {isEditMode ? (
                <>
                  <input
                    type="text"
                    data-no-drag="true"
                    value={data.playerName}
                    onClick={(e) => e.stopPropagation()}
                    onPointerDown={(e) => e.stopPropagation()}
                    onChange={(e) => onUpdate({ playerName: e.target.value })}
                    className="w-full bg-white border border-[#9aa7cf] px-1 text-center font-display font-bold text-xs text-[#21263d] focus:outline-none"
                  />
                  <input
                    type="text"
                    data-no-drag="true"
                    value={data.position}
                    onClick={(e) => e.stopPropagation()}
                    onPointerDown={(e) => e.stopPropagation()}
                    onChange={(e) => onUpdate({ position: e.target.value })}
                    className="w-full bg-white border border-[#9aa7cf] px-1 text-center font-mono-tabular text-[8px] uppercase text-[#58607a] focus:outline-none"
                  />
                </>
              ) : (
                <>
                  <p className="font-display font-bold text-sm tracking-wide text-[#21263d]">
                    {data.playerName}
                  </p>
                  <p className="font-mono-tabular text-[8px] uppercase tracking-wider text-[#58607a]">
                    {data.position}
                  </p>
                </>
              )}
            </div>
          </div>

          <p className="text-center font-handwriting text-xs text-[#4b4559] pt-1">
            Tap card to flip over ↻
          </p>
        </div>

        {/* BACK FACE (Aged Box Score Cardboard) */}
        <div className="card-flip-face card-flip-back absolute inset-0 bg-[#eee6d4] border-2 border-[#4d426b] p-2.5 shadow-[0_8px_18px_rgba(20,18,28,0.34)] flex flex-col justify-between text-[#262233] paper-fibers">
          <div>
            <div className="flex items-center justify-between border-b border-[#bfb49d] pb-1 mb-1.5">
              <span className="font-mono-tabular text-[8.5px] font-semibold uppercase tracking-wider text-[#3b3454]">
                Scouting Record
              </span>
              <span className="font-mono-tabular text-[8.5px] text-[#665e75]">
                Turn ↻
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1 mb-2">
              {data.stats.map((st, idx) => (
                <div
                  key={idx}
                  className="bg-[#f6f1e4] px-1.5 py-1 text-center border border-[#cfc4ad]"
                >
                  {isEditMode ? (
                    <>
                      <input
                        type="text"
                        data-no-drag="true"
                        value={st.value}
                        onClick={(e) => e.stopPropagation()}
                        onPointerDown={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          onUpdate({
                            stats: data.stats.map((item, sIdx) =>
                              sIdx === idx ? { ...item, value: e.target.value } : item
                            ),
                          })
                        }
                        className="w-full bg-white border border-[#c7bca4] text-center font-mono-tabular text-[10px] font-bold text-[#2b2742] focus:outline-none"
                      />
                      <input
                        type="text"
                        data-no-drag="true"
                        value={st.label}
                        onClick={(e) => e.stopPropagation()}
                        onPointerDown={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          onUpdate({
                            stats: data.stats.map((item, sIdx) =>
                              sIdx === idx ? { ...item, label: e.target.value } : item
                            ),
                          })
                        }
                        className="mt-0.5 w-full bg-white border border-[#c7bca4] text-center text-[7px] uppercase text-[#625b70] focus:outline-none"
                      />
                    </>
                  ) : (
                    <>
                      <p className="font-mono-tabular text-[11px] font-bold text-[#2b2742]">
                        {st.value}
                      </p>
                      <p className="text-[7.5px] uppercase tracking-wider text-[#625b70]">
                        {st.label}
                      </p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {isEditMode ? (
            <textarea
              data-no-drag="true"
              value={data.secretNote}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onChange={(e) => onUpdate({ secretNote: e.target.value })}
              rows={3}
              className="w-full bg-[#faf6ec] border border-[#c7bca4] p-1 font-handwriting text-sm leading-tight text-[#2a2340] resize-none focus:outline-none"
            />
          ) : (
            <p className="font-handwriting text-sm leading-tight text-[#2a2340] text-center">
              “{data.secretNote}”
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

/* ================= 6. PRINTED PAPER MENU SLIP (ITALIAN & CHAAT) ================= */
export const ClickableFoodMenuCard: React.FC<{
  menu: FoodMenuData;
  isEditMode?: boolean;
  onUpdateMenu?: (patch: Partial<FoodMenuData>) => void;
  onUpdateDish?: (itemId: string, patch: Partial<FoodMenuItem>) => void;
  onSelectDish: (item: FoodMenuItem) => void;
  actionLabel?: string;
  onOpenInteractive?: () => void;
}> = ({
  menu,
  isEditMode = false,
  onUpdateMenu,
  onUpdateDish,
  onSelectDish,
  actionLabel,
  onOpenInteractive,
}) => (
  <div
    data-no-drag="true"
    onClick={(e) => e.stopPropagation()}
    className="relative w-56 bg-[#f5efe1] border border-[#c9bca3] scrap-shadow p-3 select-none paper-fibers torn-paper-edge"
  >
    {/* Tiny Masking Tape Holding Menu */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3 bg-[#dfd3b8]/85 border-y border-[#b5a382]/45 tape-crinkle rotate-1"
    />

    <div className="border-b border-[#bcae94] pb-1.5 mb-1.5 text-center">
      {isEditMode && onUpdateMenu ? (
        <div className="space-y-1">
          <input
            type="text"
            value={menu.title}
            onChange={(e) => onUpdateMenu({ title: e.target.value })}
            className="w-full bg-[#faf6eb] border border-[#cbbba0] px-1 font-display font-semibold text-xs text-center text-[#282330] focus:outline-none"
          />
          <input
            type="text"
            value={menu.subtitle}
            onChange={(e) => onUpdateMenu({ subtitle: e.target.value })}
            className="w-full bg-[#faf6eb] border border-[#cbbba0] px-1 font-serif-body italic text-[9px] text-center text-[#665c50] focus:outline-none"
          />
        </div>
      ) : (
        <>
          <p className="font-display font-semibold text-sm tracking-wide text-[#282330]">
            {menu.title}
          </p>
          <p className="font-serif-body italic text-[9.5px] text-[#665c50]">
            {menu.subtitle}
          </p>
        </>
      )}
    </div>

    <div className="divide-y divide-dashed divide-[#cfc2a9]">
      {menu.items.map((item) =>
        isEditMode && onUpdateDish ? (
          <div key={item.id} className="py-1 flex items-center gap-1">
            <input
              type="text"
              value={item.dish}
              onChange={(e) => onUpdateDish(item.id, { dish: e.target.value })}
              className="flex-1 min-w-0 bg-[#faf6eb] border border-[#cfc2a9] px-1 font-serif-body text-[10.5px] text-[#27222d] focus:outline-none"
            />
            <input
              type="text"
              value={item.tag}
              onChange={(e) => onUpdateDish(item.id, { tag: e.target.value })}
              className="w-14 bg-[#faf6eb] border border-[#cfc2a9] px-1 font-mono-tabular text-[8px] uppercase text-[#6f6458] focus:outline-none"
            />
          </div>
        ) : (
          <button
            key={item.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectDish(item);
            }}
            className="w-full py-1 px-1 text-left hover:bg-[#e8e0cf]/75 transition-colors cursor-pointer group"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-serif-body text-[11px] font-medium text-[#27222d] group-hover:text-[#3d3166] truncate">
                {item.dish}
              </span>
              <span className="font-mono-tabular text-[8px] uppercase tracking-wider text-[#6f6458] shrink-0">
                {item.tag}
              </span>
            </div>
          </button>
        )
      )}
    </div>

    {actionLabel && onOpenInteractive && (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenInteractive();
        }}
        className="mt-2 w-full py-1.5 px-2 bg-[#2d3759] hover:bg-[#202947] text-[#f5efe2] font-mono-tabular text-[9.5px] uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

/* ================= 7. FOLDED PAPER CORNER FLAP (HIDDEN MEMORY) ================= */
export const HiddenEasterEggCharm: React.FC<{
  egg: EasterEggData;
  discovered: boolean;
  isEditMode?: boolean;
  onUpdateLabel?: (label: string) => void;
  onOpen: () => void;
}> = ({ egg, discovered, isEditMode = false, onUpdateLabel, onOpen }) => (
  <button
    type="button"
    data-no-drag="true"
    onClick={(e) => {
      e.stopPropagation();
      const target = e.target as HTMLElement;
      if (target.closest('input')) return;
      onOpen();
    }}
    title={`Lift folded paper corner: ${egg.label}`}
    className="group relative w-24 h-20 text-left cursor-pointer select-none focus:outline-none"
  >
    {/* Underlying Shadowed Pocket Under the Folded Corner */}
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 left-0 w-20 h-16 border-t border-r transition-colors ${
        discovered
          ? 'bg-[#d8d0e8]/90 border-[#9c8ec2]'
          : 'bg-[#dfd4bd]/90 border-[#b8a788]'
      }`}
      style={{
        clipPath: 'polygon(0 100%, 0 18%, 88% 100%)',
      }}
    />

    {/* Physical Folded-Over Paper Corner Flap That Lifts on Hover */}
    <div
      className={`relative w-24 h-20 p-2 flex flex-col justify-end border shadow-[3px_-3px_10px_rgba(20,16,12,0.24)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-0.5 group-hover:-rotate-2 paper-fibers ${
        discovered
          ? 'bg-[#e9e2f4] border-[#aba0c9] text-[#2c2540]'
          : 'bg-[#f6efe0] border-[#c8ba9f] text-[#352f42]'
      }`}
      style={{
        clipPath: 'polygon(0 0, 100% 100%, 0 100%)',
      }}
    >
      <div className="max-w-[74px] pb-0.5">
        <span className="block font-mono-tabular text-[7.5px] uppercase tracking-widest opacity-70 leading-none">
          {discovered ? 'Unfolded' : 'Folded Corner'}
        </span>
        {isEditMode && onUpdateLabel ? (
          <input
            type="text"
            value={egg.label}
            onChange={(e) => onUpdateLabel(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            className="mt-0.5 w-16 bg-white/80 font-handwriting text-[13px] font-semibold focus:outline-none"
          />
        ) : (
          <span className="block font-handwriting text-[15px] font-semibold leading-tight truncate mt-0.5">
            {egg.label}
          </span>
        )}
      </div>
    </div>
  </button>
);

/* ================= 8. FINAL COTTON & WAX-SEALED ENVELOPE ================= */
export const FinalSealedEnvelope: React.FC<{
  data: FinalEnvelopeData;
  isUnsealed: boolean;
  isEditMode?: boolean;
  onUpdateEnvelope?: (patch: Partial<FinalEnvelopeData>) => void;
  onOpen: () => void;
}> = ({ data, isUnsealed, isEditMode = false, onUpdateEnvelope, onOpen }) => (
  <button
    type="button"
    data-no-drag="true"
    onClick={(e) => {
      e.stopPropagation();
      const target = e.target as HTMLElement;
      if (target.closest('input')) return;
      onOpen();
    }}
    className="group relative w-64 sm:w-72 h-44 bg-gradient-to-br from-[#353d63] via-[#2c3354] to-[#232945] border border-[#4c557a] shadow-[0_14px_28px_rgba(16,14,24,0.48)] p-4 text-left cursor-pointer select-none overflow-hidden hover:-translate-y-1 transition-all duration-200 paper-fibers"
  >
    {/* Subtle Paper Grain & Fold Highlight */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-radial from-white/10 via-transparent to-black/20"
    />

    {/* Physical Envelope Triangular Flap Seams */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 h-24 bg-[#1c213b]/35 border-b border-[#e4e0f0]/25"
      style={{
        clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
        boxShadow: 'inset 0 -1px 0 rgba(232,226,245,0.28)',
      }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[#1a1f38]/20"
      style={{
        clipPath: 'polygon(0 100%, 40% 48%, 60% 48%, 100% 100%)',
      }}
    />

    {/* Handwritten Cream Paper Address Label Pasted on Envelope */}
    <div className="relative z-10 mx-auto mt-1 w-48 bg-[#f4ede0] border border-[#c9bca4] px-3 py-1.5 text-center shadow-sm -rotate-1 paper-fibers">
      {isEditMode && onUpdateEnvelope ? (
        <input
          type="text"
          value={data.toLabel}
          onChange={(e) => onUpdateEnvelope({ toLabel: e.target.value })}
          onClick={(e) => e.stopPropagation()}
          className="w-full bg-[#fffdf7] border border-[#c9bca4] font-mono-tabular text-[8px] uppercase tracking-[0.14em] text-center text-[#3a332a] focus:outline-none"
        />
      ) : (
        <p className="font-mono-tabular text-[8px] uppercase tracking-[0.18em] text-[#665c4e]">
          {data.toLabel}
        </p>
      )}
    </div>

    {/* Embossed Wax Seal */}
    <div
      className={`relative z-10 mx-auto mt-3 w-12 h-12 bg-gradient-to-br from-[#6e588f] via-[#4a396b] to-[#2c2247] border border-[#9683b8]/70 shadow-[0_5px_12px_rgba(10,8,18,0.55)] flex items-center justify-center transition-transform duration-300 ${
        isUnsealed ? 'scale-95 rotate-6' : 'group-hover:scale-105'
      }`}
      style={{ borderRadius: '48% 52% 49% 51% / 51% 47% 53% 49%' }}
    >
      <div className="w-8 h-8 rounded-full border border-[#dfd5f0]/40 flex items-center justify-center">
        <span className="font-display italic font-bold text-lg text-[#f2ecf8]">
          {data.sealInitial}
        </span>
      </div>
    </div>

    <p className="relative z-10 mt-2 text-center font-handwriting text-base text-[#e8e3f2]">
      {isUnsealed ? 'Letter Unsealed · Replay Animation' : 'Break Wax Seal to Unfold Letter'}
    </p>
  </button>
);

/* ================= 9. PLAYABLE FRIENDSHIP QUIZ INDEX CARD ================= */
export const FriendshipQuizBookmarkCard: React.FC<{
  title: string;
  questionCount: number;
  isEditMode?: boolean;
  onUpdateTitle?: (title: string) => void;
  onOpen: () => void;
}> = ({ title, questionCount, isEditMode = false, onUpdateTitle, onOpen }) => (
  <button
    type="button"
    data-no-drag="true"
    onClick={(e) => {
      e.stopPropagation();
      const target = e.target as HTMLElement;
      if (target.closest('input')) return;
      onOpen();
    }}
    className="group relative w-44 bg-[#f5efe1] border border-[#c4b59a] p-3 pt-3.5 text-left scrap-shadow hover:-translate-y-1 hover:shadow-xl transition-all duration-200 cursor-pointer select-none torn-paper-edge paper-fibers"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3 bg-[#d9cde3]/90 border-y border-[#9f8db8]/50 tape-crinkle -rotate-2"
    />
    <p className="font-mono-tabular text-[8px] uppercase tracking-[0.16em] text-[#554770]">
      Interactive · {questionCount} Cards
    </p>
    {isEditMode && onUpdateTitle ? (
      <input
        type="text"
        value={title}
        onChange={(e) => onUpdateTitle(e.target.value)}
        onClick={(e) => e.stopPropagation()}
        className="mt-0.5 w-full bg-[#faf6eb] border border-[#c4b59a] px-1 font-display font-bold text-xs text-[#252036] focus:outline-none"
      />
    ) : (
      <p className="font-display font-bold text-sm leading-tight text-[#252036] mt-0.5">
        {title}
      </p>
    )}
    <p className="mt-1.5 font-handwriting text-base leading-none text-[#463869] group-hover:underline">
      Play Quiz &amp; Unlock Note →
    </p>
  </button>
);

/* ================= 10. VINTAGE INK-ETCHED SORTING HAT & CARD ================= */
export const SortingHatIllustration: React.FC<{
  speaking?: boolean;
  className?: string;
}> = ({ speaking = false, className = 'w-16 h-14' }) => (
  <img
    src="/assets/stickers/hp_sorting_hat_sticker.png"
    alt="Sorting Hat sticker"
    referrerPolicy="no-referrer"
    draggable={false}
    className={`${className} object-contain drop-shadow-[0_4px_8px_rgba(20,16,38,0.4)] transition-transform duration-300 ${
      speaking ? 'scale-105 -rotate-3 animate-bounce' : ''
    }`}
  />
);

export const HogwartsHouseSortingCard: React.FC<{
  onOpen: () => void;
}> = ({ onOpen }) => (
  <button
    type="button"
    data-no-drag="true"
    onClick={(e) => {
      e.stopPropagation();
      onOpen();
    }}
    className="group relative w-48 bg-[#eae2f2] border border-[#a998c2] p-2.5 pt-3 text-left scrap-shadow hover:-translate-y-1 hover:shadow-xl transition-all duration-200 cursor-pointer select-none torn-paper-edge paper-fibers"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#dfd3b8]/90 border-y border-[#b5a382]/50 tape-crinkle rotate-2"
    />
    <div className="flex items-center gap-2">
      <SortingHatIllustration className="w-12 h-10 shrink-0 group-hover:-rotate-6 transition-transform duration-200" />
      <div className="min-w-0">
        <span className="block font-mono-tabular text-[8px] uppercase tracking-widest text-[#453961]">
          Sorting Hat · 9¾
        </span>
        <p className="font-display font-bold text-sm leading-tight text-[#241c38]">
          Which House Are You?
        </p>
      </div>
    </div>
    <p className="mt-1 font-handwriting text-base leading-none text-[#463669] group-hover:underline">
      Ask the Sorting Hat →
    </p>
  </button>
);

/* ================= 11. POP-UP KEEPSAKE CARD SCRAP (BLOOMING BOUQUET / CAKE) ================= */
export const PopupCakeScrapCard: React.FC<{
  config: PopupCakeConfig;
  isEditMode?: boolean;
  onUpdateTitle?: (val: string) => void;
  onUpdateConfig?: (patch: Partial<PopupCakeConfig>) => void;
  onOpen?: () => void;
}> = ({ config, isEditMode = false, onUpdateTitle, onOpen }) => {
  const isBouquet = config.variant !== 'cake';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        const target = e.target as HTMLElement;
        if (target.closest('input')) return;
        onOpen?.();
      }}
      className={`group relative w-56 p-3 pt-4 text-left scrap-shadow hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-200 cursor-grab active:cursor-grabbing select-none paper-fibers torn-paper-edge ${
        isBouquet
          ? 'bg-gradient-to-br from-[#fcf1f5] via-[#f5dce5] to-[#ecd0dd] border border-[#c786a0]'
          : 'bg-gradient-to-br from-[#ece6f8] via-[#dfd6f2] to-[#cfc2ea] border border-[#7259a6]'
      }`}
    >
      {/* Top Washi Tape */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 tape-crinkle -rotate-2 ${
          isBouquet
            ? 'paper-gingham-blue border-y border-[#36508c]/50'
            : 'paper-gingham-lavender border-y border-[#4f367a]/50'
        }`}
      />

      {/* Embossed Inner Frame Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-white/60"
      />

      <div className="relative flex items-center gap-2.5">
        <div
          className={`relative w-12 h-14 rounded-[3px] overflow-hidden shrink-0 group-hover:scale-105 transition-transform shadow-sm border-2 flex items-center justify-center ${
            isBouquet
              ? 'bg-white border-[#8f5270]'
              : 'bg-[#efe9f9] border-[#664b9c]'
          }`}
        >
          {isBouquet ? (
            /* Folded 3D Butterfly & Rose Pop-Up Emblem (Matches Folded Card Edge) */
            <div className="relative w-full h-full flex items-center justify-center bg-[#faf2f5] p-0.5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-[#8f5270]/30"
              />
              <img
                src={BUTTERFLY_POPUP_IMG}
                alt="3D Butterfly and Floral Pop-Up Card"
                referrerPolicy="no-referrer"
                draggable={false}
                className="relative z-10 w-full h-full object-contain"
              />
            </div>
          ) : (
            /* Mini Folded Corner-Crease 3D Cake Emblem */
            <div className="relative flex flex-col items-center justify-end h-10 pt-1">
              <div className="flex gap-1 mb-0.5">
                {[0, 1].map((c) => (
                  <span key={c} className="w-1 h-2 bg-[#7e64b8] rounded-t-[1px] relative">
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-2 rounded-full bg-[#ffc947] animate-candle-flame" />
                  </span>
                ))}
              </div>
              <div className="flex">
                <span className="w-2.5 h-2 bg-[#b8a2eb] border border-[#5f4496] -skew-y-6" />
                <span className="w-2.5 h-2 bg-[#7b5ebd] border border-[#4a327d] skew-y-6" />
              </div>
              <div className="flex">
                <span className="w-3.5 h-2.5 bg-[#96b8f5] border border-[#325194] -skew-y-6" />
                <span className="w-3.5 h-2.5 bg-[#4670c2] border border-[#243d75] skew-y-6" />
              </div>
              <div className="flex">
                <span className="w-4.5 h-2.5 bg-[#e6dcf7] border border-[#6e589e] -skew-y-6" />
                <span className="w-4.5 h-2.5 bg-[#b8a4e0] border border-[#513b82] skew-y-6" />
              </div>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <span
            className={`block font-mono-tabular text-[7.5px] uppercase tracking-[0.16em] ${
              isBouquet ? 'text-[#7a3451]' : 'text-[#4f367a]'
            }`}
          >
            {isBouquet ? 'Pop-Up Butterfly Card' : 'Pop-Up Cake Card'}
          </span>
          {isEditMode && onUpdateTitle ? (
            <input
              type="text"
              data-no-drag="true"
              value={config.cardTitle}
              onChange={(e) => onUpdateTitle(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="mt-0.5 w-full bg-white/90 border border-[#7c8cb8] px-1.5 py-0.5 font-display font-bold text-xs text-[#192240] focus:outline-none"
            />
          ) : (
            <p className="font-display font-bold text-sm leading-tight mt-0.5 truncate text-[#2c192b]">
              {config.cardTitle}
            </p>
          )}
        </div>
      </div>

      <p
        className={`relative mt-2 font-handwriting text-lg leading-none group-hover:underline ${
          isBouquet ? 'text-[#7a3451]' : 'text-[#4f367a]'
        }`}
      >
        {isBouquet ? 'Tap to Open Pop-Up Card →' : 'Tap to Open Cake Card →'}
      </p>
    </button>
  );
};

/* ================= 12. OPENABLE HIDDEN NOTE / PULL-OUT POCKET / FLAP ================= */
export const HiddenNoteScrap: React.FC<{
  item: HiddenNoteItem;
  isEditMode?: boolean;
  onUpdateLabel?: (label: string) => void;
  onUpdateNote?: (patch: { label?: string; secretTitle?: string; secretBody?: string }) => void;
  onOpen: () => void;
}> = ({ item, isEditMode = false, onUpdateLabel, onUpdateNote, onOpen }) => {
  const [opened, setOpened] = useState(false);
  const [inlineEditing, setInlineEditing] = useState(false);
  const isPocket = item.variant === 'pocket';
  const isFlap = item.variant === 'flap';
  const canInlineEdit = Boolean(isEditMode && (onUpdateNote || onUpdateLabel));
  const editingActive = canInlineEdit && (inlineEditing || isEditMode);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const target = e.target as HTMLElement;
    if (target.closest('input, textarea, button[data-inline-action]')) return;
    if (editingActive) {
      if (!opened) setOpened(true);
      return;
    }
    if (!opened) {
      setOpened(true);
    } else {
      onOpen();
    }
  };

  if (isPocket) {
    return (
      <div
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          const target = e.target as HTMLElement;
          if (target.closest('input, textarea, button')) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!opened) setOpened(true);
            else onOpen();
          }
        }}
        title={
          opened
            ? canInlineEdit
              ? `Open or edit note: ${item.label}`
              : `Read full note: ${item.label}`
            : `Pull card from pocket: ${item.label}`
        }
        className={`group relative w-44 h-[108px] ${
          isEditMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
        } select-none transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none`}
      >
        {/* Dark Back Wall of Pocket Sleeve */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[76px] rounded-[4px] bg-gradient-to-b from-[#172347] to-[#233466] border border-[#4c619e] shadow-[0_8px_18px_rgba(14,16,38,0.38)]"
        />

        {/* Actual Sliding Secret Card Inside Pocket */}
        <div
          className={`absolute inset-x-2 h-[82px] rounded-t-[4px] bg-[#fcf9f2] border border-[#b4a7d1] p-2 shadow-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] z-10 flex flex-col justify-between ${
            opened || editingActive
              ? '-translate-y-14 shadow-[0_10px_22px_rgba(16,18,44,0.32)]'
              : 'translate-y-3 group-hover:-translate-y-2'
          }`}
        >
          <div className="flex items-center justify-between gap-1 border-b border-dashed border-[#c9bee3] pb-0.5">
            <span className="font-mono-tabular text-[6.5px] uppercase tracking-[0.12em] text-[#4f367a] font-bold">
              {editingActive
                ? 'Editing Note'
                : opened
                  ? canInlineEdit
                    ? 'Tap Full / Edit'
                    : 'Tap Full'
                  : 'Secret Card ↑'}
            </span>
            <div className="flex items-center gap-0.5">
              {isEditMode && onUpdateNote && (
                <button
                  type="button"
                  data-no-drag="true"
                  data-inline-action="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!opened) setOpened(true);
                    setInlineEditing((prev) => !prev);
                  }}
                  title={inlineEditing ? 'Finish editing note' : 'Edit note inline'}
                  className="inline-flex items-center gap-0.5 px-1 py-0.5 bg-[#ece4f7] hover:bg-[#ded2f2] text-[#3a2661] font-mono-tabular text-[6px] uppercase rounded-[2px] cursor-pointer"
                >
                  {inlineEditing ? <Check className="w-2.5 h-2.5" /> : <Pencil className="w-2.5 h-2.5" />}
                </button>
              )}
              <ChevronUp className={`w-2.5 h-2.5 text-[#4f367a] transition-transform ${opened ? 'rotate-180' : ''}`} />
            </div>
          </div>
          {editingActive && onUpdateNote ? (
            <textarea
              data-no-drag="true"
              value={item.secretBody}
              onChange={(e) => onUpdateNote({ secretBody: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
              rows={2}
              aria-label={`Edit note inside ${item.label}`}
              className="w-full flex-1 mt-0.5 bg-white border border-[#b5a5d4] px-1 py-0.5 font-handwriting text-[12px] leading-tight text-[#251d3a] resize-none focus:outline-none select-text"
            />
          ) : (
            <p className="font-handwriting text-[13px] leading-tight text-[#251d3a] line-clamp-2">
              {item.secretBody}
            </p>
          )}
        </div>

        {/* Stitched Front Pocket Lip Wall with Thumb Notch */}
        <div className="absolute inset-x-0 bottom-0 h-[62px] z-20 rounded-b-[5px] rounded-t-[2px] bg-gradient-to-br from-[#2b407d] via-[#343678] to-[#4a3480] border-2 border-[#7e93cc] shadow-[0_-4px_10px_rgba(10,12,28,0.28)] overflow-hidden p-2 pt-3 flex flex-col justify-end">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-8 rounded-full bg-[#161e40] border-2 border-dashed border-[#c9d6f8]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 border border-dashed border-[#d0dbf7]/55 rounded-[3px]"
          />
          <span className="relative block font-mono-tabular text-[7px] uppercase tracking-[0.16em] text-[#dbe4ff]">
            Secret Pocket
          </span>
          {editingActive && (onUpdateNote || onUpdateLabel) ? (
            <input
              type="text"
              data-no-drag="true"
              value={item.label}
              onChange={(e) => {
                if (onUpdateNote) onUpdateNote({ label: e.target.value });
                else onUpdateLabel?.(e.target.value);
              }}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
              className="relative mt-0.5 w-full bg-white/95 border border-[#a5b4db] px-1 font-handwriting text-sm font-bold text-[#1d2647] focus:outline-none select-text"
            />
          ) : (
            <div className="relative flex items-center justify-between gap-1">
              <p className="font-handwriting text-[16px] font-bold leading-none text-white truncate">
                {item.label}
              </p>
              {opened && (
                <button
                  type="button"
                  data-no-drag="true"
                  data-inline-action="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInlineEditing(false);
                    setOpened(false);
                  }}
                  className="shrink-0 px-1 py-0.5 bg-white/20 hover:bg-white/30 text-[6.5px] font-mono-tabular uppercase text-white rounded-[2px] cursor-pointer"
                >
                  Tuck
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* REAL 3D SYMMETRICAL GATEFOLD ORIGAMI SHUTTERS (CLEAN HORIZONTAL SWING — ZERO OVERLAP) */
  return (
    <div
      onClick={handleToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        const target = e.target as HTMLElement;
        if (target.closest('input, textarea, button')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!opened) setOpened(true);
          else onOpen();
        }
      }}
      title={
        opened
          ? canInlineEdit
            ? `Edit or read full note: ${item.label}`
            : `Read full note: ${item.label}`
          : `Unfold gatefold note: ${item.label}`
      }
      className={`group relative w-48 h-[116px] ${
        isEditMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
      } select-none [perspective:860px] focus:outline-none`}
    >
      {/* Inner Revealed Note Base */}
      <div
        className={`absolute inset-0 rounded-[4px] border p-2.5 flex flex-col justify-between gap-1 shadow-[0_8px_18px_rgba(18,16,38,0.28)] paper-fibers ${
          isFlap
            ? 'bg-[#fcf8ef] border-[#b49fe0]'
            : 'bg-[#f4f0fc] border-[#9683c2]'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 border border-dashed border-[#6a5699]/28"
        />
        <div className="relative flex items-center justify-between gap-1">
          <span className="font-mono-tabular text-[6.5px] uppercase tracking-[0.14em] text-[#4f367a] font-bold">
            {editingActive ? 'Editing' : opened ? (isFlap ? 'Origami Open' : 'Note Unfolded') : 'Inside Note'}
          </span>
          <div className="flex items-center gap-1">
            {isEditMode && onUpdateNote && (
              <button
                type="button"
                data-no-drag="true"
                data-inline-action="true"
                onClick={(e) => {
                  e.stopPropagation();
                  if (!opened) setOpened(true);
                  setInlineEditing((prev) => !prev);
                }}
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-[#efe8fa] hover:bg-[#dfd4f5] text-[6.5px] font-mono-tabular uppercase text-[#37255e] rounded-[2px] cursor-pointer"
              >
                {inlineEditing ? (
                  <>
                    <Check className="w-2.5 h-2.5" />
                    <span>Save</span>
                  </>
                ) : (
                  <>
                    <Pencil className="w-2.5 h-2.5" />
                    <span>Edit</span>
                  </>
                )}
              </button>
            )}
            {opened && (
              <button
                type="button"
                data-no-drag="true"
                data-inline-action="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setInlineEditing(false);
                  setOpened(false);
                }}
                className="px-1.5 py-0.5 bg-[#e6def5] hover:bg-[#d7cbed] text-[6.5px] font-mono-tabular uppercase text-[#37255e] rounded-[2px] cursor-pointer"
              >
                Close
              </button>
            )}
          </div>
        </div>
        {editingActive && onUpdateNote ? (
          <textarea
            data-no-drag="true"
            value={item.secretBody}
            onChange={(e) => onUpdateNote({ secretBody: e.target.value })}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            rows={2}
            aria-label={`Edit note inside ${item.label}`}
            className="relative w-full flex-1 bg-white border border-[#b5a5d4] px-1 py-0.5 font-handwriting text-[12px] leading-tight text-[#251e3d] resize-none focus:outline-none select-text"
          />
        ) : (
          <p className="relative font-handwriting text-[13px] leading-[1.2] text-[#251e3d] line-clamp-3">
            {item.secretBody}
          </p>
        )}
        <div className="relative flex items-center justify-between gap-1 pt-0.5 border-t border-dashed border-[#c7b7e3]/70">
          {editingActive && (onUpdateNote || onUpdateLabel) ? (
            <input
              type="text"
              data-no-drag="true"
              value={item.label}
              onChange={(e) => {
                if (onUpdateNote) onUpdateNote({ label: e.target.value });
                else onUpdateLabel?.(e.target.value);
              }}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
              className="w-full bg-white border border-[#b5a5d4] px-1 font-handwriting text-xs font-bold text-[#271f3d] focus:outline-none select-text"
            />
          ) : (
            <>
              <span className="font-handwriting text-[12.5px] font-bold text-[#3f3069] truncate">
                {item.label}
              </span>
              <button
                type="button"
                data-no-drag="true"
                data-inline-action="true"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen();
                }}
                className="font-mono-tabular text-[6.5px] uppercase tracking-wider text-[#233c73] underline shrink-0 cursor-pointer"
              >
                {canInlineEdit ? 'Full / Edit →' : 'Full →'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Left Hinged Gatefold Origami Door */}
      <div
        style={{
          transformOrigin: 'left center',
          transform: opened || editingActive ? 'rotateY(-158deg)' : 'rotateY(0deg)',
          transformStyle: 'preserve-3d',
        }}
        className={`pointer-events-none absolute top-0 bottom-0 left-0 w-1/2 z-20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          !opened && !editingActive ? 'group-hover:[transform:rotateY(-14deg)]' : ''
        }`}
      >
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className={`absolute inset-0 rounded-l-[4px] border-y border-l border-r border-r-[#5b478a]/35 shadow-sm paper-fibers overflow-hidden ${
            isFlap
              ? 'bg-gradient-to-br from-[#efe8fa] via-[#e2d9f3] to-[#d4c7ed] border-[#7f69b0]'
              : 'bg-gradient-to-br from-[#e6ecfa] via-[#d7e0f6] to-[#c7d3f2] border-[#667fb8]'
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35 bg-white"
            style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
          />
          <div className="relative z-10 p-2 flex flex-col justify-between h-full">
            <span className="font-mono-tabular text-[6.5px] uppercase tracking-[0.14em] text-[#3d315c] font-bold">
              {isFlap ? 'Origami' : 'Folded'}
            </span>
            <span className="font-handwriting text-[11px] font-bold text-[#4f367a]">
              Tap to
            </span>
          </div>
        </div>
        <div
          style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
          className="absolute inset-0 rounded-r-[4px] bg-[#ede8f8] border border-[#9683c2] shadow-inner flex items-center justify-center p-1"
        >
          <span className="font-handwriting text-[11px] text-[#5c488a]">✦</span>
        </div>
      </div>

      {/* Right Hinged Gatefold Origami Door */}
      <div
        style={{
          transformOrigin: 'right center',
          transform: opened || editingActive ? 'rotateY(158deg)' : 'rotateY(0deg)',
          transformStyle: 'preserve-3d',
        }}
        className={`pointer-events-none absolute top-0 bottom-0 right-0 w-1/2 z-20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          !opened && !editingActive ? 'group-hover:[transform:rotateY(14deg)]' : ''
        }`}
      >
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className={`absolute inset-0 rounded-r-[4px] border-y border-r border-l border-l-[#5b478a]/35 shadow-sm paper-fibers overflow-hidden ${
            isFlap
              ? 'bg-gradient-to-bl from-[#efe8fa] via-[#e2d9f3] to-[#d4c7ed] border-[#7f69b0]'
              : 'bg-gradient-to-bl from-[#e6ecfa] via-[#d7e0f6] to-[#c7d3f2] border-[#667fb8]'
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35 bg-white"
            style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 50%)' }}
          />
          <div className="relative z-10 p-2 flex flex-col justify-between items-end h-full">
            <span className="font-mono-tabular text-[6.5px] uppercase tracking-[0.14em] text-[#3d315c] font-bold">
              {isFlap ? 'Flap' : 'Note'}
            </span>
            <span className="font-handwriting text-[11px] font-bold text-[#4f367a]">
              unfold →
            </span>
          </div>
        </div>
        <div
          style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
          className="absolute inset-0 rounded-l-[4px] bg-[#ede8f8] border border-[#9683c2] shadow-inner flex items-center justify-center p-1"
        >
          <span className="font-handwriting text-[11px] text-[#5c488a]">✦</span>
        </div>
      </div>

      {/* Centered Front Title Ribbon + Wax Seal (Fades Cleanly When Unfolded) */}
      {!opened && !editingActive && (
        <div className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 z-30 flex items-center justify-between gap-1.5 bg-[#fcfaf5]/95 border border-[#8e78bf] px-2 py-1 rounded-[3px] shadow-sm">
          <span className="font-handwriting text-[14px] font-bold text-[#251d3d] truncate">
            {item.label}
          </span>
          <span className="shrink-0 w-4 h-4 rounded-full bg-gradient-to-br from-[#63479e] to-[#293f78] border border-white/80 flex items-center justify-center font-display italic font-bold text-[7.5px] text-white">
            S
          </span>
        </div>
      )}
    </div>
  );
};

/* ================= 13. FINALE PAGE 1: REAL PULL-OUT STITCHED KEEPSAKE POCKET (+ ADD CARDS/GIFTS/PHOTOS) ================= */
export interface KeepsakePocketProps {
  pocketTitle: string;
  letterTitle: string;
  letterBody: string;
  hiddenNoteTitle: string;
  hiddenNoteBody: string;
  couponTitle: string;
  couponBody: string;
  photo1Src: string;
  photo1Id: string;
  photo1Title?: string;
  photo1Monochrome?: boolean;
  photo2Src: string;
  photo2Id: string;
  photo2Title?: string;
  photo2Monochrome?: boolean;
  globalMonochrome?: boolean;
  customItems?: PocketCustomItem[];
  pulledKeys?: string[];
  isEditMode?: boolean;
  onUpdatePocketTitle?: (val: string) => void;
  onOpenPhoto?: (photoId: string) => void;
  onUploadSlotPhoto?: (slotKey: string, file: File) => void;
  onToggleSlotMonochrome?: (slotKey: string) => void;
  onOpenFoldedLetter?: () => void;
  onOpenHiddenNote?: () => void;
  onOpenCouponNote?: () => void;
  onOpenCustomItem?: (item: PocketCustomItem) => void;
  onAddCustomItem?: (item: PocketCustomItem) => void;
  onRemoveCustomItem?: (id: string) => void;
  onPullOutItem?: (key: string) => void;
  onTuckBackItem?: (key: string) => void;
  onTuckAllItems?: () => void;
  onUpdateSlotNote?: (key: string, patch: { title?: string; body?: string }) => void;
}

const GIFT_IDEAS = [
  { title: 'Iced Matcha & Boba Treat', body: 'Redeem anytime for your favorite drink run—on me!' },
  { title: 'Movie Night + Snacks', body: 'You pick the film, I bring all the popcorn and candy.' },
  { title: 'Bakery & Gelato Stop', body: 'One free sweet treat detour whenever you crave it!' },
];

const POCKET_PAGE_SIZE = 5;

export const LayeredKeepsakePocket: React.FC<KeepsakePocketProps> = ({
  pocketTitle,
  letterTitle,
  letterBody,
  hiddenNoteTitle,
  hiddenNoteBody,
  couponTitle,
  couponBody,
  photo1Src,
  photo1Id,
  photo1Title = 'sweet 16 ♡',
  photo1Monochrome = false,
  photo2Src,
  photo2Id,
  photo2Title = 'blooms ✦',
  photo2Monochrome = false,
  globalMonochrome = false,
  customItems = [],
  pulledKeys = [],
  isEditMode = false,
  onUpdatePocketTitle,
  onOpenPhoto,
  onUploadSlotPhoto,
  onToggleSlotMonochrome,
  onOpenFoldedLetter,
  onOpenHiddenNote,
  onOpenCouponNote,
  onOpenCustomItem,
  onAddCustomItem,
  onRemoveCustomItem,
  onPullOutItem,
  onTuckBackItem,
  onTuckAllItems,
  onUpdateSlotNote,
}) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [shelfPage, setShelfPage] = useState(0);
  const [editingSlotKey, setEditingSlotKey] = useState<string | null>(null);
  const [dragState, setDragState] = useState<{
    key: string;
    startY: number;
    offsetY: number;
    pointerId: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef<string | null>(null);

  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [newKind, setNewKind] = useState<'note' | 'gift' | 'photo'>('photo');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newPhotoSrc, setNewPhotoSrc] = useState('');
  const [newPhotoMediaType, setNewPhotoMediaType] = useState<'image' | 'video'>('image');
  const [newPhotoMonochrome, setNewPhotoMonochrome] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const photoFileRef = useRef<HTMLInputElement>(null);
  const slotPhotoInputRef = useRef<HTMLInputElement>(null);
  const pendingSlotPhotoKeyRef = useRef<string | null>(null);

  type BuiltSlot = {
    key: string;
    kind: 'letter' | 'gift' | 'photo' | 'note';
    badge: string;
    title: string;
    snippet: string;
    imageSrc?: string;
    monochrome?: boolean;
    onClick: () => void;
    customId?: string;
  };

  const allSlots: BuiltSlot[] = [
    {
      key: 'letter',
      kind: 'letter',
      badge: 'Letter',
      title: letterTitle,
      snippet: letterBody,
      onClick: () => onOpenFoldedLetter?.(),
    },
    {
      key: 'coupon',
      kind: 'gift',
      badge: 'Gift',
      title: couponTitle,
      snippet: couponBody,
      onClick: () => onOpenCouponNote?.(),
    },
    {
      key: 'photo1',
      kind: 'photo',
      badge: 'Photo',
      title: photo1Title,
      snippet: '',
      imageSrc: photo1Src,
      monochrome: photo1Monochrome,
      onClick: () => {
        if (photo1Src) {
          onOpenPhoto?.(photo1Id);
        } else {
          pendingSlotPhotoKeyRef.current = 'photo1';
          slotPhotoInputRef.current?.click();
        }
      },
    },
    {
      key: 'secret',
      kind: 'note',
      badge: 'Note',
      title: hiddenNoteTitle,
      snippet: hiddenNoteBody,
      onClick: () => onOpenHiddenNote?.(),
    },
    {
      key: 'photo2',
      kind: 'photo',
      badge: 'Photo',
      title: photo2Title,
      snippet: '',
      imageSrc: photo2Src,
      monochrome: photo2Monochrome,
      onClick: () => {
        if (photo2Src) {
          onOpenPhoto?.(photo2Id);
        } else {
          pendingSlotPhotoKeyRef.current = 'photo2';
          slotPhotoInputRef.current?.click();
        }
      },
    },
    ...customItems.map((ci) => ({
      key: `custom-${ci.id}`,
      kind: ci.kind,
      badge: ci.kind === 'gift' ? 'Gift' : ci.kind === 'photo' ? 'Photo' : 'Note',
      title: ci.title,
      snippet: ci.body,
      imageSrc: ci.imageSrc,
      monochrome: ci.monochrome,
      customId: ci.id,
      onClick: () => {
        if (ci.kind === 'photo' && ci.imageSrc && onOpenPhoto) {
          onOpenPhoto(`pocket-photo-${ci.id}`);
        } else {
          onOpenCustomItem?.(ci);
        }
      },
    })),
  ];

  const totalPages = Math.max(1, Math.ceil(allSlots.length / POCKET_PAGE_SIZE));
  const safePage = Math.min(shelfPage, totalPages - 1);
  const visibleSlots = allSlots.slice(
    safePage * POCKET_PAGE_SIZE,
    safePage * POCKET_PAGE_SIZE + POCKET_PAGE_SIZE
  );
  const pulledCount = allSlots.filter((s) => pulledKeys.includes(s.key)).length;

  const handlePhotoUpload = async (file?: File) => {
    if (!file || !isMediaFile(file)) return;
    setPhotoBusy(true);
    try {
      const { src, mediaType } = await processUploadedMedia(file);
      setNewPhotoSrc(src);
      setNewPhotoMediaType(mediaType);
      if (!newTitle.trim()) {
        setNewTitle(file.name.replace(/\.[^/.]+$/, '').slice(0, 22) || (mediaType === 'video' ? 'Pocket Clip' : 'Pocket Photo'));
      }
    } finally {
      setPhotoBusy(false);
    }
  };

  const handleSaveNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onAddCustomItem) return;
    if (newKind === 'photo' && !newPhotoSrc) return;
    const fallbackTitle =
      newKind === 'gift'
        ? 'Sweet Gift Voucher'
        : newKind === 'photo'
          ? newPhotoMediaType === 'video'
            ? 'Pocket Video Clip'
            : 'Pocket Photo'
          : 'Pocket Note';
    const fallbackBody =
      newKind === 'gift'
        ? 'Redeemable anytime—no expiration!'
        : newKind === 'photo'
          ? 'Saved inside your keepsake pocket.'
          : 'A little birthday note tucked just for you!';
    const created: PocketCustomItem = {
      id: `pkt-${Date.now()}`,
      kind: newKind,
      title: newTitle.trim() || fallbackTitle,
      body: newBody.trim() || fallbackBody,
      ...(newKind === 'photo'
        ? {
            imageSrc: newPhotoSrc,
            mediaType: newPhotoMediaType,
            monochrome: newPhotoMonochrome,
          }
        : {}),
    };
    const nextTotal = allSlots.length + 1;
    setShelfPage(Math.max(0, Math.ceil(nextTotal / POCKET_PAGE_SIZE) - 1));
    onAddCustomItem(created);
    onPullOutItem?.(`custom-${created.id}`);
    setNewTitle('');
    setNewBody('');
    setNewPhotoSrc('');
    setNewPhotoMediaType('image');
    setNewPhotoMonochrome(false);
    setIsComposerOpen(false);
  };

  const handleCardPointerDown = (
    slot: BuiltSlot,
    isPulledOut: boolean,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    if (isPulledOut || !onPullOutItem) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }
    setDragState({
      key: slot.key,
      startY: e.clientY,
      offsetY: 0,
      pointerId: e.pointerId,
      moved: false,
    });
  };

  const handleCardPointerMove = (
    slot: BuiltSlot,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (!dragState || dragState.key !== slot.key || dragState.pointerId !== e.pointerId) return;
    e.stopPropagation();
    const dy = e.clientY - dragState.startY;
    const clamped = Math.max(-108, Math.min(12, dy));
    setDragState({
      ...dragState,
      offsetY: clamped,
      moved: dragState.moved || Math.abs(dy) > 6,
    });
  };

  const handleCardPointerUp = (
    slot: BuiltSlot,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (!dragState || dragState.key !== slot.key || dragState.pointerId !== e.pointerId) return;
    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
    const pulledEnough = dragState.offsetY <= -24;
    const wasTap = !dragState.moved;
    setDragState(null);
    if (pulledEnough || wasTap) {
      suppressClickRef.current = slot.key;
      onPullOutItem?.(slot.key);
      window.setTimeout(() => {
        if (suppressClickRef.current === slot.key) {
          suppressClickRef.current = null;
        }
      }, 120);
    }
  };

  const handleTuckAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onTuckAllItems) {
      onTuckAllItems();
    } else if (onTuckBackItem && pulledKeys[0]) {
      onTuckBackItem(pulledKeys[0]);
    }
  };

  const kindIcon = (kind: BuiltSlot['kind']) => {
    if (kind === 'gift') return <Gift className="w-2.5 h-2.5 shrink-0" />;
    if (kind === 'photo') return <Camera className="w-2.5 h-2.5 shrink-0" />;
    if (kind === 'letter') return <Mail className="w-2.5 h-2.5 shrink-0" />;
    return <StickyNote className="w-2.5 h-2.5 shrink-0" />;
  };

  const fanRotations = [-5, -2.2, 0.5, 2.8, 5.2];
  const peekHeights = [0, -14, -4, -18, -2];

  const activePulledSlot = pulledKeys.length > 0
    ? allSlots.find((s) => s.key === pulledKeys[pulledKeys.length - 1]) || null
    : null;

  return (
    <div
      data-interactive-item="true"
      onClick={(e) => e.stopPropagation()}
      className="relative w-full h-full select-none overflow-visible flex flex-col justify-end"
    >
      {/* ========== ACTIVE PULLED-OUT CARD TRAY (SLIDES CLEANLY OUT OF POCKET) ========== */}
      {activePulledSlot && (
        <div
          data-no-drag="true"
          className="absolute inset-x-3 -top-2 z-40 animate-origami-unfold"
        >
          <div className="relative bg-[#faf8fd] border-2 border-[#4f367a] shadow-[0_18px_36px_rgba(16,18,40,0.42)] rounded-[4px] p-2.5 flex items-center gap-3">
            {/* Tab indicator along bottom showing it came straight from pocket */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-2 bg-[#4f367a] rounded-b-full opacity-20"
            />
            {activePulledSlot.kind === 'photo' && activePulledSlot.imageSrc ? (
              isVideoSrc(activePulledSlot.imageSrc) ? (
                <div className="w-16 h-16 border border-[#8e9ec7] shadow-xs shrink-0 overflow-hidden">
                  <ScrapbookVideoFrame
                    src={activePulledSlot.imageSrc}
                    alt={activePulledSlot.title}
                    variant="thumb"
                    className={
                      globalMonochrome || activePulledSlot.monochrome
                        ? 'grayscale contrast-[1.08]'
                        : ''
                    }
                  />
                </div>
              ) : (
                <img
                  src={activePulledSlot.imageSrc}
                  alt={activePulledSlot.title}
                  referrerPolicy="no-referrer"
                  className={`w-16 h-16 object-cover border border-[#8e9ec7] shadow-xs shrink-0 ${
                    globalMonochrome || activePulledSlot.monochrome
                      ? 'grayscale contrast-[1.08]'
                      : ''
                  }`}
                />
              )
            ) : activePulledSlot.kind === 'photo' && onUploadSlotPhoto ? (
              <button
                type="button"
                data-no-drag="true"
                onClick={(e) => {
                  e.stopPropagation();
                  pendingSlotPhotoKeyRef.current = activePulledSlot.key;
                  slotPhotoInputRef.current?.click();
                }}
                className="w-16 h-16 border border-dashed border-[#6b7fb5] bg-[#eef2fc] hover:bg-[#e1e8fa] text-[#233c73] flex flex-col items-center justify-center shrink-0 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span className="font-mono-tabular text-[6.5px] uppercase mt-0.5">Add</span>
              </button>
            ) : (
              <div className="w-12 h-14 rounded-[3px] bg-gradient-to-br from-[#233c73] to-[#4f367a] text-white flex flex-col items-center justify-center shrink-0 shadow-xs">
                {kindIcon(activePulledSlot.kind)}
                <span className="font-mono-tabular text-[6.5px] uppercase mt-1 tracking-wider">
                  {activePulledSlot.badge}
                </span>
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-mono-tabular text-[7.5px] uppercase tracking-[0.16em] text-[#4f367a] font-bold">
                Pulled From Pocket · {activePulledSlot.badge}
              </p>
              {(isEditMode || editingSlotKey === activePulledSlot.key) &&
              onUpdateSlotNote ? (
                <div className="mt-0.5 space-y-1">
                  <input
                    type="text"
                    data-no-drag="true"
                    value={activePulledSlot.title}
                    onChange={(e) =>
                      onUpdateSlotNote(activePulledSlot.key, { title: e.target.value })
                    }
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    className="w-full bg-white border border-[#9d8bc4] px-1.5 py-0.5 font-display font-bold text-xs text-[#18203d] focus:outline-none"
                  />
                  {activePulledSlot.kind !== 'photo' && (
                    <textarea
                      data-no-drag="true"
                      value={activePulledSlot.snippet}
                      onChange={(e) =>
                        onUpdateSlotNote(activePulledSlot.key, { body: e.target.value })
                      }
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                      rows={2}
                      className="w-full bg-white border border-[#9d8bc4] px-1.5 py-0.5 font-handwriting text-sm leading-tight text-[#323d63] resize-none focus:outline-none"
                    />
                  )}
                </div>
              ) : (
                <>
                  <p className="font-display font-bold text-sm text-[#18203d] leading-tight truncate">
                    {activePulledSlot.title}
                  </p>
                  {activePulledSlot.snippet && (
                    <p className="font-handwriting text-sm text-[#323d63] leading-tight line-clamp-2 mt-0.5">
                      {activePulledSlot.snippet}
                    </p>
                  )}
                </>
              )}
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                {onUpdateSlotNote && (
                  <button
                    type="button"
                    data-no-drag="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingSlotKey((curr) =>
                        curr === activePulledSlot.key ? null : activePulledSlot.key
                      );
                    }}
                    className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-[#f2ecfa] hover:bg-[#e5dbf7] border border-[#9682ba] text-[#2e204f] font-mono-tabular text-[7.5px] uppercase tracking-wider cursor-pointer rounded-[2px]"
                  >
                    {editingSlotKey === activePulledSlot.key ? (
                      <>
                        <Check className="w-2.5 h-2.5" />
                        <span>Done</span>
                      </>
                    ) : (
                      <>
                        <Pencil className="w-2.5 h-2.5" />
                        <span>Edit</span>
                      </>
                    )}
                  </button>
                )}
                {activePulledSlot.kind === 'photo' && onUploadSlotPhoto && (
                  <button
                    type="button"
                    data-no-drag="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      pendingSlotPhotoKeyRef.current = activePulledSlot.key;
                      slotPhotoInputRef.current?.click();
                    }}
                    className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-[#e6ecf9] hover:bg-[#d5e0f5] border border-[#8094c4] text-[#1e2d5c] font-mono-tabular text-[7.5px] uppercase tracking-wider cursor-pointer rounded-[2px]"
                  >
                    <Camera className="w-2.5 h-2.5" />
                    <span>{activePulledSlot.imageSrc ? 'Swap' : 'Upload'}</span>
                  </button>
                )}
                {activePulledSlot.kind === 'photo' &&
                  activePulledSlot.imageSrc &&
                  onToggleSlotMonochrome && (
                    <button
                      type="button"
                      data-no-drag="true"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSlotMonochrome(activePulledSlot.key);
                      }}
                      className={`px-2 py-0.5 border font-mono-tabular text-[7.5px] font-bold uppercase tracking-wider cursor-pointer rounded-[2px] ${
                        globalMonochrome || activePulledSlot.monochrome
                          ? 'bg-[#1c1f2e] border-[#1c1f2e] text-white'
                          : 'bg-[#f2ecfa] border-[#9682ba] text-[#2e204f]'
                      }`}
                    >
                      B&amp;W
                    </button>
                  )}
                {(activePulledSlot.kind !== 'photo' || Boolean(activePulledSlot.imageSrc)) && (
                  <button
                    type="button"
                    data-no-drag="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      activePulledSlot.onClick();
                    }}
                    className="px-2 py-0.5 bg-[#233c73] hover:bg-[#1a2e59] text-white font-mono-tabular text-[7.5px] uppercase tracking-wider cursor-pointer rounded-[2px]"
                  >
                    Open Full →
                  </button>
                )}
                <button
                  type="button"
                  data-no-drag="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingSlotKey(null);
                    onTuckBackItem?.(activePulledSlot.key);
                  }}
                  className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-[#ede8f6] hover:bg-[#dfd6f0] border border-[#9682ba] text-[#2e204f] font-mono-tabular text-[7.5px] uppercase tracking-wider cursor-pointer rounded-[2px]"
                >
                  <ChevronDown className="w-2.5 h-2.5" />
                  Slide Back
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========== LAYER 0: ENVELOPE BACK PANEL & DARK INTERIOR SLEEVE ========== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0.5 top-[22%] bottom-0 bg-gradient-to-b from-[#1e274a] via-[#171d38] to-[#11152a] border border-[#495b8f] rounded-[4px] shadow-[0_14px_30px_-8px_rgba(12,14,32,0.5)] z-0"
      />
      {/* Top Corner Tape Strips Pinning Pocket Onto Page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[19%] -left-1.5 w-14 h-3.5 bg-[#4f367a]/75 border-y border-white/25 tape-crinkle -rotate-[16deg] z-[2]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18.5%] -right-1.5 w-14 h-3.5 bg-[#233c73]/80 border-y border-white/25 tape-crinkle rotate-[15deg] z-[2]"
      />

      {/* ========== LAYER 1: PULLABLE CARD TABS NESTED INSIDE THE SLEEVE ========== */}
      <div className="absolute inset-x-2 top-0 bottom-[18%] flex items-end justify-center overflow-visible z-10 pointer-events-none">
        <div className="relative w-full h-full flex items-end justify-center overflow-visible">
          {visibleSlots.map((slot, idx) => {
            const isHovered = hoveredItem === slot.key;
            const isDragging = dragState?.key === slot.key;
            const isActivePulled = pulledKeys.includes(slot.key);
            const count = visibleSlots.length;
            const rot = count === 1 ? 0 : fanRotations[idx % fanRotations.length] * 0.65;
            const baseLift = peekHeights[idx % peekHeights.length] - 4;
            const dragOffsetY = isDragging ? dragState.offsetY : 0;
            const activeLift = isDragging
              ? baseLift - 20 + dragOffsetY
              : isActivePulled
                ? baseLift - 58
                : isHovered
                  ? baseLift - 38
                  : baseLift;

            const pct =
              count === 1 ? 50 : 12 + (idx / Math.max(1, count - 1)) * 76;

            const tabColor =
              slot.kind === 'gift'
                ? 'bg-gradient-to-b from-[#2b4d91] to-[#1e3568] border-[#7fa0df] text-white'
                : slot.kind === 'photo'
                  ? 'bg-[#f6f4fb] border-[#8b9cc9] text-[#192240]'
                  : slot.kind === 'note'
                    ? 'bg-gradient-to-b from-[#5d4294] to-[#412d6b] border-[#b6a2e0] text-white'
                    : 'bg-gradient-to-b from-[#eef0fa] to-[#dce2f5] border-[#6b7fb5] text-[#1b274d]';

            const readyToRelease = isDragging && dragState.offsetY <= -24;

            return (
              <div
                key={slot.key}
                onMouseEnter={() => setHoveredItem(slot.key)}
                onMouseLeave={() => setHoveredItem((curr) => (curr === slot.key ? null : curr))}
                style={{
                  left: `${pct}%`,
                  bottom: '28%',
                  transform: `translateX(-50%) translateY(${activeLift}px) rotate(${
                    isHovered || isDragging || isActivePulled ? 0 : rot
                  }deg) scale(${isDragging || isActivePulled ? 1.05 : isHovered ? 1.03 : 1})`,
                  zIndex: isDragging ? 35 : isActivePulled ? 28 : isHovered ? 26 : 10 + (idx % 3),
                  transition: isDragging
                    ? 'none'
                    : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="pointer-events-auto absolute w-[86px] sm:w-[96px] h-[128px] origin-bottom"
              >
                <button
                  type="button"
                  data-no-drag="true"
                  onPointerDown={(e) => handleCardPointerDown(slot, isActivePulled, e)}
                  onPointerMove={(e) => handleCardPointerMove(slot, e)}
                  onPointerUp={(e) => handleCardPointerUp(slot, e)}
                  onPointerCancel={() => setDragState(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (suppressClickRef.current === slot.key) return;
                    if (isActivePulled) {
                      onTuckBackItem?.(slot.key);
                    } else if (onPullOutItem) {
                      onPullOutItem(slot.key);
                    } else {
                      slot.onClick();
                    }
                  }}
                  title={
                    isActivePulled
                      ? `Slide ${slot.title} back into pocket`
                      : `Pull ${slot.title} up from pocket`
                  }
                  className={`relative w-full h-full rounded-t-[6px] rounded-b-[2px] border p-1.5 flex flex-col text-left focus:outline-none touch-none shadow-[0_-6px_14px_rgba(10,12,28,0.28)] ${tabColor} ${
                    isDragging ? 'cursor-grabbing' : 'cursor-grab'
                  } ${isActivePulled ? 'ring-2 ring-white/90' : ''}`}
                >
                  {/* Pull-tab Top Handle Line */}
                  <div className="flex items-center justify-between gap-0.5 w-full mb-1 pb-0.5 border-b border-current/20">
                    <span className="inline-flex items-center gap-0.5 font-mono-tabular text-[6.5px] uppercase tracking-wider font-bold">
                      {kindIcon(slot.kind)}
                      <span>{slot.badge}</span>
                    </span>
                    <ChevronUp
                      className={`w-2.5 h-2.5 shrink-0 transition-transform ${
                        isActivePulled ? 'rotate-180' : isHovered || isDragging ? '-translate-y-0.5' : 'opacity-75'
                      }`}
                    />
                  </div>

                  {slot.kind === 'photo' ? (
                    <div className="flex-1 flex flex-col min-h-0">
                      <div className="w-full h-[54px] bg-[#dfe4f5] border border-[#96a6d1] overflow-hidden shrink-0 flex items-center justify-center">
                        {slot.imageSrc ? (
                          isVideoSrc(slot.imageSrc) ? (
                            <ScrapbookVideoFrame
                              src={slot.imageSrc}
                              alt={slot.title}
                              variant="thumb"
                              className={
                                globalMonochrome || slot.monochrome
                                  ? 'grayscale contrast-[1.08]'
                                  : ''
                              }
                            />
                          ) : (
                            <img
                              src={slot.imageSrc}
                              alt={slot.title}
                              referrerPolicy="no-referrer"
                              draggable={false}
                              className={`w-full h-full object-cover ${
                                globalMonochrome || slot.monochrome
                                  ? 'grayscale contrast-[1.08]'
                                  : ''
                              }`}
                            />
                          )
                        ) : (
                          <div className="flex flex-col items-center justify-center text-[#364e8a]">
                            <Camera className="w-4 h-4 opacity-75" />
                            <span className="font-mono-tabular text-[6.5px] uppercase">
                              + Photo
                            </span>
                          </div>
                        )}
                      </div>
                      <p className="font-handwriting text-[11px] font-bold leading-tight text-center mt-0.5 truncate">
                        {slot.title}
                      </p>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col min-h-0">
                      <p className="font-display font-bold text-[10.5px] leading-tight line-clamp-2">
                        {slot.title}
                      </p>
                      <p className="font-handwriting text-[10.5px] leading-tight opacity-85 line-clamp-2 mt-0.5">
                        {slot.snippet}
                      </p>
                    </div>
                  )}

                  {readyToRelease && (
                    <span className="mt-auto w-full text-center font-mono-tabular text-[6px] uppercase tracking-wider py-0.5 bg-white text-[#1e2d5c] font-bold rounded-[2px]">
                      Release ↑
                    </span>
                  )}
                </button>

                {slot.customId && isEditMode && onRemoveCustomItem && (
                  <button
                    type="button"
                    data-no-drag="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveCustomItem(slot.customId!);
                    }}
                    title="Remove from pocket"
                    aria-label={`Remove ${slot.title}`}
                    className="absolute -top-2 -right-2 z-50 w-5 h-5 rounded-full bg-[#362659] text-white border border-white flex items-center justify-center shadow-md hover:bg-[#1e2d5c] cursor-pointer"
                  >
                    <Trash2 className="w-2.5 h-2.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ========== LAYER 2: REALISTIC PURE-CSS STITCHED FRONT POCKET SLEEVE ========== */}
      <div
        className="pointer-events-none relative z-20 w-full h-[54%] rounded-b-[6px] overflow-hidden border-2 border-[#7285ba] shadow-[0_-12px_22px_rgba(10,12,30,0.38),0_14px_24px_rgba(12,14,32,0.44)]"
        style={{
          backgroundColor: '#293769',
          backgroundImage:
            'radial-gradient(circle at 22% 18%, rgba(132, 102, 204, 0.38), transparent 56%), radial-gradient(circle at 78% 82%, rgba(44, 84, 168, 0.48), transparent 58%), repeating-linear-gradient(45deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 2px, transparent 2px, transparent 7px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 2px, transparent 2px, transparent 7px)',
        }}
      >
        {/* Top Folded Lip Seam & Depth Shadow */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-5 bg-gradient-to-b from-[#0f142e]/60 via-[#1d2754]/25 to-transparent"
        />
        {/* Stitched Side Gusset Flaps */}
        <div
          aria-hidden="true"
          className="absolute inset-y-2 left-2.5 w-px border-l border-dashed border-[#c7d3f5]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-2 right-2.5 w-px border-r border-dashed border-[#c7d3f5]/40"
        />
        {/* Stitched Perimeter Hem */}
        <div
          aria-hidden="true"
          className="absolute inset-1.5 border border-dashed border-[#cfd9f7]/65 rounded-[3px]"
        />
        {/* Curved Top Center Thumb Notch Shadow */}
        <div
          aria-hidden="true"
          className="absolute -top-5 left-1/2 -translate-x-1/2 w-20 h-10 rounded-full bg-[#12172f] border-2 border-dashed border-[#c7d3f5]/60 shadow-inner"
        />
      </div>

      {/* ========== LAYER 3: INTERACTIVE WAX SEAL, LABEL, PAGING & FOOTER CONTROLS ========== */}
      <div className="absolute inset-x-0 bottom-0 h-[54%] z-30 flex flex-col items-center justify-end pb-2.5 px-3 pointer-events-none">
        {/* Embossed Indigo & Royal Plum Wax Seal */}
        <div
          aria-hidden="true"
          className="pointer-events-none mb-1 w-9 h-9 rounded-full bg-gradient-to-br from-[#6e52a8] via-[#4f367a] to-[#233c73] border-2 border-[#d4ddf7]/80 shadow-[0_6px_14px_rgba(10,12,28,0.5)] flex items-center justify-center font-display italic font-bold text-sm text-white"
        >
          16
        </div>

        {/* Stitched Pearl Paper Label Tag */}
        <div className="pointer-events-auto relative bg-[#f6f4fb] border border-[#96a4cc] px-3.5 py-0.5 shadow-[0_4px_10px_rgba(10,12,28,0.28)] -rotate-1 mb-1 max-w-[84%]">
          {isEditMode && onUpdatePocketTitle ? (
            <input
              type="text"
              data-no-drag="true"
              value={pocketTitle}
              onChange={(e) => onUpdatePocketTitle(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              aria-label="Keepsake pocket label"
              className="w-44 bg-white border border-[#96a4cc] px-1.5 py-0.5 font-display font-bold text-xs text-center text-[#1a2240] focus:outline-none"
            />
          ) : (
            <p className="font-display font-bold text-[14px] leading-tight text-[#1a2240] text-center truncate">
              {pocketTitle}
            </p>
          )}
        </div>

        <p className="font-handwriting text-[14px] leading-none text-[#e5e9fa] mb-1.5">
          Pull any tab straight up to inspect ↑
        </p>

        {/* Bottom Pocket Controls Row */}
        <div className="pointer-events-auto w-full flex items-center justify-between gap-2 pt-1.5 border-t border-dashed border-white/25">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-mono-tabular text-[8px] font-bold uppercase tracking-wider text-[#dbe2fa] tabular-nums whitespace-nowrap">
              {allSlots.length} inside{pulledCount > 0 ? ` · ${pulledCount} open` : ''}
            </span>
            {pulledCount > 0 && (
              <button
                type="button"
                data-no-drag="true"
                onClick={handleTuckAll}
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-white/95 hover:bg-white border border-[#8e9ec7] font-mono-tabular text-[7.5px] font-bold uppercase tracking-wider text-[#1e2d5c] cursor-pointer rounded-[2px] whitespace-nowrap"
              >
                <ChevronDown className="w-2.5 h-2.5" />
                Tuck All
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {totalPages > 1 && (
              <div className="inline-flex items-center gap-0.5 mr-0.5">
                <button
                  type="button"
                  data-no-drag="true"
                  disabled={safePage === 0}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShelfPage((p) => Math.max(0, p - 1));
                  }}
                  aria-label="Previous pocket cards"
                  className="w-5 h-5 flex items-center justify-center bg-[#f6f4fb] hover:bg-white disabled:opacity-35 border border-[#8e9ec7] text-[#1e2d5c] rounded-[2px] cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <span className="font-mono-tabular text-[7.5px] text-white/90 px-0.5 tabular-nums">
                  {safePage + 1}/{totalPages}
                </span>
                <button
                  type="button"
                  data-no-drag="true"
                  disabled={safePage >= totalPages - 1}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShelfPage((p) => Math.min(totalPages - 1, p + 1));
                  }}
                  aria-label="Next pocket cards"
                  className="w-5 h-5 flex items-center justify-center bg-[#f6f4fb] hover:bg-white disabled:opacity-35 border border-[#8e9ec7] text-[#1e2d5c] rounded-[2px] cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            )}

            {onAddCustomItem && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  data-no-drag="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    setNewKind('photo');
                    setIsComposerOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-[#e8eefb] hover:bg-white text-[#1e2d5c] border border-[#8da1cc] font-mono-tabular text-[8px] font-bold uppercase tracking-wider shadow-xs cursor-pointer transition-colors whitespace-nowrap rounded-[2px]"
                >
                  <Camera className="w-3 h-3" />
                  <span>+ Photo</span>
                </button>
                <button
                  type="button"
                  data-no-drag="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    setNewKind('gift');
                    setIsComposerOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-[#f6f4fb] hover:bg-white text-[#1e2d5c] border border-[#96a4cc] font-mono-tabular text-[8px] font-bold uppercase tracking-wider shadow-xs cursor-pointer transition-colors whitespace-nowrap rounded-[2px]"
                >
                  <Plus className="w-3 h-3" />
                  <span>Note / Gift</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hidden Shared Input for Direct Pocket Photo Slot Upload / Swap */}
      <input
        ref={slotPhotoInputRef}
        type="file"
        accept="image/*,video/*"
        onChange={(e) => {
          const f = e.target.files?.[0];
          const slotKey = pendingSlotPhotoKeyRef.current;
          pendingSlotPhotoKeyRef.current = null;
          if (f && slotKey && onUploadSlotPhoto) {
            onUploadSlotPhoto(slotKey, f);
          }
          e.target.value = '';
        }}
        className="hidden"
      />

      {/* ========== INLINE "+ ADD TO POCKET" COMPOSER CARD ========== */}
      {isComposerOpen && (
        <div
          data-no-drag="true"
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-x-1 -top-10 bottom-0 z-50 bg-[#faf4e8] border-2 border-[#6e5c94] shadow-2xl p-3 flex flex-col justify-between paper-fibers animate-origami-unfold"
        >
          <div className="flex items-center justify-between border-b border-dashed border-[#c7b799] pb-1.5">
            <span className="font-display font-bold text-sm text-[#292042]">
              Tuck Into Pocket
            </span>
            <button
              type="button"
              onClick={() => setIsComposerOpen(false)}
              className="p-1 text-[#54476e] hover:text-[#231b38] cursor-pointer"
              aria-label="Close pocket add form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Item Type Tabs */}
          <div className="grid grid-cols-3 gap-1 my-1.5 bg-[#ebe3d3] p-1 rounded-xs">
            <button
              type="button"
              onClick={() => setNewKind('gift')}
              className={`inline-flex items-center justify-center gap-1 py-1 font-mono-tabular text-[8.5px] uppercase cursor-pointer ${
                newKind === 'gift' ? 'bg-[#2c52a3] text-white font-bold shadow-xs' : 'text-[#423859]'
              }`}
            >
              <Gift className="w-3 h-3" />
              Gift
            </button>
            <button
              type="button"
              onClick={() => setNewKind('note')}
              className={`inline-flex items-center justify-center gap-1 py-1 font-mono-tabular text-[8.5px] uppercase cursor-pointer ${
                newKind === 'note' ? 'bg-[#5a3f94] text-[#f7f2ff] font-bold shadow-xs' : 'text-[#423859]'
              }`}
            >
              <StickyNote className="w-3 h-3" />
              Card/Note
            </button>
            <button
              type="button"
              onClick={() => setNewKind('photo')}
              className={`inline-flex items-center justify-center gap-1 py-1 font-mono-tabular text-[8.5px] uppercase cursor-pointer ${
                newKind === 'photo' ? 'bg-[#3c4f78] text-[#f5f8ff] font-bold shadow-xs' : 'text-[#423859]'
              }`}
            >
              <Camera className="w-3 h-3" />
              Photo
            </button>
          </div>

          <form onSubmit={handleSaveNewItem} className="flex-1 flex flex-col justify-between gap-1.5">
            {newKind === 'gift' && (
              <div className="flex flex-wrap gap-1">
                {GIFT_IDEAS.map((idea) => (
                  <button
                    key={idea.title}
                    type="button"
                    onClick={() => {
                      setNewTitle(idea.title);
                      setNewBody(idea.body);
                    }}
                    className="px-1.5 py-0.5 bg-[#e6ecfc] hover:bg-[#d6e0f9] border border-[#8ba2d9] font-mono-tabular text-[7.5px] text-[#1e3166] cursor-pointer"
                  >
                    + {idea.title}
                  </button>
                ))}
              </div>
            )}

            {newKind === 'photo' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => photoFileRef.current?.click()}
                  className="px-2.5 py-1.5 bg-[#e6ecf7] hover:bg-[#d5e0f5] border border-[#8da1cc] font-mono-tabular text-[8.5px] uppercase text-[#253252] cursor-pointer"
                >
                  {photoBusy ? 'Loading...' : newPhotoSrc ? 'Swap Media' : 'Choose Photo'}
                </button>
                <button
                  type="button"
                  onClick={() => setNewPhotoMonochrome((m) => !m)}
                  className={`px-2 py-1.5 border font-mono-tabular text-[8.5px] uppercase cursor-pointer ${
                    newPhotoMonochrome
                      ? 'bg-[#1c1f2e] border-[#1c1f2e] text-white font-bold'
                      : 'bg-white border-[#8da1cc] text-[#253252]'
                  }`}
                >
                  B&amp;W
                </button>
                {newPhotoSrc && (
                  isVideoSrc(newPhotoSrc, newPhotoMediaType) ? (
                    <div className="w-9 h-9 overflow-hidden border border-[#8e9ec7]">
                      <ScrapbookVideoFrame
                        src={newPhotoSrc}
                        alt="Pocket video preview"
                        variant="thumb"
                        className={newPhotoMonochrome ? 'grayscale contrast-[1.08]' : ''}
                      />
                    </div>
                  ) : (
                    <img
                      src={newPhotoSrc}
                      alt="Pocket preview"
                      referrerPolicy="no-referrer"
                      className={`w-9 h-9 object-cover border border-[#96a4cc] ${
                        newPhotoMonochrome ? 'grayscale contrast-[1.08]' : ''
                      }`}
                    />
                  )
                )}
                <input
                  ref={photoFileRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) => {
                    handlePhotoUpload(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
              </div>
            )}

            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder={
                newKind === 'gift'
                  ? 'Gift title (e.g. Boba & Bookshop Trip)...'
                  : newKind === 'photo'
                    ? 'Photo caption...'
                    : 'Card / note title...'
              }
              className="w-full bg-white border border-[#b2bdd9] px-2 py-1 font-display text-xs text-[#261f3b] focus:outline-none focus:border-[#5e4b8a]"
            />

            <textarea
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              rows={2}
              placeholder={
                newKind === 'gift'
                  ? 'What does this gift include?'
                  : 'Write your message tucked inside...'
              }
              className="w-full bg-white border border-[#b2bdd9] px-2 py-1 font-handwriting text-base leading-snug text-[#221c3b] resize-none focus:outline-none focus:border-[#4f367a]"
            />

            <button
              type="submit"
              disabled={newKind === 'photo' && !newPhotoSrc}
              className="w-full py-1.5 bg-[#233c73] hover:bg-[#4f367a] disabled:opacity-45 text-white font-mono-tabular text-[9px] uppercase tracking-wider cursor-pointer transition-colors"
            >
              Tuck Into Pocket ✓
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

/* ================= 14. FINALE PAGE 2: UNFOLDING POP-UP BIRTHDAY SURPRISE ================= */
export interface InteractivePopupSurpriseProps {
  recipientName: string;
  envelope: FinalEnvelopeData;
  coverTitle: string;
  surpriseHeadline: string;
  isEditMode?: boolean;
  onUpdateCoverTitle?: (val: string) => void;
  onUpdateHeadline?: (val: string) => void;
  onUpdateEnvelope?: (patch: Partial<FinalEnvelopeData>) => void;
  onOpenFullLetter?: () => void;
  onOpenFullCakeModal?: () => void;
}

export const InteractivePopupSurpriseCard: React.FC<InteractivePopupSurpriseProps> = ({
  recipientName,
  envelope,
  coverTitle,
  surpriseHeadline,
  isEditMode = false,
  onUpdateCoverTitle,
  onUpdateHeadline,
  onUpdateEnvelope,
  onOpenFullLetter,
  onOpenFullCakeModal,
}) => {
  const [isUnfolded, setIsUnfolded] = useState(false);
  const [messageUnfolded, setMessageUnfolded] = useState(false);
  const [blownOut, setBlownOut] = useState<boolean[]>([false, false, false, false, false]);

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';
  const allBlown = blownOut.every(Boolean);

  const toggleCandle = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setBlownOut((prev) => prev.map((b, i) => (i === idx ? !b : b)));
  };

  const resetCandles = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBlownOut([false, false, false, false, false]);
  };

  if (!isUnfolded) {
    return (
      <div
        data-interactive-item="true"
        className="relative w-full h-full flex items-center justify-center p-2 select-none"
      >
        <div className="relative w-full max-w-[320px] h-[368px]">
          {/* Visible Folded White Interior Card Edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 -right-2 bottom-1 left-3 bg-[#ffffff] border border-[#cfc6e8] rounded-r-[4px] shadow-md"
          />

          <button
            type="button"
            data-no-drag="true"
            onClick={(e) => {
              e.stopPropagation();
              const target = e.target as HTMLElement;
              if (target.closest('input')) return;
              setIsUnfolded(true);
            }}
            title="Click to open this Sweet 16 pop-up cake card"
            className="group relative w-full h-full bg-gradient-to-br from-[#6d52a8] via-[#59439e] to-[#2c52a3] border-2 border-[#46337d] rounded-r-[5px] shadow-[0_22px_38px_rgba(12,8,28,0.45)] p-5 pl-7 flex flex-col justify-between items-center text-center cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_46px_rgba(12,8,28,0.55)] focus:outline-none overflow-hidden"
          >
            {/* Card Spine Fold Along Left Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-[#281b4d]/55 via-white/10 to-transparent border-r border-white/20"
            />

            <span className="relative z-10 font-mono-tabular text-[8px] font-bold uppercase tracking-[0.2em] text-[#e8e2ff]">
              Pop-Up Birthday Card
            </span>

            {/* Layered Hand-Cut Star Sticker (Matching Reference Card) */}
            <div className="relative z-10 flex items-center justify-center w-36 h-36 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <span
                aria-hidden="true"
                className="absolute w-32 h-32 bg-white shadow-[0_6px_14px_rgba(16,12,38,0.28)]"
                style={{
                  clipPath: 'polygon(50% 0%, 63% 35%, 100% 38%, 72% 62%, 81% 98%, 50% 78%, 19% 98%, 28% 62%, 0% 38%, 37% 35%)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute w-24 h-24 bg-[#d9c8f7]"
                style={{
                  clipPath: 'polygon(50% 0%, 63% 35%, 100% 38%, 72% 62%, 81% 98%, 50% 78%, 19% 98%, 28% 62%, 0% 38%, 37% 35%)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute w-16 h-16 bg-[#f59c42]"
                style={{
                  clipPath: 'polygon(50% 0%, 63% 35%, 100% 38%, 72% 62%, 81% 98%, 50% 78%, 19% 98%, 28% 62%, 0% 38%, 37% 35%)',
                }}
              />
            </div>

            <div className="relative z-10 w-full space-y-1.5">
              <div className="bg-white/95 border border-[#8e74c2] px-3.5 py-2 shadow-md -rotate-1">
                {isEditMode && onUpdateCoverTitle ? (
                  <input
                    type="text"
                    value={coverTitle}
                    onChange={(e) => onUpdateCoverTitle(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full bg-white text-center font-display font-bold text-base text-[#28203d] focus:outline-none"
                  />
                ) : (
                  <p className="font-display font-bold text-base leading-tight text-[#28203d]">
                    {coverTitle}
                  </p>
                )}
              </div>
              <p className="font-handwriting text-lg text-[#f0ebff]">
                Tap to open &amp; pop up cake →
              </p>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-interactive-item="true"
      onClick={(e) => e.stopPropagation()}
      className="relative w-full h-full bg-[#6d52a8] border-2 border-[#4e3682] rounded-[5px] p-2.5 shadow-[0_22px_42px_rgba(12,8,26,0.48)] animate-card-unfold-3d select-none flex flex-col justify-between"
    >
      {/* Folded White Greeting Card Interior With Center Spine Crease */}
      <div className="relative w-full flex-1 flex flex-col justify-between bg-[#fffefe] border border-[#e3dbf5] p-2.5 overflow-hidden">
        {/* Vertical Center Fold Spine Crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 bg-gradient-to-r from-transparent via-[#362659]/12 to-transparent z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-[#b8a7db]/70 z-0"
        />

        {/* Top Controls Row */}
        <div className="relative z-20 flex items-center justify-between gap-2 pb-1">
          <span className="font-mono-tabular text-[7.5px] uppercase tracking-[0.16em] text-[#5c468f]">
            Sweet 16 · Pop-Up Card
          </span>
          <div className="flex items-center gap-1">
            {onOpenFullCakeModal && (
              <button
                type="button"
                data-no-drag="true"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenFullCakeModal();
                }}
                className="px-2 py-0.5 bg-[#ebe5f9] hover:bg-[#ded3f5] border border-[#8e74c2] font-mono-tabular text-[7px] uppercase tracking-wider text-[#362461] cursor-pointer rounded-[2px]"
              >
                Full View →
              </button>
            )}
            <button
              type="button"
              data-no-drag="true"
              onClick={(e) => {
                e.stopPropagation();
                setIsUnfolded(false);
              }}
              className="px-2 py-0.5 bg-[#eef1fa] hover:bg-[#e1e6f5] border border-[#96a6d1] font-mono-tabular text-[7px] uppercase tracking-wider text-[#223466] cursor-pointer rounded-[2px]"
            >
              Close
            </button>
          </div>
        </div>

        {/* Folded 3D Corner-Crease Pop-Up Birthday Cake Scene */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
          {/* Hand-Lettered HAPPY BIRTHDAY! & Layered Star Doodles */}
          {isEditMode && onUpdateHeadline ? (
            <input
              type="text"
              value={surpriseHeadline}
              onChange={(e) => onUpdateHeadline(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="w-60 bg-white border border-[#bda7e0] px-2 py-0.5 text-center font-handwriting font-bold text-lg text-[#4f367a] focus:outline-none mb-1"
            />
          ) : (
            <div className="self-start pl-2 -rotate-6 mb-1">
              <p className="font-handwriting font-bold text-2xl leading-[0.88] text-[#2b52a3] tracking-wide">
                {surpriseHeadline || 'HAPPY BIRTHDAY!'}
              </p>
            </div>
          )}

          {/* Layered Star Doodles */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 text-xl text-[#8f72cc] drop-shadow-[0_0_0_2px_white] rotate-12"
          >
            ★
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-14 left-3 text-base text-[#f59c42] -rotate-12"
          >
            ★
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 right-3 text-lg text-[#5a82d6] rotate-6"
          >
            ★
          </span>

          {/* Corner-Folded 3-Tier Paper Cake */}
          <div className="relative flex flex-col items-center justify-end w-[228px] mt-1">
            {/* 5 Interactive Candles Centered Along Spine */}
            <div className="relative z-30 flex items-end justify-center gap-2.5 -mb-0.5">
              {[0, 1, 2, 3, 4].map((idx) => {
                const lit = !blownOut[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    data-no-drag="true"
                    onClick={(e) => toggleCandle(idx, e)}
                    title={lit ? 'Tap candle to blow out!' : 'Tap to relight candle'}
                    className="flex flex-col items-center cursor-pointer hover:scale-115 transition-transform focus:outline-none"
                  >
                    {lit ? (
                      <span className="w-2.5 h-3.5 rounded-full bg-gradient-to-t from-[#f0702b] via-[#ffd44d] to-[#fff9c7] shadow-[0_0_8px_rgba(255,196,64,0.95)] animate-candle-flame mb-0.5" />
                    ) : (
                      <span className="w-1.5 h-2 rounded-full bg-[#b8b0c4]/60 blur-[1px] mb-1" />
                    )}
                    <span
                      className={`w-1.5 h-5 rounded-t-[2px] border border-[#3d2c66]/60 ${
                        idx % 2 === 0 ? 'bg-[#a48fd4]' : 'bg-[#6c94e0]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Tier 3 (Top) */}
            <div
              className="relative z-20 flex items-stretch justify-center animate-fold-pop-tier"
              style={{ animationDelay: '0.18s' }}
            >
              <div className="relative w-[46px] h-[28px] bg-[#ded2f7] border border-[#6e52a6] -skew-y-[9deg] origin-right overflow-hidden">
                <div className="cake-scallop-drip-purple h-2.5 w-full" />
                <div className="flex justify-around mt-1 px-1">
                  <span className="w-1 h-1 rounded-full bg-[#4f367a]" />
                  <span className="w-1 h-1 rounded-full bg-[#f59c42]" />
                </div>
              </div>
              <div className="relative w-[46px] h-[28px] bg-[#a88ee0] border border-[#563a8c] skew-y-[9deg] origin-left overflow-hidden">
                <div className="cake-scallop-drip-purple h-2.5 w-full opacity-95" />
                <div className="flex justify-around mt-1 px-1">
                  <span className="w-1 h-1 rounded-full bg-white" />
                  <span className="w-1 h-1 rounded-full bg-[#2c52a3]" />
                </div>
              </div>
            </div>

            {/* Tier 2 (Middle) */}
            <div
              className="relative z-15 flex items-stretch justify-center -mt-0.5 animate-fold-pop-tier"
              style={{ animationDelay: '0.09s' }}
            >
              <div className="relative w-[68px] h-[34px] bg-[#dce6fc] border border-[#3e64b8] -skew-y-[8deg] origin-right overflow-hidden">
                <div className="cake-scallop-drip-blue h-3 w-full" />
                <div className="flex justify-around mt-1 px-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#6d52a8]" />
                  <span className="w-1 h-1 rounded-full bg-[#f59c42]" />
                  <span className="w-1 h-1 rounded-full bg-[#2c52a3]" />
                </div>
              </div>
              <div className="relative w-[68px] h-[34px] bg-[#789ce3] border border-[#2a4a94] skew-y-[8deg] origin-left overflow-hidden">
                <div className="cake-scallop-drip-blue h-3 w-full opacity-95" />
                <div className="flex justify-around mt-1 px-1.5">
                  <span className="w-1 h-1 rounded-full bg-white" />
                  <span className="w-1 h-1 rounded-full bg-[#f59c42]" />
                  <span className="w-1 h-1 rounded-full bg-[#5a3f94]" />
                </div>
              </div>
            </div>

            {/* Tier 1 (Bottom) */}
            <div className="relative z-10 flex items-stretch justify-center -mt-0.5 animate-fold-pop-tier shadow-[0_12px_18px_rgba(32,20,66,0.22)]">
              <div className="relative w-[92px] h-[40px] bg-[#efe9fc] border border-[#6e52a6] -skew-y-[7deg] origin-right overflow-hidden">
                <div className="cake-scallop-drip-purple h-3.5 w-full" />
                <div className="flex justify-around mt-1.5 px-2">
                  <span className="w-1.5 h-1 rounded-full bg-[#2c52a3]" />
                  <span className="w-1.5 h-1 rounded-full bg-[#f59c42]" />
                  <span className="w-1.5 h-1 rounded-full bg-[#7259a6]" />
                  <span className="w-1.5 h-1 rounded-full bg-[#2c52a3]" />
                </div>
              </div>
              <div className="relative w-[92px] h-[40px] bg-[#bfa9ed] border border-[#533987] skew-y-[7deg] origin-left overflow-hidden">
                <div className="cake-scallop-drip-purple h-3.5 w-full opacity-95" />
                <div className="flex justify-around mt-1.5 px-2">
                  <span className="w-1.5 h-1 rounded-full bg-white" />
                  <span className="w-1.5 h-1 rounded-full bg-[#2c52a3]" />
                  <span className="w-1.5 h-1 rounded-full bg-[#f59c42]" />
                  <span className="w-1.5 h-1 rounded-full bg-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <span className="font-handwriting text-base text-[#4d3d73]">
              {allBlown ? 'Wish made & sealed! ✦' : 'Tap candles to blow out!'}
            </span>
            {blownOut.some(Boolean) && (
              <button
                type="button"
                data-no-drag="true"
                onClick={resetCandles}
                className="px-1.5 py-0.5 bg-[#ebe3f5] border border-[#9a86c2] font-mono-tabular text-[7px] uppercase text-[#372859] cursor-pointer rounded-[2px]"
              >
                Relight
              </button>
            )}
          </div>
        </div>

        {/* Real 3D Hinged Hidden Birthday Message Flap Inside Card */}
        <div className="relative z-20 mt-1.5 [perspective:700px]">
          {!messageUnfolded ? (
            <button
              type="button"
              data-no-drag="true"
              onClick={(e) => {
                e.stopPropagation();
                setMessageUnfolded(true);
              }}
              className="group relative w-full bg-[#eee7f9] hover:bg-[#e3d8f5] border border-[#8e76bf] p-2 text-center shadow-sm cursor-pointer transition-all rounded-[3px] focus:outline-none"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-3 bg-[#dacff2] border-b border-[#8e76bf]/45 transition-transform duration-300 origin-top group-hover:-scale-y-50"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              />
              <span className="inline-flex items-center gap-1.5 mt-1 font-mono-tabular text-[8px] uppercase tracking-[0.16em] text-[#45356b]">
                <span>Hidden Note Inside Card</span>
                <span>·</span>
                <span className="font-bold underline">Lift Flap ↑</span>
              </span>
            </button>
          ) : (
            <div className="relative bg-[#faf8ff] border border-[#9682c2] p-2.5 shadow-md rounded-[3px] animate-origami-unfold">
              <div className="flex items-center justify-between gap-2 mb-1">
                {isEditMode && onUpdateEnvelope ? (
                  <input
                    type="text"
                    data-no-drag="true"
                    value={envelope.letterHeading}
                    onChange={(e) => onUpdateEnvelope({ letterHeading: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    onPointerDown={(e) => e.stopPropagation()}
                    className="w-40 bg-white border border-[#c2b3de] px-1.5 py-0.5 font-mono-tabular text-[8px] uppercase tracking-[0.12em] text-[#5c4d7a] focus:outline-none"
                  />
                ) : (
                  <span className="font-mono-tabular text-[7.5px] uppercase tracking-[0.16em] text-[#5c4d7a] truncate">
                    {envelope.letterHeading}
                  </span>
                )}
                <div className="flex items-center gap-1.5 shrink-0">
                  {onOpenFullLetter && (
                    <button
                      type="button"
                      data-no-drag="true"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenFullLetter();
                      }}
                      className="px-1.5 py-0.5 bg-[#233c73] text-white font-mono-tabular text-[7px] uppercase tracking-wider cursor-pointer rounded-[2px]"
                    >
                      Full Letter →
                    </button>
                  )}
                  <button
                    type="button"
                    data-no-drag="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMessageUnfolded(false);
                    }}
                    className="px-1.5 py-0.5 bg-[#ede8f6] border border-[#9f8cc4] font-mono-tabular text-[7px] uppercase text-[#3f2e66] cursor-pointer rounded-[2px]"
                  >
                    Fold Shut
                  </button>
                </div>
              </div>

              {isEditMode && onUpdateEnvelope ? (
                <div className="space-y-1">
                  <textarea
                    data-no-drag="true"
                    value={envelope.letterBody}
                    onChange={(e) => onUpdateEnvelope({ letterBody: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    onPointerDown={(e) => e.stopPropagation()}
                    rows={3}
                    className="w-full bg-white border border-[#c2b3de] p-1 font-handwriting text-sm leading-snug text-[#272038] resize-none focus:outline-none"
                  />
                  <input
                    type="text"
                    data-no-drag="true"
                    value={envelope.signOff}
                    onChange={(e) => onUpdateEnvelope({ signOff: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    onPointerDown={(e) => e.stopPropagation()}
                    className="w-full bg-white border border-[#c2b3de] px-1.5 py-0.5 font-handwriting text-xs text-right text-[#52436e] focus:outline-none"
                  />
                </div>
              ) : (
                <>
                  <p className="font-handwriting text-[15px] leading-[1.32] text-[#272038] max-h-[76px] overflow-y-auto pr-1">
                    {envelope.letterBody}
                  </p>
                  <p className="font-handwriting text-xs text-right text-[#52436e] mt-1">
                    — {envelope.signOff.replace(/\n/g, ' · ')}
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ================= 15. PAGE 8: STITCHED BLUE-JEAN POCKET WITH PHOTO STRIP ================= */
export interface JeanPocketPhotoStripProps {
  frames: FilmFrame[];
  stripTitle: string;
  pocketTag: string;
  isEditMode?: boolean;
  globalMonochrome?: boolean;
  onUpdateStripTitle?: (val: string) => void;
  onUpdatePocketTag?: (val: string) => void;
  onUploadFrame?: (frameId: string, file: File) => void;
  onOpenLightbox?: (frameId: string) => void;
  onUpdateFrameFit?: (frameId: string, photoFit: MediaFitConfig) => void;
  onToggleFrameMonochrome?: (frameId: string) => void;
}

export const JeanPocketPhotoStrip: React.FC<JeanPocketPhotoStripProps> = ({
  frames,
  stripTitle,
  pocketTag,
  isEditMode = false,
  globalMonochrome = false,
  onUpdateStripTitle,
  onUpdatePocketTag,
  onUploadFrame,
  onOpenLightbox,
  onUpdateFrameFit,
  onToggleFrameMonochrome,
}) => {
  const [stripPulled, setStripPulled] = useState(false);
  const [dragFrameId, setDragFrameId] = useState<string | null>(null);
  const [activePanId, setActivePanId] = useState<string | null>(null);
  const [livePanFit, setLivePanFit] = useState<Record<string, MediaFitConfig>>({});
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const frameRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const imgRefs = useRef<Record<string, HTMLImageElement | null>>({});
  const latestPanFitRef = useRef<Record<string, MediaFitConfig>>({});
  const didPanRef = useRef<boolean>(false);
  const panStateRef = useRef<{
    frameId: string;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startOffsetX: number;
    startOffsetY: number;
    zoom: number;
    fitMode: 'cover' | 'contain' | 'smart';
    scaleX: number;
    scaleY: number;
    frameW: number;
    frameH: number;
    natW: number;
    natH: number;
  } | null>(null);

  const clamp = (val: number, min: number, max: number) =>
    Math.max(min, Math.min(max, val));

  const getEffectiveFit = (frame: FilmFrame): MediaFitConfig => {
    const base = frame.photoFit || {};
    const live = livePanFit[frame.id];
    const src = live || base;
    return {
      fitMode: src.fitMode || 'cover',
      zoom: clamp(src.zoom ?? 1, 1, 2.5),
      offsetX: src.offsetX ?? 0,
      offsetY: src.offsetY ?? 0,
    };
  };

  const handleFramePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    frame: FilmFrame
  ) => {
    if (!isEditMode || !onUpdateFrameFit) return;
    if (!frame.imageSrc || isVideoSrc(frame.imageSrc, frame.mediaType)) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    e.stopPropagation();
    const frameEl = frameRefs.current[frame.id] || e.currentTarget;
    const imgEl = imgRefs.current[frame.id];
    const rect = frameEl.getBoundingClientRect();
    const frameW = frameEl.offsetWidth || rect.width || 196;
    const frameH = frameEl.offsetHeight || rect.height || 56;
    const scaleX = rect.width / frameW || 1;
    const scaleY = rect.height / frameH || 1;
    const natW = imgEl?.naturalWidth || frameW;
    const natH = imgEl?.naturalHeight || frameH;
    const fit = getEffectiveFit(frame);

    didPanRef.current = false;
    panStateRef.current = {
      frameId: frame.id,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startOffsetX: fit.offsetX ?? 0,
      startOffsetY: fit.offsetY ?? 0,
      zoom: fit.zoom ?? 1,
      fitMode: fit.fitMode || 'cover',
      scaleX,
      scaleY,
      frameW,
      frameH,
      natW,
      natH,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
    setActivePanId(frame.id);
  };

  const handleFramePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = panStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const rawDx = e.clientX - state.startClientX;
    const rawDy = e.clientY - state.startClientY;
    if (Math.abs(rawDx) > 3 || Math.abs(rawDy) > 3) {
      didPanRef.current = true;
    }
    if (!didPanRef.current) return;

    e.stopPropagation();
    const dx = rawDx / state.scaleX;
    const dy = rawDy / state.scaleY;

    let nextOffsetX = state.startOffsetX;
    let nextOffsetY = state.startOffsetY;

    const isContain = state.fitMode === 'contain' || state.fitMode === 'smart';
    if (isContain) {
      nextOffsetX = clamp(
        state.startOffsetX + (dx / Math.max(state.frameW, 1)) * 100,
        -45,
        45
      );
      nextOffsetY = clamp(
        state.startOffsetY + (dy / Math.max(state.frameH, 1)) * 100,
        -45,
        45
      );
    } else {
      const coverScale = Math.max(
        state.frameW / Math.max(state.natW, 1),
        state.frameH / Math.max(state.natH, 1)
      );
      const dispW = state.natW * coverScale * state.zoom;
      const dispH = state.natH * coverScale * state.zoom;
      const overflowX = dispW - state.frameW;
      const overflowY = dispH - state.frameH;

      const startPosX = clamp(50 - state.startOffsetX, 0, 100);
      const startPosY = clamp(50 - state.startOffsetY, 0, 100);

      if (overflowX > 1) {
        const nextPosX = clamp(startPosX - (dx / overflowX) * 100, 0, 100);
        nextOffsetX = Math.round((50 - nextPosX) * 10) / 10;
      }
      if (overflowY > 1) {
        const nextPosY = clamp(startPosY - (dy / overflowY) * 100, 0, 100);
        nextOffsetY = Math.round((50 - nextPosY) * 10) / 10;
      }
    }

    const nextFit: MediaFitConfig = {
      fitMode: state.fitMode,
      zoom: state.zoom,
      offsetX: Math.round(nextOffsetX * 10) / 10,
      offsetY: Math.round(nextOffsetY * 10) / 10,
    };
    latestPanFitRef.current[state.frameId] = nextFit;
    setLivePanFit((prev) => ({
      ...prev,
      [state.frameId]: nextFit,
    }));
  };

  const finishFramePan = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = panStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const committed = latestPanFitRef.current[state.frameId];
    delete latestPanFitRef.current[state.frameId];
    panStateRef.current = null;
    setActivePanId(null);

    if (didPanRef.current && committed && onUpdateFrameFit) {
      onUpdateFrameFit(state.frameId, committed);
      window.setTimeout(() => {
        didPanRef.current = false;
      }, 60);
    } else {
      didPanRef.current = false;
    }

    setLivePanFit((prev) => {
      if (!(state.frameId in prev)) return prev;
      const next = { ...prev };
      delete next[state.frameId];
      return next;
    });
  };

  const adjustFrameZoom = (frame: FilmFrame, delta: number) => {
    if (!onUpdateFrameFit) return;
    const fit = getEffectiveFit(frame);
    const nextZoom = Math.round(clamp((fit.zoom ?? 1) + delta, 1, 2.5) * 100) / 100;
    onUpdateFrameFit(frame.id, {
      ...fit,
      zoom: nextZoom,
    });
  };

  const resetFrameFit = (frame: FilmFrame) => {
    if (!onUpdateFrameFit) return;
    const fit = getEffectiveFit(frame);
    onUpdateFrameFit(frame.id, {
      fitMode: fit.fitMode || 'cover',
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
    });
  };

  const stripStayRaised = stripPulled || Boolean(activePanId);

  return (
    <div
      data-interactive-item="true"
      onClick={(e) => e.stopPropagation()}
      className="relative w-full h-full select-none flex flex-col justify-center items-center pb-6"
    >
      {/* Enlarged Pullable 4-Frame Photo Booth Strip — Comfortably Centered Inside the Pocket Sleeve */}
      <div
        className={`relative z-10 mx-auto w-[216px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          stripStayRaised
            ? '-translate-y-3 rotate-[-1deg] scale-[1.03] z-30'
            : 'translate-y-[118px] rotate-[-1.5deg] hover:translate-y-[84px]'
        }`}
      >
        <div className="relative bg-[#f7f6fb] border-2 border-[#c2cae0] p-2 pb-2.5 shadow-[0_14px_28px_rgba(12,18,40,0.42)] paper-fibers">
          {/* Top Pull-Tab & Strip Header */}
          <div className="flex items-center justify-between gap-1 mb-1.5 border-b border-dashed border-[#a6b2d4] pb-1">
            <span className="font-mono-tabular text-[7.5px] uppercase tracking-[0.16em] text-[#233c73] font-bold">
              Photo Booth · Dec 28
            </span>
            <button
              type="button"
              data-no-drag="true"
              onClick={(e) => {
                e.stopPropagation();
                setStripPulled((p) => !p);
              }}
              className="px-1.5 py-0.5 bg-[#1e2d5c] hover:bg-[#4f367a] text-white font-mono-tabular text-[6.5px] uppercase tracking-wider cursor-pointer transition-colors"
            >
              {stripPulled ? 'Tuck In ↓' : 'Pull Strip ↑'}
            </button>
          </div>

          {/* 4 Stacked Photo Booth Frames */}
          <div className="flex flex-col gap-1.5">
            {frames.map((frame, idx) => {
              const hasImg = Boolean(frame.imageSrc);
              const isVid = hasImg && isVideoSrc(frame.imageSrc, frame.mediaType);
              const effFit = getEffectiveFit(frame);
              const fitMode = effFit.fitMode || 'cover';
              const isContain = fitMode === 'contain' || fitMode === 'smart';
              const zoom = effFit.zoom ?? 1;
              const offsetX = effFit.offsetX ?? 0;
              const offsetY = effFit.offsetY ?? 0;
              const posX = clamp(50 - offsetX, 0, 100);
              const posY = clamp(50 - offsetY, 0, 100);
              const isRepositioned = offsetX !== 0 || offsetY !== 0 || zoom !== 1;
              const isPanning = activePanId === frame.id;
              const isMono = Boolean(globalMonochrome || frame.monochrome);
              const isDragTarget = dragFrameId === frame.id;

              return (
                <div
                  key={frame.id}
                  onDragOver={(e) => {
                    if (!isEditMode || !onUploadFrame) return;
                    e.preventDefault();
                    e.stopPropagation();
                    if (dragFrameId !== frame.id) setDragFrameId(frame.id);
                  }}
                  onDragLeave={(e) => {
                    if (!isEditMode) return;
                    e.stopPropagation();
                    if (dragFrameId === frame.id) setDragFrameId(null);
                  }}
                  onDrop={(e) => {
                    setDragFrameId(null);
                    if (!isEditMode || !onUploadFrame) return;
                    e.preventDefault();
                    e.stopPropagation();
                    const file = e.dataTransfer.files?.[0];
                    if (file && isMediaFile(file)) {
                      onUploadFrame(frame.id, file);
                    }
                  }}
                  className={`relative group ${isDragTarget ? 'ring-2 ring-[#4f367a]' : ''}`}
                >
                  <button
                    ref={(el) => {
                      frameRefs.current[frame.id] = el;
                    }}
                    type="button"
                    data-no-drag="true"
                    onPointerDown={(e) => handleFramePointerDown(e, frame)}
                    onPointerMove={handleFramePointerMove}
                    onPointerUp={finishFramePan}
                    onPointerCancel={finishFramePan}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (didPanRef.current) return;
                      if (isEditMode && onUploadFrame) {
                        inputRefs.current[frame.id]?.click();
                      } else if (hasImg) {
                        onOpenLightbox?.(frame.id);
                      }
                    }}
                    title={
                      isEditMode
                        ? hasImg && !isVid
                          ? 'Drag inside frame to position · Click to swap'
                          : `Upload photo for strip frame #${idx + 1}`
                        : hasImg
                          ? `Open strip frame #${idx + 1}`
                          : frame.label || `Frame #${idx + 1}`
                    }
                    className={`relative w-full h-[56px] overflow-hidden bg-[#dfe5f5] border flex items-center justify-center focus:outline-none ${
                      isEditMode && hasImg && !isVid ? 'touch-none' : ''
                    } ${
                      isPanning
                        ? 'cursor-grabbing border-[#4f367a] ring-2 ring-[#4f367a]/55'
                        : isEditMode && hasImg && !isVid
                          ? 'cursor-grab border-[#9eb0d9]'
                          : hasImg || isEditMode
                            ? 'cursor-pointer border-[#9eb0d9]'
                            : 'cursor-default border-[#9eb0d9]'
                    }`}
                  >
                    {hasImg ? (
                      isVid ? (
                        <ScrapbookVideoFrame
                          src={frame.imageSrc}
                          alt={frame.label || `Video strip frame ${idx + 1}`}
                          variant="thumb"
                          className={isMono ? 'grayscale contrast-[1.08]' : ''}
                        />
                      ) : (
                        <>
                          {isContain && (
                            <img
                              src={frame.imageSrc}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              draggable={false}
                              className={`absolute inset-0 w-full h-full object-cover scale-110 blur-sm opacity-45 select-none pointer-events-none ${
                                isMono ? 'grayscale' : ''
                              }`}
                            />
                          )}
                          <img
                            ref={(el) => {
                              imgRefs.current[frame.id] = el;
                            }}
                            src={frame.imageSrc}
                            alt={frame.label || `Photo strip frame ${idx + 1}`}
                            referrerPolicy="no-referrer"
                            draggable={false}
                            style={
                              isContain
                                ? {
                                    transform: `translate(${offsetX}%, ${offsetY}%) scale(${zoom})`,
                                  }
                                : {
                                    objectPosition: `${posX}% ${posY}%`,
                                    transform: zoom !== 1 ? `scale(${zoom})` : undefined,
                                    transformOrigin: `${posX}% ${posY}%`,
                                  }
                            }
                            className={`relative z-[1] w-full h-full select-none pointer-events-none ${
                              isMono ? 'grayscale contrast-[1.08]' : ''
                            } ${isContain ? 'object-contain' : 'object-cover'}`}
                          />
                          {/* Subtle top-left drag hint badge */}
                          {isEditMode && onUpdateFrameFit && (
                            <span
                              className={`pointer-events-none absolute top-1 left-1 z-10 inline-flex items-center gap-0.5 px-1 py-0.5 bg-[#141838]/78 text-white font-mono-tabular text-[5.5px] uppercase tracking-wider rounded-xs transition-opacity ${
                                isPanning ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                              }`}
                            >
                              <Move className="w-2 h-2" />
                              {isPanning ? 'Moving' : 'Drag'}
                            </span>
                          )}
                        </>
                      )
                    ) : isEditMode ? (
                      <div className="flex flex-col items-center justify-center gap-0.5 text-[#2b4d91]">
                        <Camera className="w-4 h-4 opacity-75" />
                        <span className="font-mono-tabular text-[7.5px] uppercase">
                          + Photo / Drop
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono-tabular text-[7.5px] uppercase text-[#566899]">
                        {frame.label || `Frame ${idx + 1}`}
                      </span>
                    )}
                  </button>

                  {/* Zoom / Reset / B&W / Fit / Swap Mini Controls */}
                  {isEditMode && (
                  <div
                    className={`${
                      isPanning ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    } absolute bottom-1 right-1 z-10 flex items-center gap-0.5 transition-opacity`}
                  >
                    {hasImg && !isVid && onUpdateFrameFit && (
                      <>
                        <button
                          type="button"
                          data-no-drag="true"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            adjustFrameZoom(frame, -0.2);
                          }}
                          title="Zoom out"
                          className="p-0.5 bg-[#141838]/88 hover:bg-[#4f367a] text-white rounded-xs cursor-pointer"
                        >
                          <ZoomOut className="w-2.5 h-2.5" />
                        </button>
                        <button
                          type="button"
                          data-no-drag="true"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            adjustFrameZoom(frame, 0.2);
                          }}
                          title="Zoom in"
                          className="p-0.5 bg-[#141838]/88 hover:bg-[#4f367a] text-white rounded-xs cursor-pointer"
                        >
                          <ZoomIn className="w-2.5 h-2.5" />
                        </button>
                        {isRepositioned && (
                          <button
                            type="button"
                            data-no-drag="true"
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              resetFrameFit(frame);
                            }}
                            title="Reset position & zoom"
                            className="p-0.5 bg-[#141838]/88 hover:bg-[#4f367a] text-white rounded-xs cursor-pointer"
                          >
                            <RotateCcw className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </>
                    )}
                    {hasImg && onToggleFrameMonochrome && (
                      <button
                        type="button"
                        data-no-drag="true"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFrameMonochrome(frame.id);
                        }}
                        title="Toggle monochrome B&W look"
                        className={`px-1 py-0.5 font-mono-tabular text-[6px] font-bold uppercase rounded-xs cursor-pointer ${
                          isMono
                            ? 'bg-white text-[#141728]'
                            : 'bg-[#1c2036]/90 text-white'
                        }`}
                      >
                        B&amp;W
                      </button>
                    )}
                    {hasImg && onUpdateFrameFit && !isVid && (
                      <button
                        type="button"
                        data-no-drag="true"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpdateFrameFit(frame.id, {
                            zoom: 1,
                            offsetX: 0,
                            offsetY: 0,
                            fitMode: isContain ? 'cover' : 'contain',
                          });
                        }}
                        title={isContain ? 'Switch to Full Fill Crop' : 'Fit Entire Photo'}
                        className="px-1 py-0.5 bg-[#233c73]/90 text-white font-mono-tabular text-[6px] uppercase rounded-xs cursor-pointer"
                      >
                        {isContain ? 'Full' : 'Fit'}
                      </button>
                    )}
                    {hasImg && onUploadFrame && (
                      <button
                        type="button"
                        data-no-drag="true"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          inputRefs.current[frame.id]?.click();
                        }}
                        title="Swap this photo"
                        className="px-1 py-0.5 bg-[#192342]/88 text-white font-mono-tabular text-[6px] uppercase rounded-xs cursor-pointer"
                      >
                        Swap
                      </button>
                    )}
                  </div>
                  )}

                  <input
                    ref={(el) => {
                      inputRefs.current[frame.id] = el;
                    }}
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f && onUploadFrame) onUploadFrame(frame.id, f);
                      e.target.value = '';
                    }}
                    className="hidden"
                  />
                </div>
              );
            })}
          </div>

          {/* Strip Footer Caption */}
          <div className="mt-1.5 text-center">
            {isEditMode && onUpdateStripTitle ? (
              <input
                type="text"
                data-no-drag="true"
                value={stripTitle}
                onChange={(e) => onUpdateStripTitle(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                className="w-full bg-white border border-[#b4bed9] px-1 text-center font-handwriting text-sm font-bold text-[#1e2d5c] focus:outline-none"
              />
            ) : (
              <p className="font-handwriting text-sm font-bold leading-none text-[#1e2d5c]">
                {stripTitle}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Cohesive Handmade Stitched Purple & Royal Blue Cardstock Photo-Booth Sleeve */}
      <div className="relative z-20 mx-auto w-[96%] max-w-[426px] h-[248px] -mt-4 drop-shadow-[0_16px_26px_rgba(18,20,48,0.42)]">
        {/* Main Stitched Cardstock Sleeve */}
        <div
          className="relative w-full h-full overflow-hidden rounded-b-[18px] rounded-t-[4px] border-2 border-[#4f367a]/80"
          style={{
            backgroundColor: '#2d3b75',
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(130, 102, 196, 0.42), transparent 55%), radial-gradient(circle at 82% 75%, rgba(44, 82, 163, 0.55), transparent 55%), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 8px)',
          }}
        >
          {/* Subtle Inner Pocket Shadow Lip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-7 bg-gradient-to-b from-[#141838]/55 via-[#1f2957]/25 to-transparent"
          />
          {/* Curved Thumb-Notch Cutout Along Top Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 rounded-full bg-[#eae4f4] border-2 border-[#4f367a]/65 shadow-inner"
          />
          {/* Inner Lavender & Cream Paper Lining Peek */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-3 bottom-3 rounded-b-[13px] border-2 border-dashed border-[#dfd6f5]/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 top-5 bottom-5 rounded-b-[10px] border border-dashed border-[#b4c8f5]/45"
          />
          {/* Translucent Patterned Washi Tape Accent on Bottom-Left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 -left-4 w-24 h-5 paper-gingham-lavender border-y border-[#5e4791]/45 tape-crinkle rotate-12 opacity-90"
          />
          {/* Subtle Diagonal Blue Gingham Strip on Top-Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 -right-5 w-24 h-5 paper-gingham-blue border-y border-[#36508c]/45 tape-crinkle rotate-24 opacity-90"
          />
        </div>

        {/* Royal-Purple Woven "16" Tab Stitched Into Right Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 -right-2 w-7 h-7 rounded-[2px] bg-[#5a3f94] border border-[#e3d9fa] shadow-md flex items-center justify-center rotate-3 z-30"
        >
          <span className="font-mono-tabular text-[8px] font-bold tracking-wider text-white">
            16
          </span>
        </div>

        {/* Interactive Pull Tab & Handwritten Sleeve Label */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-between pt-10 pb-8 px-8">
          <button
            type="button"
            data-no-drag="true"
            onClick={(e) => {
              e.stopPropagation();
              setStripPulled((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#f7f4ff]/95 hover:bg-white border border-[#5d4294] font-mono-tabular text-[9px] font-bold uppercase tracking-[0.14em] text-[#281e47] shadow-md cursor-pointer transition-colors"
          >
            {stripPulled ? (
              <>
                <ChevronDown className="w-3.5 h-3.5 text-[#5d4294]" />
                <span>Tuck Photo Strip Back</span>
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5 text-[#5d4294]" />
                <span>Pull Photo Strip Up</span>
              </>
            )}
          </button>

          {/* Cream Parchment Stitched Label Card */}
          <div className="relative bg-[#fbf8f1] border border-[#8e7fb5] px-5 py-2 shadow-lg -rotate-1">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-2.5 bg-[#d9d0ec]/85 border-y border-[#7f6ba8]/40 tape-crinkle"
            />
            {isEditMode && onUpdatePocketTag ? (
              <input
                type="text"
                value={pocketTag}
                onChange={(e) => onUpdatePocketTag(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="w-44 bg-white px-1.5 text-center font-handwriting text-lg font-bold text-[#1e2647] focus:outline-none border border-[#b4a8d4]"
              />
            ) : (
              <p className="font-handwriting text-xl font-bold leading-none text-[#1e2647]">
                {pocketTag}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


