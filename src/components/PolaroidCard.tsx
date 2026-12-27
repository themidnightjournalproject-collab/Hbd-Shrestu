import React, { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Camera,
  Heart,
  Maximize2,
  Minimize2,
  Palette,
  Pin,
  RotateCcw,
  RotateCw,
  Trash2,
  ZoomIn,
} from 'lucide-react';
import {
  PageSide,
  PolaroidItem,
  PolaroidShape,
  TapeStyle,
} from '../types/scrapbook';
import { WashiTape } from './ScrapbookEmbellishments';
import { ScrapbookVideoFrame } from './ScrapbookMedia';
import { isMediaFile, isVideoSrc } from '../utils/mediaStorage';

interface PolaroidCardProps {
  item: PolaroidItem;
  isEditMode: boolean;
  isSelected?: boolean;
  hasAnySelection?: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  onSelect?: (id: string) => void;
  onOpenLightbox?: (id: string) => void;
  onUpdate: (id: string, patch: Partial<PolaroidItem>) => void;
  onDelete: (id: string) => void;
  onUploadPhoto: (id: string, file: File) => void;
}

const TAPE_ORDER: TapeStyle[] = ['kraft', 'gold', 'sage', 'burgundy', 'saffron'];
const SHAPE_ORDER: PolaroidShape[] = ['polaroid', 'snapshot', 'circle', 'heart', 'star'];

export const PolaroidCard: React.FC<PolaroidCardProps> = ({
  item,
  isEditMode,
  isSelected = false,
  hasAnySelection = false,
  containerRef,
  onSelect,
  onOpenLightbox,
  onUpdate,
  onDelete,
  onUploadPhoto,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [dragOffset, setDragOffset] = useState<{ dx: number; dy: number } | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const shape: PolaroidShape = item.shape || 'polaroid';
  const pin = item.pin || 'tape';
  const itemScale = item.scale ?? 1;
  const isVideo = isVideoSrc(item.imageSrc, item.mediaType);

  const isSnapshot = shape === 'snapshot';

  const widthClass = isSnapshot
    ? item.aspect === 'landscape'
      ? 'w-40 sm:w-44'
      : item.aspect === 'portrait'
        ? 'w-32 sm:w-36'
        : 'w-32 sm:w-36'
    : item.aspect === 'landscape'
      ? 'w-56 sm:w-64'
      : item.aspect === 'portrait'
        ? 'w-44 sm:w-52'
        : 'w-48 sm:w-56';

  const photoHeightClass = isSnapshot
    ? item.aspect === 'landscape'
      ? 'h-26 sm:h-28'
      : item.aspect === 'portrait'
        ? 'h-36 sm:h-40'
        : 'h-28 sm:h-32'
    : item.aspect === 'landscape'
      ? 'h-36 sm:h-44'
      : item.aspect === 'portrait'
        ? 'h-48 sm:h-56'
        : 'h-40 sm:h-48';

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isEditMode) return;
    onSelect?.(item.id);
    const target = e.target as HTMLElement;
    if (target.closest('button, input, textarea, label')) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      origX: item.x,
      origY: item.y,
    };
    setDragOffset({ dx: 0, dy: 0 });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;
    setDragOffset({ dx, dy });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || !containerRef.current) {
      dragStartRef.current = null;
      setDragOffset(null);
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;
    const deltaXPercent = (dx / Math.max(rect.width, 1)) * 100;
    const deltaYPercent = (dy / Math.max(rect.height, 1)) * 100;

    const nextX = Math.max(
      -4,
      Math.min(74, Math.round((dragStartRef.current.origX + deltaXPercent) * 10) / 10)
    );
    const nextY = Math.max(
      -2,
      Math.min(76, Math.round((dragStartRef.current.origY + deltaYPercent) * 10) / 10)
    );

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      onUpdate(item.id, { x: nextX, y: nextY });
    }
    dragStartRef.current = null;
    setDragOffset(null);
  };

  const cycleTape = () => {
    const idx = TAPE_ORDER.indexOf(item.tapeStyle);
    const next = TAPE_ORDER[(idx + 1) % TAPE_ORDER.length];
    onUpdate(item.id, { tapeStyle: next, pin: 'tape' });
  };

  const cycleShape = () => {
    const idx = SHAPE_ORDER.indexOf(shape);
    const next = SHAPE_ORDER[(idx + 1) % SHAPE_ORDER.length];
    onUpdate(item.id, { shape: next });
  };

  const togglePin = () => {
    const nextPin = pin === 'tape' ? 'pushpin' : pin === 'pushpin' ? 'none' : 'tape';
    onUpdate(item.id, { pin: nextPin });
  };

  const toggleSide = () => {
    const nextSide: PageSide = item.side === 'left' ? 'right' : 'left';
    onUpdate(item.id, { side: nextSide, x: 12, y: 24 });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImgError(false);
      onUploadPhoto(item.id, file);
    }
    e.target.value = '';
  };

  const transformStyle = dragOffset
    ? `translate3d(${dragOffset.dx}px, ${dragOffset.dy}px, 0) rotate(${item.rotation}deg) scale(${itemScale})`
    : `rotate(${item.rotation}deg) scale(${itemScale})`;

  const isCutoutShape = shape === 'circle' || shape === 'heart' || shape === 'star';
  const shapeClipClass =
    shape === 'heart'
      ? 'clip-heart'
      : shape === 'star'
        ? 'clip-star'
        : shape === 'circle'
          ? 'rounded-full'
          : '';

  const toolbarVisibility = isSelected
    ? 'opacity-100 pointer-events-auto'
    : hasAnySelection
      ? 'opacity-0 pointer-events-none'
      : 'opacity-0 group-hover:opacity-100 focus-within:opacity-100';

  const replaceOverlayVisibility =
    hasAnySelection && !isSelected
      ? 'opacity-0 pointer-events-none'
      : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100';

  return (
    <div
      data-interactive-item="true"
      onClick={(e) => {
        e.stopPropagation();
        if (isEditMode) {
          onSelect?.(item.id);
        } else if (item.imageSrc && !imgError) {
          onOpenLightbox?.(item.id);
        }
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (item.imageSrc && !imgError) {
          onOpenLightbox?.(item.id);
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes('Files')) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onDrop={(e) => {
        const file = e.dataTransfer.files?.[0];
        if (file && isMediaFile(file)) {
          e.preventDefault();
          e.stopPropagation();
          setImgError(false);
          onUploadPhoto(item.id, file);
        }
      }}
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
        transform: transformStyle,
        touchAction: isEditMode ? 'none' : 'auto',
      }}
      className={`group absolute select-none transition-all duration-200 ${
        isSelected && isEditMode ? 'z-50' : 'z-10'
      } ${
        isCutoutShape
          ? `w-44 sm:w-48 ephemera-shadow ${
              isSelected && isEditMode
                ? 'ring-1 ring-dashed ring-[#8f2e28] rounded bg-[#f5e7d5]/30'
                : ''
            }`
          : isSnapshot
            ? `${widthClass} ${
                isSelected && isEditMode
                  ? 'ring-2 ring-[#3c59b8] shadow-2xl'
                  : ''
              }`
            : `${widthClass} bg-[#f7f2e7] paper-fibers p-2 pb-2.5 border ${
                isSelected && isEditMode
                  ? 'border-[#8f2e28] ring-2 ring-[#8f2e28]/80 shadow-2xl'
                  : 'border-[#dcd1bd] polaroid-shadow'
              }`
      } ${
        isEditMode
          ? 'cursor-grab active:cursor-grabbing hover:z-40'
          : item.imageSrc && !imgError
            ? 'cursor-pointer hover:z-30 hover:-translate-y-1 hover:shadow-2xl'
            : ''
      }`}
    >
      {/* Subtle Dried Glue Hint Beneath Corner */}
      {!isSnapshot && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 -right-1 w-6 h-6 glue-mark -z-10"
        />
      )}

      {/* Top Fastener: Real Crinkled Masking Tape OR Aged Brass Thumbtack */}
      {pin === 'pushpin' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-20 w-4 h-4 rounded-full bg-gradient-to-br from-[#e2cfa2] via-[#b89a60] to-[#7a6133] border border-[#614c24] shadow-[0_3px_5px_rgba(20,16,12,0.45)]"
        />
      ) : pin === 'tape' ? (
        <WashiTape
          styleType={item.tapeStyle}
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 z-20"
        />
      ) : null}

      {/* Photo Frame */}
      <div
        className={
          isCutoutShape
            ? `relative w-44 h-44 sm:w-48 sm:h-48 p-1.5 bg-[#f5efe2] ${shapeClipClass}`
            : isSnapshot
              ? `relative w-full ${photoHeightClass} overflow-hidden bg-[#f9f4eb] border border-white shadow-[0_4px_12px_rgba(28,22,20,0.22)]`
              : `relative w-full ${photoHeightClass} overflow-hidden bg-[#e7decb] border border-[#d6cab2]`
        }
      >
        <div
          className={`relative w-full h-full overflow-hidden bg-[#e7decb] ${
            isCutoutShape ? shapeClipClass : ''
          }`}
        >
          {item.imageSrc && !imgError ? (
            isVideo ? (
              <ScrapbookVideoFrame
                src={item.imageSrc}
                alt={item.caption || 'Scrapbook video clipping'}
                variant="inline"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <img
                  src={item.imageSrc}
                  alt={item.caption || 'Scrapbook photograph'}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover pointer-events-none contrast-[1.03] sepia-[0.06]"
                />
                {/* Soft Analog Paper Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/8 via-transparent to-white/10"
                />
              </>
            )
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-full flex flex-col items-center justify-center gap-1.5 p-2 text-center bg-[#ece9f5] text-[#42466e] hover:text-[#1e2554] transition-colors cursor-pointer"
            >
              <Camera className="w-5 h-5 opacity-75" />
              <span className="font-handwriting text-base leading-none">
                Paste photo or video
              </span>
            </button>
          )}

          {isEditMode && item.imageSrc && !imgError && (
            isVideo ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                title="Swap photo or video clipping"
                className={`${replaceOverlayVisibility} absolute top-1.5 right-1.5 z-20 inline-flex items-center gap-1 bg-[#1b244f]/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-xs transition-opacity cursor-pointer`}
              >
                <Camera className="w-3 h-3" />
                Swap
              </button>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Swap photo or video"
                className={`${replaceOverlayVisibility} absolute inset-0 bg-black/35 flex items-center justify-center text-white text-xs font-medium transition-opacity cursor-pointer`}
              >
                <span className="inline-flex items-center gap-1 bg-[#1b244f]/88 px-2.5 py-1 rounded-xs">
                  <Camera className="w-3 h-3" />
                  Swap Media
                </span>
              </button>
            )
          )}
        </div>
      </div>

      {/* Handwritten Ink Caption & Archival Date */}
      {!isCutoutShape && (
        <div className={isSnapshot ? 'mt-0.5 px-0.5' : 'mt-1.5 px-0.5 space-y-0.5'}>
          {isEditMode ? (
            <input
              type="text"
              value={item.caption}
              onChange={(e) => onUpdate(item.id, { caption: e.target.value })}
              placeholder="Write a caption..."
              className={`w-full bg-transparent text-center font-handwriting ${
                isSnapshot ? 'text-[14px]' : 'text-[16px]'
              } leading-tight text-[#2b2017] border-b border-transparent focus:border-[#8f2e28] focus:outline-none`}
            />
          ) : item.caption ? (
            <p
              className={`text-center font-handwriting ${
                isSnapshot ? 'text-[14px]' : 'text-[16px]'
              } leading-tight text-[#2b2017] truncate`}
            >
              {item.caption}
            </p>
          ) : null}

          {!isSnapshot && (
            isEditMode ? (
              <input
                type="text"
                value={item.date ?? ''}
                onChange={(e) => onUpdate(item.id, { date: e.target.value })}
                placeholder="add date..."
                aria-label="Photo date"
                className="w-full bg-transparent text-right font-mono-tabular text-[9px] tracking-wider uppercase text-[#756a5d] border-b border-transparent focus:border-[#8f2e28] focus:outline-none"
              />
            ) : (item.date || item.foodNote) ? (
              <div className="flex items-center justify-between gap-1 text-[9px] font-mono-tabular tracking-wider uppercase text-[#756a5d]">
                <span className="text-[#8f2e28] font-semibold">
                  {item.foodNote ? 'Tap · Food Note' : ''}
                </span>
                {item.date && <span className="ml-auto">{item.date}</span>}
              </div>
            ) : null
          )}
        </div>
      )}

      {/* Subtle Folded Lower-Right Corner Highlight */}
      {!isCutoutShape && !isSnapshot && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 bg-gradient-to-tl from-[#cfc2a8]/60 via-[#f2ead9]/70 to-transparent"
        />
      )}

      {/* Edit Mode Floating Controls */}
      {isEditMode && (
        <div
          className={`${toolbarVisibility} transition-opacity absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-0.5 bg-[#2b2017] text-[#f5f0e6] px-1.5 py-1 rounded shadow-lg whitespace-nowrap z-50`}
        >
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Upload photo"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>
          {item.imageSrc && !imgError && (
            <button
              type="button"
              onClick={() => onOpenLightbox?.(item.id)}
              title="Inspect photo closely"
              className="p-1 hover:bg-white/15 rounded"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              onUpdate(item.id, {
                scale: Math.max(0.65, Math.round((itemScale - 0.1) * 100) / 100),
              })
            }
            title="Smaller"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdate(item.id, {
                scale: Math.min(1.55, Math.round((itemScale + 0.1) * 100) / 100),
              })
            }
            title="Larger"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={cycleShape}
            title="Cycle paper trim (Polaroid / Oval / Heart / Star)"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Heart className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={togglePin}
            title="Switch between Masking Tape and Brass Pin"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Pin className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onUpdate(item.id, { rotation: item.rotation - 4 })}
            title="Tilt left"
            className="p-1 hover:bg-white/15 rounded"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onUpdate(item.id, { rotation: item.rotation + 4 })}
            title="Tilt right"
            className="p-1 hover:bg-white/15 rounded"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={cycleTape}
            title="Change tape stock"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Palette className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={toggleSide}
            title="Move to opposite page"
            className="p-1 hover:bg-white/15 rounded"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(item.id)}
            title="Remove photo"
            className="p-1 hover:bg-[#7d3540] rounded"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};
