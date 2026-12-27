import React from 'react';
import { SpreadTheme, TapeStyle } from '../types/scrapbook';

const TAPE_STYLES: Record<TapeStyle, string> = {
  gold: 'bg-[#cfd4eb]/90 border-[#848cb8]/55',
  burgundy: 'paper-gingham-blue opacity-90 border-[#6e85ba]/55',
  sage: 'paper-polka-blue opacity-90 border-[#6d85b8]/55',
  saffron: 'paper-stripes-purple opacity-90 border-[#8275b5]/55',
  kraft: 'bg-[#d4cde6]/90 border-[#8f80b8]/55',
};

export const WashiTape: React.FC<{
  styleType: TapeStyle;
  className?: string;
}> = ({ styleType, className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-5 w-20 border-y tape-crinkle backdrop-blur-[0.5px] ${TAPE_STYLES[styleType]} ${className}`}
      style={{
        clipPath:
          'polygon(2% 4%, 14% 0%, 96% 2%, 100% 24%, 97% 52%, 100% 78%, 98% 98%, 4% 96%, 0% 72%, 3% 44%, 0% 18%)',
      }}
    />
  );
};

export const WaxSeal: React.FC<{
  monogram?: string;
  className?: string;
}> = ({ monogram = 'H', className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none select-none relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#644899] via-[#473073] to-[#281a47] text-[#f5f2fc] shadow-[0_6px_12px_rgba(18,12,38,0.45),inset_0_2px_4px_rgba(232,222,255,0.28),inset_0_-3px_5px_rgba(16,8,34,0.45)] border border-[#9d87c9]/60 ${className}`}
    style={{
      borderRadius: '48% 52% 49% 51% / 51% 47% 53% 49%',
    }}
  >
    <div className="w-8 h-8 rounded-full border border-[#e3d9fa]/40 flex items-center justify-center shadow-inner">
      <span className="font-display italic font-semibold text-sm tracking-tight opacity-95">
        {monogram}
      </span>
    </div>
  </div>
);

export const WirePaperclip: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none relative w-6 h-14 select-none drop-shadow-[0_3px_4px_rgba(16,18,36,0.34)] ${className}`}
  >
    {/* Outer brushed silver wire loop */}
    <div
      className="absolute inset-0 rounded-full border-[2.5px] border-[#8b94ad]"
      style={{
        boxShadow:
          'inset 0 1px 1px rgba(255,255,255,0.7), inset 0 -1px 1px rgba(24,28,48,0.45)',
        clipPath: 'inset(0 0 8% 0)',
      }}
    />
    {/* Inner returned wire loop */}
    <div
      className="absolute left-[5px] right-[5px] top-[11px] bottom-[5px] rounded-full border-[2.2px] border-[#b7c0d9]"
      style={{
        boxShadow:
          'inset 0 1px 1px rgba(255,255,255,0.75), 0 1px 1px rgba(20,24,44,0.35)',
        clipPath: 'inset(8% 0 0 0)',
      }}
    />
  </div>
);

export const BotanicalSprig: React.FC<{
  tone?: 'sage' | 'olive' | 'gold' | 'terracotta';
  className?: string;
}> = () => null;

/* All flat vector corner doodle SVGs removed per user request */
export const ThemeCornerDoodle: React.FC<{
  theme: SpreadTheme;
  className?: string;
}> = () => null;
