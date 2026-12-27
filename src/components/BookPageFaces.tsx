import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  RotateCcw,
  Trash2,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  BasketballCardData,
  CoverColor,
  MediaFitMode,
  PageSide,
  PlayableModalKind,
  PolaroidItem,
  ScrapbookSpread,
  SelectedItemRef,
  SpreadItemPosition,
  StickerItem,
  StickyNoteItem,
} from '../types/scrapbook';
import {
  ThemeCornerDoodle,
  WaxSeal,
  WirePaperclip,
} from './ScrapbookEmbellishments';
import { PolaroidCard } from './PolaroidCard';
import { StickyNoteCard } from './StickyNoteCard';
import { StickerNode } from './StickerNode';
import { FilmStrip } from './FilmStrip';
import { DigicamFrame } from './DigicamFrame';
import { DraggableScrap } from './DraggableScrap';
import {
  BlackTornTag,
  MiniCalendarCard,
  RansomCutoutWord,
  SpeechBubbleCard,
} from './PlayfulCollageBits';
import { PUFFY_STICKER_SRC } from './ScrapbookStickers';
import {
  ClickableFoodMenuCard,
  FinalSealedEnvelope,
  FlippingBasketballCard,
  FloatingLettersCluster,
  HedwigOwlDeliverer,
  HiddenEasterEggCharm,
  HiddenNoteScrap,
  HogwartsAcceptanceCard,
  HogwartsHouseSortingCard,
  InteractivePopupSurpriseCard,
  JeanPocketPhotoStrip,
  LayeredKeepsakePocket,
  MiniBasketballCourtIllustration,
  PopupCakeScrapCard,
} from './InteractiveScrapbookFeatures';
import { SecretModalPayload } from './ScrapbookModals';
import { FOOD_RECIPE_CATALOG } from '../data/foodRecipes';
import { AnimatedHogwartsInterior } from './AnimatedHogwartsInterior';
import { isMediaFile, processUploadedMedia } from '../utils/mediaStorage';

const COVER_STYLES: Record<
  CoverColor,
  {
    linenClass: string;
    borderClass: string;
    swatchBg: string;
    label: string;
    btnClass: string;
    foilBorder: string;
  }
> = {
  kraft: {
    linenClass: 'cover-kraft-board',
    borderClass: 'border-[#4a518a]',
    swatchBg: 'bg-[#2c3163]',
    label: 'Indigo Collage',
    btnClass: 'bg-[#f5f3fa]/95 hover:bg-white border-[#6f78b0] text-[#1e244a]',
    foilBorder: 'border-[#c8ccf0]/35',
  },
  periwinkle: {
    linenClass: 'cover-linen-periwinkle',
    borderClass: 'border-[#16274d]',
    swatchBg: 'bg-[#233c73]',
    label: 'Royal Blue',
    btnClass: 'bg-[#f5f3fa]/95 hover:bg-white border-[#6f78b0] text-[#18294f]',
    foilBorder: 'border-[#c7d6f5]/45',
  },
  lavender: {
    linenClass: 'cover-linen-lavender',
    borderClass: 'border-[#332054]',
    swatchBg: 'bg-[#4f367a]',
    label: 'Royal Plum',
    btnClass: 'bg-[#f6f3fb]/95 hover:bg-white border-[#8268b0] text-[#2e1e4d]',
    foilBorder: 'border-[#ddd0f5]/50',
  },
  sky: {
    linenClass: 'cover-linen-sky',
    borderClass: 'border-[#1f3059]',
    swatchBg: 'bg-[#36508c]',
    label: 'Sapphire Linen',
    btnClass: 'bg-[#f3f6fc]/95 hover:bg-white border-[#6e85ba] text-[#1b2b52]',
    foilBorder: 'border-[#d4e2fa]/50',
  },
  violet: {
    linenClass: 'cover-linen-violet',
    borderClass: 'border-[#151129]',
    swatchBg: 'bg-[#241d42]',
    label: 'Midnight Violet',
    btnClass: 'bg-[#f6f4fb]/95 hover:bg-white border-[#7265a3] text-[#1f1938]',
    foilBorder: 'border-[#d4ccf0]/45',
  },
};

const THEME_ACCENTS = {
  cover: {
    digitBg: ['bg-[#1e2d5c] text-[#f5f3fb]', 'bg-[#4f367a] text-[#f6f3fb]'],
    stampColor: 'text-[#392966] border-[#7865b0]/55',
    sprigTone: 'terracotta' as const,
    sealChar: 'H',
    scrapBg: 'bg-[#ebe8f5]',
  },
  hogwarts: {
    digitBg: ['bg-[#28356b] text-[#f5f3fb]', 'bg-[#523780] text-[#f7f4fc]'],
    stampColor: 'text-[#33245e] border-[#735ea8]/55',
    sprigTone: 'gold' as const,
    sealChar: 'H',
    scrapBg: 'bg-[#e6e1f2]',
  },
  basketball: {
    digitBg: ['bg-[#1d428a] text-[#f5f8ff]', 'bg-[#4a3578] text-[#f5f3fc]'],
    stampColor: 'text-[#1d428a] border-[#4b70b8]/55',
    sprigTone: 'terracotta' as const,
    sealChar: '30',
    scrapBg: 'bg-[#e1e9f7]',
  },
  italian: {
    digitBg: ['bg-[#2b407d] text-[#f5f3fb]', 'bg-[#f4f2fa] text-[#282b52]'],
    stampColor: 'text-[#3b2f6e] border-[#7a6bb0]/50',
    sprigTone: 'olive' as const,
    sealChar: 'R',
    scrapBg: 'bg-[#eae7f5]',
  },
  indian: {
    digitBg: ['bg-[#4f367a] text-[#f6f3fb]', 'bg-[#254078] text-[#f3f6fc]'],
    stampColor: 'text-[#3e2a6e] border-[#7e64b0]/50',
    sprigTone: 'terracotta' as const,
    sealChar: '★',
    scrapBg: 'bg-[#ebe6f7]',
  },
  finale: {
    digitBg: ['bg-[#1e2345] text-[#f5f3fb]', 'bg-[#503680] text-[#f7f4fc]'],
    stampColor: 'text-[#3b2a6b] border-[#7c66b0]/55',
    sprigTone: 'gold' as const,
    sealChar: 'S',
    scrapBg: 'bg-[#ebe8f5]',
  },
  denim: {
    digitBg: ['bg-[#1f3c63] text-[#f4f6fc]', 'bg-[#564085] text-[#f5f3fc]'],
    stampColor: 'text-[#1f3c63] border-[#4e6894]/55',
    sprigTone: 'sage' as const,
    sealChar: '16',
    scrapBg: 'bg-[#e1e8f5]',
  },
  custom: {
    digitBg: ['bg-[#233c73] text-[#f5f3fb]', 'bg-[#523880] text-[#f5f3fc]'],
    stampColor: 'text-[#352b63] border-[#7666a8]/50',
    sprigTone: 'gold' as const,
    sealChar: '★',
    scrapBg: 'bg-[#ece9f5]',
  },
};

interface FrontCoverFaceProps {
  recipientName: string;
  coverLabel: string;
  coverYear: string;
  coverColor: CoverColor;
  coverPhoto?: string;
  coverPhotoFit?: {
    fitMode?: MediaFitMode;
    scale: number;
    offsetX: number;
    offsetY: number;
  };
  isEditMode: boolean;
  onEnableEditMode?: () => void;
  onUpdateBookMeta: (patch: {
    recipientName?: string;
    coverLabel?: string;
    coverYear?: string;
    coverColor?: CoverColor;
    coverPhoto?: string;
    coverPhotoFit?: {
      fitMode?: MediaFitMode;
      scale: number;
      offsetX: number;
      offsetY: number;
    };
  }) => void;
  onUploadCoverPhoto: (file: File) => void;
  onClearCoverPhoto: () => void;
  onEdgePointerDown?: (e: React.PointerEvent<HTMLElement>) => void;
  onEdgePointerMove?: (e: React.PointerEvent<HTMLElement>) => void;
  onEdgePointerUp?: (e: React.PointerEvent<HTMLElement>) => void;
  onOpenClick: () => void;
}

export const FrontCoverFace: React.FC<FrontCoverFaceProps> = ({
  recipientName,
  coverLabel,
  coverYear,
  coverColor,
  coverPhoto,
  coverPhotoFit,
  isEditMode,
  onEnableEditMode,
  onUpdateBookMeta,
  onUploadCoverPhoto,
  onClearCoverPhoto,
  onEdgePointerDown,
  onEdgePointerMove,
  onEdgePointerUp,
  onOpenClick,
}) => {
  const palette = COVER_STYLES[coverColor] || COVER_STYLES.kraft;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoDragOver, setPhotoDragOver] = useState(false);

  const fit = coverPhotoFit || { fitMode: 'cover' as MediaFitMode, scale: 1, offsetX: 0, offsetY: 0 };

  const nudgeFit = (
    patch: Partial<{ fitMode?: MediaFitMode; scale: number; offsetX: number; offsetY: number }>
  ) => {
    const next = {
      fitMode: patch.fitMode ?? fit.fitMode ?? 'cover',
      scale: Math.max(0.7, Math.min(2.2, Number((patch.scale ?? fit.scale).toFixed(2)))),
      offsetX: Math.max(-45, Math.min(45, patch.offsetX ?? fit.offsetX)),
      offsetY: Math.max(-45, Math.min(45, patch.offsetY ?? fit.offsetY)),
    };
    onUpdateBookMeta({ coverPhotoFit: next });
  };

  const handlePhotoFile = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    onUploadCoverPhoto(file);
  };

  const isInteractiveTarget = (target: HTMLElement) =>
    Boolean(target.closest('input, button, label, [data-cover-photo], [data-cover-edit]'));

  const coverLines = (coverLabel || 'HAPPY BIRTH DAY').trim().split(/\s+/);
  const row1Chars = (coverLines[0] || 'HAPPY').slice(0, 8).split('');
  const row2Chars = (coverLines[1] || 'BIRTH').slice(0, 8).split('');
  const row3Chars = (coverLines.slice(2).join('') || 'DAY').slice(0, 8).split('');

  return (
    <div
      onPointerDown={(e) => {
        if (isInteractiveTarget(e.target as HTMLElement)) return;
        onEdgePointerDown?.(e);
      }}
      onPointerMove={(e) => {
        if (isInteractiveTarget(e.target as HTMLElement)) return;
        onEdgePointerMove?.(e);
      }}
      onPointerUp={(e) => {
        if (isInteractiveTarget(e.target as HTMLElement)) return;
        onEdgePointerUp?.(e);
      }}
      onPointerCancel={(e) => {
        onEdgePointerUp?.(e);
      }}
      onClick={(e) => {
        if (isInteractiveTarget(e.target as HTMLElement)) return;
        if (!onEdgePointerDown) {
          onOpenClick();
        }
      }}
      className={`relative w-full h-full ${palette.linenClass} rounded-l-xs rounded-r-lg border-2 ${palette.borderClass} overflow-hidden select-none cursor-pointer`}
    >
      {/* Bound Book Spine Hinge Crease on Left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/38 via-black/14 to-transparent border-r border-[#4f3923]/25 z-30"
      />
      {[15, 37, 63, 85].map((topPct) => (
        <div
          key={topPct}
          aria-hidden="true"
          style={{ top: `${topPct}%` }}
          className="pointer-events-none absolute left-0 w-6 h-2 bg-gradient-to-b from-white/20 via-black/15 to-black/35 border-y border-black/20 z-30"
        />
      ))}

      {/* Stacked Cream Book Page Edges Along Right Fore-Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-2 right-0 w-2.5 book-pages-stack-right border-l border-black/25 shadow-[inset_2px_0_4px_rgba(0,0,0,0.22)] z-30"
      />

      {/* Top-Left Torn Red & White Gingham Scrap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-2 w-[62%] h-[29%] paper-gingham-lavender -rotate-[12deg] shadow-[0_3px_8px_rgba(45,24,10,0.28)] z-0"
        style={{
          clipPath:
            'polygon(0 0, 100% 0, 96% 18%, 88% 36%, 72% 48%, 55% 63%, 34% 79%, 15% 91%, 2% 99%, 0 85%)',
        }}
      />

      {/* Bottom-Right Torn Vintage Cursive Script Scrap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[3%] right-[-4%] w-[62%] h-[45%] paper-script-scrap -rotate-[13deg] shadow-[0_3px_10px_rgba(42,26,12,0.25)] z-0 opacity-95"
        style={{
          clipPath:
            'polygon(8% 12%, 28% 4%, 56% 7%, 79% 2%, 99% 5%, 100% 94%, 84% 98%, 54% 96%, 24% 99%, 4% 93%, 0 62%, 5% 32%)',
        }}
      />

      {/* Top-Right Swirled Marbled Paper 5-Point Star Cutout */}
      <img
        src="/assets/stickers/marbled_star.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute top-[2%] right-[11%] w-24 h-24 rotate-[10deg] z-10 object-contain sticker-cutout-shadow select-none"
      />

      {/* ================= UNIFIED PURPLE & BLUE "HAPPY / BIRTH / DAY" ================= */}
      <div
        data-cover-edit="true"
        className="relative z-20 pt-[10%] pl-[12%] pr-[6%] -rotate-[10deg] flex flex-col gap-2.5 pointer-events-none"
      >
        {isEditMode && (
          <div className="pointer-events-auto flex items-center gap-1.5 mb-1">
            <input
              type="text"
              value={coverLabel}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onChange={(e) => onUpdateBookMeta({ coverLabel: e.target.value })}
              placeholder="HAPPY BIRTH DAY"
              aria-label="Cover title tiles"
              className="w-44 bg-[#f5f3fa]/95 border border-[#5c48b8] px-2 py-0.5 rounded-xs font-mono-tabular text-[11px] font-bold uppercase text-[#1e2d5c] shadow focus:outline-none"
            />
            <input
              type="text"
              value={coverYear}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onChange={(e) => onUpdateBookMeta({ coverYear: e.target.value })}
              placeholder="Sweet 16"
              aria-label="Cover year badge"
              className="w-20 bg-[#f5f3fa]/95 border border-[#5c48b8] px-2 py-0.5 rounded-xs font-mono-tabular text-[11px] font-bold text-[#4f367a] shadow focus:outline-none"
            />
          </div>
        )}
        {/* Row 1 */}
        <div className="flex items-end gap-1.5 sm:gap-2">
          {row1Chars.map((ch, idx) => (
            <div
              key={ch + idx}
              className={`w-[50px] ${idx % 2 === 1 ? 'h-[68px] -translate-y-1' : 'h-[64px]'} ${
                idx % 2 === 0
                  ? 'bg-[#1e2d5c] border border-[#96ade0]/65 text-[#f6f4fb]'
                  : 'bg-[#4f367a] border border-[#bda8e3]/60 text-[#f8f5fc]'
              } shadow-[2px_4px_10px_rgba(12,10,32,0.42)] flex items-center justify-center ${
                idx % 2 === 0 ? '-rotate-2' : 'rotate-2'
              }`}
            >
              <span className="font-display font-black text-[44px] leading-none tracking-tight">
                {ch}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex items-center gap-1.5 sm:gap-2 pl-[17%]">
          {row2Chars.map((ch, idx) => (
            <div
              key={ch + idx}
              className={`${ch === 'I' ? 'w-[38px]' : 'w-[50px]'} h-[64px] ${
                idx % 2 === 0
                  ? 'bg-[#f4f2fa] border border-[#9da4d4] text-[#222d61]'
                  : 'bg-[#2b4d91] border border-[#9cb7ea]/60 text-[#f5f8ff]'
              } shadow-[2px_4px_10px_rgba(12,10,32,0.38)] flex items-center justify-center ${
                idx % 2 === 0 ? '-rotate-2' : 'rotate-1'
              }`}
            >
              <span className="font-display font-black text-[44px] leading-none">
                {ch}
              </span>
            </div>
          ))}
        </div>

        {/* Small Glitter Star Cutout Tucked Between Rows */}
        <div className="pl-[58%] -my-2 flex items-center gap-2">
          <img
            src="/assets/stickers/holo_star_single.png"
            alt=""
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-9 h-9 object-contain sticker-cutout-shadow rotate-12 select-none"
          />
          {coverYear && (
            <span className="px-2 py-0.5 bg-[#f5f3fa]/90 border border-[#8e74c4] font-mono-tabular text-[10px] font-bold text-[#332054] shadow-xs rotate-3">
              {coverYear}
            </span>
          )}
        </div>

        {/* Row 3 */}
        <div className="flex items-start gap-2 pl-[46%] -mt-1">
          {row3Chars.map((ch, idx) => (
            <div
              key={ch + idx}
              className={`w-[50px] ${idx === 2 ? 'h-[68px]' : 'h-[64px]'} ${
                idx === 1
                  ? 'bg-[#4f367a] border border-[#bda8e3]/65 text-[#f7f4fc]'
                  : 'bg-[#1e2d5c] border border-[#96ade0]/65 text-[#f5f7fc]'
              } shadow-[2px_4px_10px_rgba(12,10,32,0.42)] flex items-center justify-center ${
                idx === 0 ? '-rotate-2' : idx === 2 ? 'rotate-2' : 'rotate-0'
              }`}
            >
              <span className="font-display font-black text-[46px] leading-none">
                {ch}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom-Right Swirled Marbled Star Behind Lipstick Kiss */}
      <img
        src="/assets/stickers/marbled_star.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute bottom-[14%] right-[-3%] w-24 h-24 rotate-[24deg] z-10 object-contain sticker-cutout-shadow select-none"
      />

      {/* Textured Vintage Ink-Stamped Lipstick Kiss Print Cutout */}
      <img
        src="/assets/stickers/lipstick_kiss.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute bottom-[10%] right-[3%] w-28 h-24 -rotate-[12deg] z-20 object-contain sticker-cutout-shadow select-none"
      />

      {/* ================= BOTTOM-LEFT BLANK PHOTO CUTOUT + STRIPED PARTY HAT ================= */}
      <div
        data-cover-photo="true"
        onDragOver={(e) => {
          if (!isEditMode) return;
          e.preventDefault();
          e.stopPropagation();
          setPhotoDragOver(true);
        }}
        onDragLeave={() => setPhotoDragOver(false)}
        onDrop={(e) => {
          setPhotoDragOver(false);
          if (!isEditMode) return;
          e.preventDefault();
          e.stopPropagation();
          handlePhotoFile(e.dataTransfer.files?.[0]);
        }}
        className="absolute left-[7%] bottom-[3%] w-[49%] h-[49%] z-20 group"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            handlePhotoFile(e.target.files?.[0]);
            e.target.value = '';
          }}
          className="hidden"
          aria-label="Upload cover picture"
        />

        {/* Realistic Striped Blue & White Cardstock Party Hat Cutout Crowning Photo Slot */}
        <img
          src="/assets/stickers/party_hat.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          draggable={false}
          className="pointer-events-none absolute -top-[42%] left-[-2%] w-[70%] h-[62%] -rotate-[16deg] z-30 object-contain sticker-cutout-shadow select-none"
        />

        {/* Blank Photo Slot / Uploaded Cutout Photo Container */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            if (isEditMode && !coverPhoto) {
              fileInputRef.current?.click();
            }
          }}
          className={`relative w-full h-full overflow-hidden rounded-[26px_30px_14px_14px] transition-all ${
            coverPhoto
              ? 'shadow-[0_6px_16px_rgba(28,16,6,0.34)] border-2 border-[#f2e6d0]/85 bg-[#dcc8aa]'
              : `border-2 border-dashed ${
                  photoDragOver
                    ? 'border-[#1d4f8a] bg-[#f9f1df]/88 scale-[1.01]'
                    : isEditMode
                      ? 'border-[#5c4329]/55 bg-[#efe3ce]/60 hover:bg-[#f6ecda]/78 hover:border-[#3e2b18]'
                      : 'border-[#5c4329]/55 bg-[#efe3ce]/60'
                } ${isEditMode ? 'cursor-pointer' : ''} flex flex-col items-center justify-center p-4 text-center shadow-inner`
          }`}
        >
          {coverPhoto ? (
            <>
              {fit.fitMode === 'contain' && (
                <img
                  src={coverPhoto}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover scale-115 blur-md opacity-45 pointer-events-none"
                />
              )}
              <img
                src={coverPhoto}
                alt="Cover photo"
                referrerPolicy="no-referrer"
                style={{
                  transform: `translate(${fit.offsetX}%, ${fit.offsetY}%) scale(${fit.scale})`,
                }}
                className={`relative z-10 w-full h-full transition-transform duration-150 select-none pointer-events-none ${
                  fit.fitMode === 'contain' ? 'object-contain' : 'object-cover'
                }`}
              />

              {/* Edit Controls to Align Under Party Hat or Toggle Smart Fit */}
              {isEditMode && (
                <div
                  data-cover-photo="true"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute inset-x-2 bottom-2 z-30 flex flex-wrap items-center justify-center gap-1 bg-[#1e1b33]/88 text-[#fbf5ea] px-2 py-1.5 rounded-sm shadow-lg transition-opacity opacity-100"
                >
                  <button
                    type="button"
                    onClick={() =>
                      nudgeFit({
                        fitMode: fit.fitMode === 'contain' ? 'cover' : 'contain',
                        scale: 1,
                        offsetX: 0,
                        offsetY: 0,
                      })
                    }
                    title="Toggle Full Fit vs Fill Frame"
                    className={`px-1.5 py-0.5 text-[10px] font-medium rounded-xs cursor-pointer ${
                      fit.fitMode === 'contain'
                        ? 'bg-[#533a91] text-white'
                        : 'bg-white/15 hover:bg-white/25'
                    }`}
                  >
                    {fit.fitMode === 'contain' ? 'Full' : 'Fit'}
                  </button>
                  <button
                    type="button"
                    onClick={() => nudgeFit({ offsetY: fit.offsetY - 5 })}
                    title="Move photo up"
                    className="p-1 hover:bg-white/15 rounded-xs"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => nudgeFit({ offsetY: fit.offsetY + 5 })}
                    title="Move photo down"
                    className="p-1 hover:bg-white/15 rounded-xs"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => nudgeFit({ offsetX: fit.offsetX - 5 })}
                    title="Move photo left"
                    className="p-1 hover:bg-white/15 rounded-xs"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => nudgeFit({ offsetX: fit.offsetX + 5 })}
                    title="Move photo right"
                    className="p-1 hover:bg-white/15 rounded-xs"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => nudgeFit({ scale: fit.scale + 0.1 })}
                    title="Zoom in"
                    className="p-1 hover:bg-white/15 rounded-xs"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => nudgeFit({ scale: fit.scale - 0.1 })}
                    title="Zoom out"
                    className="p-1 hover:bg-white/15 rounded-xs"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium bg-white/15 hover:bg-white/25 rounded-xs"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Swap</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClearCoverPhoto}
                    title="Remove cover picture"
                    className="p-1 text-[#ffb3ad] hover:bg-white/15 rounded-xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center gap-1.5 pointer-events-none pt-3">
              <div className="w-11 h-11 rounded-full bg-[#e3d2b6] border border-[#967754] flex items-center justify-center text-[#4d3721] shadow-xs">
                <Camera className="w-5 h-5" />
              </div>
              {isEditMode && (
                <>
                  <p className="font-handwriting text-xl font-bold text-[#3b2916] leading-tight">
                    Add Cover Picture
                  </p>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#6e5235]">
                    Click or Drop Photo Here
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edit Mode Cover Style Swatches */}
      {isEditMode && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-5 z-30 flex items-center gap-1.5 bg-[#f7f0e0]/95 px-2.5 py-1.5 rounded-sm border border-[#9c805e] shadow-md paper-fibers"
        >
          {(Object.keys(COVER_STYLES) as CoverColor[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onUpdateBookMeta({ coverColor: key })}
              title={`Book cover color: ${COVER_STYLES[key].label}`}
              aria-label={`Book cover color ${COVER_STYLES[key].label}`}
              className={`w-4 h-4 rounded-sm ${COVER_STYLES[key].swatchBg} border transition-transform ${
                coverColor === key
                  ? 'border-[#221f1b] scale-110 ring-1 ring-[#221f1b]/45'
                  : 'border-black/25 hover:scale-105'
              }`}
            />
          ))}
        </div>
      )}

      {/* Subtle Recipient Label & Open Book CTA in Bottom-Right */}
      <div className="absolute bottom-3.5 right-5 z-30 flex items-center gap-2">
        {isEditMode ? (
          <input
            type="text"
            value={recipientName}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onUpdateBookMeta({ recipientName: e.target.value })}
            aria-label="Friend name on cover"
            className="w-32 bg-[#f7f0e0]/95 px-2 py-1 rounded-sm border border-[#967754] font-handwriting text-sm text-center text-[#2b2017] focus:outline-none shadow-sm"
          />
        ) : (
          <span className="font-handwriting text-base text-[#3b2916] bg-[#f7f0e0]/85 px-2.5 py-0.5 rounded-xs border border-[#b59772] shadow-xs -rotate-1">
            {recipientName}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenClick();
          }}
          className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-sm border text-xs font-semibold shadow-md transition-colors paper-fibers ${palette.btnClass}`}
        >
          <span>Open Book</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

interface BackCoverFaceProps {
  recipientName: string;
  backCoverNote: string;
  coverColor: CoverColor;
  isEditMode: boolean;
  onUpdateBackNote: (val: string) => void;
  onEdgePointerDown?: (e: React.PointerEvent<HTMLElement>) => void;
  onEdgePointerMove?: (e: React.PointerEvent<HTMLElement>) => void;
  onEdgePointerUp?: (e: React.PointerEvent<HTMLElement>) => void;
  onFlipBack: () => void;
  onReturnToFront: () => void;
}

export const BackCoverFace: React.FC<BackCoverFaceProps> = ({
  recipientName,
  backCoverNote,
  coverColor,
  isEditMode,
  onUpdateBackNote,
  onEdgePointerDown,
  onEdgePointerMove,
  onEdgePointerUp,
  onFlipBack,
  onReturnToFront,
}) => {
  const palette = COVER_STYLES[coverColor] || COVER_STYLES.kraft;

  return (
    <div
      onPointerDown={(e) => {
        const target = e.target as HTMLElement;
        if (target.closest('input, textarea, button')) return;
        onEdgePointerDown?.(e);
      }}
      onPointerMove={onEdgePointerMove}
      onPointerUp={(e) => {
        const target = e.target as HTMLElement;
        if (target.closest('input, textarea, button')) return;
        onEdgePointerUp?.(e);
      }}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        if (target.closest('input, textarea, button')) return;
        if (!onEdgePointerDown) {
          onFlipBack();
        }
      }}
      className={`relative w-full h-full ${palette.linenClass} rounded-r-xs rounded-l-lg border-2 ${palette.borderClass} overflow-hidden flex flex-col items-center justify-center p-8 pl-10 select-none cursor-pointer`}
    >
      {/* Bound Book Spine Hinge Crease & Cord Bands on Right (Matching FrontCoverFace) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/38 via-black/14 to-transparent border-l border-[#4f3923]/25 z-30"
      />
      {[15, 37, 63, 85].map((topPct) => (
        <div
          key={topPct}
          aria-hidden="true"
          style={{ top: `${topPct}%` }}
          className="pointer-events-none absolute right-0 w-6 h-2 bg-gradient-to-b from-white/20 via-black/15 to-black/35 border-y border-black/20 z-30"
        />
      ))}

      {/* Stacked Cream Book Page Edges Along Left Fore-Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-2 left-0 w-2.5 book-pages-stack-left border-r border-black/25 shadow-[inset_-2px_0_4px_rgba(0,0,0,0.22)] z-30"
      />

      {/* Top-Right Torn Red & White Gingham Scrap (Matching Front Cover) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-2 w-[62%] h-[29%] paper-gingham-lavender rotate-[12deg] shadow-[0_3px_8px_rgba(45,24,10,0.28)] z-0"
        style={{
          clipPath:
            'polygon(0 0, 100% 0, 100% 86%, 86% 97%, 64% 78%, 42% 60%, 24% 44%, 10% 24%, 3% 8%)',
        }}
      />

      {/* Bottom-Left Torn Vintage Cursive Script Scrap (Matching Front Cover) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[3%] left-[-4%] w-[62%] h-[44%] paper-script-scrap rotate-[12deg] shadow-[0_3px_10px_rgba(42,26,12,0.25)] z-0 opacity-95"
        style={{
          clipPath:
            'polygon(2% 6%, 24% 3%, 55% 7%, 82% 4%, 97% 14%, 100% 62%, 95% 93%, 72% 99%, 42% 96%, 16% 98%, 0 92%, 1% 34%)',
        }}
      />

      {/* Matching Swirled Marbled Paper 5-Point Stars & Holographic Star */}
      <img
        src="/assets/stickers/marbled_star.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute top-[5%] left-[10%] w-24 h-24 -rotate-[12deg] z-10 object-contain sticker-cutout-shadow select-none"
      />
      <img
        src="/assets/stickers/marbled_star.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute bottom-[12%] right-[10%] w-20 h-20 rotate-[18deg] z-10 object-contain sticker-cutout-shadow select-none"
      />
      <img
        src="/assets/stickers/holo_star_single.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute top-[20%] right-[16%] w-10 h-10 rotate-12 z-10 object-contain sticker-cutout-shadow select-none"
      />

      {/* Matching Vintage Ink-Stamped Lipstick Kiss Cutout */}
      <img
        src="/assets/stickers/lipstick_kiss.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute bottom-[8%] left-[9%] w-24 h-20 rotate-[10deg] z-20 object-contain sticker-cutout-shadow select-none"
      />

      {/* Torn Kraft & Cream Colophon Bookplate */}
      <div className="relative z-20 mr-3 w-full max-w-[310px] bg-[#f4eee0] border border-[#c7b99e] shadow-[0_10px_22px_rgba(25,15,6,0.36)] p-6 text-center -rotate-1 torn-paper-rough paper-fibers">
        <div
          aria-hidden="true"
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#e2d5ba]/90 rotate-2 border-y border-[#b5a382]/50 tape-crinkle"
        />

        <p className="font-mono-tabular text-[10px] tracking-[0.2em] uppercase text-[#665a4b] mb-2">
          Signed &amp; Sealed · Sweet 16
        </p>

        {isEditMode ? (
          <textarea
            value={backCoverNote}
            onChange={(e) => onUpdateBackNote(e.target.value)}
            rows={3}
            onClick={(e) => e.stopPropagation()}
            aria-label="Closing note on back cover"
            className="w-full bg-transparent text-center font-display italic text-base text-[#232028] border border-dashed border-[#c7b99e] rounded-sm p-1.5 resize-none focus:outline-none focus:border-[#3b456b]"
          />
        ) : (
          <p className="font-display italic text-base text-[#232028] whitespace-pre-line">
            {backCoverNote || `Made with love · ${recipientName}`}
          </p>
        )}

        <WaxSeal monogram="16" className="mx-auto -mb-10 mt-3" />
      </div>

      {/* Reopen / Return Controls */}
      <div className="mt-12 mr-3 flex items-center gap-2 z-20">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onFlipBack();
          }}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm border text-xs font-semibold shadow-md transition-colors paper-fibers ${palette.btnClass}`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Open Last Page</span>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReturnToFront();
          }}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm border text-xs font-semibold shadow-md transition-colors paper-fibers ${palette.btnClass}`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Front Cover</span>
        </button>
      </div>
    </div>
  );
};

type HogwartsStickerAction =
  | { type: 'playable'; modal: PlayableModalKind; hint: string }
  | { type: 'spell'; hint: string }
  | { type: 'owl'; hint: string };

function getHogwartsStickerAction(kind: StickerItem['kind']): HogwartsStickerAction | null {
  switch (kind) {
    case 'hp_snitch':
      return { type: 'playable', modal: 'hogwarts_quidditch', hint: 'Quidditch Pitch · Tap to play!' };
    case 'hp_cauldron':
    case 'hp_potion':
      return { type: 'playable', modal: 'hogwarts_potions', hint: 'Potions Workbench · Tap to brew!' };
    case 'hp_sorting_hat':
    case 'hp_hat':
      return { type: 'playable', modal: 'hogwarts_house', hint: 'Sorting Ceremony · Tap for house' };
    case 'hp_map':
    case 'hp_footprints':
      return { type: 'playable', modal: 'hogwarts_map', hint: 'Marauder’s Map · Tap to explore' };
    case 'hp_dobby':
      return { type: 'playable', modal: 'hogwarts_dobby', hint: 'Dobby’s Wardrobe · Tap to dress up' };
    case 'hp_platform':
      return { type: 'playable', modal: 'hogwarts_ticket_machine', hint: 'Platform 9¾ · Tap for ticket' };
    case 'hp_office':
      return { type: 'playable', modal: 'hogwarts_castle', hint: 'Hogwarts Castle · Tap to explore' };
    case 'hp_phoenix':
    case 'hp_flame':
      return null;
    case 'hp_crest':
      return { type: 'playable', modal: 'hogwarts_castle', hint: 'Hogwarts Castle · Tap to explore' };
    case 'hp_harry':
    case 'hp_wand':
    case 'hp_lightning':
      return { type: 'spell', hint: 'Cast Happy Birthday Spell ✨' };
    case 'hp_owl_letter':
    case 'hp_envelope':
      return { type: 'owl', hint: 'Owl Post · Open Hogwarts Letter' };
    default:
      return null;
  }
}

interface PageFaceCommonProps {
  spread: ScrapbookSpread;
  isEditMode: boolean;
  selectedItem?: SelectedItemRef | null;
  discoveredEggs?: Record<string, boolean>;
  openedEnvelope?: boolean;
  globalMonochrome?: boolean;
  onSelectItem?: (item: Omit<SelectedItemRef, 'spreadId'>) => void;
  onClearSelection?: () => void;
  onOpenLightbox?: (photoId: string) => void;
  onOpenSecretModal?: (payload: SecretModalPayload) => void;
  onOpenPlayableModal?: (kind: PlayableModalKind) => void;
  onMarkEggDiscovered?: (eggId: string) => void;
  onMarkEnvelopeOpened?: () => void;
  onUpdateSpread: (patch: Partial<ScrapbookSpread>) => void;
  onUpdatePolaroid: (id: string, patch: Partial<PolaroidItem>) => void;
  onDeletePolaroid: (id: string) => void;
  onUploadPolaroidPhoto: (id: string, file: File) => void;
  onDropNewPhoto: (side: PageSide, file: File, x: number, y: number) => void;
  onUpdateNote: (id: string, patch: Partial<StickyNoteItem>) => void;
  onDeleteNote: (id: string) => void;
  onUpdateSticker: (id: string, patch: Partial<StickerItem>) => void;
  onDeleteSticker: (id: string) => void;
  onUploadDigicamPhoto?: (file: File) => void;
  onEnableEditMode?: () => void;
  dobbyFreed?: boolean;
  onFreeDobby?: () => void;
  onTriggerHarrySpell?: () => void;
  onFlipPrev?: () => void;
  onFlipNext?: () => void;
  onEdgePointerDown?: (e: React.PointerEvent<HTMLElement>) => void;
  onEdgePointerMove?: (e: React.PointerEvent<HTMLElement>) => void;
  onEdgePointerUp?: (e: React.PointerEvent<HTMLElement>) => void;
}

const GlitterCandleDigit: React.FC<{
  digit: string;
  slotIndex: 0 | 1;
  isEditMode: boolean;
  onChange: (val: string) => void;
  tiltClass?: string;
}> = ({ digit, slotIndex, isEditMode, onChange, tiltClass = '' }) => {
  const clean = digit.trim();
  const stickerSrc =
    clean === '1'
      ? '/assets/stickers/candle_1.png'
      : clean === '6'
        ? '/assets/stickers/candle_6.png'
        : clean === '2'
          ? '/assets/stickers/candle_2.png'
          : clean === '5'
            ? '/assets/stickers/candle_5.png'
            : null;

  return (
    <div
      data-interactive-item="true"
      className={`relative w-22 h-30 flex flex-col items-center justify-center select-none ${tiltClass}`}
    >
      {stickerSrc && !isEditMode ? (
        <img
          src={stickerSrc}
          alt={`Glitter candle ${clean}`}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-contain sticker-cutout-shadow"
        />
      ) : isEditMode ? (
        <div className="flex flex-col items-center gap-1">
          {stickerSrc && (
            <img
              src={stickerSrc}
              alt=""
              referrerPolicy="no-referrer"
              className="w-14 h-20 object-contain opacity-45 pointer-events-none"
            />
          )}
          <input
            type="text"
            value={digit}
            onChange={(e) => onChange(e.target.value)}
            aria-label="Birthday candle number"
            className="w-16 text-center bg-white/90 rounded-lg border border-dashed border-[#967754] font-display font-black text-[42px] leading-none text-[#8f2e28] focus:outline-none shadow-sm"
          />
        </div>
      ) : (
        <div className="relative flex flex-col items-center">
          <span
            className="font-display font-black text-[78px] leading-none tracking-tight select-none sticker-cutout-shadow"
            style={{
              color: slotIndex === 0 ? '#f4cf2a' : '#144c8e',
              WebkitTextStroke: slotIndex === 0 ? '3.5px #8f2e28' : '3.5px #f5eee1',
              textShadow: '0 0 0 4px #ffffff, 0 5px 10px rgba(45, 24, 10, 0.28)',
            }}
          >
            {digit}
          </span>
        </div>
      )}
    </div>
  );
};

const CutoutTileLetter: React.FC<{
  char: string;
  bg?: string;
  fg?: string;
  fontClass?: string;
  rot?: number;
}> = ({
  char,
  bg = 'bg-[#f8f6f2]',
  fg = 'text-[#211f21]',
  fontClass = 'font-display font-black',
  rot = 0,
}) => (
  <span
    style={{ transform: `rotate(${rot}deg)` }}
    className={`inline-flex items-center justify-center px-1.5 py-0.5 min-w-[24px] h-7 text-[20px] leading-none ${bg} ${fg} ${fontClass} border border-[#d9d2c7] shadow-[0_2px_4px_rgba(32,24,22,0.18)]`}
  >
    {char}
  </span>
);

const BookmarkRibbonTag: React.FC<{
  text: string;
  tone?: 'blue' | 'purple';
  isEditMode?: boolean;
  onChangeText?: (val: string) => void;
  className?: string;
}> = ({ text, tone = 'blue', isEditMode = false, onChangeText, className = '' }) => {
  const [inlineEditing, setInlineEditing] = useState(false);
  const bgClass =
    tone === 'purple'
      ? 'bg-gradient-to-b from-[#4f367a] via-[#3d2861] to-[#2b1a47] border-[#b79de0]/60 text-[#f8f3ff]'
      : 'bg-gradient-to-b from-[#294c8e] via-[#1f3a6e] to-[#152952] border-[#96b4eb]/60 text-[#f3f7ff]';

  return (
    <div
      data-interactive-item="true"
      className={`relative flex flex-col items-center justify-between px-1.5 pt-2 pb-3 border shadow-[0_6px_12px_rgba(18,16,32,0.28)] select-none ${bgClass} ${className}`}
      style={{
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)',
      }}
    >
      <span
        aria-hidden="true"
        className="w-2.5 h-2.5 rounded-full bg-[#f5efe2] border border-[#967754] shadow-inner shrink-0"
      />
      {isEditMode || inlineEditing ? (
        <input
          type="text"
          data-no-drag="true"
          value={text}
          onChange={(e) => onChangeText?.(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === 'Enter') setInlineEditing(false);
          }}
          onBlur={() => setInlineEditing(false)}
          autoFocus={inlineEditing && !isEditMode}
          aria-label="Bookmark label"
          className="w-full bg-white/95 text-[#1e2447] text-center font-handwriting text-[11px] font-bold leading-tight px-0.5 py-0.5 rounded-xs border border-white focus:outline-none"
        />
      ) : (
        <span className="w-full text-center font-handwriting text-[12px] font-bold leading-tight tracking-wide break-words">
          {text}
        </span>
      )}
    </div>
  );
};

const SilverHoloStarSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src="/assets/stickers/holo_star_single.png"
    alt=""
    aria-hidden="true"
    referrerPolicy="no-referrer"
    draggable={false}
    className={`pointer-events-none object-contain sticker-cutout-shadow select-none ${className}`}
  />
);

const InkStarAccent: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none select-none font-display text-sm leading-none text-[#2c2840]/80 ${className}`}
  >
    ✦
  </span>
);

const ChocolateHeartCakeSticker: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <img
    src="/assets/stickers/heart_cake_16.png"
    alt=""
    aria-hidden="true"
    referrerPolicy="no-referrer"
    draggable={false}
    className={`pointer-events-none object-contain sticker-cutout-shadow select-none ${className}`}
  />
);

const PartyDrinkSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src="/assets/stickers/drink_blueberry.png"
    alt=""
    aria-hidden="true"
    referrerPolicy="no-referrer"
    draggable={false}
    className={`pointer-events-none object-contain sticker-cutout-shadow select-none ${className}`}
  />
);

const GoodieBagSticker: React.FC<{
  label: string;
  subLabel?: string;
  isEditMode?: boolean;
  onChangeLabel?: (val: string) => void;
  onChangeSubLabel?: (val: string) => void;
  className?: string;
}> = ({ label, subLabel = 'special', isEditMode, onChangeLabel, onChangeSubLabel, className = '' }) => (
  <div
    data-interactive-item="true"
    className={`bg-[#fbf8f2] border-2 border-white shadow-[0_4px_10px_rgba(45,24,10,0.26)] p-1.5 pb-2 rounded-xs flex flex-col items-center pointer-events-auto ${className}`}
  >
    <div className="w-5 h-2.5 border-2 border-b-0 border-[#b5946e] rounded-t-full -mb-0.5" />
    <div className="w-full bg-[#f5eee1] border border-[#d6c2a3] px-2 py-2.5 text-center rounded-[2px]">
      {isEditMode && onChangeSubLabel ? (
        <input
          type="text"
          value={subLabel}
          onChange={(e) => onChangeSubLabel(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-full bg-white/80 text-center font-display italic text-[9px] text-[#4f367a] focus:outline-none"
        />
      ) : (
        <span className="block font-display italic text-[9px] text-[#4f367a] leading-none">
          {subLabel}
        </span>
      )}
      {isEditMode && onChangeLabel ? (
        <input
          type="text"
          value={label}
          onChange={(e) => onChangeLabel(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-full mt-0.5 bg-white/80 text-center font-sans font-bold text-[10px] text-[#2b2017] focus:outline-none"
        />
      ) : (
        <span className="block font-sans font-bold text-[10px] text-[#2b2017] tracking-tight mt-0.5 truncate max-w-[66px]">
          {label}
        </span>
      )}
      <div className="mt-1.5 mx-auto w-10 h-5 rounded-xs paper-gingham-blue border border-[#5f74ab]" />
    </div>
  </div>
);

export const LeftPageFace: React.FC<PageFaceCommonProps> = ({
  spread,
  isEditMode,
  selectedItem = null,
  discoveredEggs = {},
  globalMonochrome = false,
  onEnableEditMode,
  onSelectItem,
  onClearSelection,
  onOpenLightbox,
  onOpenSecretModal,
  onOpenPlayableModal,
  onMarkEggDiscovered,
  onUpdateSpread,
  onUpdatePolaroid,
  onDeletePolaroid,
  onUploadPolaroidPhoto,
  onDropNewPhoto,
  onUpdateNote,
  onDeleteNote,
  onUpdateSticker,
  onDeleteSticker,
  onUploadDigicamPhoto,
  onTriggerHarrySpell,
  onFlipPrev,
  onEdgePointerDown,
  onEdgePointerMove,
  onEdgePointerUp,
}) => {
  const pageRef = useRef<HTMLElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [editingPulledKey, setEditingPulledKey] = useState<string | null>(null);
  const [localPulledPocketKeys, setLocalPulledPocketKeys] = useState<string[]>(() => {
    try {
      const raw = spread.customTexts?.pulledPocketKeys;
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const raw = spread.customTexts?.pulledPocketKeys;
      if (!raw) {
        setLocalPulledPocketKeys([]);
        return;
      }
      const parsed = JSON.parse(raw);
      setLocalPulledPocketKeys(Array.isArray(parsed) ? parsed : []);
    } catch {
      setLocalPulledPocketKeys([]);
    }
  }, [spread.id, spread.customTexts?.pulledPocketKeys]);

  const isFirstSpread = spread.theme === 'cover';
  const isHogwartsSpread = spread.theme === 'hogwarts';
  const isBasketballSpread = spread.theme === 'basketball';
  const isItalianSpread = spread.theme === 'italian';
  const isIndianSpread = spread.theme === 'indian';
  const isFoodSpread = isItalianSpread || isIndianSpread;
  const isFinaleSpread = spread.theme === 'finale';
  const isDenimSpread = spread.theme === 'denim';
  const accent = THEME_ACCENTS[spread.theme] || THEME_ACCENTS.custom;
  const paperClass = isFirstSpread
    ? 'paper-dot-grid'
    : isHogwartsSpread
      ? 'paper-burnt-parchment-hp'
      : spread.paperStyle === 'parchment'
        ? 'paper-parchment'
        : 'paper-grid';

  const hasAnySelection = Boolean(isEditMode && selectedItem);
  const isItemSelected = (type: SelectedItemRef['type'], id: string) =>
    Boolean(
      isEditMode &&
        selectedItem &&
        selectedItem.spreadId === spread.id &&
        selectedItem.type === type &&
        selectedItem.id === id
    );

  const leftPolaroids = spread.polaroids.filter((p) => p.side === 'left');
  const leftNotes = spread.notes.filter((n) => n.side === 'left');
  const leftStickers = (spread.stickers || []).filter((s) => s.side === 'left');
  const leftHiddenNotes = (spread.extraHiddenNotes || []).filter((h) => h.side === 'left');

  const getTxt = (key: string, fallback: string) =>
    spread.customTexts?.[key] ?? fallback;
  const setTxt = (key: string, val: string) =>
    onUpdateSpread({
      customTexts: { ...(spread.customTexts || {}), [key]: val },
    });

  const updateItemPos = (itemId: string, nextPos: SpreadItemPosition) => {
    onUpdateSpread({
      itemPositions: {
        ...(spread.itemPositions || {}),
        [itemId]: nextPos,
      },
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    setDragOver(false);
    if (!isEditMode) return;
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file || !isMediaFile(file) || !pageRef.current) return;
    const rect = pageRef.current.getBoundingClientRect();
    const xPct = Math.max(4, Math.min(58, ((e.clientX - rect.left) / rect.width) * 100 - 15));
    const yPct = Math.max(8, Math.min(64, ((e.clientY - rect.top) / rect.height) * 100 - 15));
    onDropNewPhoto('left', file, Math.round(xPct), Math.round(yPct));
  };

  const updateDigit = (idx: number, val: string) => {
    const next = [...spread.milestoneDigits];
    next[idx] = val.slice(0, 2);
    onUpdateSpread({ milestoneDigits: next });
  };

  const handleBackgroundClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'a, button, input, textarea, select, label, [role="button"], [data-interactive-item], [data-no-flip]'
      )
    ) {
      return;
    }
    if (hasAnySelection && onClearSelection) {
      onClearSelection();
      return;
    }
    if (!isEditMode && onFlipPrev) {
      onFlipPrev();
    }
  };

  return (
    <section
      ref={pageRef}
      onClick={handleBackgroundClick}
      onDragOver={(e) => {
        if (!isEditMode) return;
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      aria-label={`${spread.tabLabel} left page`}
      className={`relative w-full h-full ${paperClass} p-6 border-r border-[#d1c5b0] overflow-hidden ${
        !isEditMode && onFlipPrev ? 'cursor-pointer' : ''
      }`}
    >
      {/* Spine Gutter Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-11 spine-gutter-left z-0"
      />

      {isFirstSpread ? (
        <>
          {/* Warm Kraft Molded Journal Book-Clip Tab Holding Top Center Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 right-2 w-24 h-7 rounded-b-xl bg-gradient-to-b from-[#e8ccb2] to-[#c9a27e] border border-[#96704e] shadow-[0_3px_8px_rgba(45,24,10,0.22),inset_0_2px_2px_rgba(255,255,255,0.5)] z-30"
          />

          {/* Top-Left Torn Red & White Gingham Paper Scrap (matching Front Cover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-[44%] h-[42%] paper-gingham-lavender z-0 opacity-95"
            style={{
              clipPath:
                'polygon(0 0, 96% 0, 82% 24%, 64% 48%, 45% 68%, 22% 84%, 0 94%)',
            }}
          />

          {/* Bottom Edge Torn Purple Polka-Dot Ribbon Strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[18%] paper-purple-polka z-0 opacity-95"
            style={{
              clipPath:
                'polygon(0 28%, 16% 18%, 34% 26%, 54% 12%, 76% 18%, 94% 6%, 100% 10%, 100% 100%, 0 100%)',
            }}
          />

          {/* Photorealistic Glitter Candle Digit #1 (Top-Right Near Spine) */}
          <div className="absolute right-[6%] top-[4%] z-20">
            <GlitterCandleDigit
              digit={spread.milestoneDigits[0] ?? '1'}
              slotIndex={0}
              isEditMode={isEditMode}
              onChange={(val) => updateDigit(0, val)}
              tiltClass="-rotate-4"
            />
          </div>

          {/* Left Half of "HaPpY BiRtHdAy" Varsity Cutout Letters (editable in Edit Mode) */}
          <div
            data-interactive-item={isEditMode ? 'true' : undefined}
            className="absolute right-[2%] top-[30%] z-20 flex flex-col items-end gap-1.5 -rotate-2"
          >
            {isEditMode ? (
              <div className="flex flex-col gap-1 bg-white/95 border border-[#5c48b8] p-1 rounded-xs shadow-sm">
                <input
                  type="text"
                  value={getTxt('openTilesLeftTop', 'HaP')}
                  onChange={(e) => setTxt('openTilesLeftTop', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-16 text-center font-display font-bold text-xs text-[#1e2d5c] border-b border-[#b9b2d4] focus:outline-none"
                />
                <input
                  type="text"
                  value={getTxt('openTilesLeftBot', 'BiR')}
                  onChange={(e) => setTxt('openTilesLeftBot', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-16 text-center font-display font-bold text-xs text-[#4f367a] focus:outline-none"
                />
              </div>
            ) : (
              <>
                <div className="pointer-events-none flex items-center gap-1">
                  {getTxt('openTilesLeftTop', 'HaP')
                    .split('')
                    .map((ch, i) => (
                      <CutoutTileLetter
                        key={i}
                        char={ch}
                        bg={i === 0 ? 'bg-[#1e2d5c]' : i === 1 ? 'bg-[#4f367a]' : 'bg-[#2b4d91]'}
                        fg="text-[#f5f3fb]"
                        fontClass={i === 1 ? 'font-serif-body font-bold' : 'font-display font-black'}
                        rot={i % 2 === 0 ? -3 : 2}
                      />
                    ))}
                </div>
                <div className="pointer-events-none flex items-center gap-1 pr-1">
                  {getTxt('openTilesLeftBot', 'BiR')
                    .split('')
                    .map((ch, i) => (
                      <CutoutTileLetter
                        key={i}
                        char={ch}
                        bg={i === 0 ? 'bg-[#f4f2fa]' : i === 1 ? 'bg-[#1e2d5c]' : 'bg-[#4f367a]'}
                        fg={i === 0 ? 'text-[#1e2d5c]' : 'text-[#f8f5fc]'}
                        fontClass={i === 2 ? 'font-sans font-black' : 'font-display font-black'}
                        rot={i % 2 === 0 ? -2 : 2}
                      />
                    ))}
                </div>
              </>
            )}
          </div>

          {/* Curled Metallic Foil Streamers, Marbled Star & Holographic Silver Stars (All Freely Movable) */}
          <DraggableScrap
            id="coverRibbonL"
            defaultPos={{ x: 4, y: 29, rotation: -8 }}
            pos={spread.itemPositions?.coverRibbonL}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'coverRibbonL')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={84}
            maxY={80}
            zIndexClass="z-20"
            className="w-16 h-20 cursor-grab active:cursor-grabbing"
          >
            <BookmarkRibbonTag
              text={getTxt('coverRibbonLText', 'Chapter I ★')}
              tone="blue"
              isEditMode={isEditMode}
              onChangeText={(val) => setTxt('coverRibbonLText', val)}
              className="w-full h-full"
            />
          </DraggableScrap>
          <DraggableScrap
            id="coverMarbledL"
            defaultPos={{ x: 21, y: 84, rotation: 18 }}
            pos={spread.itemPositions?.coverMarbledL}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverMarbledL')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={88}
            zIndexClass="z-20"
            className="w-12 h-12 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/marbled_star.png"
              alt="Marbled star sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <DraggableScrap
            id="coverHolo1"
            defaultPos={{ x: 3, y: 65, rotation: -12 }}
            pos={spread.itemPositions?.coverHolo1}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverHolo1')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={88}
            zIndexClass="z-20"
            className="w-10 h-10 cursor-grab active:cursor-grabbing"
          >
            <SilverHoloStarSticker className="w-full h-full" />
          </DraggableScrap>
          <DraggableScrap
            id="coverHolo2"
            defaultPos={{ x: 38, y: 84, rotation: 12 }}
            pos={spread.itemPositions?.coverHolo2}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverHolo2')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={88}
            zIndexClass="z-20"
            className="w-9 h-9 cursor-grab active:cursor-grabbing"
          >
            <SilverHoloStarSticker className="w-full h-full" />
          </DraggableScrap>
          <InkStarAccent className="absolute top-[42%] left-[52%] z-10" />
          <InkStarAccent className="absolute top-[22%] left-[60%] rotate-12 z-10" />

          {/* Stamped Kiss Mark & Blueberry Drink Sticker */}
          <DraggableScrap
            id="coverKiss"
            defaultPos={{ x: 54, y: 17, rotation: -6 }}
            pos={spread.itemPositions?.coverKiss}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverKiss')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={88}
            zIndexClass="z-20"
            className="w-10 h-8 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/lipstick_kiss.png"
              alt="Lipstick kiss sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <DraggableScrap
            id="coverDrink"
            defaultPos={{ x: 43, y: 53, rotation: -3 }}
            pos={spread.itemPositions?.coverDrink}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverDrink')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={82}
            maxY={78}
            zIndexClass="z-20"
            className="w-16 h-24 cursor-grab active:cursor-grabbing"
          >
            <PartyDrinkSticker className="w-full h-full" />
          </DraggableScrap>

          {/* Handwritten Doodle Annotations on Dot Grid (Editable in Edit Mode) */}
          {isEditMode ? (
            <input
              type="text"
              value={getTxt('openDoodle1', 'best chaos!')}
              onChange={(e) => setTxt('openDoodle1', e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-[5%] left-[33%] w-24 bg-white/85 border border-dashed border-[#5c48b8] px-1 font-handwriting text-xs text-[#3b2916] z-20 focus:outline-none"
            />
          ) : (
            <p
              aria-hidden="true"
              className="pointer-events-none absolute top-[6%] left-[35%] font-handwriting text-xs leading-tight text-[#3b2916] z-10"
            >
              {getTxt('openDoodle1', 'best chaos!')}
            </p>
          )}
          {isEditMode ? (
            <input
              type="text"
              value={getTxt('openDoodle2', 'cheers & laughs!')}
              onChange={(e) => setTxt('openDoodle2', e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-[49%] left-[64%] w-28 bg-white/85 border border-dashed border-[#5c48b8] px-1 font-handwriting text-xs text-[#3b2916] z-20 focus:outline-none"
            />
          ) : (
            <p
              aria-hidden="true"
              className="pointer-events-none absolute top-[50%] left-[66%] font-handwriting text-xs leading-tight text-[#3b2916] z-10"
            >
              {getTxt('openDoodle2', 'cheers & laughs!')}
            </p>
          )}

          {/* Draggable Silver Canon-Style Retro Digicam at Bottom-Left */}
          {spread.digicam.enabled && (
            <DraggableScrap
              id="digicam"
              defaultPos={{ x: 4, y: 69, rotation: -3 }}
              pos={spread.itemPositions?.digicam}
              isEditMode={isEditMode}
              isSelected={isItemSelected('scrap', 'digicam')}
              hasAnySelection={hasAnySelection}
              containerRef={pageRef}
              onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
              onMove={updateItemPos}
              maxX={64}
              maxY={74}
              zIndexClass="z-20"
            >
              <DigicamFrame
                imageSrc={spread.digicam.imageSrc}
                mediaType={spread.digicam.mediaType}
                photoFit={spread.digicam.photoFit}
                dateStamp={spread.digicam.dateStamp}
                caption={spread.digicam.caption}
                isEditMode={isEditMode}
                monochrome={Boolean(spread.digicam.monochrome)}
                globalMonochrome={globalMonochrome}
                variant="retro_cam"
                onUploadPhoto={(file) => onUploadDigicamPhoto?.(file)}
                onUpdateFit={(photoFit) =>
                  onUpdateSpread({
                    digicam: { ...spread.digicam, photoFit },
                  })
                }
                onToggleMonochrome={() =>
                  onUpdateSpread({
                    digicam: { ...spread.digicam, monochrome: !spread.digicam.monochrome },
                  })
                }
                onUpdateDateStamp={(val) =>
                  onUpdateSpread({
                    digicam: { ...spread.digicam, dateStamp: val },
                  })
                }
                onUpdateCaption={(val) =>
                  onUpdateSpread({
                    digicam: { ...spread.digicam, caption: val },
                  })
                }
                onOpenLightbox={() => onOpenLightbox?.(`digicam-${spread.id}`)}
              />
            </DraggableScrap>
          )}
        </>
      ) : isHogwartsSpread ? (
        <>
          {/* Full-Page Double-Stitched Mat Frame & Visible 3×3 Patterned Cardstock Tile Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border-2 border-[#8e7d63]/75 p-1.5 bg-[#f7f2e8] z-0 shadow-inner"
          >
            <div className="w-full h-full border border-dashed border-[#6e5c94]/65 p-1.5">
              <div className="grid grid-cols-3 grid-rows-3 gap-1.5 w-full h-full">
                <div className="hp-tile-chevron border border-[#96836a]/35" />
                <div className="hp-tile-indigo-stripes border border-[#3d5285]/35" />
                <div className="hp-tile-purple-damask border border-[#5d478f]/35" />
                <div className="hp-tile-parchment-dots border border-[#96836a]/35" />
                <div className="hp-tile-linen border border-[#445b91]/35" />
                <div className="hp-tile-chevron border border-[#96836a]/35" />
                <div className="hp-tile-purple-damask border border-[#5d478f]/35" />
                <div className="hp-tile-night-stars border border-[#2a3363]/55" />
                <div className="hp-tile-parchment-dots border border-[#96836a]/35" />
              </div>
            </div>
          </div>

          {/* Crisp Illustrated Die-Cut Accents Sitting Directly on the Visible Tile Grid (Movable) */}
          <DraggableScrap
            id="hpDecorEnvL"
            defaultPos={{ x: 5, y: 74, rotation: -6 }}
            pos={spread.itemPositions?.hpDecorEnvL}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorEnvL')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={82}
            maxY={82}
            zIndexClass="z-10"
            className="w-22 h-22 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_envelope_sticker.png"
              alt="Hogwarts wax-sealed envelope accent"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <DraggableScrap
            id="hpDecorWandL"
            defaultPos={{ x: 26, y: 19, rotation: -12 }}
            pos={spread.itemPositions?.hpDecorWandL}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorWandL')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={82}
            maxY={82}
            zIndexClass="z-10"
            className="w-20 h-20 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_wand_sticker.png"
              alt="Magic wand accent"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <DraggableScrap
            id="hpDecorSealL"
            defaultPos={{ x: 82, y: 84, rotation: 6 }}
            pos={spread.itemPositions?.hpDecorSealL}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorSealL')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={88}
            zIndexClass="z-10"
            className="w-12 h-12 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_wax_seal.png"
              alt="Wax seal sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          {/* Subtle Washi Tape Holding Top Corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[1.5%] left-[34%] w-16 h-3.5 bg-[#d9d0ec]/90 border-y border-[#7f6ba8]/45 tape-crinkle -rotate-3 z-1"
          />

          {/* Floating Enchanted Great Hall Taper Candles & Warm Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[3%] left-[34%] z-5 animate-hp-candle"
          >
            <div className="flex flex-col items-center">
              <span className="w-2.5 h-3.5 rounded-full bg-gradient-to-t from-[#eb7a24] via-[#ffe070] to-[#fffbe0] shadow-[0_0_12px_rgba(255,204,76,0.95)] animate-candle-flame" />
              <span className="w-2 h-6 bg-[#f7eed7] border border-[#bfa982] rounded-xs shadow-xs" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[32%] right-[11%] z-5 animate-hp-candle"
            style={{ animationDelay: '1.1s' }}
          >
            <div className="flex flex-col items-center">
              <span className="w-2 h-3 rounded-full bg-gradient-to-t from-[#eb7a24] via-[#ffe070] to-[#fffbe0] shadow-[0_0_10px_rgba(255,204,76,0.9)] animate-candle-flame" />
              <span className="w-1.5 h-5 bg-[#f7eed7] border border-[#bfa982] rounded-xs shadow-xs" />
            </div>
          </div>

          {/* Twinkling Magical Starlight Motes Around Margins */}
          {[
            { top: '9%', left: '66%', delay: '0.2s' },
            { top: '34%', left: '34%', delay: '0.9s' },
            { top: '60%', left: '64%', delay: '1.4s' },
            { top: '80%', left: '66%', delay: '0.5s' },
          ].map((mote, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{ top: mote.top, left: mote.left, animationDelay: mote.delay }}
              className="pointer-events-none absolute text-xs text-[#c78f2e] drop-shadow-[0_0_6px_rgba(245,196,81,0.85)] animate-hp-twinkle z-5"
            >
              ✦
            </span>
          ))}

          {/* Perforated Vintage Owl Post Postage Stamp (Top-Right) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[1.5%] right-[4%] px-2.5 py-1.5 bg-[#f2e5c9]/95 border-2 border-dotted border-[#8c7046] rotate-3 scrap-shadow z-15 flex flex-col items-center"
          >
            <span className="font-mono-tabular text-[6.5px] uppercase tracking-[0.2em] text-[#4a3622]">
              OWL POST · 9¾
            </span>
            <span className="font-handwriting text-xs font-bold text-[#3a286e] leading-none mt-0.5">
              Dec 28
            </span>
          </div>

          {/* Silver Binder Clip Edge Accent Along Far-Left Margin */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 top-[40%] w-9 h-16 rounded-r-md bg-gradient-to-b from-[#d8dde8] via-[#eef1f8] to-[#9aa3b5] border border-[#6e7687] shadow-md z-30 flex items-center justify-center"
          >
            <div className="w-3.5 h-9 rounded-xs border-2 border-[#7b8499]/80" />
          </div>

          {/* Rectangular Platform 9¾ Sign Sticker (Click for Animated Ticket Machine, Drag to Move) */}
          <DraggableScrap
            id="hpPlatform"
            defaultPos={{ x: 4, y: 2, rotation: -3 }}
            pos={spread.itemPositions?.hpPlatform}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpPlatform')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={76}
            maxY={82}
            zIndexClass="z-20"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPlayableModal?.('hogwarts_ticket_machine');
              }}
              title="Click to punch a Platform 9¾ ticket · Drag to move"
              className="group w-36 h-26 cursor-grab active:cursor-grabbing hover:scale-105 transition-transform focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_platform_badge.png"
                alt="Platform 9 and 3/4 sign sticker"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-contain sticker-cutout-shadow select-none"
              />
            </button>
          </DraggableScrap>

          {/* Clickable Golden Snitch Sticker -> Opens Playable Quidditch Game! */}
          <DraggableScrap
            id="hpSnitch"
            defaultPos={{ x: 41, y: 4, rotation: -6 }}
            pos={spread.itemPositions?.hpSnitch}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpSnitch')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={78}
            maxY={84}
            zIndexClass="z-20"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onOpenPlayableModal?.('hogwarts_quidditch');
              }}
              title="Click Golden Snitch to play Quidditch! · Drag to move"
              className="group flex flex-col items-center cursor-grab active:cursor-grabbing hover:scale-110 transition-transform focus:outline-none"
            >
              <img
                src="/assets/stickers/hogwarts_owl_snitch.png"
                alt="Golden Snitch sticker"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-24 h-16 object-contain sticker-cutout-shadow select-none animate-snitch-flutter"
              />
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('hpSnitchBadge', 'Quidditch · Snitch')}
                  onChange={(e) => setTxt('hpSnitchBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="-mt-1 w-24 bg-[#faf4e4] border border-[#8c7249] text-center font-mono-tabular text-[7.5px] uppercase text-[#281e3d] focus:outline-none"
                />
              ) : (
                <span className="-mt-1 font-mono-tabular text-[7.5px] uppercase tracking-wider px-1.5 py-0.5 bg-[#f4ebd4]/95 border border-[#8c7249] text-[#322645] shadow-xs group-hover:bg-[#ece4f7]">
                  {getTxt('hpSnitchBadge', 'Quidditch · Snitch')}
                </span>
              )}
            </button>
          </DraggableScrap>

          {/* Die-Cut Sorting Hat Sticker Beneath Platform 9¾ (Click to Sort House) */}
          <DraggableScrap
            id="hpSortingHat"
            defaultPos={{ x: 3.5, y: 21.5, rotation: 0 }}
            pos={spread.itemPositions?.hpSortingHat}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpSortingHat')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={78}
            maxY={80}
            zIndexClass="z-20"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onOpenPlayableModal?.('hogwarts_house');
              }}
              title="Ask the Sorting Hat which Hogwarts House you belong in · Drag to move"
              className="group flex flex-col items-center cursor-grab active:cursor-grabbing hover:-translate-y-1 transition-transform focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_sorting_hat_sticker.png"
                alt="Sorting Hat sticker"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-24 h-24 object-contain sticker-cutout-shadow group-hover:-rotate-6 transition-transform select-none"
              />
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('hpSortingBadge', 'Sorting Hat')}
                  onChange={(e) => setTxt('hpSortingBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="-mt-2 w-22 bg-[#faf4e4] border border-[#8c7249] text-center font-mono-tabular text-[8px] uppercase text-[#322645] focus:outline-none"
                />
              ) : (
                <span className="-mt-2 font-mono-tabular text-[8px] uppercase tracking-wider px-1.5 py-0.5 bg-[#f4ebd4]/95 border border-[#8c7249] text-[#322645] shadow-xs">
                  {getTxt('hpSortingBadge', 'Sorting Hat')}
                </span>
              )}
            </button>
          </DraggableScrap>

          {/* Hedwig Owl Sticker on Top-Right (Click so Owl Sticker Flies In & Delivers Letter!) */}
          <DraggableScrap
            id="hpHedwig"
            defaultPos={{ x: 70, y: 11, rotation: 0 }}
            pos={spread.itemPositions?.hpHedwig}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpHedwig')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={76}
            maxY={78}
            zIndexClass="z-20"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                const letter = spread.hogwartsLetter;
                const hedwig = spread.hedwigSecret;
                if (letter && hedwig) {
                  onOpenSecretModal?.({
                    kind: 'owl_acceptance_delivery',
                    startFlying: true,
                    hedwigHeadline: hedwig.headline,
                    hedwigMessage: hedwig.message,
                    recipientLine: letter.recipientLine,
                    body: letter.body,
                    signOff: letter.signOff,
                    supplies: letter.supplies,
                    onSaveLetter: (patch) =>
                      onUpdateSpread({ hogwartsLetter: { ...letter, ...patch } }),
                    onSaveHedwig: (patch) =>
                      onUpdateSpread({ hedwigSecret: { ...hedwig, ...patch } }),
                  });
                }
              }}
              title="Click Hedwig to deliver your Hogwarts Acceptance Letter · Drag to move"
              className="group flex flex-col items-center cursor-grab active:cursor-grabbing hover:-translate-y-1.5 transition-transform focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_hedwig_sticker.png"
                alt="Hedwig Owl Post sticker"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-28 h-32 object-contain sticker-cutout-shadow select-none"
              />
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('hpOwlBadge', 'Owl Post · Letter')}
                  onChange={(e) => setTxt('hpOwlBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="-mt-2 w-26 bg-[#faf4e4] border border-[#8e744e] text-center font-mono-tabular text-[8px] uppercase text-[#281e3d] focus:outline-none"
                />
              ) : (
                <span className="-mt-2 px-2 py-0.5 bg-[#f8f0dc]/95 border border-[#8e744e] text-[#281e3d] font-mono-tabular text-[8px] uppercase tracking-wider shadow-xs group-hover:bg-[#ece4f7] transition-colors">
                  {getTxt('hpOwlBadge', 'Owl Post · Letter')}
                </span>
              )}
            </button>
          </DraggableScrap>

          {/* Torn Scorched Paper Note Card: Editable Golden Snitch Recipe */}
          <div
            data-interactive-item="true"
            className="absolute top-[37.5%] left-[11%] w-[52%] p-3 bg-[#f1e4c6]/95 torn-burnt-note torn-paper-rough border border-[#8a6a42]/75 -rotate-1 z-15 text-[#281f1a]"
          >
            {isEditMode ? (
              <div className="space-y-1">
                <input
                  type="text"
                  value={getTxt('hpMuddleTitle', 'Golden Snitch Muddle')}
                  onChange={(e) => setTxt('hpMuddleTitle', e.target.value)}
                  className="w-full bg-[#faf6eb] border border-[#b59d74] px-1 font-handwriting text-base font-bold text-[#2c2119] focus:outline-none"
                />
                <input
                  type="text"
                  value={getTxt('hpMuddleSub', 'Potion Prep & Ink Ledger:')}
                  onChange={(e) => setTxt('hpMuddleSub', e.target.value)}
                  className="w-full bg-[#faf6eb] border border-[#b59d74] px-1 font-serif-body italic text-[9px] text-[#423328] focus:outline-none"
                />
                <textarea
                  value={getTxt(
                    'hpMuddleSteps',
                    '1. 1 quill dipped in shimmer ink\n2. 2 winged golden snitch charms\n3. 3 midnight marathon snacks\n4. 16 candles · Top wish sealed'
                  )}
                  onChange={(e) => setTxt('hpMuddleSteps', e.target.value)}
                  rows={4}
                  className="w-full bg-[#faf6eb] border border-[#b59d74] px-1 font-handwriting text-xs leading-tight text-[#2d241e] focus:outline-none"
                />
                <input
                  type="text"
                  value={getTxt(
                    'hpMuddleQuote',
                    '✦ Mischief turns ordinary evenings pure magic.'
                  )}
                  onChange={(e) => setTxt('hpMuddleQuote', e.target.value)}
                  className="w-full bg-[#faf6eb] border border-[#b59d74] px-1 font-handwriting text-[11px] text-[#3d3026] focus:outline-none"
                />
              </div>
            ) : (
              <>
                <p className="font-handwriting text-lg font-bold leading-none text-[#2c2119]">
                  {getTxt('hpMuddleTitle', 'Golden Snitch Muddle')}
                </p>
                <p className="font-serif-body italic text-[9.5px] leading-tight text-[#423328] mt-1">
                  {getTxt('hpMuddleSub', 'Potion Prep & Ink Ledger:')}
                </p>
                <p className="font-handwriting text-[13px] leading-[1.15] text-[#2d241e] mt-1 whitespace-pre-line">
                  {getTxt(
                    'hpMuddleSteps',
                    '1. 1 quill dipped in shimmer ink\n2. 2 winged golden snitch charms\n3. 3 midnight marathon snacks\n4. 16 candles · Top wish sealed'
                  )}
                </p>
                <p className="font-handwriting text-[12px] leading-tight text-[#3d3026] mt-1.5">
                  {getTxt(
                    'hpMuddleQuote',
                    '✦ Mischief turns ordinary evenings pure magic.'
                  )}
                </p>
              </>
            )}
          </div>

          {/* Bubbling Potions Cauldron Sticker (Bottom-Left -> Opens Potions Brewing Game!) */}
          <DraggableScrap
            id="hpCauldron"
            defaultPos={{ x: 3, y: 69, rotation: 0 }}
            pos={spread.itemPositions?.hpCauldron}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpCauldron')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={78}
            maxY={72}
            zIndexClass="z-20"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onOpenPlayableModal?.('hogwarts_potions');
              }}
              title="Click Cauldron to brew a Sweet 16 Potion! · Drag to move"
              className="group flex flex-col items-center cursor-grab active:cursor-grabbing p-1 transition-transform duration-150 group-hover:scale-[1.03] focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_cauldron_sticker.png"
                alt="Bubbling potion cauldron sticker"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-24 h-24 object-contain sticker-cutout-shadow select-none"
              />
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('hpPotionsBadge', 'Brew Potions')}
                  onChange={(e) => setTxt('hpPotionsBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="-mt-2 w-22 bg-[#faf4e4] border border-[#7c6038] text-center font-mono-tabular text-[7.5px] uppercase text-[#2d2240] focus:outline-none"
                />
              ) : (
                <span className="-mt-2 px-2 py-0.5 bg-[#efe4f7]/95 border border-[#7b659e] font-mono-tabular text-[7.5px] uppercase tracking-wider text-[#2d2240] shadow-xs group-hover:bg-[#3f2f69] group-hover:text-[#faf4e8] transition-colors">
                  {getTxt('hpPotionsBadge', 'Brew Potions')}
                </span>
              )}
            </button>
          </DraggableScrap>

          {/* Harry Potter Sticker Positioned Inside Safe Page Bounds -> Click for Live Wand Happy Birthday Spell! */}
          <DraggableScrap
            id="hpHarry"
            defaultPos={{ x: 67, y: 47, rotation: 0 }}
            pos={spread.itemPositions?.hpHarry}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpHarry')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={76}
            maxY={64}
            zIndexClass="z-30"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onTriggerHarrySpell?.();
              }}
              title="Click Harry Potter to cast the glowing Happy Birthday wand spell! · Drag to move"
              className="group flex flex-col items-center p-1 cursor-grab active:cursor-grabbing transition-transform duration-150 group-hover:scale-[1.03] focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_harry_sticker.png"
                alt="Harry Potter casting a spell"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-[88px] h-[108px] object-contain sticker-cutout-shadow select-none"
              />
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('hpHarryBadge', 'Cast Wand Spell ✨')}
                  onChange={(e) => setTxt('hpHarryBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-1 w-28 bg-[#faf4e4] border border-[#9683be] text-center font-mono-tabular text-[8px] uppercase text-[#2d2747] focus:outline-none"
                />
              ) : (
                <span className="mt-1 px-2 py-0.5 bg-[#2d2747] text-[#f5ecd7] border border-[#9683be] font-mono-tabular text-[8px] uppercase tracking-wider shadow-md group-hover:bg-[#493875] whitespace-nowrap">
                  {getTxt('hpHarryBadge', 'Cast Wand Spell ✨')}
                </span>
              )}
            </button>
          </DraggableScrap>

          {/* Die-Cut Gold "Harry Potter" Wordmark Sticker (Safely Inside Bottom-Right) */}
          <DraggableScrap
            id="hpTitle"
            defaultPos={{ x: 58, y: 74, rotation: -2 }}
            pos={spread.itemPositions?.hpTitle}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpTitle')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={68}
            maxY={75}
            zIndexClass="z-20"
          >
            <img
              src="/assets/stickers/hp_title_sticker.png"
              alt="Harry Potter gold wordmark sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-32 h-20 object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
        </>
      ) : (
        <>
          {/* Layered Hand-Torn Patterned Paper Scraps: Crispy Pizza Gingham Collage for Food, Lavender/Blue for Rest */}
          {isFoodSpread ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-20 right-0 h-44 paper-script-scrap torn-paper-rough opacity-90 -rotate-1 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-32 -left-4 w-56 h-52 paper-gingham-kraft torn-paper-rough opacity-85 -rotate-3 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-16 right-4 w-52 h-44 paper-gingham-red torn-paper-rough opacity-90 rotate-2 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 inset-x-0 h-16 bg-[#f7f2e7] torn-paper-rough opacity-92 z-0 shadow-xs paper-fibers"
              />
              {/* Torn Ruled Order Checklist Scrap */}
              <div
                data-interactive-item="true"
                className="absolute bottom-[5%] left-[4%] w-42 bg-[#faf4e8] border border-[#b5946e] p-2 shadow-sm -rotate-2 z-15 paper-ruled"
              >
                {isEditMode ? (
                  <div className="space-y-1">
                    <input
                      type="text"
                      value={getTxt('foodOrderTitle', 'Order · Taste Test')}
                      onChange={(e) => setTxt('foodOrderTitle', e.target.value)}
                      className="w-full bg-white/80 border border-[#d6c2a3] px-1 font-mono-tabular text-[7.5px] uppercase text-[#8f2e28] focus:outline-none"
                    />
                    <textarea
                      value={getTxt(
                        'foodOrderItems',
                        isItalianSpread
                          ? '☑ Truffle Pasta  ☑ Pizza\n☑ Cheesecake  ☑ Tiramisu'
                          : '☑ Pani Puri  ☑ Dahi Chaat\n☑ Garlic Naan  ☑ Hot Chai'
                      )}
                      onChange={(e) => setTxt('foodOrderItems', e.target.value)}
                      rows={2}
                      className="w-full bg-white/80 border border-[#d6c2a3] px-1 font-handwriting text-xs leading-tight text-[#2b2017] focus:outline-none"
                    />
                  </div>
                ) : (
                  <>
                    <p className="font-mono-tabular text-[7.5px] uppercase tracking-widest text-[#8f2e28] border-b border-dashed border-[#c7b393] pb-0.5 mb-1">
                      {getTxt('foodOrderTitle', 'Order · Taste Test')}
                    </p>
                    <p className="font-handwriting text-xs leading-tight text-[#2b2017] whitespace-pre-line">
                      {getTxt(
                        'foodOrderItems',
                        isItalianSpread
                          ? '☑ Truffle Pasta  ☑ Pizza\n☑ Cheesecake  ☑ Tiramisu'
                          : '☑ Pani Puri  ☑ Dahi Chaat\n☑ Garlic Naan  ☑ Hot Chai'
                      )}
                    </p>
                  </>
                )}
              </div>
              {/* Tap Food Stickers Hint Ribbon */}
              <div
                data-interactive-item="true"
                className="absolute top-3 left-5 px-2.5 py-1 bg-[#f7f0e0]/95 border border-[#b5946e] shadow-xs -rotate-2 z-15"
              >
                {isEditMode ? (
                  <input
                    type="text"
                    value={getTxt(
                      'foodStickerHint',
                      'Tap any food sticker for receipt & recipe ★'
                    )}
                    onChange={(e) => setTxt('foodStickerHint', e.target.value)}
                    className="w-56 bg-white/80 font-mono-tabular text-[8px] uppercase text-[#8f2e28] focus:outline-none"
                  />
                ) : (
                  <span className="font-mono-tabular text-[8px] uppercase tracking-[0.14em] text-[#8f2e28]">
                    {getTxt(
                      'foodStickerHint',
                      'Tap any food sticker for receipt & recipe ★'
                    )}
                  </span>
                )}
              </div>
            </>
          ) : isFinaleSpread ? (
            <>
              {/* Realistic Layered Keepsake Vault Background: Torn Script, Red Gingham & Masking Tape */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-4 w-56 h-44 paper-gingham-red torn-paper-rough opacity-90 -rotate-4 z-0 scrapbook-deep-shadow"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-5 w-48 h-32 paper-script-scrap torn-paper-rough opacity-85 rotate-3 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[18%] left-[12%] w-[74%] h-[36%] paper-script-scrap opacity-42 -rotate-2 z-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-6 w-14 h-4 bg-[#dfd3b8]/88 border-y border-[#b5a382]/50 tape-crinkle -rotate-12 z-15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[40%] right-5 w-12 h-12 glue-mark z-0"
              />

              {/* Top Keepsake Header Scrap */}
              <div className="relative z-15 inline-flex items-center gap-1.5 bg-[#f7f1e3]/95 border border-[#bca782] px-3 py-1 shadow-xs -rotate-2 torn-paper-edge">
                <span className="w-2 h-2 rounded-full bg-[#b83a32]" aria-hidden="true" />
                {isEditMode ? (
                  <input
                    type="text"
                    value={getTxt('finVaultTag', 'Sweet 16 · Keepsake Vault')}
                    onChange={(e) => setTxt('finVaultTag', e.target.value)}
                    className="w-44 bg-white/80 font-mono-tabular text-[8.5px] uppercase tracking-[0.16em] text-[#2b2017] focus:outline-none"
                  />
                ) : (
                  <span className="font-mono-tabular text-[8.5px] uppercase tracking-[0.16em] text-[#2b2017]">
                    {getTxt('finVaultTag', 'Sweet 16 · Keepsake Vault')}
                  </span>
                )}
              </div>

              {/* Realistic Layered Stitched Pocket Holding Clickable Folded Letters, Gifts, Tiny Photos & Custom Items */}
              {(() => {
                const pulledPocketKeys: string[] = isEditMode
                  ? (() => {
                      try {
                        const raw = spread.customTexts?.pulledPocketKeys;
                        if (!raw) return [];
                        const parsed = JSON.parse(raw);
                        return Array.isArray(parsed) ? parsed : [];
                      } catch {
                        return [];
                      }
                    })()
                  : localPulledPocketKeys;
                const setPulledPocketKeys = (next: string[]) => {
                  if (isEditMode) {
                    setTxt('pulledPocketKeys', JSON.stringify(next));
                  } else {
                    setLocalPulledPocketKeys(next);
                  }
                };

                const letterTitle = getTxt('finPocketLetterTitle', 'For Always ♡');
                const letterBody = getTxt(
                  'finPocketLetterBody',
                  'Every single memory tucked inside these pages is saved just for you—from midnight snacks to Hogwarts marathons and courtside cheers. Keep opening this pocket whenever you need a reminder of how loved you are!'
                );
                const hiddenNoteTitle =
                  spread.extraHiddenNotes?.[0]?.label || 'Secret P.S. Note';
                const hiddenNoteBody =
                  spread.extraHiddenNotes?.[0]?.secretBody ||
                  'No matter how fast time moves after 16, you will always have your favorite hype-person waiting with snacks and bad jokes.';
                const couponTitle =
                  spread.extraHiddenNotes?.[1]?.label || 'Golden Gift Coupon';
                const couponBody =
                  spread.extraHiddenNotes?.[1]?.secretBody ||
                  'Good for one no-questions-asked birthday adventure of your choice—Italian, chaat, hoops, or a full Hogwarts marathon!';
                const photo1Id = `pocket-slot-${spread.id}-photo1`;
                const photo1Src = spread.customTexts?.finPocketPhoto1Src ?? '';
                const photo1Title = getTxt('finPocketPhoto1Title', 'sweet 16 ♡');
                const photo1Mono = spread.customTexts?.finPocketPhoto1Mono === 'true';
                const photo2Id = `pocket-slot-${spread.id}-photo2`;
                const photo2Src = spread.customTexts?.finPocketPhoto2Src ?? '';
                const photo2Title = getTxt('finPocketPhoto2Title', 'blooms ✦');
                const photo2Mono = spread.customTexts?.finPocketPhoto2Mono === 'true';

                const handleUploadPocketPhoto = async (slotKey: string, file: File) => {
                  try {
                    const { src, mediaType } = await processUploadedMedia(file);
                    if (slotKey === 'photo1') {
                      onUpdateSpread({
                        customTexts: {
                          ...(spread.customTexts || {}),
                          finPocketPhoto1Src: src,
                          finPocketPhoto1MediaType: mediaType,
                        },
                      });
                    } else if (slotKey === 'photo2') {
                      onUpdateSpread({
                        customTexts: {
                          ...(spread.customTexts || {}),
                          finPocketPhoto2Src: src,
                          finPocketPhoto2MediaType: mediaType,
                        },
                      });
                    } else if (slotKey.startsWith('custom-')) {
                      const cid = slotKey.slice('custom-'.length);
                      onUpdateSpread({
                        pocketItems: (spread.pocketItems || []).map((item) =>
                          item.id === cid
                            ? { ...item, imageSrc: src, mediaType }
                            : item
                        ),
                      });
                    }
                  } catch {
                    // ignore invalid file
                  }
                };

                const togglePocketPhotoMono = (slotKey: string) => {
                  if (slotKey === 'photo1') {
                    setTxt('finPocketPhoto1Mono', photo1Mono ? 'false' : 'true');
                  } else if (slotKey === 'photo2') {
                    setTxt('finPocketPhoto2Mono', photo2Mono ? 'false' : 'true');
                  } else if (slotKey.startsWith('custom-')) {
                    const cid = slotKey.slice('custom-'.length);
                    onUpdateSpread({
                      pocketItems: (spread.pocketItems || []).map((item) =>
                        item.id === cid ? { ...item, monochrome: !item.monochrome } : item
                      ),
                    });
                  }
                };

                const openModalForKey = (key: string) => {
                  if (key === 'letter') {
                    onOpenSecretModal?.({
                      kind: 'floating_letter',
                      label: letterTitle,
                      whisper: letterBody,
                      onSave: (patch) =>
                        onUpdateSpread({
                          customTexts: {
                            ...(spread.customTexts || {}),
                            ...(patch.label !== undefined
                              ? { finPocketLetterTitle: patch.label }
                              : {}),
                            ...(patch.whisper !== undefined
                              ? { finPocketLetterBody: patch.whisper }
                              : {}),
                          },
                        }),
                    });
                    return;
                  }
                  if (key === 'secret') {
                    const note = spread.extraHiddenNotes?.[0];
                    onOpenSecretModal?.({
                      kind: 'easter_egg',
                      label: hiddenNoteTitle,
                      secretTitle:
                        note?.secretTitle || 'One Extra Note Tucked Inside',
                      secretBody: hiddenNoteBody,
                      onSave: note
                        ? (patch) =>
                            onUpdateSpread({
                              extraHiddenNotes: (spread.extraHiddenNotes || []).map(
                                (n) =>
                                  n.id === note.id
                                    ? {
                                        ...n,
                                        label: patch.label ?? n.label,
                                        secretTitle:
                                          patch.secretTitle ?? n.secretTitle,
                                        secretBody:
                                          patch.secretBody ?? n.secretBody,
                                      }
                                    : n
                              ),
                            })
                        : undefined,
                    });
                    return;
                  }
                  if (key === 'coupon') {
                    const coupon = spread.extraHiddenNotes?.[1];
                    onOpenSecretModal?.({
                      kind: 'easter_egg',
                      label: couponTitle,
                      secretTitle:
                        coupon?.secretTitle || 'Secret Sweet 16 Gift Coupon',
                      secretBody: couponBody,
                      onSave: coupon
                        ? (patch) =>
                            onUpdateSpread({
                              extraHiddenNotes: (spread.extraHiddenNotes || []).map(
                                (n) =>
                                  n.id === coupon.id
                                    ? {
                                        ...n,
                                        label: patch.label ?? n.label,
                                        secretTitle:
                                          patch.secretTitle ?? n.secretTitle,
                                        secretBody:
                                          patch.secretBody ?? n.secretBody,
                                      }
                                    : n
                              ),
                            })
                        : undefined,
                    });
                    return;
                  }
                  if (key === 'photo1') {
                    if (photo1Src) onOpenLightbox?.(photo1Id);
                    return;
                  }
                  if (key === 'photo2') {
                    if (photo2Src) onOpenLightbox?.(photo2Id);
                    return;
                  }
                  if (key.startsWith('custom-')) {
                    const cid = key.slice('custom-'.length);
                    const ci = (spread.pocketItems || []).find((x) => x.id === cid);
                    if (!ci) return;
                    if (ci.kind === 'photo' && ci.imageSrc) {
                      onOpenLightbox?.(`pocket-photo-${ci.id}`);
                    } else {
                      onOpenSecretModal?.({
                        kind: 'easter_egg',
                        label: ci.kind === 'gift' ? 'Pocket Gift' : 'Pocket Card',
                        secretTitle: ci.title,
                        secretBody: ci.body,
                        onSave: (patch) =>
                          onUpdateSpread({
                            pocketItems: (spread.pocketItems || []).map((item) =>
                              item.id === ci.id
                                ? {
                                    ...item,
                                    title: patch.secretTitle ?? item.title,
                                    body: patch.secretBody ?? item.body,
                                  }
                                : item
                            ),
                          }),
                      });
                    }
                  }
                };

                const updatePocketSlotNote = (
                  key: string,
                  patch: { title?: string; body?: string }
                ) => {
                  if (key === 'letter') {
                    onUpdateSpread({
                      customTexts: {
                        ...(spread.customTexts || {}),
                        ...(patch.title !== undefined
                          ? { finPocketLetterTitle: patch.title }
                          : {}),
                        ...(patch.body !== undefined
                          ? { finPocketLetterBody: patch.body }
                          : {}),
                      },
                    });
                    return;
                  }
                  if (key === 'photo1' && patch.title !== undefined) {
                    setTxt('finPocketPhoto1Title', patch.title);
                    return;
                  }
                  if (key === 'photo2' && patch.title !== undefined) {
                    setTxt('finPocketPhoto2Title', patch.title);
                    return;
                  }
                  if (key === 'secret' && spread.extraHiddenNotes?.[0]) {
                    const targetId = spread.extraHiddenNotes[0].id;
                    onUpdateSpread({
                      extraHiddenNotes: (spread.extraHiddenNotes || []).map((n) =>
                        n.id === targetId
                          ? {
                              ...n,
                              label: patch.title ?? n.label,
                              secretBody: patch.body ?? n.secretBody,
                            }
                          : n
                      ),
                    });
                    return;
                  }
                  if (key === 'coupon' && spread.extraHiddenNotes?.[1]) {
                    const targetId = spread.extraHiddenNotes[1].id;
                    onUpdateSpread({
                      extraHiddenNotes: (spread.extraHiddenNotes || []).map((n) =>
                        n.id === targetId
                          ? {
                              ...n,
                              label: patch.title ?? n.label,
                              secretBody: patch.body ?? n.secretBody,
                            }
                          : n
                      ),
                    });
                    return;
                  }
                  if (key.startsWith('custom-')) {
                    const cid = key.slice('custom-'.length);
                    onUpdateSpread({
                      pocketItems: (spread.pocketItems || []).map((item) =>
                        item.id === cid
                          ? {
                              ...item,
                              title: patch.title ?? item.title,
                              body: patch.body ?? item.body,
                            }
                          : item
                      ),
                    });
                  }
                };

                const pulledDefaults = [
                  { x: 5, y: 8, rotation: -3 },
                  { x: 47, y: 9, rotation: 3 },
                  { x: 26, y: 15, rotation: -1 },
                  { x: 9, y: 21, rotation: 2 },
                  { x: 44, y: 22, rotation: -2 },
                ];

                return (
                  <>
                    <div className="absolute inset-x-3.5 bottom-[3.5%] h-[58%] z-20">
                      <LayeredKeepsakePocket
                        pocketTitle={getTxt('finPocketTitle', 'Keepsakes & Secret Notes')}
                        letterTitle={letterTitle}
                        letterBody={letterBody}
                        hiddenNoteTitle={hiddenNoteTitle}
                        hiddenNoteBody={hiddenNoteBody}
                        couponTitle={couponTitle}
                        couponBody={couponBody}
                        photo1Id={photo1Id}
                        photo1Src={photo1Src}
                        photo1Title={photo1Title}
                        photo1Monochrome={photo1Mono}
                        photo2Id={photo2Id}
                        photo2Src={photo2Src}
                        photo2Title={photo2Title}
                        photo2Monochrome={photo2Mono}
                        globalMonochrome={globalMonochrome}
                        customItems={spread.pocketItems || []}
                        pulledKeys={pulledPocketKeys}
                        isEditMode={isEditMode}
                        onUpdatePocketTitle={
                          isEditMode ? (val) => setTxt('finPocketTitle', val) : undefined
                        }
                        onUpdateSlotNote={isEditMode ? updatePocketSlotNote : undefined}
                        onUploadSlotPhoto={isEditMode ? handleUploadPocketPhoto : undefined}
                        onToggleSlotMonochrome={isEditMode ? togglePocketPhotoMono : undefined}
                        onOpenPhoto={(pid) => onOpenLightbox?.(pid)}
                        onPullOutItem={(key) => {
                          if (!pulledPocketKeys.includes(key)) {
                            setPulledPocketKeys([...pulledPocketKeys, key]);
                          }
                        }}
                        onTuckBackItem={(key) =>
                          setPulledPocketKeys(pulledPocketKeys.filter((k) => k !== key))
                        }
                        onTuckAllItems={() => setPulledPocketKeys([])}
                        onAddCustomItem={
                          isEditMode
                            ? (item) =>
                                onUpdateSpread({
                                  pocketItems: [...(spread.pocketItems || []), item],
                                })
                            : undefined
                        }
                        onRemoveCustomItem={
                          isEditMode
                            ? (id) => {
                                const k = `custom-${id}`;
                                onUpdateSpread({
                                  pocketItems: (spread.pocketItems || []).filter(
                                    (ci) => ci.id !== id
                                  ),
                                  customTexts: {
                                    ...(spread.customTexts || {}),
                                    pulledPocketKeys: JSON.stringify(
                                      pulledPocketKeys.filter((pk) => pk !== k)
                                    ),
                                  },
                                });
                              }
                            : undefined
                        }
                        onOpenCustomItem={(item) =>
                          openModalForKey(`custom-${item.id}`)
                        }
                        onOpenFoldedLetter={() => openModalForKey('letter')}
                        onOpenHiddenNote={() => openModalForKey('secret')}
                        onOpenCouponNote={() => openModalForKey('coupon')}
                      />
                    </div>

                    {/* Pulled-Out Keepsake Cards Staying Open & Editable/Draggable Right on the Page */}
                    {pulledPocketKeys.map((key, idx) => {
                      let kind: 'letter' | 'gift' | 'note' | 'photo' = 'note';
                      let title = '';
                      let body = '';
                      let imgSrc = '';
                      let imgMono = false;

                      if (key === 'letter') {
                        kind = 'letter';
                        title = letterTitle;
                        body = letterBody;
                      } else if (key === 'coupon') {
                        kind = 'gift';
                        title = couponTitle;
                        body = couponBody;
                      } else if (key === 'secret') {
                        kind = 'note';
                        title = hiddenNoteTitle;
                        body = hiddenNoteBody;
                      } else if (key === 'photo1') {
                        kind = 'photo';
                        title = photo1Title;
                        imgSrc = photo1Src;
                        imgMono = photo1Mono;
                      } else if (key === 'photo2') {
                        kind = 'photo';
                        title = photo2Title;
                        imgSrc = photo2Src;
                        imgMono = photo2Mono;
                      } else if (key.startsWith('custom-')) {
                        const cid = key.slice('custom-'.length);
                        const ci = (spread.pocketItems || []).find((x) => x.id === cid);
                        if (!ci) return null;
                        kind = ci.kind;
                        title = ci.title;
                        body = ci.body;
                        imgSrc = ci.imageSrc || '';
                        imgMono = Boolean(ci.monochrome);
                      } else {
                        return null;
                      }

                      const defPos = pulledDefaults[idx % pulledDefaults.length];
                      const scrapId = `pulledPocket-${key}`;
                      const isEditingCard = isEditMode && (isEditMode || editingPulledKey === key);
                      const isGray = Boolean(globalMonochrome || imgMono);
                      const cardStyle =
                        kind === 'gift'
                          ? 'bg-gradient-to-br from-[#faf0c8] via-[#f5e29e] to-[#edd079] border-2 border-[#b88628] text-[#3a2606]'
                          : kind === 'photo'
                            ? 'bg-[#fcf9f2] border border-[#c9bda6] text-[#28213a]'
                            : kind === 'note'
                              ? 'torn-burnt-note border border-[#ad8e63] text-[#332215]'
                              : 'bg-[#fbf5e6] border border-[#bfae8b] text-[#261f38] paper-ruled';

                      return (
                        <DraggableScrap
                          key={scrapId}
                          id={scrapId}
                          defaultPos={defPos}
                          pos={spread.itemPositions?.[scrapId]}
                          isEditMode={isEditMode}
                          alwaysDraggable
                          allowButtonDrag
                          isSelected={isItemSelected('scrap', scrapId)}
                          hasAnySelection={hasAnySelection}
                          containerRef={pageRef}
                          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
                          onMove={updateItemPos}
                          maxX={62}
                          maxY={72}
                          zIndexClass="z-35"
                        >
                          <div
                            className={`w-[215px] p-2.5 shadow-[0_14px_28px_rgba(16,12,28,0.34)] select-none ${
                              isEditMode ? 'cursor-grab active:cursor-grabbing' : ''
                            } animate-pocket-pull-out ${cardStyle}`}
                          >
                            <div className="flex items-center justify-between gap-1 border-b border-dashed border-black/15 pb-1 mb-1.5">
                              <span className="font-mono-tabular text-[7px] uppercase tracking-wider font-bold opacity-80">
                                {kind === 'gift'
                                  ? '🎁 Gift Coupon'
                                  : kind === 'photo'
                                    ? '📷 Pocket Photo'
                                    : kind === 'letter'
                                      ? '💌 Folded Letter'
                                      : '📝 Secret Note'}
                              </span>
                              <div className="flex items-center gap-1">
                                {isEditMode && (
                                  <button
                                    type="button"
                                    data-no-drag="true"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingPulledKey((curr) => (curr === key ? null : key));
                                    }}
                                    className="px-1.5 py-0.5 bg-white/85 hover:bg-white border border-black/20 font-mono-tabular text-[6.5px] uppercase cursor-pointer"
                                  >
                                    {editingPulledKey === key ? 'Save' : 'Edit'}
                                  </button>
                                )}
                                {isEditMode && kind === 'photo' && imgSrc && (
                                  <button
                                    type="button"
                                    data-no-drag="true"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      togglePocketPhotoMono(key);
                                    }}
                                    className={`px-1.5 py-0.5 border font-mono-tabular text-[6.5px] uppercase cursor-pointer ${
                                      isGray
                                        ? 'bg-[#1c1f2e] border-[#1c1f2e] text-white'
                                        : 'bg-white/85 border-black/20 text-[#28213a]'
                                    }`}
                                  >
                                    B&amp;W
                                  </button>
                                )}
                                {(kind !== 'photo' || Boolean(imgSrc)) && (
                                  <button
                                    type="button"
                                    data-no-drag="true"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openModalForKey(key);
                                    }}
                                    className="px-1.5 py-0.5 bg-white/80 hover:bg-white border border-black/20 font-mono-tabular text-[6.5px] uppercase cursor-pointer"
                                  >
                                    Full
                                  </button>
                                )}
                                <button
                                  type="button"
                                  data-no-drag="true"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (editingPulledKey === key) setEditingPulledKey(null);
                                    setPulledPocketKeys(
                                      pulledPocketKeys.filter((pk) => pk !== key)
                                    );
                                  }}
                                  className="px-1.5 py-0.5 bg-[#2b2017] hover:bg-[#3d2e21] text-[#f7f0e0] font-mono-tabular text-[6.5px] uppercase cursor-pointer"
                                >
                                  Tuck
                                </button>
                              </div>
                            </div>

                            {kind === 'photo' ? (
                              <div>
                                {imgSrc ? (
                                  <div className="relative w-full h-24 bg-[#e2d7c5] overflow-hidden border border-[#d1c3ab] group/pcard">
                                    <img
                                      src={imgSrc}
                                      alt={title}
                                      referrerPolicy="no-referrer"
                                      draggable={false}
                                      className={`w-full h-full object-cover transition-[filter] duration-200 ${
                                        isGray ? 'grayscale contrast-[1.08]' : ''
                                      }`}
                                    />
                                    {isEditMode && (
                                      <label
                                        data-no-drag="true"
                                        onClick={(e) => e.stopPropagation()}
                                        className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-white/90 hover:bg-white border border-[#9682ba] text-[#28213a] font-mono-tabular text-[6.5px] uppercase cursor-pointer shadow-xs opacity-90"
                                      >
                                        Swap
                                        <input
                                          type="file"
                                          accept="image/*,video/*"
                                          className="hidden"
                                          onChange={(e) => {
                                            const f = e.target.files?.[0];
                                            if (f) void handleUploadPocketPhoto(key, f);
                                            e.target.value = '';
                                          }}
                                        />
                                      </label>
                                    )}
                                  </div>
                                ) : isEditMode ? (
                                  <label
                                    data-no-drag="true"
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-full h-24 border-2 border-dashed border-[#8094c4] bg-[#eef2fb] hover:bg-[#e3eaf9] flex flex-col items-center justify-center gap-1 cursor-pointer text-[#1e2d5c]"
                                  >
                                    <Upload className="w-4 h-4" />
                                    <span className="font-mono-tabular text-[8px] uppercase font-bold">
                                      Add Pocket Photo
                                    </span>
                                    <input
                                      type="file"
                                      accept="image/*,video/*"
                                      className="hidden"
                                      onChange={(e) => {
                                        const f = e.target.files?.[0];
                                        if (f) void handleUploadPocketPhoto(key, f);
                                        e.target.value = '';
                                      }}
                                    />
                                  </label>
                                ) : (
                                  <div className="w-full h-24 border border-dashed border-[#8094c4]/60 bg-[#eef2fb] flex items-center justify-center text-[#1e2d5c]/65">
                                    <Camera className="w-4 h-4" />
                                  </div>
                                )}
                                {isEditingCard ? (
                                  <input
                                    type="text"
                                    data-no-drag="true"
                                    value={title}
                                    onChange={(e) => updatePocketSlotNote(key, { title: e.target.value })}
                                    onClick={(e) => e.stopPropagation()}
                                    onKeyDown={(e) => e.stopPropagation()}
                                    className="w-full mt-1 bg-white/90 border border-[#9682ba] px-1.5 py-0.5 font-handwriting text-base font-bold text-center text-[#241c38] focus:outline-none"
                                  />
                                ) : (
                                  <p className="font-handwriting text-base font-bold leading-tight mt-1 text-center truncate">
                                    {title}
                                  </p>
                                )}
                              </div>
                            ) : isEditingCard ? (
                              <div className="space-y-1">
                                <input
                                  type="text"
                                  data-no-drag="true"
                                  value={title}
                                  onChange={(e) => updatePocketSlotNote(key, { title: e.target.value })}
                                  onClick={(e) => e.stopPropagation()}
                                  onKeyDown={(e) => e.stopPropagation()}
                                  className="w-full bg-white/85 border border-black/20 px-1.5 py-0.5 font-display font-bold text-xs text-[#241c38] focus:outline-none"
                                />
                                <textarea
                                  data-no-drag="true"
                                  rows={3}
                                  value={body}
                                  onChange={(e) => updatePocketSlotNote(key, { body: e.target.value })}
                                  onClick={(e) => e.stopPropagation()}
                                  onKeyDown={(e) => e.stopPropagation()}
                                  className="w-full bg-white/85 border border-black/20 px-1.5 py-0.5 font-handwriting text-[15px] leading-snug text-[#261f38] resize-none focus:outline-none"
                                />
                              </div>
                            ) : (
                              <div>
                                <p className="font-display font-bold text-xs leading-tight mb-1">
                                  {title}
                                </p>
                                <p className="font-handwriting text-[15px] leading-snug line-clamp-4">
                                  {body}
                                </p>
                              </div>
                            )}
                          </div>
                        </DraggableScrap>
                      );
                    })}
                  </>
                );
              })()}
            </>
          ) : isDenimSpread ? (
            <>
              {/* Layered Indigo Chambray, Kraft Paper & Denim Collage Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -left-5 w-60 h-44 paper-denim-chambray torn-paper-rough opacity-85 -rotate-4 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 right-6 w-44 h-28 paper-kraft-scrap torn-paper-rough opacity-85 rotate-4 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[32%] left-4 w-56 h-48 paper-gingham-blue torn-paper-rough opacity-65 -rotate-2 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-12 right-5 w-48 h-40 paper-polka-lavender torn-paper-rough opacity-82 rotate-3 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 -left-4 w-20 h-5 bg-[#dfd3b8]/88 -rotate-45 border-y border-[#b5a382]/50 tape-crinkle z-10"
              />

              {/* Page 08 Photo Booth Tag */}
              <div className="relative z-15 inline-flex items-center gap-1.5 bg-[#f7f4fb]/95 border border-[#8e7fb5] px-3 py-1 shadow-xs -rotate-2 torn-paper-edge">
                <span className="w-2 h-2 rounded-full bg-[#4f367a]" aria-hidden="true" />
                {isEditMode ? (
                  <input
                    type="text"
                    value={getTxt('denimPageBadge', 'Page 08 · Photo Booth Sleeve')}
                    onChange={(e) => setTxt('denimPageBadge', e.target.value)}
                    className="w-52 bg-white/80 font-mono-tabular text-[8.5px] uppercase tracking-[0.14em] text-[#281e47] focus:outline-none"
                  />
                ) : (
                  <span className="font-mono-tabular text-[8.5px] uppercase tracking-[0.14em] text-[#281e47]">
                    {getTxt('denimPageBadge', 'Page 08 · Photo Booth Sleeve')}
                  </span>
                )}
              </div>

              {/* Stitched Purple & Blue Photo Booth Sleeve + Pullable 4-Frame Photo Strip */}
              <DraggableScrap
                id="jeanPocket"
                defaultPos={{ x: 4, y: 8, rotation: -0.5 }}
                pos={spread.itemPositions?.jeanPocket}
                isEditMode={isEditMode}
                alwaysDraggable
                allowButtonDrag
                isSelected={isItemSelected('scrap', 'jeanPocket')}
                hasAnySelection={hasAnySelection}
                containerRef={pageRef}
                onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
                onMove={updateItemPos}
                maxX={14}
                maxY={12}
                zIndexClass="z-20"
                className="w-[454px] h-[492px]"
              >
                <JeanPocketPhotoStrip
                  frames={
                    spread.denimPhotoStrip?.frames ||
                    spread.filmStrip?.frames ||
                    []
                  }
                  stripTitle={
                    spread.denimPhotoStrip?.title || 'Sweet 16 Booth'
                  }
                  pocketTag={getTxt('denimPocketTag', 'Sweet 16 Photo Booth')}
                  isEditMode={isEditMode}
                  globalMonochrome={globalMonochrome}
                  onUpdateStripTitle={
                    isEditMode
                      ? (title) =>
                          onUpdateSpread({
                            denimPhotoStrip: {
                              frames:
                                spread.denimPhotoStrip?.frames ||
                                spread.filmStrip?.frames ||
                                [],
                              title,
                            },
                          })
                      : undefined
                  }
                  onUpdatePocketTag={
                    isEditMode ? (val) => setTxt('denimPocketTag', val) : undefined
                  }
                  onOpenLightbox={(frameId) => onOpenLightbox?.(frameId)}
                  onUpdateFrameFit={
                    isEditMode
                      ? (frameId, photoFit) => {
                          const currentFrames =
                            spread.denimPhotoStrip?.frames ||
                            spread.filmStrip?.frames ||
                            [];
                          onUpdateSpread({
                            denimPhotoStrip: {
                              title: spread.denimPhotoStrip?.title || 'Sweet 16 Booth',
                              frames: currentFrames.map((f) =>
                                f.id === frameId ? { ...f, photoFit } : f
                              ),
                            },
                          });
                        }
                      : undefined
                  }
                  onToggleFrameMonochrome={
                    isEditMode
                      ? (frameId) => {
                          const currentFrames =
                            spread.denimPhotoStrip?.frames ||
                            spread.filmStrip?.frames ||
                            [];
                          onUpdateSpread({
                            denimPhotoStrip: {
                              title: spread.denimPhotoStrip?.title || 'Sweet 16 Booth',
                              frames: currentFrames.map((f) =>
                                f.id === frameId ? { ...f, monochrome: !f.monochrome } : f
                              ),
                            },
                          });
                        }
                      : undefined
                  }
                  onUploadFrame={
                    isEditMode
                      ? async (frameId, file) => {
                          try {
                            const { src, mediaType } = await processUploadedMedia(file);
                            const currentFrames =
                              spread.denimPhotoStrip?.frames ||
                              spread.filmStrip?.frames ||
                              [];
                            onUpdateSpread({
                              denimPhotoStrip: {
                                title:
                                  spread.denimPhotoStrip?.title || 'Sweet 16 Booth',
                                frames: currentFrames.map((f) =>
                                  f.id === frameId ? { ...f, imageSrc: src, mediaType } : f
                                ),
                              },
                            });
                          } catch {
                            // ignore invalid file
                          }
                        }
                      : undefined
                  }
                />
              </DraggableScrap>
            </>
          ) : (
            <>
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-5 -left-6 w-60 h-44 ${
                  isBasketballSpread ? 'paper-gingham-blue' : 'paper-gingham-lavender'
                } torn-paper-rough opacity-90 -rotate-6 z-0 shadow-xs`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 right-10 w-44 h-32 paper-polka-blue torn-paper-rough opacity-85 rotate-6 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-14 left-5 w-52 h-56 paper-kraft-scrap opacity-65 -rotate-2 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-30 right-6 w-48 h-48 paper-script-scrap torn-paper-rough opacity-75 rotate-4 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-14 left-6 w-48 h-36 paper-gingham-kraft torn-paper-rough opacity-85 -rotate-3 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-14 right-4 w-60 h-44 ${accent.scrapBg} paper-stripes-kraft torn-paper-edge opacity-80 rotate-2 z-0`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 inset-x-0 h-14 bg-[#f7f2e7] torn-paper-rough opacity-90 z-0 shadow-xs paper-fibers"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 -left-4 w-20 h-5 paper-gingham-lavender -rotate-45 border-y border-[#5f4794]/50 tape-crinkle z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-24 right-24 w-12 h-12 glue-mark z-0"
              />

              <ThemeCornerDoodle
                theme={spread.theme}
                className="absolute top-3 left-6 w-40 opacity-85 z-0"
              />
            </>
          )}

          {/* Draggable Cut-Out Milestone Digits */}
          {!isFinaleSpread && (
            <DraggableScrap
              id="digits"
              defaultPos={{ x: 78, y: 4, rotation: 0 }}
              pos={spread.itemPositions?.digits}
              isEditMode={isEditMode}
              isSelected={isItemSelected('scrap', 'digits')}
              hasAnySelection={hasAnySelection}
              containerRef={pageRef}
              onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
              onMove={updateItemPos}
              maxX={86}
              maxY={88}
              zIndexClass="z-20"
            >
              <div className="flex items-center gap-1.5">
                {spread.milestoneDigits.map((digit, idx) => (
                  <div
                    key={idx}
                    className={`${
                      accent.digitBg[idx % accent.digitBg.length]
                    } w-10 h-12 flex items-center justify-center shadow-sm border border-black/15 ${
                      idx === 0 ? '-rotate-3' : 'rotate-3'
                    }`}
                  >
                    {isEditMode ? (
                      <input
                        type="text"
                        value={digit}
                        onChange={(e) => updateDigit(idx, e.target.value)}
                        aria-label={`Cutout number ${idx + 1}`}
                        className="w-full text-center bg-transparent font-display text-xl font-bold focus:outline-none"
                      />
                    ) : (
                      <span className="font-display text-xl font-bold">{digit}</span>
                    )}
                  </div>
                ))}
              </div>
            </DraggableScrap>
          )}

          {/* Draggable Ransom-Note Magazine Cutout Word + Black Torn Name Strip */}
          {!isFinaleSpread && !isDenimSpread && (spread.cutoutWord || isEditMode) && (
            <DraggableScrap
              id="cutout"
              defaultPos={{ x: 37, y: 41, rotation: 0 }}
              pos={spread.itemPositions?.cutout}
              isEditMode={isEditMode}
              isSelected={isItemSelected('scrap', 'cutout')}
              hasAnySelection={hasAnySelection}
              containerRef={pageRef}
              onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
              onMove={updateItemPos}
              maxX={76}
              maxY={82}
              zIndexClass="z-20"
            >
              <div className="flex flex-col items-center gap-1.5">
                <RansomCutoutWord
                  word={spread.cutoutWord ?? ''}
                  isEditMode={isEditMode}
                  onChange={(val) => onUpdateSpread({ cutoutWord: val })}
                />
                {(spread.blackTag || isEditMode) && (
                  <BlackTornTag
                    text={spread.blackTag ?? ''}
                    isEditMode={isEditMode}
                    onChange={(val) => onUpdateSpread({ blackTag: val })}
                  />
                )}
              </div>
            </DraggableScrap>
          )}

          {/* Draggable Playful Comic Speech Bubble */}
          {!isFinaleSpread && !isDenimSpread && (spread.speechBubble || isEditMode) && (
            <DraggableScrap
              id="bubble"
              defaultPos={{ x: 39, y: 61, rotation: -3 }}
              pos={spread.itemPositions?.bubble}
              isEditMode={isEditMode}
              isSelected={isItemSelected('scrap', 'bubble')}
              hasAnySelection={hasAnySelection}
              containerRef={pageRef}
              onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
              onMove={updateItemPos}
              maxX={76}
              maxY={82}
              zIndexClass="z-20"
            >
              <SpeechBubbleCard
                text={spread.speechBubble ?? ''}
                isEditMode={isEditMode}
                onChange={(val) => onUpdateSpread({ speechBubble: val })}
              />
            </DraggableScrap>
          )}

          <DraggableScrap
            id="decorMarbledStar"
            defaultPos={{ x: 80, y: 78, rotation: 12 }}
            pos={spread.itemPositions?.decorMarbledStar}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'decorMarbledStar')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={88}
            zIndexClass="z-10"
            className="w-12 h-12 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/marbled_star.png"
              alt="Marbled star sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full opacity-90 object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
        </>
      )}

      {leftPolaroids.map((polaroid) => (
        <PolaroidCard
          key={polaroid.id}
          item={polaroid}
          isEditMode={isEditMode}
          isSelected={isItemSelected('polaroid', polaroid.id)}
          hasAnySelection={hasAnySelection}
          globalMonochrome={globalMonochrome}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'polaroid', id })}
          onOpenLightbox={(pid) => onOpenLightbox?.(pid)}
          onUpdate={onUpdatePolaroid}
          onDelete={onDeletePolaroid}
          onUploadPhoto={onUploadPolaroidPhoto}
        />
      ))}

      {(isFinaleSpread ? leftNotes.filter((n) => n.id !== 'note-fin-1') : leftNotes).map((note) => (
        <StickyNoteCard
          key={note.id}
          note={note}
          isEditMode={isEditMode}
          isSelected={isItemSelected('note', note.id)}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'note', id })}
          onUpdate={onUpdateNote}
          onDelete={onDeleteNote}
        />
      ))}

      {leftStickers.map((sticker) => {
        const recipe = FOOD_RECIPE_CATALOG[sticker.kind];
        const hpAction = isHogwartsSpread ? getHogwartsStickerAction(sticker.kind) : null;
        const isInteractive = Boolean(recipe || hpAction);
        const hint = recipe
          ? `${recipe.dish} · Tap for recipe`
          : hpAction?.hint;
        return (
          <StickerNode
            key={sticker.id}
            sticker={sticker}
            isEditMode={isEditMode}
            isSelected={isItemSelected('sticker', sticker.id)}
            hasAnySelection={hasAnySelection}
            isClickable={isInteractive}
            clickHint={hint}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'sticker', id })}
            onActivate={(st) => {
              const r = FOOD_RECIPE_CATALOG[st.kind];
              if (r) {
                onOpenSecretModal?.({
                  kind: 'food_recipe',
                  recipe: r,
                  stickerSrc: PUFFY_STICKER_SRC[st.kind],
                });
                return;
              }
              const action = isHogwartsSpread ? getHogwartsStickerAction(st.kind) : null;
              if (!action) return;
              if (action.type === 'playable') {
                onOpenPlayableModal?.(action.modal);
              } else if (action.type === 'spell') {
                onTriggerHarrySpell?.();
              } else if (action.type === 'owl') {
                const letter = spread.hogwartsLetter;
                if (letter && spread.hedwigSecret) {
                  onOpenSecretModal?.({
                    kind: 'owl_acceptance_delivery',
                    startFlying: true,
                    hedwigHeadline: spread.hedwigSecret.headline,
                    hedwigMessage: spread.hedwigSecret.message,
                    recipientLine: letter.recipientLine,
                    body: letter.body,
                    signOff: letter.signOff,
                    supplies: letter.supplies,
                    onSaveLetter: (patch) =>
                      onUpdateSpread({
                        hogwartsLetter: { ...letter, ...patch },
                      }),
                    onSaveHedwig: (patch) =>
                      onUpdateSpread({
                        hedwigSecret: { ...spread.hedwigSecret!, ...patch },
                      }),
                  });
                } else {
                  onOpenSecretModal?.({
                    kind: 'hedwig_secret',
                    headline: 'Owl Post · Sweet 16 Special Delivery',
                    message:
                      'Hedwig swooped across the desk bearing an official sealed Hogwarts Sweet 16 invitation!',
                  });
                }
              }
            }}
            onUpdate={onUpdateSticker}
            onDelete={onDeleteSticker}
          />
        );
      })}

      {/* Hedwig Interactive Deliverer on non-bespoke spreads */}
      {spread.hedwigSecret && !isHogwartsSpread && (
        <DraggableScrap
          id="hedwig"
          defaultPos={{ x: 54, y: 49, rotation: 2 }}
          pos={spread.itemPositions?.hedwig}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'hedwig')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={78}
          maxY={78}
          zIndexClass="z-20"
        >
          <HedwigOwlDeliverer
            data={spread.hedwigSecret}
            onOpen={() => {
              if (!spread.hedwigSecret) return;
              const letter = spread.hogwartsLetter;
              if (letter) {
                onOpenSecretModal?.({
                  kind: 'owl_acceptance_delivery',
                  startFlying: true,
                  hedwigHeadline: spread.hedwigSecret.headline,
                  hedwigMessage: spread.hedwigSecret.message,
                  recipientLine: letter.recipientLine,
                  body: letter.body,
                  signOff: letter.signOff,
                  supplies: letter.supplies,
                  onSaveLetter: (patch) =>
                    onUpdateSpread({
                      hogwartsLetter: { ...letter, ...patch },
                    }),
                  onSaveHedwig: (patch) =>
                    onUpdateSpread({
                      hedwigSecret: { ...spread.hedwigSecret!, ...patch },
                    }),
                });
                return;
              }
              onOpenSecretModal?.({
                kind: 'hedwig_secret',
                headline: spread.hedwigSecret.headline,
                message: spread.hedwigSecret.message,
                onSave: (patch) =>
                  onUpdateSpread({
                    hedwigSecret: { ...spread.hedwigSecret!, ...patch },
                  }),
              });
            }}
          />
        </DraggableScrap>
      )}

      {/* Clickable Basketball Hoop & Net Launchpad + Interactive Playbook Sketch on Basketball spread */}
      {isBasketballSpread && (
        <>
          <DraggableScrap
            id="bballHoop"
            defaultPos={{ x: 38, y: 50, rotation: 0 }}
            pos={spread.itemPositions?.bballHoop}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'bballHoop')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={72}
            maxY={76}
            zIndexClass="z-25"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPlayableModal?.('basketball_arena');
              }}
              title="Click the basketball net to shoot hoops! · Drag to move"
              className="group flex flex-col items-center cursor-grab active:cursor-grabbing hover:-translate-y-1 hover:scale-105 transition-all focus:outline-none"
            >
              <img
                src="/assets/stickers/hoop_net_cutout.png"
                alt="Clickable Basketball Hoop and Net"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-32 h-26 object-contain sticker-cutout-shadow select-none"
              />
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('bballHoopBadge', 'Click Net · Shoot! 🏀')}
                  onChange={(e) => setTxt('bballHoopBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="-mt-1.5 w-32 bg-[#faf4e4] border border-[#9eb2eb] text-center font-mono-tabular text-[8px] uppercase text-[#2c3863] focus:outline-none"
                />
              ) : (
                <span className="-mt-1.5 px-2.5 py-0.5 bg-[#2c3863] text-[#f6f1ff] border border-[#9eb2eb] font-mono-tabular text-[8px] uppercase tracking-wider shadow-md group-hover:bg-[#483b7a] whitespace-nowrap">
                  {getTxt('bballHoopBadge', 'Click Net · Shoot! 🏀')}
                </span>
              )}
            </button>
          </DraggableScrap>

          <DraggableScrap
            id="bballCourt"
            defaultPos={{ x: 64, y: 55, rotation: 2 }}
            pos={spread.itemPositions?.bballCourt}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'bballCourt')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={72}
            maxY={78}
            zIndexClass="z-20"
          >
            <MiniBasketballCourtIllustration
              isEditMode={isEditMode}
              headerText={getTxt('bballCourtTitle', 'Playbook Diagram')}
              subtitleText={getTxt('bballCourtSub', 'No. 30 Sweet 16 Play')}
              badgeText={getTxt('bballCourtBadge', 'Open Playbook →')}
              onChangeHeader={(val) => setTxt('bballCourtTitle', val)}
              onChangeSubtitle={(val) => setTxt('bballCourtSub', val)}
              onChangeBadge={(val) => setTxt('bballCourtBadge', val)}
              onOpenPlaybook={() => onOpenPlayableModal?.('basketball_playbook')}
            />
          </DraggableScrap>
        </>
      )}

      {/* Extra Clickable Openable Hidden Notes / Pull-Out Pockets / Flaps on Left Page */}
      {!isFinaleSpread && leftHiddenNotes.map((hItem) => (
        <DraggableScrap
          key={hItem.id}
          id={`hiddenNote-${hItem.id}`}
          defaultPos={{ x: hItem.x, y: hItem.y, rotation: hItem.rotation }}
          pos={spread.itemPositions?.[`hiddenNote-${hItem.id}`]}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', `hiddenNote-${hItem.id}`)}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={76}
          maxY={84}
          zIndexClass="z-25"
        >
          <HiddenNoteScrap
            item={hItem}
            isEditMode={isEditMode}
            onUpdateLabel={
              isEditMode
                ? (label) =>
                    onUpdateSpread({
                      extraHiddenNotes: (spread.extraHiddenNotes || []).map((n) =>
                        n.id === hItem.id ? { ...n, label } : n
                      ),
                    })
                : undefined
            }
            onUpdateNote={
              isEditMode
                ? (patch) =>
                    onUpdateSpread({
                      extraHiddenNotes: (spread.extraHiddenNotes || []).map((n) =>
                        n.id === hItem.id ? { ...n, ...patch } : n
                      ),
                    })
                : undefined
            }
            onOpen={() =>
              onOpenSecretModal?.({
                kind: 'easter_egg',
                label: hItem.label,
                secretTitle: hItem.secretTitle,
                secretBody: hItem.secretBody,
                onSave: (patch) =>
                  onUpdateSpread({
                    extraHiddenNotes: (spread.extraHiddenNotes || []).map((n) =>
                      n.id === hItem.id
                        ? {
                            ...n,
                            label: patch.label ?? n.label,
                            secretTitle: patch.secretTitle ?? n.secretTitle,
                            secretBody: patch.secretBody ?? n.secretBody,
                          }
                        : n
                    ),
                  }),
              })
            }
          />
        </DraggableScrap>
      ))}

      {/* Folded Paper Corner Flap (Uncover Hidden Memory) */}
      {spread.easterEgg && (
        <DraggableScrap
          id="easterEgg"
          defaultPos={{ x: 0, y: 86, rotation: 0 }}
          pos={spread.itemPositions?.easterEgg}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'easterEgg')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={82}
          maxY={92}
          zIndexClass="z-30"
        >
          <HiddenEasterEggCharm
            egg={spread.easterEgg}
            discovered={Boolean(discoveredEggs[spread.easterEgg.id])}
            isEditMode={isEditMode}
            onUpdateLabel={(label) =>
              onUpdateSpread({
                easterEgg: { ...spread.easterEgg!, label },
              })
            }
            onOpen={() => {
              if (!spread.easterEgg) return;
              onMarkEggDiscovered?.(spread.easterEgg.id);
              onOpenSecretModal?.({
                kind: 'easter_egg',
                label: spread.easterEgg.label,
                secretTitle: spread.easterEgg.secretTitle,
                secretBody: spread.easterEgg.secretBody,
                onSave: (patch) =>
                  onUpdateSpread({
                    easterEgg: {
                      ...spread.easterEgg!,
                      label: patch.label ?? spread.easterEgg!.label,
                      secretTitle: patch.secretTitle ?? spread.easterEgg!.secretTitle,
                      secretBody: patch.secretBody ?? spread.easterEgg!.secretBody,
                    },
                  }),
              });
            }}
          />
        </DraggableScrap>
      )}

      {/* Draggable & Clickable Ticket Stub */}
      {!isFirstSpread && !isHogwartsSpread && !isFinaleSpread && !isDenimSpread && (
      <DraggableScrap
        id="ticket"
        defaultPos={{ x: 55, y: 78, rotation: -1 }}
        pos={spread.itemPositions?.ticket}
        isEditMode={isEditMode}
        alwaysDraggable
        allowButtonDrag
        isSelected={isItemSelected('scrap', 'ticket')}
        hasAnySelection={hasAnySelection}
        containerRef={pageRef}
        onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
        onMove={updateItemPos}
        maxX={64}
        maxY={84}
        zIndexClass="z-20"
      >
        <div
          onClick={(e) => {
            if (isEditMode) return;
            e.stopPropagation();
            if (spread.theme === 'basketball' && onOpenPlayableModal) {
              onOpenPlayableModal('basketball_arena');
              return;
            }
            const surprise = spread.ticketStub.surpriseMessage;
            onOpenSecretModal?.({
              kind: 'ticket_surprise',
              label: spread.ticketStub.label,
              headline: spread.ticketStub.headline,
              stamp: spread.ticketStub.stamp,
              title: surprise?.title || spread.ticketStub.headline,
              subtitle: surprise?.subtitle || `${spread.ticketStub.detailLeft} · ${spread.ticketStub.detailRight}`,
              body:
                surprise?.body ||
                `Good for one spontaneous celebration anytime you present this ticket stub!`,
              onSave: (patch) =>
                onUpdateSpread({
                  ticketStub: {
                    ...spread.ticketStub,
                    label: patch.label ?? spread.ticketStub.label,
                    headline: patch.headline ?? spread.ticketStub.headline,
                    stamp: patch.stamp ?? spread.ticketStub.stamp,
                    surpriseMessage: {
                      title: patch.title ?? surprise?.title ?? spread.ticketStub.headline,
                      subtitle:
                        patch.subtitle ??
                        surprise?.subtitle ??
                        `${spread.ticketStub.detailLeft} · ${spread.ticketStub.detailRight}`,
                      body:
                        patch.body ??
                        surprise?.body ??
                        `Good for one spontaneous celebration anytime you present this ticket stub!`,
                    },
                  },
                }),
            });
          }}
          role={!isEditMode ? 'button' : undefined}
          tabIndex={!isEditMode ? 0 : undefined}
          onKeyDown={(e) => {
            if (!isEditMode && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              e.stopPropagation();
              if (spread.theme === 'basketball' && onOpenPlayableModal) {
                onOpenPlayableModal('basketball_arena');
                return;
              }
              const surprise = spread.ticketStub.surpriseMessage;
              onOpenSecretModal?.({
                kind: 'ticket_surprise',
                label: spread.ticketStub.label,
                headline: spread.ticketStub.headline,
                stamp: spread.ticketStub.stamp,
                title: surprise?.title || spread.ticketStub.headline,
                subtitle: surprise?.subtitle || `${spread.ticketStub.detailLeft} · ${spread.ticketStub.detailRight}`,
                body:
                  surprise?.body ||
                  `Good for one spontaneous celebration anytime you present this ticket stub!`,
              });
            }
          }}
          className={`relative w-60 bg-[#efe7d5] border border-[#c7b89c] p-2.5 scrap-shadow paper-fibers torn-paper-edge ${
            !isEditMode
              ? 'cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-200 group'
              : ''
          }`}
        >
          <div className="flex items-center justify-between border-b border-dashed border-[#c4b496] pb-1 mb-1">
            {isEditMode ? (
              <input
                type="text"
                value={spread.ticketStub.label}
                onChange={(e) =>
                  onUpdateSpread({
                    ticketStub: { ...spread.ticketStub, label: e.target.value },
                  })
                }
                className="w-full bg-transparent font-mono-tabular text-[10px] text-[#6d5f4c] focus:outline-none"
              />
            ) : (
              <span className="font-mono-tabular text-[10px] text-[#6d5f4c]">
                {spread.ticketStub.label}
              </span>
            )}
            {isEditMode ? (
              <input
                type="text"
                value={spread.ticketStub.stamp}
                onChange={(e) =>
                  onUpdateSpread({
                    ticketStub: { ...spread.ticketStub, stamp: e.target.value },
                  })
                }
                aria-label="Ticket stamp"
                className={`w-20 text-center bg-transparent font-mono-tabular text-[9px] font-medium px-1 py-0.5 border ${accent.stampColor} shrink-0 ml-1 focus:outline-none`}
              />
            ) : (
              <span
                className={`font-mono-tabular text-[9px] font-medium px-1.5 py-0.5 border ${accent.stampColor} shrink-0 ml-2`}
              >
                {spread.ticketStub.stamp}
              </span>
            )}
          </div>

          {isEditMode ? (
            <input
              type="text"
              value={spread.ticketStub.headline}
              onChange={(e) =>
                onUpdateSpread({
                  ticketStub: {
                    ...spread.ticketStub,
                    headline: e.target.value,
                  },
                })
              }
              className="w-full bg-transparent font-display text-sm font-semibold text-[#221f1b] focus:outline-none mb-1"
            />
          ) : (
            <p className="font-display text-sm font-semibold text-[#221f1b] mb-1 truncate">
              {spread.ticketStub.headline}
            </p>
          )}

          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#5f5547]">
            {isEditMode ? (
              <>
                <input
                  type="text"
                  value={spread.ticketStub.detailLeft}
                  onChange={(e) =>
                    onUpdateSpread({
                      ticketStub: {
                        ...spread.ticketStub,
                        detailLeft: e.target.value,
                      },
                    })
                  }
                  className="w-1/2 bg-transparent focus:outline-none"
                />
                <input
                  type="text"
                  value={spread.ticketStub.detailRight}
                  onChange={(e) =>
                    onUpdateSpread({
                      ticketStub: {
                        ...spread.ticketStub,
                        detailRight: e.target.value,
                      },
                    })
                  }
                  className="w-1/2 bg-transparent text-right focus:outline-none"
                />
              </>
            ) : (
              <>
                <span>{spread.ticketStub.detailLeft}</span>
                <span className="group-hover:text-[#3b2f5c] transition-colors">
                  {spread.ticketStub.detailRight} · Reveal →
                </span>
              </>
            )}
          </div>
        </div>
      </DraggableScrap>
      )}

      {/* Left Outer Edge Drag Strip + Curled Flip-Back Corner */}
      {onFlipPrev && (
        <>
          <div
            onPointerDown={onEdgePointerDown}
            onPointerMove={onEdgePointerMove}
            onPointerUp={onEdgePointerUp}
            onPointerCancel={onEdgePointerUp}
            onClick={(e) => {
              e.stopPropagation();
              if (!onEdgePointerDown) onFlipPrev();
            }}
            title="Drag or click edge to flip back"
            className="no-print absolute inset-y-0 left-0 w-10 z-40 cursor-grab active:cursor-grabbing"
          />
          <button
            type="button"
            onPointerDown={onEdgePointerDown}
            onPointerMove={onEdgePointerMove}
            onPointerUp={onEdgePointerUp}
            onPointerCancel={onEdgePointerUp}
            onClick={(e) => {
              e.stopPropagation();
              if (!onEdgePointerDown) onFlipPrev();
            }}
            aria-label="Flip page backward"
            title="Flip back"
            className="no-print absolute bottom-0 left-0 w-16 h-16 hover:w-18 hover:h-18 transition-all duration-200 z-[45] page-curl-left cursor-pointer focus:outline-none flex items-end justify-start p-1.5"
          >
            <ChevronLeft className="w-3.5 h-3.5 text-[#3b295e]/65" />
          </button>
        </>
      )}

      {isEditMode && dragOver && (
        <div className="absolute inset-3 z-40 border-2 border-dashed border-[#3b456b] bg-[#f5efe2]/88 flex flex-col items-center justify-center gap-2 rounded-sm pointer-events-none paper-fibers">
          <Upload className="w-6 h-6 text-[#3b456b]" />
          <p className="font-display italic text-base text-[#232028]">
            Drop photo onto page
          </p>
        </div>
      )}
    </section>
  );
};

interface RightPageFaceProps extends PageFaceCommonProps {
  onUploadFilmFrame: (frameId: string, file: File) => void;
  onUploadDigicamPhoto: (file: File) => void;
}

export const RightPageFace: React.FC<RightPageFaceProps> = ({
  spread,
  isEditMode,
  selectedItem = null,
  openedEnvelope = false,
  globalMonochrome = false,
  onEnableEditMode,
  onSelectItem,
  onClearSelection,
  onOpenLightbox,
  onOpenSecretModal,
  onOpenPlayableModal,
  onMarkEnvelopeOpened,
  onUpdateSpread,
  onUpdatePolaroid,
  onDeletePolaroid,
  onUploadPolaroidPhoto,
  onDropNewPhoto,
  onUpdateNote,
  onDeleteNote,
  onUpdateSticker,
  onDeleteSticker,
  onUploadFilmFrame,
  onUploadDigicamPhoto,
  dobbyFreed = false,
  onFreeDobby,
  onTriggerHarrySpell,
  onFlipNext,
  onEdgePointerDown,
  onEdgePointerMove,
  onEdgePointerUp,
}) => {
  const pageRef = useRef<HTMLElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [dobbyPageDrop, setDobbyPageDrop] = useState(false);
  const [lebronBounceCount, setLebronBounceCount] = useState(0);

  const isFirstSpread = spread.theme === 'cover';
  const isHogwartsSpread = spread.theme === 'hogwarts';
  const isBasketballSpread = spread.theme === 'basketball';
  const isItalianSpread = spread.theme === 'italian';
  const isIndianSpread = spread.theme === 'indian';
  const isFoodSpread = isItalianSpread || isIndianSpread;
  const isFinaleSpread = spread.theme === 'finale';
  const isDenimSpread = spread.theme === 'denim';
  const accent = THEME_ACCENTS[spread.theme] || THEME_ACCENTS.custom;
  const hasAnySelection = Boolean(isEditMode && selectedItem);
  const isItemSelected = (type: SelectedItemRef['type'], id: string) =>
    Boolean(
      isEditMode &&
        selectedItem &&
        selectedItem.spreadId === spread.id &&
        selectedItem.type === type &&
        selectedItem.id === id
    );

  const hasBottomFeature = Boolean(
    spread.hogwartsLetter ||
      spread.basketballCard ||
      spread.foodMenu ||
      spread.finalEnvelope ||
      false ||
      spread.houseQuizEnabled ||
      (spread.popupCake?.enabled && spread.popupCake?.variant === 'cake')
  );

  const rightPolaroids = spread.polaroids.filter((p) => p.side === 'right');
  const rightNotes = spread.notes.filter((n) => n.side === 'right');
  const rightStickers = (spread.stickers || []).filter((s) => s.side === 'right');
  const rightHiddenNotes = (spread.extraHiddenNotes || []).filter((h) => h.side === 'right');

  const getTxt = (key: string, fallback: string) =>
    spread.customTexts?.[key] ?? fallback;
  const setTxt = (key: string, val: string) =>
    onUpdateSpread({
      customTexts: { ...(spread.customTexts || {}), [key]: val },
    });

  const updateItemPos = (itemId: string, nextPos: SpreadItemPosition) => {
    onUpdateSpread({
      itemPositions: {
        ...(spread.itemPositions || {}),
        [itemId]: nextPos,
      },
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    setDragOver(false);
    if (!isEditMode) return;
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file || !isMediaFile(file) || !pageRef.current) return;
    const rect = pageRef.current.getBoundingClientRect();
    const xPct = Math.max(4, Math.min(58, ((e.clientX - rect.left) / rect.width) * 100 - 15));
    const yPct = Math.max(8, Math.min(64, ((e.clientY - rect.top) / rect.height) * 100 - 15));
    onDropNewPhoto('right', file, Math.round(xPct), Math.round(yPct));
  };

  const handleBackgroundClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'a, button, input, textarea, select, label, [role="button"], [data-interactive-item], [data-no-flip]'
      )
    ) {
      return;
    }
    if (hasAnySelection && onClearSelection) {
      onClearSelection();
      return;
    }
    if (!isEditMode && onFlipNext) {
      onFlipNext();
    }
  };

  return (
    <section
      ref={pageRef}
      onClick={handleBackgroundClick}
      onDragOver={(e) => {
        if (!isEditMode) return;
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      aria-label={`${spread.tabLabel} right page`}
      className={`relative w-full h-full ${
        isFirstSpread
          ? 'paper-dot-grid'
          : isHogwartsSpread
            ? 'paper-burnt-parchment-hp'
            : isFinaleSpread
              ? 'paper-parchment'
              : 'paper-grid'
      } p-6 overflow-hidden ${!isEditMode && onFlipNext ? 'cursor-pointer' : ''}`}
    >
      {/* Spine Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-11 spine-gutter-right z-0"
      />

      {isFirstSpread ? (
        <>
          {/* Matching Right Half of Warm Kraft Journal Clip Tab */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 left-2 w-24 h-7 rounded-b-xl bg-gradient-to-b from-[#e8ccb2] to-[#c9a27e] border border-[#96704e] shadow-[0_3px_8px_rgba(45,24,10,0.22),inset_0_2px_2px_rgba(255,255,255,0.5)] z-30"
          />

          {/* Top Edge Torn Vintage Script Paper Scrap (matching Front Cover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 h-[26%] paper-script-scrap z-0 opacity-95"
            style={{
              clipPath:
                'polygon(0 0, 100% 0, 100% 82%, 82% 66%, 64% 72%, 44% 58%, 22% 70%, 0 54%)',
            }}
          />

          {/* Bottom-Right Torn Red & White Gingham Paper Corner (matching Front Cover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-[94%] h-[40%] paper-gingham-blue z-0 opacity-95"
            style={{
              clipPath:
                'polygon(100% 6%, 82% 28%, 62% 48%, 42% 64%, 22% 84%, 4% 100%, 100% 100%)',
            }}
          />

          {/* Photorealistic Glitter Candle Digit #2 (Top-Left Near Spine) */}
          <div className="absolute left-[5%] top-[4%] z-20">
            <GlitterCandleDigit
              digit={spread.milestoneDigits[1] ?? '6'}
              slotIndex={1}
              isEditMode={isEditMode}
              onChange={(val) => {
                const next = [...spread.milestoneDigits];
                next[1] = val.slice(0, 2);
                onUpdateSpread({ milestoneDigits: next });
              }}
              tiltClass="rotate-4"
            />
          </div>

          {/* Right Half of "HaPpY BiRtHdAy" Varsity Cutout Letters (editable in Edit Mode) */}
          <div
            data-interactive-item={isEditMode ? 'true' : undefined}
            className="absolute left-[2%] top-[30%] z-20 flex flex-col items-start gap-1.5 rotate-1"
          >
            {isEditMode ? (
              <div className="flex flex-col gap-1 bg-white/95 border border-[#5c48b8] p-1 rounded-xs shadow-sm">
                <input
                  type="text"
                  value={getTxt('openTilesRightTop', 'pY')}
                  onChange={(e) => setTxt('openTilesRightTop', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-24 text-center font-display font-bold text-xs text-[#2b4d91] border-b border-[#b9b2d4] focus:outline-none"
                />
                <input
                  type="text"
                  value={getTxt('openTilesRightBot', 'tHdAy')}
                  onChange={(e) => setTxt('openTilesRightBot', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-24 text-center font-display font-bold text-xs text-[#4f367a] focus:outline-none"
                />
              </div>
            ) : (
              <>
                <div className="pointer-events-none flex items-center gap-1">
                  {getTxt('openTilesRightTop', 'pY')
                    .split('')
                    .map((ch, i) => (
                      <CutoutTileLetter
                        key={i}
                        char={ch}
                        bg={i % 2 === 0 ? 'bg-[#2b4d91]' : 'bg-[#f4f2fa]'}
                        fg={i % 2 === 0 ? 'text-[#f5f8ff]' : 'text-[#4f367a]'}
                        rot={i % 2 === 0 ? 2 : -2}
                      />
                    ))}
                </div>
                <div className="pointer-events-none flex items-center gap-1">
                  {getTxt('openTilesRightBot', 'tHdAy')
                    .split('')
                    .map((ch, i) => (
                      <CutoutTileLetter
                        key={i}
                        char={ch}
                        bg={
                          i % 3 === 0
                            ? 'bg-[#4f367a]'
                            : i % 3 === 1
                              ? 'bg-[#1e2d5c]'
                              : 'bg-[#f4f2fa]'
                        }
                        fg={i % 3 === 2 ? 'text-[#1e2d5c]' : 'text-[#f8f5fc]'}
                        rot={i % 2 === 0 ? 2 : -2}
                      />
                    ))}
                </div>
              </>
            )}
          </div>

          {/* Striped Party Hat, Curled Foil Streamer & Sparkle Accents (Movable) */}
          <DraggableScrap
            id="coverHat"
            defaultPos={{ x: 84, y: 4, rotation: 16 }}
            pos={spread.itemPositions?.coverHat}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverHat')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={84}
            zIndexClass="z-20"
            className="w-12 h-16 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/party_hat.png"
              alt="Party hat sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <DraggableScrap
            id="coverRibbonR"
            defaultPos={{ x: 4, y: 40, rotation: -10 }}
            pos={spread.itemPositions?.coverRibbonR}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'coverRibbonR')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={84}
            maxY={80}
            zIndexClass="z-20"
            className="w-16 h-20 cursor-grab active:cursor-grabbing"
          >
            <BookmarkRibbonTag
              text={getTxt('coverRibbonRText', 'Sweet 16 ★')}
              tone="purple"
              isEditMode={isEditMode}
              onChangeText={(val) => setTxt('coverRibbonRText', val)}
              className="w-full h-full"
            />
          </DraggableScrap>
          <InkStarAccent className="absolute top-[25%] left-[21%] z-10" />
          <InkStarAccent className="absolute bottom-[18%] left-[12%] rotate-12 z-10" />
          <InkStarAccent className="absolute top-[47%] right-[6%] -rotate-12 z-10" />

          {/* Tiny Vertical Handwritten Margin Captions (Editable in Edit Mode) */}
          {isEditMode ? (
            <input
              type="text"
              value={getTxt('openMarginLeft', 'PICNIC ON')}
              onChange={(e) => setTxt('openMarginLeft', e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-[27%] left-[31%] w-24 bg-white/90 border border-dashed border-[#5c48b8] px-1 font-mono-tabular text-[9px] uppercase text-[#3b2916] z-20 focus:outline-none"
            />
          ) : (
            <p
              aria-hidden="true"
              style={{ writingMode: 'vertical-rl' }}
              className="pointer-events-none absolute top-[28%] left-[37%] font-mono-tabular text-[9px] tracking-[0.22em] uppercase text-[#3b2916] z-10"
            >
              {getTxt('openMarginLeft', 'PICNIC ON')}
            </p>
          )}
          {isEditMode ? (
            <input
              type="text"
              value={getTxt('openMarginRight', 'THE BEACH')}
              onChange={(e) => setTxt('openMarginRight', e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-[26%] right-[6%] w-24 bg-white/90 border border-dashed border-[#5c48b8] px-1 font-mono-tabular text-[9px] uppercase text-[#3b2916] z-20 focus:outline-none"
            />
          ) : (
            <p
              aria-hidden="true"
              style={{ writingMode: 'vertical-rl' }}
              className="pointer-events-none absolute top-[27%] right-[12%] font-mono-tabular text-[9px] tracking-[0.22em] uppercase text-[#3b2916] z-10"
            >
              {getTxt('openMarginRight', 'THE BEACH')}
            </p>
          )}

          {/* Marbled Paper Star Between Lower Photos */}
          <DraggableScrap
            id="coverMarbledR"
            defaultPos={{ x: 43, y: 55, rotation: -12 }}
            pos={spread.itemPositions?.coverMarbledR}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverMarbledR')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={88}
            zIndexClass="z-20"
            className="w-9 h-9 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/marbled_star.png"
              alt="Marbled star accent"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>

          {/* Holo Star Accent on Top Left */}
          <DraggableScrap
            id="coverHoloR"
            defaultPos={{ x: 24, y: 4, rotation: 12 }}
            pos={spread.itemPositions?.coverHoloR}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverHoloR')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={88}
            zIndexClass="z-20"
            className="w-9 h-9 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/holo_star_single.png"
              alt="Holo star accent"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>

          {/* Heart Birthday Cake Cutout Sticker */}
          <DraggableScrap
            id="coverHeartCake"
            defaultPos={{ x: 31, y: 72, rotation: 0 }}
            pos={spread.itemPositions?.coverHeartCake}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'coverHeartCake')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={72}
            maxY={78}
            zIndexClass="z-20"
            className="w-32 h-26 cursor-grab active:cursor-grabbing"
          >
            <ChocolateHeartCakeSticker className="w-full h-full" />
          </DraggableScrap>

          {/* Cute Cream Goodie Bag Sticker */}
          <DraggableScrap
            id="coverGoodieBag"
            defaultPos={{ x: 74, y: 74, rotation: -2 }}
            pos={spread.itemPositions?.coverGoodieBag}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'coverGoodieBag')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={78}
            maxY={78}
            zIndexClass="z-20"
            className="w-20 cursor-grab active:cursor-grabbing"
          >
            <GoodieBagSticker
              label={getTxt('goodieBagLabel', 'shreshtha')}
              subLabel={getTxt('goodieBagSub', 'special')}
              isEditMode={isEditMode}
              onChangeLabel={(val) => setTxt('goodieBagLabel', val)}
              onChangeSubLabel={(val) => setTxt('goodieBagSub', val)}
              className="w-full"
            />
          </DraggableScrap>
        </>
      ) : isHogwartsSpread ? (
        <>
          {/* Full-Page Double-Stitched Mat Frame & Visible 3×3 Patterned Cardstock Tile Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border-2 border-[#8e7d63]/75 p-1.5 bg-[#f7f2e8] z-0 shadow-inner"
          >
            <div className="w-full h-full border border-dashed border-[#4c6196]/65 p-1.5">
              <div className="grid grid-cols-3 grid-rows-3 gap-1.5 w-full h-full">
                <div className="hp-tile-indigo-stripes border border-[#3d5285]/35" />
                <div className="hp-tile-chevron border border-[#96836a]/35" />
                <div className="hp-tile-night-stars border border-[#2a3363]/55" />
                <div className="hp-tile-purple-damask border border-[#5d478f]/35" />
                <div className="hp-tile-parchment-dots border border-[#96836a]/35" />
                <div className="hp-tile-linen border border-[#445b91]/35" />
                <div className="hp-tile-chevron border border-[#96836a]/35" />
                <div className="hp-tile-indigo-stripes border border-[#3d5285]/35" />
                <div className="hp-tile-purple-damask border border-[#5d478f]/35" />
              </div>
            </div>
          </div>

          {/* Crisp Illustrated Die-Cut Accents Sitting Directly on the Visible Tile Grid (Movable) */}
          <DraggableScrap
            id="hpDecorCauldronR"
            defaultPos={{ x: 74, y: 38, rotation: -6 }}
            pos={spread.itemPositions?.hpDecorCauldronR}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorCauldronR')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={82}
            maxY={82}
            zIndexClass="z-15"
            className="w-22 h-22 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_cauldron_sticker.png"
              alt="Cauldron accent sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <DraggableScrap
            id="hpDecorKeyR1"
            defaultPos={{ x: 3, y: 56, rotation: -12 }}
            pos={spread.itemPositions?.hpDecorKeyR1}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorKeyR1')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={84}
            maxY={84}
            zIndexClass="z-15"
            className="w-16 h-16 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_skeleton_key.png"
              alt="Skeleton key sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <DraggableScrap
            id="hpDecorSealR"
            defaultPos={{ x: 4, y: 82, rotation: 6 }}
            pos={spread.itemPositions?.hpDecorSealR}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorSealR')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={86}
            maxY={86}
            zIndexClass="z-15"
            className="w-13 h-13 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_wax_seal.png"
              alt="Wax seal sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <DraggableScrap
            id="hpDecorPlatR"
            defaultPos={{ x: 80, y: 16, rotation: 12 }}
            pos={spread.itemPositions?.hpDecorPlatR}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorPlatR')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={86}
            maxY={86}
            zIndexClass="z-15"
            className="w-14 h-14 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_platform_badge.png"
              alt="Platform 9¾ badge sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[26%] right-[12%] w-14 h-3.5 paper-gingham-lavender border-y border-[#5f4794]/50 tape-crinkle rotate-6 z-1"
          />

          {/* Floating Enchanted Taper Candles & Twinkling Gold Star Motes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[4%] left-[24%] z-5 animate-hp-candle"
            style={{ animationDelay: '0.6s' }}
          >
            <div className="flex flex-col items-center">
              <span className="w-2 h-3 rounded-full bg-gradient-to-t from-[#eb7a24] via-[#ffe070] to-[#fffbe0] shadow-[0_0_10px_rgba(255,204,76,0.9)] animate-candle-flame" />
              <span className="w-1.5 h-5 bg-[#f7eed7] border border-[#bfa982] rounded-xs" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[46%] right-[4%] z-5 animate-hp-candle"
            style={{ animationDelay: '1.6s' }}
          >
            <div className="flex flex-col items-center">
              <span className="w-2 h-3 rounded-full bg-gradient-to-t from-[#eb7a24] via-[#ffe070] to-[#fffbe0] shadow-[0_0_10px_rgba(255,204,76,0.9)] animate-candle-flame" />
              <span className="w-1.5 h-5 bg-[#f7eed7] border border-[#bfa982] rounded-xs" />
            </div>
          </div>
          {[
            { top: '16%', left: '50%', delay: '0.3s' },
            { top: '38%', left: '43%', delay: '1.1s' },
            { top: '68%', left: '29%', delay: '0.7s' },
          ].map((mote, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{ top: mote.top, left: mote.left, animationDelay: mote.delay }}
              className="pointer-events-none absolute text-xs text-[#c78f2e] drop-shadow-[0_0_6px_rgba(245,196,81,0.85)] animate-hp-twinkle z-5"
            >
              ✦
            </span>
          ))}
          <div
            data-interactive-item="true"
            className="absolute top-[6%] left-[11%] w-10 h-11 bg-[#e6d7b9] border border-[#9d835c] flex flex-col items-center justify-center shadow-xs -rotate-2 z-15"
          >
            {isEditMode ? (
              <>
                <input
                  type="text"
                  value={getTxt('hpPageLabel', 'PAGE')}
                  onChange={(e) => setTxt('hpPageLabel', e.target.value)}
                  className="w-8 bg-white/80 text-center font-mono-tabular text-[6px] uppercase text-[#5c4830] focus:outline-none"
                />
                <input
                  type="text"
                  value={getTxt('hpPageVal', '31')}
                  onChange={(e) => setTxt('hpPageVal', e.target.value)}
                  className="w-8 bg-white/80 text-center font-display font-bold text-sm leading-none text-[#2c2119] focus:outline-none"
                />
              </>
            ) : (
              <>
                <span className="font-mono-tabular text-[6px] uppercase tracking-wider text-[#5c4830]">
                  {getTxt('hpPageLabel', 'PAGE')}
                </span>
                <span className="font-display font-bold text-base leading-none text-[#2c2119]">
                  {getTxt('hpPageVal', '31')}
                </span>
              </>
            )}
          </div>

          {/* Ornate Vintage LONDON to HOGWARTS Ticket (Top-Right -> Opens Animated Ticket Machine) */}
          <DraggableScrap
            id="hpTicket"
            defaultPos={{ x: 32, y: 2.5, rotation: 1 }}
            pos={spread.itemPositions?.hpTicket}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpTicket')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={50}
            maxY={82}
            zIndexClass="z-15"
            className="w-[64%]"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onOpenPlayableModal?.('hogwarts_ticket_machine');
              }}
              title="Click to run the Platform 9¾ Ticket Machine · Drag to move"
              className="group w-full bg-[#e6d3ad] border-2 border-[#7f633b] p-2 shadow-[0_6px_14px_rgba(32,20,8,0.28)] text-center cursor-grab active:cursor-grabbing hover:-translate-y-1 hover:shadow-xl transition-all focus:outline-none paper-fibers"
            >
              <div className="border border-[#755a36]/80 px-2.5 py-2 relative">
                {isEditMode ? (
                  <div className="space-y-0.5">
                    <input
                      type="text"
                      value={getTxt('hpTicketHeader', 'LONDON to HOGWARTS')}
                      onChange={(e) => setTxt('hpTicketHeader', e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-white/80 text-center font-mono-tabular text-[9px] font-bold uppercase text-[#45311c] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={getTxt('hpTicketSub', 'Hogwarts Express · One Way')}
                      onChange={(e) => setTxt('hpTicketSub', e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-white/80 text-center font-serif-body italic text-[8px] text-[#684d30] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={getTxt('hpTicketPlat', 'Platform 9¾')}
                      onChange={(e) => setTxt('hpTicketPlat', e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-white/80 text-center font-display font-bold text-lg text-[#2d2138] focus:outline-none"
                    />
                  </div>
                ) : (
                  <>
                    <p className="font-mono-tabular text-[9px] font-bold uppercase tracking-[0.14em] text-[#45311c]">
                      {getTxt('hpTicketHeader', 'LONDON to HOGWARTS')}
                    </p>
                    <p className="font-serif-body italic text-[8px] text-[#684d30]">
                      {getTxt('hpTicketSub', 'Hogwarts Express · One Way')}
                    </p>
                    <p className="font-display font-bold text-2xl text-[#2d2138] mt-1 group-hover:text-[#4e3882] transition-colors">
                      {getTxt('hpTicketPlat', 'Platform 9¾')}
                    </p>
                    <p className="font-mono-tabular text-[7.5px] uppercase tracking-wider text-[#5b442c] mt-1">
                      Tap Ticket Machine →
                    </p>
                  </>
                )}
              </div>
            </button>
          </DraggableScrap>

          {/* Hogwarts "H" Crest Shield Sticker + HOGWARTS Plaque (Click -> Hogwarts Interiors Gallery) */}
          <DraggableScrap
            id="hpHogwarts"
            defaultPos={{ x: 5, y: 17.5, rotation: 0 }}
            pos={spread.itemPositions?.hpHogwarts}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpHogwarts')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={70}
            maxY={84}
            zIndexClass="z-20"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onOpenPlayableModal?.('hogwarts_castle');
              }}
              title="Open Hogwarts Interior Rooms & Stories · Drag to move"
              className="group flex items-center gap-1 cursor-grab active:cursor-grabbing hover:-translate-y-0.5 transition-all focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_crest_sticker.png"
                alt="Hogwarts Crest shield"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-15 h-15 object-contain sticker-cutout-shadow -rotate-6 select-none"
              />
              <div className="bg-[#ebd9b8] border-2 border-[#735834] px-2.5 py-1 shadow-md -rotate-1 group-hover:bg-[#f5e7ca]">
                <div className="border border-[#735834]/65 px-2 py-0.5 text-center">
                  {isEditMode ? (
                    <input
                      type="text"
                      value={getTxt('hpCastleBadge', 'HOGWARTS')}
                      onChange={(e) => setTxt('hpCastleBadge', e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-24 bg-white/80 text-center font-display font-black text-xs text-[#3a281c] focus:outline-none"
                    />
                  ) : (
                    <span className="font-display font-black text-sm tracking-[0.12em] text-[#3a281c] group-hover:text-[#422f73]">
                      {getTxt('hpCastleBadge', 'HOGWARTS')}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </DraggableScrap>

          {/* CLASS WORK Plaque (Click -> List of Class Work) */}
          <DraggableScrap
            id="hpClasswork"
            defaultPos={{ x: 8, y: 28.5, rotation: 0.5 }}
            pos={spread.itemPositions?.hpClasswork}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpClasswork')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={65}
            maxY={86}
            zIndexClass="z-20"
            className="w-[45%]"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onOpenPlayableModal?.('hogwarts_classwork');
              }}
              title="Open Hogwarts Class Work checklist · Drag to move"
              className="group w-full bg-[#ebd9b8] border-2 border-[#735834] px-3 py-1 shadow-md cursor-grab active:cursor-grabbing hover:bg-[#f5e7ca] hover:-translate-y-0.5 transition-all focus:outline-none"
            >
              <div className="border border-[#735834]/65 py-0.5 text-center">
                {isEditMode ? (
                  <input
                    type="text"
                    value={getTxt('hpClassworkBadge', 'CLASS WORK')}
                    onChange={(e) => setTxt('hpClassworkBadge', e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full bg-white/80 text-center font-display font-black text-xs text-[#3a281c] focus:outline-none"
                  />
                ) : (
                  <span className="font-display font-black text-sm tracking-[0.09em] text-[#3a281c] group-hover:text-[#422f73]">
                    {getTxt('hpClassworkBadge', 'CLASS WORK')}
                  </span>
                )}
              </div>
            </button>
          </DraggableScrap>

          {/* Angled Brass Skeleton Key Across Newspaper (Movable) */}
          <DraggableScrap
            id="hpDecorKeyR2"
            defaultPos={{ x: 52, y: 19, rotation: 58 }}
            pos={spread.itemPositions?.hpDecorKeyR2}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorKeyR2')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={80}
            zIndexClass="z-20"
            className="w-12 h-30 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_skeleton_key.png"
              alt="Brass skeleton key sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>

          {/* Ornate Bronze-Framed Animated Great Hall Illustration -> Opens Hogwarts Interiors & Stories Gallery! */}
          <DraggableScrap
            id="hpFrame"
            defaultPos={{ x: 4, y: 40, rotation: -1 }}
            pos={spread.itemPositions?.hpFrame}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpFrame')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={76}
            maxY={80}
            zIndexClass="z-20"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onOpenPlayableModal?.('hogwarts_castle');
              }}
              title="Click framed Hogwarts interior to explore animated rooms & stories · Drag to move"
              className="group relative w-28 h-32 bg-[#5d472c] border-4 border-[#997744] p-1 shadow-[0_8px_16px_rgba(18,12,6,0.4)] cursor-grab active:cursor-grabbing hover:scale-105 transition-transform focus:outline-none"
            >
              <div className="w-full h-full overflow-hidden bg-[#161c38]">
                <AnimatedHogwartsInterior roomId="great-hall" compact className="w-full h-full" />
              </div>
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('hpFrameBadge', 'Inside Hogwarts →')}
                  onChange={(e) => setTxt('hpFrameBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute -bottom-2.5 inset-x-1 bg-[#faf4e4] border border-[#7c6038] text-center font-mono-tabular text-[7px] uppercase text-[#332218] py-0.5 focus:outline-none"
                />
              ) : (
                <span className="absolute -bottom-2.5 inset-x-1 bg-[#f5e7ca] border border-[#7c6038] font-mono-tabular text-[7px] uppercase tracking-wider text-[#332218] py-0.5 shadow-xs group-hover:bg-[#3f2f69] group-hover:text-white transition-colors">
                  {getTxt('hpFrameBadge', 'Inside Hogwarts →')}
                </span>
              )}
            </button>
          </DraggableScrap>

          {/* Glowing Magic Wand Sticker (Click -> Casts Live Happy Birthday Wand Spell!) */}
          <DraggableScrap
            id="hpWand"
            defaultPos={{ x: 31, y: 44, rotation: 0 }}
            pos={spread.itemPositions?.hpWand}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpWand')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={82}
            maxY={82}
            zIndexClass="z-20"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onTriggerHarrySpell?.();
              }}
              title="Wave wand to illuminate Happy Birthday across the page! · Drag to move"
              className="group cursor-grab active:cursor-grabbing hover:scale-110 transition-transform focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_wand_sticker.png"
                alt="Sparking magic wand sticker"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-16 h-24 object-contain sticker-cutout-shadow rotate-6 select-none"
              />
            </button>
          </DraggableScrap>

          {/* Clickable Wax-Sealed Acceptance Envelope Sticker (Bottom-Left -> Opens Acceptance Letter!) */}
          <DraggableScrap
            id="hpEnvelope"
            defaultPos={{ x: 3, y: 80, rotation: 0 }}
            pos={spread.itemPositions?.hpEnvelope}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpEnvelope')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={76}
            maxY={82}
            zIndexClass="z-25"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                const letter = spread.hogwartsLetter;
                const hedwig = spread.hedwigSecret;
                if (letter) {
                  onOpenSecretModal?.({
                    kind: 'owl_acceptance_delivery',
                    startFlying: false,
                    hedwigHeadline: hedwig?.headline || 'Hogwarts Owl Post',
                    hedwigMessage:
                      hedwig?.message ||
                      'Signed, sealed, and delivered straight to your scrapbook.',
                    recipientLine: letter.recipientLine,
                    body: letter.body,
                    signOff: letter.signOff,
                    supplies: letter.supplies,
                    onSaveLetter: (patch) =>
                      onUpdateSpread({ hogwartsLetter: { ...letter, ...patch } }),
                  });
                }
              }}
              title="Click wax-sealed envelope to read your Hogwarts letter · Drag to move"
              className="group flex flex-col items-center cursor-grab active:cursor-grabbing hover:-translate-y-1 hover:scale-105 transition-all focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_envelope_sticker.png"
                alt="Wax-sealed Hogwarts acceptance envelope"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-28 h-24 object-contain sticker-cutout-shadow -rotate-4 select-none"
              />
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('hpOpenLetterBadge', 'Open Letter →')}
                  onChange={(e) => setTxt('hpOpenLetterBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="-mt-2 w-24 bg-[#faf4e4] border border-[#8a6d45] text-center font-mono-tabular text-[7.5px] uppercase text-[#332318] focus:outline-none"
                />
              ) : (
                <span className="-mt-2 px-2 py-0.5 bg-[#f7eed7]/95 border border-[#8a6d45] font-mono-tabular text-[7.5px] uppercase tracking-wider text-[#332318] shadow-xs group-hover:bg-[#ece4f7]">
                  {getTxt('hpOpenLetterBadge', 'Open Letter →')}
                </span>
              )}
            </button>
          </DraggableScrap>

          {/* Larger DOBBY Interactive Drop Target + Click to Free-Drag Dress Up */}
          <DraggableScrap
            id="hpDobby"
            defaultPos={{ x: 69, y: 25, rotation: 0 }}
            pos={spread.itemPositions?.hpDobby}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpDobby')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={76}
            maxY={76}
            zIndexClass="z-20"
          >
            <div
              onDragOver={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setDobbyPageDrop(true);
              }}
              onDragLeave={() => setDobbyPageDrop(false)}
              onDrop={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setDobbyPageDrop(false);
                onFreeDobby?.();
                onOpenPlayableModal?.('hogwarts_dobby');
              }}
              className={`flex flex-col items-center transition-transform ${
                dobbyPageDrop ? 'scale-110' : ''
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const target = e.target as HTMLElement;
                  if (target.closest('input')) return;
                  onOpenPlayableModal?.('hogwarts_dobby');
                }}
                title="Click to dress Dobby & drag him socks, scarves, hats & more! · Drag sticker to move"
                className="group flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none"
              >
                {isEditMode ? (
                  <input
                    type="text"
                    value={getTxt('hpDobbyPrompt', dobbyFreed ? 'Dobby is free!' : 'Drag me a sock!')}
                    onChange={(e) => setTxt('hpDobbyPrompt', e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="mb-0.5 w-28 bg-[#fcf5e3] border border-[#8e744e] text-center font-handwriting text-xs font-bold text-[#2b2038] focus:outline-none"
                  />
                ) : (
                  <span className="mb-0.5 px-2 py-0.5 bg-[#fcf5e3] border border-[#8e744e] font-handwriting text-xs font-bold text-[#2b2038] shadow-sm whitespace-nowrap">
                    {spread.customTexts?.hpDobbyPrompt || (dobbyFreed ? 'Dobby is free!' : 'Drag me a sock!')}
                  </span>
                )}
                <img
                  src="/assets/stickers/hp_dobby_sticker.png"
                  alt="Dobby the House-Elf"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`w-28 h-34 object-contain sticker-cutout-shadow select-none transition-transform group-hover:scale-105 ${
                    dobbyPageDrop ? 'ring-2 ring-[#5d4791] rounded-md' : ''
                  }`}
                />
              </button>

              {/* Draggable Page Sock Tag Right Next to Dobby */}
              <div
                data-no-drag="true"
                draggable
                onDragStart={(e) => {
                  e.stopPropagation();
                  e.dataTransfer.setData('text/plain', 'page-sock');
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onFreeDobby?.();
                  onOpenPlayableModal?.('hogwarts_dobby');
                }}
                title="Drag this sock onto Dobby!"
                className="-mt-1 inline-flex items-center gap-1 px-2 py-0.5 bg-[#eee6f7] border border-[#6e589e] text-[#2b2042] shadow-sm cursor-grab active:cursor-grabbing hover:bg-[#e1d4f2]"
              >
                <span className="inline-block w-2.5 h-3.5 rounded-t-[2px] rounded-br-[6px] rounded-bl-[2px] bg-[#5e4696] border border-[#241b38]" aria-hidden="true" />
                <span className="font-mono-tabular text-[8px] uppercase tracking-wider font-semibold">
                  {dobbyFreed ? 'Dress Dobby →' : 'Sock →'}
                </span>
              </div>
            </div>
          </DraggableScrap>

          {/* Red Ribbon Trim Edge Along Far-Right Margin */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-[35%] w-5 h-24 bg-gradient-to-l from-[#7a282c] to-[#9c383d] border-l border-[#471619] shadow-md z-10"
          />

          {/* Die-Cut Interactive Marauder's Map Sticker (Bottom-Center/Right -> Opens Actual Medieval Map!) */}
          <DraggableScrap
            id="hpMap"
            defaultPos={{ x: 33, y: 54, rotation: 0 }}
            pos={spread.itemPositions?.hpMap}
            isEditMode={isEditMode}
            alwaysDraggable
            allowButtonDrag
            isSelected={isItemSelected('scrap', 'hpMap')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={52}
            maxY={72}
            zIndexClass="z-15"
            className="w-[64%] h-[44%]"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('input')) return;
                onOpenPlayableModal?.('hogwarts_map');
              }}
              title="Click to unfold The Marauder's Map · Drag to move"
              className="group w-full h-full flex flex-col items-center justify-center cursor-grab active:cursor-grabbing hover:-translate-y-1 hover:scale-[1.03] transition-all focus:outline-none"
            >
              <img
                src="/assets/stickers/hp_map_sticker.png"
                alt="The Marauder's Map folded sticker"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-contain sticker-cutout-shadow rotate-1 select-none"
              />
              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('hpMapBadge', 'Unfold Marauder’s Map →')}
                  onChange={(e) => setTxt('hpMapBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="-mt-4 w-36 bg-[#f7edd6] border border-[#8a6d45] text-center font-mono-tabular text-[7.5px] uppercase text-[#332318] focus:outline-none relative z-20"
                />
              ) : (
                <span className="-mt-4 px-2.5 py-0.5 bg-[#f7edd6]/95 border border-[#8a6d45] font-mono-tabular text-[7.5px] uppercase tracking-wider text-[#332318] shadow-sm group-hover:bg-[#ece4f7] relative z-20">
                  {getTxt('hpMapBadge', 'Unfold Marauder’s Map →')}
                </span>
              )}
            </button>
          </DraggableScrap>

          {/* Larger Brass Skeleton Key at Bottom-Right Corner (Movable) */}
          <DraggableScrap
            id="hpDecorKeyR3"
            defaultPos={{ x: 84, y: 74, rotation: 35 }}
            pos={spread.itemPositions?.hpDecorKeyR3}
            isEditMode={isEditMode}
            alwaysDraggable
            isSelected={isItemSelected('scrap', 'hpDecorKeyR3')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={88}
            maxY={80}
            zIndexClass="z-20"
            className="w-12 h-26 cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/stickers/hp_skeleton_key.png"
              alt="Bottom skeleton key sticker"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain sticker-cutout-shadow select-none"
            />
          </DraggableScrap>
        </>
      ) : (
        <>
          {/* Layered Hand-Torn Patterned Scraps: Warm Kraft, Script & Red Gingham matching Front Cover */}
          {isFoodSpread ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 inset-x-0 h-44 paper-script-scrap torn-paper-rough opacity-90 rotate-1 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-2 w-60 h-40 paper-gingham-kraft torn-paper-rough opacity-88 -rotate-2 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 w-52 h-36 paper-polka-blue torn-paper-rough opacity-88 rotate-2 z-0 shadow-xs"
              />
              {/* Torn Printed Menu Newsprint Corner Clip */}
              <div
                data-interactive-item="true"
                className="absolute bottom-[3%] right-[4%] w-40 bg-[#f7f2e5] border border-[#bcae94] p-2 shadow-sm -rotate-1 z-15 torn-paper-edge"
              >
                {isEditMode ? (
                  <div className="space-y-1">
                    <input
                      type="text"
                      value={getTxt(
                        'foodCornerTitle',
                        isItalianSpread ? 'Menu Speciale' : 'Chaat Special'
                      )}
                      onChange={(e) => setTxt('foodCornerTitle', e.target.value)}
                      className="w-full bg-white/80 border border-[#cbbda3] px-1 font-display font-bold text-xs text-[#2b2017] focus:outline-none"
                    />
                    <textarea
                      value={getTxt(
                        'foodCornerList',
                        isItalianSpread
                          ? 'Truffle Tagliatelle ··· ♡\nMargherita Slice ······· ♡\nBerry Cheesecake ····· ♡'
                          : 'Extra Teekha Puri ······ ♡\nDahi Papdi Chaat ······· ♡\nKulhad Masala Chai ···· ♡'
                      )}
                      onChange={(e) => setTxt('foodCornerList', e.target.value)}
                      rows={3}
                      className="w-full bg-white/80 border border-[#cbbda3] px-1 font-mono-tabular text-[7.5px] leading-tight text-[#5a4634] focus:outline-none"
                    />
                  </div>
                ) : (
                  <>
                    <p className="font-display font-bold text-xs text-[#2b2017] border-b border-dashed border-[#bfb094] pb-0.5">
                      {getTxt(
                        'foodCornerTitle',
                        isItalianSpread ? 'Menu Speciale' : 'Chaat Special'
                      )}
                    </p>
                    <p className="font-mono-tabular text-[7.5px] leading-tight text-[#5a4634] mt-1 whitespace-pre-line">
                      {getTxt(
                        'foodCornerList',
                        isItalianSpread
                          ? 'Truffle Tagliatelle ··· ♡\nMargherita Slice ······· ♡\nBerry Cheesecake ····· ♡'
                          : 'Extra Teekha Puri ······ ♡\nDahi Papdi Chaat ······· ♡\nKulhad Masala Chai ···· ♡'
                      )}
                    </p>
                  </>
                )}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 -right-4 w-20 h-5 paper-gingham-lavender -rotate-45 border-y border-[#5f4794]/50 tape-crinkle z-10"
              />
            </>
          ) : isFinaleSpread ? (
            <>
              {/* Realistic Layered Torn Parchment, Doily, Script & Lavender/Blue Gingham Background for Pop-Up Finale Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-5 w-52 h-28 paper-script-scrap torn-paper-rough opacity-88 -rotate-2 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[18%] -right-8 w-52 h-52 rounded-full paper-doily opacity-80 z-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 w-56 h-36 paper-script-scrap opacity-42 rotate-2 z-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 right-3 w-48 h-28 paper-gingham-lavender torn-paper-rough opacity-88 -rotate-3 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 -right-4 w-20 h-5 paper-gingham-blue -rotate-45 border-y border-[#36508c]/50 tape-crinkle z-10"
              />

              {/* Unfolding 3D Pop-Up Birthday Surprise Card + Unfolding Hidden Message */}
              <div className="absolute inset-x-5 top-[9%] bottom-[6%] z-20">
                <InteractivePopupSurpriseCard
                  recipientName={
                    spread.finalEnvelope?.toLabel?.replace(/\s*·.*/, '') ||
                    'Sweet 16'
                  }
                  envelope={
                    spread.finalEnvelope || {
                      sealInitial: 'S',
                      toLabel: 'For Sweet 16 · Open With Love',
                      fromLabel: 'Sealed by Your Friend',
                      letterHeading: 'Happy Birthday, Shreshtha,',
                      letterBody: spread.letterBody,
                      signOff: spread.letterSignOff,
                    }
                  }
                  coverTitle={getTxt(
                    'finPopupCoverTitle',
                    'Sweet 16 Pop-Up Surprise'
                  )}
                  surpriseHeadline={getTxt(
                    'finPopupHeadline',
                    'Happy 16th Birthday!'
                  )}
                  isEditMode={isEditMode}
                  onUpdateCoverTitle={(val) => setTxt('finPopupCoverTitle', val)}
                  onUpdateHeadline={(val) => setTxt('finPopupHeadline', val)}
                  onUpdateEnvelope={(patch) =>
                    onUpdateSpread({
                      finalEnvelope: {
                        ...(spread.finalEnvelope || {
                          sealInitial: 'S',
                          toLabel: 'For Sweet 16 · Open With Love',
                          fromLabel: 'Sealed by Your Friend',
                          letterHeading: 'Happy Birthday, Shreshtha,',
                          letterBody: spread.letterBody,
                          signOff: spread.letterSignOff,
                        }),
                        ...patch,
                      },
                    })
                  }
                  onOpenFullCakeModal={() => onOpenPlayableModal?.('popup_cake')}
                  onOpenFullLetter={() => {
                    const env = spread.finalEnvelope || {
                      sealInitial: 'S',
                      toLabel: 'For Sweet 16 · Open With Love',
                      fromLabel: 'Sealed by Your Friend',
                      letterHeading: 'Happy Birthday, Shreshtha,',
                      letterBody: spread.letterBody,
                      signOff: spread.letterSignOff,
                    };
                    onMarkEnvelopeOpened?.();
                    onOpenSecretModal?.({
                      kind: 'final_envelope',
                      toLabel: env.toLabel,
                      fromLabel: env.fromLabel,
                      letterHeading: env.letterHeading,
                      letterBody: env.letterBody,
                      signOff: env.signOff,
                      onSave: (patch) =>
                        onUpdateSpread({
                          finalEnvelope: { ...env, ...patch },
                        }),
                    });
                  }}
                />
              </div>
            </>
          ) : (
            <>
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-2 right-3 w-52 h-28 ${
                  isBasketballSpread ? 'paper-gingham-blue' : 'paper-polka-lavender'
                } torn-paper-rough opacity-90 rotate-2 z-0 shadow-xs`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-28 -right-8 w-52 h-52 rounded-full paper-doily opacity-80 z-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-12 w-36 h-24 paper-script-scrap torn-paper-rough opacity-80 -rotate-3 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 left-4 w-56 h-38 paper-gingham-kraft torn-paper-rough opacity-85 -rotate-2 z-0 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-10 w-44 h-28 paper-gingham-lavender torn-paper-rough opacity-80 rotate-3 z-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 -right-4 w-20 h-5 paper-stripes-kraft -rotate-45 border-y border-[#967754]/50 tape-crinkle z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-16 left-20 w-12 h-12 glue-mark z-0"
              />
              <ThemeCornerDoodle
                theme={spread.theme}
                className="pointer-events-none absolute bottom-3 right-12 w-36 opacity-75 z-0 rotate-6"
              />
            </>
          )}

          {/* Draggable Wax Seal */}
          <DraggableScrap
            id="seal"
            defaultPos={{ x: 87, y: 2, rotation: 6 }}
            pos={spread.itemPositions?.seal}
            isEditMode={isEditMode}
            isSelected={isItemSelected('scrap', 'seal')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={90}
            maxY={88}
            zIndexClass="z-20"
          >
            <WaxSeal monogram={accent.sealChar} className="scale-90" />
          </DraggableScrap>

          {/* Draggable Film Strip */}
          {!isFinaleSpread && !isDenimSpread && spread.filmStrip.enabled && (
            <DraggableScrap
              id="filmStrip"
              defaultPos={{ x: 3.5, y: 11, rotation: -3 }}
              pos={spread.itemPositions?.filmStrip}
              isEditMode={isEditMode}
              isSelected={isItemSelected('scrap', 'filmStrip')}
              hasAnySelection={hasAnySelection}
              containerRef={pageRef}
              onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
              onMove={updateItemPos}
              maxX={82}
              maxY={64}
              zIndexClass="z-10"
            >
              <FilmStrip
                frames={spread.filmStrip.frames}
                isEditMode={isEditMode}
                globalMonochrome={globalMonochrome}
                onUploadFrame={onUploadFilmFrame}
                onUpdateFit={(frameId, photoFit) =>
                  onUpdateSpread({
                    filmStrip: {
                      ...spread.filmStrip,
                      frames: spread.filmStrip.frames.map((f) =>
                        f.id === frameId ? { ...f, photoFit } : f
                      ),
                    },
                  })
                }
                onToggleMonochrome={(frameId) =>
                  onUpdateSpread({
                    filmStrip: {
                      ...spread.filmStrip,
                      frames: spread.filmStrip.frames.map((f) =>
                        f.id === frameId ? { ...f, monochrome: !f.monochrome } : f
                      ),
                    },
                  })
                }
                onUpdateLabel={(frameId, label) =>
                  onUpdateSpread({
                    filmStrip: {
                      ...spread.filmStrip,
                      frames: spread.filmStrip.frames.map((f) =>
                        f.id === frameId ? { ...f, label } : f
                      ),
                    },
                  })
                }
                onOpenLightbox={(frameId) => onOpenLightbox?.(frameId)}
              />
            </DraggableScrap>
          )}

          {/* Draggable Ruled Letter Sheet */}
          {!isFinaleSpread && (
          <DraggableScrap
            id="letter"
            defaultPos={{
              x: isDenimSpread ? 9 : 22,
              y: isDenimSpread ? 12 : hasBottomFeature ? 6 : 9,
              rotation: 0.5,
            }}
            pos={spread.itemPositions?.letter}
            isEditMode={isEditMode}
            isSelected={isItemSelected('scrap', 'letter')}
            hasAnySelection={hasAnySelection}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
            onMove={updateItemPos}
            maxX={46}
            maxY={58}
            zIndexClass="z-10"
            className={isDenimSpread ? 'w-[82%]' : 'w-[74%]'}
          >
            <div className="relative w-full paper-ruled border border-[#ddd1bc] shadow-sm p-3.5 sm:p-4">
              <WirePaperclip className="absolute -top-6 left-5 pointer-events-none" />

              {isEditMode ? (
                <input
                  type="text"
                  value={spread.letterSalutation}
                  onChange={(e) =>
                    onUpdateSpread({ letterSalutation: e.target.value })
                  }
                  className="w-full bg-transparent font-handwriting text-lg font-semibold leading-snug text-[#221f1b] border-b border-dashed border-[#cfc2ab] focus:border-[#6b56c4] focus:outline-none mb-1"
                />
              ) : (
                <p className="font-handwriting text-lg font-semibold leading-snug text-[#221f1b] mb-1">
                  {spread.letterSalutation}
                </p>
              )}

              {isEditMode ? (
                <textarea
                  value={spread.letterBody}
                  onChange={(e) => onUpdateSpread({ letterBody: e.target.value })}
                  rows={hasBottomFeature ? 4 : 6}
                  className="w-full bg-transparent font-handwriting text-[17px] leading-[26px] text-[#2e2923] resize-none focus:outline-none"
                />
              ) : (
                <p className="font-handwriting text-[17px] leading-[26px] text-[#2e2923] whitespace-pre-line">
                  {spread.letterBody}
                </p>
              )}

              <div className="mt-1 flex items-end justify-between gap-2">
                {isDenimSpread && !isEditMode ? (
                  <button
                    type="button"
                    data-no-drag="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenSecretModal?.({
                        kind: 'final_envelope',
                        toLabel: 'Page 08 · Photo Booth Keepsake',
                        fromLabel: 'Handwritten for Sweet 16',
                        letterHeading: spread.letterSalutation,
                        letterBody: spread.letterBody,
                        signOff: spread.letterSignOff,
                        onSave: (patch) =>
                          onUpdateSpread({
                            ...(patch.letterHeading !== undefined
                              ? { letterSalutation: patch.letterHeading }
                              : {}),
                            ...(patch.letterBody !== undefined
                              ? { letterBody: patch.letterBody }
                              : {}),
                            ...(patch.signOff !== undefined
                              ? { letterSignOff: patch.signOff }
                              : {}),
                          }),
                      });
                    }}
                    className="px-2 py-0.5 bg-[#24395e] hover:bg-[#192845] text-[#f5efe4] font-mono-tabular text-[8px] uppercase tracking-wider cursor-pointer shadow-xs"
                  >
                    Open Full Letter →
                  </button>
                ) : (
                  <span />
                )}

                {isEditMode ? (
                  <textarea
                    value={spread.letterSignOff}
                    onChange={(e) =>
                      onUpdateSpread({ letterSignOff: e.target.value })
                    }
                    rows={2}
                    className="w-44 bg-transparent text-right font-handwriting text-base leading-snug text-[#3c342b] resize-none focus:outline-none"
                  />
                ) : (
                  <p className="font-handwriting text-base leading-snug text-[#3c342b] text-right whitespace-pre-line">
                    {spread.letterSignOff}
                  </p>
                )}
              </div>
            </div>
          </DraggableScrap>
          )}
        </>
      )}

      {/* Floating Enchanted Letters on non-bespoke spreads */}
      {!isHogwartsSpread && !isFinaleSpread && spread.floatingLetters && spread.floatingLetters.length > 0 && (
        <DraggableScrap
          id="floatingLetters"
          defaultPos={{ x: 52, y: 1.5, rotation: -1 }}
          pos={spread.itemPositions?.floatingLetters}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'floatingLetters')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={72}
          maxY={84}
          zIndexClass="z-20"
        >
          <FloatingLettersCluster
            letters={spread.floatingLetters}
            isEditMode={isEditMode}
            onUpdateLabel={(id, label) =>
              onUpdateSpread({
                floatingLetters: (spread.floatingLetters || []).map((l) =>
                  l.id === id ? { ...l, label } : l
                ),
              })
            }
            onOpenLetter={(letter) =>
              onOpenSecretModal?.({
                kind: 'floating_letter',
                label: letter.label,
                whisper: letter.whisper,
                onSave: (patch) =>
                  onUpdateSpread({
                    floatingLetters: (spread.floatingLetters || []).map((l) =>
                      l.id === letter.id ? { ...l, ...patch } : l
                    ),
                  }),
              })
            }
          />
        </DraggableScrap>
      )}

      {/* Hogwarts Acceptance Letter Card on non-bespoke spreads */}
      {!isHogwartsSpread && spread.hogwartsLetter && (
        <DraggableScrap
          id="hogwartsLetter"
          defaultPos={{ x: 24, y: 57, rotation: -2 }}
          pos={spread.itemPositions?.hogwartsLetter}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'hogwartsLetter')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={68}
          maxY={78}
          zIndexClass="z-20"
        >
          <HogwartsAcceptanceCard
            data={spread.hogwartsLetter}
            isEditMode={isEditMode}
            onUpdateRecipient={(val) =>
              onUpdateSpread({
                hogwartsLetter: { ...spread.hogwartsLetter!, recipientLine: val },
              })
            }
            onOpen={() => {
              if (!spread.hogwartsLetter) return;
              if (spread.hedwigSecret) {
                onOpenSecretModal?.({
                  kind: 'owl_acceptance_delivery',
                  startFlying: false,
                  hedwigHeadline: spread.hedwigSecret.headline,
                  hedwigMessage: spread.hedwigSecret.message,
                  recipientLine: spread.hogwartsLetter.recipientLine,
                  body: spread.hogwartsLetter.body,
                  signOff: spread.hogwartsLetter.signOff,
                  supplies: spread.hogwartsLetter.supplies,
                  onSaveLetter: (patch) =>
                    onUpdateSpread({
                      hogwartsLetter: { ...spread.hogwartsLetter!, ...patch },
                    }),
                  onSaveHedwig: (patch) =>
                    onUpdateSpread({
                      hedwigSecret: { ...spread.hedwigSecret!, ...patch },
                    }),
                });
                return;
              }
              onOpenSecretModal?.({
                kind: 'hogwarts_letter',
                recipientLine: spread.hogwartsLetter.recipientLine,
                body: spread.hogwartsLetter.body,
                signOff: spread.hogwartsLetter.signOff,
                supplies: spread.hogwartsLetter.supplies,
                onSave: (patch) =>
                  onUpdateSpread({
                    hogwartsLetter: { ...spread.hogwartsLetter!, ...patch },
                  }),
              });
            }}
          />
        </DraggableScrap>
      )}

      {/* 3D Flipping Basketball Card */}
      {spread.basketballCard && (
        <DraggableScrap
          id="bballCard"
          defaultPos={{ x: 56, y: 50, rotation: 2 }}
          pos={spread.itemPositions?.bballCard}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'bballCard')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={70}
          maxY={70}
          zIndexClass="z-20"
        >
          <FlippingBasketballCard
            data={spread.basketballCard}
            isEditMode={isEditMode}
            onUpdate={(patch: Partial<BasketballCardData>) =>
              onUpdateSpread({
                basketballCard: { ...spread.basketballCard!, ...patch },
              })
            }
          />
        </DraggableScrap>
      )}

      {/* Oversized Clickable Stephen Curry #30 Bobble-Head Sticker Saying Happy Birthday */}
      {isBasketballSpread && (
        <DraggableScrap
          id="bballCurry"
          defaultPos={{ x: 14, y: 56, rotation: 0 }}
          pos={spread.itemPositions?.bballCurry}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'bballCurry')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={66}
          maxY={68}
          zIndexClass="z-25"
        >
          <div className="flex flex-col items-center select-none">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const target = e.target as HTMLElement;
                if (target.closest('textarea')) return;
                onOpenPlayableModal?.('basketball_lebron');
              }}
              className="group flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none"
              title="Click Stephen Curry to enlarge and hear his birthday shoutout! · Drag to move"
            >
              <div className="relative mb-1 max-w-[196px] bg-[#f7f4ff]/98 border-2 border-[#4f3e80] px-3 py-1.5 rounded-lg shadow-[0_6px_16px_rgba(24,20,48,0.28)] -rotate-2 text-center group-hover:scale-105 transition-transform">
                {isEditMode ? (
                  <textarea
                    value={getTxt(
                      'currySpeech',
                      getTxt('lebronSpeech', 'Happy Birthday! Never stop being a baller!')
                    )}
                    onChange={(e) => setTxt('currySpeech', e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    onPointerDown={(e) => e.stopPropagation()}
                    rows={2}
                    className="w-40 bg-white/80 font-handwriting text-[15px] leading-[1.08] font-bold text-[#2b214d] text-center focus:outline-none resize-none"
                  />
                ) : (
                  <p className="font-handwriting text-[16px] leading-[1.08] font-bold text-[#2b214d]">
                    “{getTxt('currySpeech', getTxt('lebronSpeech', 'Happy Birthday! Never stop being a baller!'))}”
                  </p>
                )}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#f7f4ff] border-r-2 border-b-2 border-[#4f3e80] rotate-45"
                />
              </div>

              <div
                key={lebronBounceCount}
                onPointerEnter={() => setLebronBounceCount((c) => c + 1)}
                className="animate-bobble-head group-hover:scale-105 transition-transform"
              >
                <img
                  src="/assets/stickers/curry_sticker.png"
                  alt="Stephen Curry #30 basketball sticker"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-36 h-44 object-contain sticker-cutout-shadow select-none"
                />
              </div>

              {isEditMode ? (
                <input
                  type="text"
                  value={getTxt('curryTapBadge', 'Tap Curry · Big View →')}
                  onChange={(e) => setTxt('curryTapBadge', e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="-mt-1.5 w-36 bg-[#faf4e4] border border-[#4f3e80] text-center font-mono-tabular text-[8px] uppercase text-[#2b214d] focus:outline-none"
                />
              ) : (
                <span className="-mt-1.5 px-2.5 py-0.5 bg-[#3c2d6e] text-[#f7f4ff] border border-[#b4a1db] font-mono-tabular text-[8px] uppercase tracking-wider shadow-sm group-hover:bg-[#2a1f52]">
                  {getTxt('curryTapBadge', 'Tap Curry · Big View →')}
                </span>
              )}
            </button>
          </div>
        </DraggableScrap>
      )}


      {/* Interactive Hogwarts House Reveal Card */}
      {!isHogwartsSpread && (spread.houseQuizEnabled || spread.theme === 'hogwarts') && (
        <DraggableScrap
          id="houseSorting"
          defaultPos={{ x: 61, y: 64, rotation: 2 }}
          pos={spread.itemPositions?.houseSorting}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'houseSorting')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={72}
          maxY={78}
          zIndexClass="z-20"
        >
          <HogwartsHouseSortingCard
            onOpen={() => onOpenPlayableModal?.('hogwarts_house')}
          />
        </DraggableScrap>
      )}

      {/* Clickable Italian / Indian Food Menu + Playable Builders */}
      {spread.foodMenu && (
        <DraggableScrap
          id="foodMenu"
          defaultPos={{ x: 51, y: 46, rotation: 1.5 }}
          pos={spread.itemPositions?.foodMenu}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'foodMenu')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={66}
          maxY={64}
          zIndexClass="z-20"
        >
          <ClickableFoodMenuCard
            menu={spread.foodMenu}
            isEditMode={isEditMode}
            onUpdateMenu={(patch) =>
              onUpdateSpread({
                foodMenu: { ...spread.foodMenu!, ...patch },
              })
            }
            onUpdateDish={(itemId, patch) =>
              onUpdateSpread({
                foodMenu: {
                  ...spread.foodMenu!,
                  items: spread.foodMenu!.items.map((it) =>
                    it.id === itemId ? { ...it, ...patch } : it
                  ),
                },
              })
            }
            actionLabel={
              spread.theme === 'italian'
                ? 'Build Dream Italian Meal →'
                : spread.theme === 'indian'
                  ? 'Customize My Chaat Plate →'
                  : undefined
            }
            onOpenInteractive={() =>
              onOpenPlayableModal?.(
                spread.theme === 'indian' ? 'chaat_customizer' : 'italian_builder'
              )
            }
            onSelectDish={(item) =>
              onOpenSecretModal?.({
                kind: 'food_treat',
                dish: item.dish,
                treatName: item.treatName,
                funnyMessage: item.funnyMessage,
                funFact: item.funFact,
                tag: item.tag,
                onSave: (patch) =>
                  onUpdateSpread({
                    foodMenu: {
                      ...spread.foodMenu!,
                      items: spread.foodMenu!.items.map((it) =>
                        it.id === item.id ? { ...it, ...patch } : it
                      ),
                    },
                  }),
              })
            }
          />
        </DraggableScrap>
      )}

      {/* Simple Inline Mini Fold-Out Wish Card (Cake variant only; butterfly pop-up removed) */}
      {!isFinaleSpread && spread.popupCake?.enabled && spread.popupCake?.variant === 'cake' && (
        <DraggableScrap
          id="popupCake"
          defaultPos={{ x: 54, y: 50, rotation: -2 }}
          pos={spread.itemPositions?.popupCake}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'popupCake')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={68}
          maxY={72}
          zIndexClass="z-25"
        >
          <PopupCakeScrapCard
            config={spread.popupCake}
            isEditMode={isEditMode}
            onUpdateTitle={(cardTitle) =>
              onUpdateSpread({
                popupCake: { ...spread.popupCake!, cardTitle },
              })
            }
            onUpdateConfig={(patch) =>
              onUpdateSpread({
                popupCake: { ...spread.popupCake!, ...patch },
              })
            }
            onOpen={() => onOpenPlayableModal?.('popup_cake')}
          />
        </DraggableScrap>
      )}

      {/* Extra Openable Hidden Notes / Pull-Out Pockets / Flaps on Right Page */}
      {!isFinaleSpread && rightHiddenNotes.map((hItem) => (
        <DraggableScrap
          key={hItem.id}
          id={`hiddenNote-${hItem.id}`}
          defaultPos={{ x: hItem.x, y: hItem.y, rotation: hItem.rotation }}
          pos={spread.itemPositions?.[`hiddenNote-${hItem.id}`]}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', `hiddenNote-${hItem.id}`)}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={76}
          maxY={84}
          zIndexClass="z-25"
        >
          <HiddenNoteScrap
            item={hItem}
            isEditMode={isEditMode}
            onUpdateLabel={
              isEditMode
                ? (label) =>
                    onUpdateSpread({
                      extraHiddenNotes: (spread.extraHiddenNotes || []).map((n) =>
                        n.id === hItem.id ? { ...n, label } : n
                      ),
                    })
                : undefined
            }
            onUpdateNote={
              isEditMode
                ? (patch) =>
                    onUpdateSpread({
                      extraHiddenNotes: (spread.extraHiddenNotes || []).map((n) =>
                        n.id === hItem.id ? { ...n, ...patch } : n
                      ),
                    })
                : undefined
            }
            onOpen={() =>
              onOpenSecretModal?.({
                kind: 'easter_egg',
                label: hItem.label,
                secretTitle: hItem.secretTitle,
                secretBody: hItem.secretBody,
                onSave: (patch) =>
                  onUpdateSpread({
                    extraHiddenNotes: (spread.extraHiddenNotes || []).map((n) =>
                      n.id === hItem.id
                        ? {
                            ...n,
                            label: patch.label ?? n.label,
                            secretTitle: patch.secretTitle ?? n.secretTitle,
                            secretBody: patch.secretBody ?? n.secretBody,
                          }
                        : n
                    ),
                  }),
              })
            }
          />
        </DraggableScrap>
      ))}

      {/* Final Wax-Sealed Heartfelt Envelope (rendered inside InteractivePopupSurpriseCard on finale spread) */}
      {!isFinaleSpread && spread.finalEnvelope && (
        <DraggableScrap
          id="finalEnvelope"
          defaultPos={{ x: 30, y: 54, rotation: -1 }}
          pos={spread.itemPositions?.finalEnvelope}
          isEditMode={isEditMode}
          alwaysDraggable
          allowButtonDrag
          isSelected={isItemSelected('scrap', 'finalEnvelope')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={60}
          maxY={68}
          zIndexClass="z-20"
        >
          <FinalSealedEnvelope
            data={spread.finalEnvelope}
            isUnsealed={openedEnvelope}
            isEditMode={isEditMode}
            onUpdateEnvelope={(patch) =>
              onUpdateSpread({
                finalEnvelope: { ...spread.finalEnvelope!, ...patch },
              })
            }
            onOpen={() => {
              if (!spread.finalEnvelope) return;
              onMarkEnvelopeOpened?.();
              onOpenSecretModal?.({
                kind: 'final_envelope',
                toLabel: spread.finalEnvelope.toLabel,
                fromLabel: spread.finalEnvelope.fromLabel,
                letterHeading: spread.finalEnvelope.letterHeading,
                letterBody: spread.finalEnvelope.letterBody,
                signOff: spread.finalEnvelope.signOff,
                onSave: (patch) =>
                  onUpdateSpread({
                    finalEnvelope: { ...spread.finalEnvelope!, ...patch },
                  }),
              });
            }}
          />
        </DraggableScrap>
      )}

      {/* Draggable Mini Birthday Calendar */}
      {!isFirstSpread && !isHogwartsSpread && spread.calendarMonth && (
        <DraggableScrap
          id="calendar"
          defaultPos={{ x: 29, y: 65, rotation: 2 }}
          pos={spread.itemPositions?.calendar}
          isEditMode={isEditMode}
          isSelected={isItemSelected('scrap', 'calendar')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={72}
          maxY={72}
          zIndexClass="z-20"
        >
          <MiniCalendarCard
            month={spread.calendarMonth}
            highlightDay={spread.calendarDay ?? 28}
            isEditMode={isEditMode}
            onChangeMonth={(val) => onUpdateSpread({ calendarMonth: val })}
            onSelectDay={(day) => onUpdateSpread({ calendarDay: day })}
          />
        </DraggableScrap>
      )}

      {/* Draggable Digicam Frame (on non-cover spreads; opening spread renders retro Canon cam on LeftPageFace) */}
      {!isFirstSpread && spread.digicam.enabled && (
        <DraggableScrap
          id="digicam"
          defaultPos={{ x: 58, y: 66, rotation: -2 }}
          pos={spread.itemPositions?.digicam}
          isEditMode={isEditMode}
          isSelected={isItemSelected('scrap', 'digicam')}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'scrap', id })}
          onMove={updateItemPos}
          maxX={64}
          maxY={74}
          zIndexClass="z-20"
        >
          <DigicamFrame
            imageSrc={spread.digicam.imageSrc}
            mediaType={spread.digicam.mediaType}
            photoFit={spread.digicam.photoFit}
            dateStamp={spread.digicam.dateStamp}
            caption={spread.digicam.caption}
            isEditMode={isEditMode}
            monochrome={Boolean(spread.digicam.monochrome)}
            globalMonochrome={globalMonochrome}
            onUploadPhoto={onUploadDigicamPhoto}
            onUpdateFit={(photoFit) =>
              onUpdateSpread({
                digicam: { ...spread.digicam, photoFit },
              })
            }
            onToggleMonochrome={() =>
              onUpdateSpread({
                digicam: { ...spread.digicam, monochrome: !spread.digicam.monochrome },
              })
            }
            onUpdateDateStamp={(val) =>
              onUpdateSpread({
                digicam: { ...spread.digicam, dateStamp: val },
              })
            }
            onUpdateCaption={(val) =>
              onUpdateSpread({
                digicam: { ...spread.digicam, caption: val },
              })
            }
            onOpenLightbox={() => onOpenLightbox?.(`digicam-${spread.id}`)}
          />
        </DraggableScrap>
      )}

      {rightPolaroids.map((polaroid) => (
        <PolaroidCard
          key={polaroid.id}
          item={polaroid}
          isEditMode={isEditMode}
          isSelected={isItemSelected('polaroid', polaroid.id)}
          hasAnySelection={hasAnySelection}
          globalMonochrome={globalMonochrome}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'polaroid', id })}
          onOpenLightbox={(pid) => onOpenLightbox?.(pid)}
          onUpdate={onUpdatePolaroid}
          onDelete={onDeletePolaroid}
          onUploadPhoto={onUploadPolaroidPhoto}
        />
      ))}

      {rightNotes.map((note) => (
        <StickyNoteCard
          key={note.id}
          note={note}
          isEditMode={isEditMode}
          isSelected={isItemSelected('note', note.id)}
          hasAnySelection={hasAnySelection}
          containerRef={pageRef}
          onSelect={(id) => onSelectItem?.({ type: 'note', id })}
          onUpdate={onUpdateNote}
          onDelete={onDeleteNote}
        />
      ))}

      {rightStickers.map((sticker) => {
        const recipe = FOOD_RECIPE_CATALOG[sticker.kind];
        const hpAction = isHogwartsSpread ? getHogwartsStickerAction(sticker.kind) : null;
        const isInteractive = Boolean(recipe || hpAction);
        const hint = recipe
          ? `${recipe.dish} · Tap for recipe`
          : hpAction?.hint;
        return (
          <StickerNode
            key={sticker.id}
            sticker={sticker}
            isEditMode={isEditMode}
            isSelected={isItemSelected('sticker', sticker.id)}
            hasAnySelection={hasAnySelection}
            isClickable={isInteractive}
            clickHint={hint}
            containerRef={pageRef}
            onSelect={(id) => onSelectItem?.({ type: 'sticker', id })}
            onActivate={(st) => {
              const r = FOOD_RECIPE_CATALOG[st.kind];
              if (r) {
                onOpenSecretModal?.({
                  kind: 'food_recipe',
                  recipe: r,
                  stickerSrc: PUFFY_STICKER_SRC[st.kind],
                });
                return;
              }
              const action = isHogwartsSpread ? getHogwartsStickerAction(st.kind) : null;
              if (!action) return;
              if (action.type === 'playable') {
                onOpenPlayableModal?.(action.modal);
              } else if (action.type === 'spell') {
                onTriggerHarrySpell?.();
              } else if (action.type === 'owl') {
                const letter = spread.hogwartsLetter;
                if (letter && spread.hedwigSecret) {
                  onOpenSecretModal?.({
                    kind: 'owl_acceptance_delivery',
                    startFlying: true,
                    hedwigHeadline: spread.hedwigSecret.headline,
                    hedwigMessage: spread.hedwigSecret.message,
                    recipientLine: letter.recipientLine,
                    body: letter.body,
                    signOff: letter.signOff,
                    supplies: letter.supplies,
                    onSaveLetter: (patch) =>
                      onUpdateSpread({
                        hogwartsLetter: { ...letter, ...patch },
                      }),
                    onSaveHedwig: (patch) =>
                      onUpdateSpread({
                        hedwigSecret: { ...spread.hedwigSecret!, ...patch },
                      }),
                  });
                } else {
                  onOpenSecretModal?.({
                    kind: 'hedwig_secret',
                    headline: 'Owl Post · Sweet 16 Special Delivery',
                    message:
                      'Hedwig swooped across the desk bearing an official sealed Hogwarts Sweet 16 invitation!',
                  });
                }
              }
            }}
            onUpdate={onUpdateSticker}
            onDelete={onDeleteSticker}
          />
        );
      })}

      {/* Right Outer Edge Drag Strip + Curled Flip-Forward Corner */}
      {onFlipNext && (
        <>
          <div
            onPointerDown={onEdgePointerDown}
            onPointerMove={onEdgePointerMove}
            onPointerUp={onEdgePointerUp}
            onPointerCancel={onEdgePointerUp}
            onClick={(e) => {
              e.stopPropagation();
              if (!onEdgePointerDown) onFlipNext();
            }}
            title="Drag or click edge to flip page"
            className="no-print absolute inset-y-0 right-0 w-10 z-40 cursor-grab active:cursor-grabbing"
          />
          <button
            type="button"
            onPointerDown={onEdgePointerDown}
            onPointerMove={onEdgePointerMove}
            onPointerUp={onEdgePointerUp}
            onPointerCancel={onEdgePointerUp}
            onClick={(e) => {
              e.stopPropagation();
              if (!onEdgePointerDown) onFlipNext();
            }}
            aria-label="Flip page forward"
            title="Flip page"
            className="no-print absolute bottom-0 right-0 w-16 h-16 hover:w-18 hover:h-18 transition-all duration-200 z-[45] page-curl-right cursor-pointer focus:outline-none flex items-end justify-end p-1.5"
          >
            <ChevronRight className="w-3.5 h-3.5 text-[#3b295e]/65" />
          </button>
        </>
      )}

      {isEditMode && dragOver && (
        <div className="absolute inset-3 z-40 border-2 border-dashed border-[#3b456b] bg-[#f5efe2]/88 flex flex-col items-center justify-center gap-2 rounded-sm pointer-events-none paper-fibers">
          <Upload className="w-6 h-6 text-[#3b456b]" />
          <p className="font-display italic text-base text-[#232028]">
            Drop photo onto page
          </p>
        </div>
      )}
    </section>
  );
};
