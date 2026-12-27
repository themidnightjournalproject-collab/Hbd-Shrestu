import React, { useState } from 'react';

/* Cohesive purple & royal blue magazine cutout stock */
const CUTOUT_PAPER_STOCK = [
  'bg-[#1e2d5c] text-[#f5f3fb] border border-[#96ade0]/55',
  'bg-[#483273] text-[#f6f2fc] border border-[#b7a0db]/55',
  'bg-[#2b4d91] text-[#f6f8fd] border border-[#9cb7ea]/55',
  'bg-[#f5f3fa] text-[#283363] border border-[#b9b2d4]',
];

const CUTOUT_FONTS = [
  'font-display font-bold',
  'font-serif-body font-semibold uppercase',
  'font-display italic font-bold',
  'font-mono-tabular font-semibold',
  'font-sans font-extrabold',
];

export const RansomCutoutWord: React.FC<{
  word: string;
  isEditMode: boolean;
  onChange: (val: string) => void;
}> = ({ word, isEditMode, onChange }) => {
  const [editing, setEditing] = useState(false);

  if (isEditMode && editing) {
    return (
      <input
        type="text"
        autoFocus
        data-no-drag="true"
        value={word}
        onChange={(e) => onChange(e.target.value.slice(0, 18))}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onBlur={() => setEditing(false)}
        onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
        className="bg-[#f6f4fb] border border-[#4a3b75] px-2 py-1 text-sm font-display font-bold text-[#1f2442] focus:outline-none shadow-sm"
      />
    );
  }

  const chars = (word || 'birthday').split('');

  return (
    <div
      data-no-drag="true"
      onClick={(e) => {
        if (isEditMode) {
          e.stopPropagation();
          setEditing(true);
        }
      }}
      title={isEditMode ? 'Click to edit cutout title' : undefined}
      className={`inline-flex flex-wrap items-center gap-[3px] select-none ${
        isEditMode
          ? 'cursor-text hover:scale-[1.02] transition-transform ring-1 ring-dashed ring-[#5c48b8]/70 p-0.5 rounded-xs'
          : ''
      }`}
    >
      {chars.map((ch, idx) => {
        if (ch === ' ') {
          return <span key={idx} className="w-2.5" />;
        }
        const stock = CUTOUT_PAPER_STOCK[idx % CUTOUT_PAPER_STOCK.length];
        const font = CUTOUT_FONTS[idx % CUTOUT_FONTS.length];
        const rot = idx % 2 === 0 ? -3 + (idx % 2) : 2 + (idx % 2);
        const yShift = idx % 3 === 0 ? '-translate-y-0.5' : idx % 3 === 1 ? 'translate-y-0.5' : '';
        const heightCls = idx % 2 === 0 ? 'h-8' : 'h-7';
        return (
          <span
            key={idx}
            style={{ transform: `rotate(${rot}deg)` }}
            className={`inline-flex items-center justify-center min-w-[24px] ${heightCls} px-1.5 text-[17px] leading-none shadow-[0_2px_6px_rgba(16,18,40,0.28)] paper-fibers ${stock} ${font} ${yShift}`}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

export const BlackTornTag: React.FC<{
  text: string;
  isEditMode: boolean;
  onChange: (val: string) => void;
}> = ({ text, isEditMode, onChange }) => (
  <div className="relative inline-block bg-[#1d2342] text-[#f4f1fa] px-4 py-1.5 shadow-[0_3px_10px_rgba(14,16,36,0.34)] -rotate-1 torn-paper-rough border border-[#5f6b9e]/50">
    {isEditMode ? (
      <input
        type="text"
        data-no-drag="true"
        value={text}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onChange={(e) => onChange(e.target.value)}
        className="w-32 bg-transparent text-center font-display tracking-[0.18em] uppercase text-xs font-medium text-[#f4f1fa] focus:outline-none border-b border-dashed border-white/40"
      />
    ) : (
      <span className="font-display tracking-[0.18em] uppercase text-xs font-medium">
        {text}
      </span>
    )}
  </div>
);

export const SpeechBubbleCard: React.FC<{
  text: string;
  isEditMode: boolean;
  onChange: (val: string) => void;
}> = ({ text, isEditMode, onChange }) => (
  <div className="relative bg-[#f5f3fa] border border-[#b9b4d4] px-3.5 py-2.5 scrap-shadow max-w-[172px] -rotate-2 torn-paper-edge paper-fibers">
    {/* Translucent Washi Tape Strip */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#c8cde8]/85 border-y border-[#7d86b8]/45 tape-crinkle rotate-2"
    />
    {isEditMode ? (
      <textarea
        data-no-drag="true"
        value={text}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        className="w-full bg-transparent font-handwriting text-base leading-tight text-[#252242] text-center resize-none focus:outline-none border-b border-dashed border-[#7d86b8]"
      />
    ) : (
      <p className="font-handwriting text-base leading-tight text-[#252242] text-center">
        “{text}”
      </p>
    )}
  </div>
);

export const MiniCalendarCard: React.FC<{
  month: string;
  highlightDay: number;
  isEditMode: boolean;
  onChangeMonth: (val: string) => void;
  onSelectDay: (day: number) => void;
}> = ({ month, highlightDay, isEditMode, onChangeMonth, onSelectDay }) => {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <div className="relative w-40 bg-[#f6f4fb] border border-[#b2aad1] p-2.5 pt-3 scrap-shadow rotate-2 torn-paper-edge select-none paper-fibers">
      {/* Tear-off Desk Calendar Top Strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-[#d3cde6] border-b border-dashed border-[#8a7fb3]"
      />
      <div className="text-center border-b border-[#ccc6e0] pb-1 mb-1.5">
        {isEditMode ? (
          <input
            type="text"
            data-no-drag="true"
            value={month}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onChange={(e) => onChangeMonth(e.target.value)}
            className="w-full bg-transparent text-center font-display text-xs font-semibold tracking-wide text-[#21254a] focus:outline-none border-b border-dashed border-[#8a7fb3]"
          />
        ) : (
          <p className="font-display text-xs font-semibold tracking-wide text-[#21254a]">
            {month}
          </p>
        )}
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-[8px] font-mono-tabular text-center text-[#5d5a7d] mb-1">
        <span>S</span>
        <span>M</span>
        <span>T</span>
        <span>W</span>
        <span>T</span>
        <span>F</span>
        <span>S</span>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-[9px] font-mono-tabular text-center text-[#282b4a]">
        {days.map((d) => {
          const isMarked = d === highlightDay;
          return (
            <button
              key={d}
              type="button"
              data-no-drag="true"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                if (isEditMode) {
                  e.stopPropagation();
                  onSelectDay(d);
                }
              }}
              className={`h-4 w-4 mx-auto flex items-center justify-center rounded-full transition-colors ${
                isMarked
                  ? 'border-2 border-[#463487] text-[#2d1e66] font-bold bg-[#dfd7f5]'
                  : isEditMode
                    ? 'hover:bg-[#3f4fa8]/15 cursor-pointer'
                    : 'cursor-default'
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
};
