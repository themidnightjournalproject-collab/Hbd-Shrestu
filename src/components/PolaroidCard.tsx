import React, { useEffect, useRef, useState } from 'react';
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
  Scaling,
  Sparkles,
  Trash2,
  ZoomIn,
} from 'lucide-react';
import {
  MediaFitMode,
  PageSide,
  PolaroidItem,
  PolaroidShape,
  TapeStyle,
} from '../types/scrapbook';
import { WashiTape } from './ScrapbookEmbellishments';
import { ScrapbookVideoFrame } from './ScrapbookMedia';
import { isMediaFile, isVideoSrc } from '../utils/mediaStorage';
import { classifyAspectRatio } from '../utils/imageUtils';

interface PolaroidCardProps {
  item: PolaroidItem;
  isEditMode: boolean;
  isSelected?: boolean;
  hasAnySelection?: boolean;
  globalMonochrome?: boolean;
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
  globalMonochrome = false,
  containerRef,
  onSelect,
  onOpenLightbox,
  onUpdate,
  onDelete,
  onUploadPhoto,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [isDragFileOver, setIsDragFileOver] = useState(false);
  const [naturalDims, setNaturalDims] = useState<{ w: number; h: number } | null>(null);
  const [dragOffset, setDragOffset] = useState<{ dx: number; dy: number } | null>(null);
  const [resizeScale, setResizeScale] = useState<number | null>(null);

  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    origX: number;
    origY: number;
    zoomX: number;
    zoomY: number;
  } | null>(null);
  const didDragRef = useRef(false);

  const resizeStartRef = useRef<{
    clientX: number;
    clientY: number;
    origScale: number;
  } | null>(null);

  const shape: PolaroidShape = item.shape || 'polaroid';
  const pin = item.pin || 'tape';
  const baseScale = item.scale ?? 1;
  const effectiveScale = resizeScale ?? baseScale;
  const isVideo = isVideoSrc(item.imageSrc, item.mediaType);
  const fitMode: MediaFitMode = item.photoFit?.fitMode || 'cover';
  const innerZoom = item.photoFit?.zoom ?? 1;
  const innerOffsetX = item.photoFit?.offsetX ?? 0;
  const innerOffsetY = item.photoFit?.offsetY ?? 0;
  const isMonochrome = Boolean(globalMonochrome || item.monochrome);

  useEffect(() => {
    setNaturalDims(null);
    setImgError(false);
  }, [item.imageSrc]);

  // Smooth window-level pointer drag (matching book scale zoom & compositor translation)
  useEffect(() => {
    if (!dragOffset) return;

    const handleMove = (e: PointerEvent) => {
      if (!dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.clientX;
      const dy = e.clientY - dragStartRef.current.clientY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        didDragRef.current = true;
      }
      setDragOffset({
        dx: dx / dragStartRef.current.zoomX,
        dy: dy / dragStartRef.current.zoomY,
      });
    };

    const handleUp = (e: PointerEvent) => {
      const start = dragStartRef.current;
      dragStartRef.current = null;
      setDragOffset(null);
      if (!start || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const dx = e.clientX - start.clientX;
      const dy = e.clientY - start.clientY;

      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        didDragRef.current = true;
        const deltaXPercent = (dx / Math.max(rect.width, 1)) * 100;
        const deltaYPercent = (dy / Math.max(rect.height, 1)) * 100;
        const nextX = Math.max(
          -6,
          Math.min(76, Math.round((start.origX + deltaXPercent) * 10) / 10)
        );
        const nextY = Math.max(
          -4,
          Math.min(78, Math.round((start.origY + deltaYPercent) * 10) / 10)
        );
        onUpdate(item.id, { x: nextX, y: nextY });
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 70);
      }
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [dragOffset, containerRef, item.id, onUpdate]);

  // Smooth corner resize drag
  useEffect(() => {
    if (resizeScale === null) return;

    const handleResizeMove = (e: PointerEvent) => {
      if (!resizeStartRef.current) return;
      const delta =
        (e.clientX - resizeStartRef.current.clientX + (e.clientY - resizeStartRef.current.clientY)) /
        260;
      const clamped = Math.max(
        0.58,
        Math.min(1.85, Math.round((resizeStartRef.current.origScale + delta) * 100) / 100)
      );
      setResizeScale(clamped);
    };

    const handleResizeUp = (e: PointerEvent) => {
      const start = resizeStartRef.current;
      resizeStartRef.current = null;
      if (start) {
        const delta =
          (e.clientX - start.clientX + (e.clientY - start.clientY)) / 260;
        const clamped = Math.max(
          0.58,
          Math.min(1.85, Math.round((start.origScale + delta) * 100) / 100)
        );
        onUpdate(item.id, { scale: clamped });
      }
      setResizeScale(null);
    };

    window.addEventListener('pointermove', handleResizeMove);
    window.addEventListener('pointerup', handleResizeUp);
    window.addEventListener('pointercancel', handleResizeUp);
    return () => {
      window.removeEventListener('pointermove', handleResizeMove);
      window.removeEventListener('pointerup', handleResizeUp);
      window.removeEventListener('pointercancel', handleResizeUp);
    };
  }, [resizeScale, item.id, onUpdate]);

  const isSnapshot = shape === 'snapshot';

  const widthClass = isSnapshot
    ? item.aspect === 'landscape'
      ? 'w-40 sm:w-44'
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
    if (target.closest('button, input, textarea, label, [data-resize-handle]')) return;

    e.stopPropagation();
    didDragRef.current = false;
    const rect = containerRef.current?.getBoundingClientRect();
    const zoomX =
      rect && containerRef.current?.offsetWidth
        ? rect.width / containerRef.current.offsetWidth
        : 1;
    const zoomY =
      rect && containerRef.current?.offsetHeight
        ? rect.height / containerRef.current.offsetHeight
        : 1;

    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      origX: item.x,
      origY: item.y,
      zoomX: zoomX || 1,
      zoomY: zoomY || 1,
    };
    setDragOffset({ dx: 0, dy: 0 });
  };

  const applySmartFit = () => {
    if (naturalDims) {
      const smartAspect = classifyAspectRatio(naturalDims.w, naturalDims.h);
      const ratio = naturalDims.w / Math.max(naturalDims.h, 1);
      const frameTargetRatio =
        smartAspect === 'landscape' ? 1.45 : smartAspect === 'portrait' ? 0.8 : 1;
      const diff = Math.abs(ratio - frameTargetRatio) / frameTargetRatio;
      onUpdate(item.id, {
        aspect: smartAspect,
        photoFit: {
          fitMode: diff > 0.24 ? 'contain' : 'cover',
          zoom: 1,
          offsetX: 0,
          offsetY: 0,
        },
      });
    } else {
      onUpdate(item.id, {
        photoFit: {
          fitMode: fitMode === 'contain' ? 'cover' : 'contain',
          zoom: 1,
          offsetX: 0,
          offsetY: 0,
        },
      });
    }
  };

  const toggleFitMode = () => {
    const nextMode: MediaFitMode = fitMode === 'cover' ? 'contain' : 'cover';
    onUpdate(item.id, {
      photoFit: {
        ...item.photoFit,
        fitMode: nextMode,
        zoom: nextMode === 'contain' ? 1 : item.photoFit?.zoom ?? 1,
      },
    });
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
    ? `translate3d(${dragOffset.dx}px, ${dragOffset.dy}px, 0) rotate(${item.rotation}deg) scale(${effectiveScale})`
    : `rotate(${item.rotation}deg) scale(${effectiveScale})`;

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

  const useContainLayout = fitMode === 'contain' || (fitMode === 'smart' && naturalDims && Math.abs(naturalDims.w / Math.max(naturalDims.h, 1) - (item.aspect === 'landscape' ? 1.45 : item.aspect === 'portrait' ? 0.8 : 1)) > 0.28);

  return (
    <div
      data-interactive-item="true"
      onClickCapture={(e) => {
        if (didDragRef.current) {
          e.stopPropagation();
          e.preventDefault();
          didDragRef.current = false;
        }
      }}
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
      onDragOver={(e) => {
        if (!isEditMode) return;
        if (e.dataTransfer.types.includes('Files')) {
          e.preventDefault();
          e.stopPropagation();
          setIsDragFileOver(true);
        }
      }}
      onDragLeave={(e) => {
        if (!isEditMode) return;
        e.stopPropagation();
        setIsDragFileOver(false);
      }}
      onDrop={(e) => {
        setIsDragFileOver(false);
        if (!isEditMode) return;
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
        willChange: dragOffset || resizeScale !== null ? 'transform' : 'auto',
      }}
      className={`group absolute select-none ${
        dragOffset || resizeScale !== null
          ? 'transition-none z-50'
          : 'transition-all duration-200'
      } ${
        isSelected && isEditMode ? 'z-50' : dragOffset ? 'z-50' : 'z-10'
      } ${
        isDragFileOver
          ? 'ring-3 ring-[#5c48b8] ring-offset-2 scale-[1.03] shadow-2xl'
          : ''
      } ${
        isCutoutShape
          ? `w-44 sm:w-48 ephemera-shadow ${
              isSelected && isEditMode
                ? 'ring-1 ring-dashed ring-[#5c48b8] rounded bg-[#ece8fb]/40'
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
                  ? 'border-[#5c48b8] ring-2 ring-[#5c48b8]/85 shadow-2xl'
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

      {/* Top Fastener */}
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
                className={`w-full h-full ${isMonochrome ? 'grayscale contrast-[1.08]' : ''} ${
                  useContainLayout ? 'object-contain bg-[#141628]' : 'object-cover'
                }`}
              />
            ) : (
              <>
                {useContainLayout && (
                  <img
                    src={item.imageSrc}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover scale-115 blur-md opacity-45 pointer-events-none ${
                      isMonochrome ? 'grayscale' : ''
                    }`}
                  />
                )}
                <img
                  src={item.imageSrc}
                  alt={item.caption || 'Scrapbook photograph'}
                  referrerPolicy="no-referrer"
                  onLoad={(e) => {
                    const imgEl = e.currentTarget;
                    if (imgEl.naturalWidth && imgEl.naturalHeight) {
                      setNaturalDims({ w: imgEl.naturalWidth, h: imgEl.naturalHeight });
                    }
                  }}
                  onError={() => setImgError(true)}
                  style={{
                    transform:
                      innerZoom !== 1 || innerOffsetX !== 0 || innerOffsetY !== 0
                        ? `translate(${innerOffsetX}%, ${innerOffsetY}%) scale(${innerZoom})`
                        : undefined,
                  }}
                  className={`relative z-10 w-full h-full pointer-events-none transition-transform duration-150 ${
                    isMonochrome ? 'grayscale contrast-[1.08]' : 'contrast-[1.03] sepia-[0.06]'
                  } ${useContainLayout ? 'object-contain' : 'object-cover'}`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-black/8 via-transparent to-white/10"
                />
              </>
            )
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 p-2 text-center bg-[#ece9f5] text-[#42466e]">
              {isEditMode ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="flex flex-col items-center justify-center gap-1 hover:text-[#1e2554] transition-colors cursor-pointer"
                >
                  <Camera className="w-5 h-5 opacity-75" />
                  <span className="font-handwriting text-base leading-none">
                    Drop photo or click
                  </span>
                </button>
              ) : (
                <div className="flex flex-col items-center justify-center gap-1 opacity-65">
                  <Camera className="w-5 h-5" />
                </div>
              )}
            </div>
          )}

          {/* Drag-Over Drop Highlight */}
          {isDragFileOver && (
            <div className="absolute inset-0 z-30 bg-[#2c428f]/65 border-2 border-dashed border-white flex flex-col items-center justify-center text-white text-xs font-medium pointer-events-none">
              <Sparkles className="w-4 h-4 mb-0.5" />
              Drop to Place + Smart Fit
            </div>
          )}

          {isEditMode && item.imageSrc && !imgError && !isDragFileOver && (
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
                className={`${replaceOverlayVisibility} absolute inset-0 z-20 bg-black/35 flex items-center justify-center text-white text-xs font-medium transition-opacity cursor-pointer`}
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
              } leading-tight text-[#2b2017] border-b border-transparent focus:border-[#5c48b8] focus:outline-none`}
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
                className="w-full bg-transparent text-right font-mono-tabular text-[9px] tracking-wider uppercase text-[#756a5d] border-b border-transparent focus:border-[#5c48b8] focus:outline-none"
              />
            ) : (item.date || item.foodNote) ? (
              <div className="flex items-center justify-between gap-1 text-[9px] font-mono-tabular tracking-wider uppercase text-[#756a5d]">
                <span className="text-[#4b388c] font-semibold">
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

      {/* Smooth Corner Rescale Handle in Edit Mode */}
      {isEditMode && (
        <button
          type="button"
          data-resize-handle="true"
          onPointerDown={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onSelect?.(item.id);
            resizeStartRef.current = {
              clientX: e.clientX,
              clientY: e.clientY,
              origScale: baseScale,
            };
            setResizeScale(baseScale);
          }}
          title="Drag corner to rescale frame"
          className={`${toolbarVisibility} absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-[#2c428f] hover:bg-[#4b388c] text-white border border-white shadow-md flex items-center justify-center cursor-nwse-resize z-50`}
        >
          <Scaling className="w-3 h-3" />
        </button>
      )}

      {resizeScale !== null && (
        <span className="pointer-events-none absolute -top-6 right-0 bg-[#1c234d] text-white text-[10px] font-mono-tabular px-1.5 py-0.5 rounded-xs shadow z-50">
          {Math.round(resizeScale * 100)}%
        </span>
      )}

      {/* Edit Mode Floating Controls */}
      {isEditMode && (
        <div
          className={`${toolbarVisibility} transition-opacity absolute -bottom-9 left-1/2 -translate-x-1/2 flex items-center gap-0.5 bg-[#1e1b33] text-[#f5f0e6] px-1.5 py-1 rounded shadow-xl whitespace-nowrap z-50`}
        >
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Upload photo or video"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={applySmartFit}
            title="Smart Fit frame shape & crop to photo"
            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium bg-[#4b388c] hover:bg-[#614bb0] text-white rounded cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            Smart
          </button>
          <button
            type="button"
            onClick={toggleFitMode}
            title={fitMode === 'contain' ? 'Switch to Fill Frame (Crop)' : 'Switch to Fit Full Photo (No Crop)'}
            className={`px-1.5 py-0.5 text-[10px] font-medium rounded cursor-pointer ${
              fitMode === 'contain'
                ? 'bg-[#2c4b96] text-white'
                : 'hover:bg-white/15 text-[#dfe3fa]'
            }`}
          >
            {fitMode === 'contain' ? 'Full' : 'Fill'}
          </button>
          <button
            type="button"
            onClick={() => onUpdate(item.id, { monochrome: !item.monochrome })}
            title={isMonochrome ? 'Switch back to color' : 'Apply monochrome B&W finish'}
            className={`px-1.5 py-0.5 text-[10px] font-mono-tabular font-semibold rounded cursor-pointer ${
              isMonochrome
                ? 'bg-[#eceef5] text-[#191b2b]'
                : 'hover:bg-white/15 text-[#dfe3fa]'
            }`}
          >
            B&amp;W
          </button>
          {item.imageSrc && !imgError && (
            <button
              type="button"
              onClick={() => onOpenLightbox?.(item.id)}
              title="Inspect photo closely"
              className="p-1 hover:bg-white/15 rounded cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              onUpdate(item.id, {
                scale: Math.max(0.58, Math.round((baseScale - 0.1) * 100) / 100),
              })
            }
            title="Shrink frame"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdate(item.id, {
                scale: Math.min(1.85, Math.round((baseScale + 0.1) * 100) / 100),
              })
            }
            title="Enlarge frame"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={cycleShape}
            title="Cycle paper trim (Polaroid / Snapshot / Circle / Heart / Star)"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={togglePin}
            title="Switch between Masking Tape and Brass Pin"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <Pin className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onUpdate(item.id, { rotation: item.rotation - 4 })}
            title="Tilt left"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onUpdate(item.id, { rotation: item.rotation + 4 })}
            title="Tilt right"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={cycleTape}
            title="Change tape color"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={toggleSide}
            title="Move to opposite page"
            className="p-1 hover:bg-white/15 rounded cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(item.id)}
            title="Remove photo"
            className="p-1 hover:bg-[#7d3540] rounded cursor-pointer"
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
