import React, { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  RotateCw,
  Trash2,
} from 'lucide-react';
import { PageSide, StickerItem } from '../types/scrapbook';
import { StickerGraphic } from './ScrapbookStickers';

interface StickerNodeProps {
  sticker: StickerItem;
  isEditMode: boolean;
  isSelected?: boolean;
  hasAnySelection?: boolean;
  isClickable?: boolean;
  clickHint?: string;
  containerRef: React.RefObject<HTMLElement | null>;
  onSelect?: (id: string) => void;
  onActivate?: (sticker: StickerItem) => void;
  onUpdate: (id: string, patch: Partial<StickerItem>) => void;
  onDelete: (id: string) => void;
}

export const StickerNode: React.FC<StickerNodeProps> = ({
  sticker,
  isEditMode,
  isSelected = false,
  hasAnySelection = false,
  isClickable = false,
  clickHint,
  containerRef,
  onSelect,
  onActivate,
  onUpdate,
  onDelete,
}) => {
  const [dragOffset, setDragOffset] = useState<{ dx: number; dy: number } | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    origX: number;
    origY: number;
    zoomX: number;
    zoomY: number;
  } | null>(null);
  const didDragRef = useRef(false);

  const canDrag = isEditMode || isClickable;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canDrag) return;
    if (isEditMode) onSelect?.(sticker.id);
    const target = e.target as HTMLElement;
    if (target.closest('[data-sticker-toolbar], input, textarea, select, [data-no-drag]')) {
      return;
    }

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

    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
      zoomX: zoomX || 1,
      zoomY: zoomY || 1,
    };
    setDragOffset({ dx: 0, dy: 0 });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      didDragRef.current = true;
    }
    setDragOffset({
      dx: dx / dragStartRef.current.zoomX,
      dy: dy / dragStartRef.current.zoomY,
    });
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
    const nextX = Math.max(
      -4,
      Math.min(88, Math.round((dragStartRef.current.origX + (dx / Math.max(rect.width, 1)) * 100) * 10) / 10)
    );
    const nextY = Math.max(
      -4,
      Math.min(88, Math.round((dragStartRef.current.origY + (dy / Math.max(rect.height, 1)) * 100) * 10) / 10)
    );

    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      didDragRef.current = true;
      onUpdate(sticker.id, { x: nextX, y: nextY });
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 80);
    }
    dragStartRef.current = null;
    setDragOffset(null);
  };

  const toggleSide = () => {
    const nextSide: PageSide = sticker.side === 'left' ? 'right' : 'left';
    onUpdate(sticker.id, { side: nextSide, x: 20, y: 20 });
  };

  const transformStyle = dragOffset
    ? `translate3d(${dragOffset.dx}px, ${dragOffset.dy}px, 0) rotate(${sticker.rotation}deg) scale(${sticker.scale})`
    : `rotate(${sticker.rotation}deg) scale(${sticker.scale})`;

  const toolbarVisibility = isSelected
    ? 'opacity-100 pointer-events-auto'
    : hasAnySelection
      ? 'opacity-0 pointer-events-none'
      : 'opacity-0 group-hover:opacity-100 focus-within:opacity-100';

  return (
    <div
      data-interactive-item="true"
      onClick={(e) => {
        e.stopPropagation();
        if (didDragRef.current) {
          didDragRef.current = false;
          return;
        }
        if (isEditMode) {
          onSelect?.(sticker.id);
        } else if (isClickable && onActivate) {
          onActivate(sticker);
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      title={!isEditMode && clickHint ? clickHint : undefined}
      style={{
        left: `${sticker.x}%`,
        top: `${sticker.y}%`,
        transform: transformStyle,
        touchAction: canDrag ? 'none' : 'auto',
      }}
      className={`group absolute select-none ${
        (isSelected && isEditMode) || dragOffset ? 'z-50' : 'z-30'
      } ${
        isEditMode
          ? 'cursor-grab active:cursor-grabbing hover:z-40'
          : isClickable
            ? `cursor-grab active:cursor-grabbing hover:z-40 ${
                dragOffset ? '' : 'hover:-translate-y-1 hover:scale-[1.06] transition-transform duration-150'
              }`
            : ''
      }`}
    >
      <div
        className={`sticker-cutout-shadow ${
          isSelected && isEditMode
            ? 'ring-1 ring-dashed ring-[#564882] bg-[#eee9f7]/25 p-0.5'
            : ''
        }`}
      >
        <StickerGraphic
          kind={sticker.kind}
          className="w-[82px] h-[82px] sm:w-[96px] sm:h-[96px]"
        />
      </div>

      {isEditMode && (
        <div
          data-sticker-toolbar="true"
          className={`${toolbarVisibility} transition-opacity absolute -bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-0.5 bg-[#22243a] text-[#f5f0e6] px-1.5 py-0.5 rounded shadow-lg whitespace-nowrap z-50`}
        >
          <button
            type="button"
            onClick={() =>
              onUpdate(sticker.id, {
                scale: Math.max(0.65, Math.round((sticker.scale - 0.12) * 100) / 100),
              })
            }
            title="Smaller"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Minimize2 className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdate(sticker.id, {
                scale: Math.min(1.7, Math.round((sticker.scale + 0.12) * 100) / 100),
              })
            }
            title="Larger"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => onUpdate(sticker.id, { rotation: sticker.rotation - 8 })}
            title="Tilt left"
            className="p-1 hover:bg-white/15 rounded"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => onUpdate(sticker.id, { rotation: sticker.rotation + 8 })}
            title="Tilt right"
            className="p-1 hover:bg-white/15 rounded"
          >
            <RotateCw className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={toggleSide}
            title="Move to opposite page"
            className="p-1 hover:bg-white/15 rounded"
          >
            <ArrowLeftRight className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(sticker.id)}
            title="Remove clipping"
            className="p-1 hover:bg-[#7d3540] rounded"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};
