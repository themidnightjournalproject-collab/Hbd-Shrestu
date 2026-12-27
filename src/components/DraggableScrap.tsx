import React, { useEffect, useRef, useState } from 'react';
import { Move, RotateCcw, RotateCw } from 'lucide-react';
import { SpreadItemPosition } from '../types/scrapbook';

interface DraggableScrapProps {
  id: string;
  defaultPos: SpreadItemPosition;
  pos?: SpreadItemPosition;
  isEditMode: boolean;
  alwaysDraggable?: boolean;
  allowButtonDrag?: boolean;
  isSelected?: boolean;
  hasAnySelection?: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  onSelect?: (id: string) => void;
  onMove: (id: string, next: SpreadItemPosition) => void;
  maxX?: number;
  maxY?: number;
  zIndexClass?: string;
  className?: string;
  children: React.ReactNode;
}

export const DraggableScrap: React.FC<DraggableScrapProps> = ({
  id,
  defaultPos,
  pos,
  isEditMode,
  alwaysDraggable = false,
  allowButtonDrag = false,
  isSelected = false,
  hasAnySelection = false,
  containerRef,
  onSelect,
  onMove,
  maxX = 82,
  maxY = 86,
  zIndexClass = 'z-20',
  className = '',
  children,
}) => {
  const effectiveX = pos?.x ?? defaultPos.x;
  const effectiveY = pos?.y ?? defaultPos.y;
  const effectiveRot = pos?.rotation ?? defaultPos.rotation ?? 0;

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

  useEffect(() => {
    if (!dragOffset) return;

    const handleMove = (e: PointerEvent) => {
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

    const handleUp = (e: PointerEvent) => {
      const start = dragStartRef.current;
      dragStartRef.current = null;
      setDragOffset(null);
      if (!start || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const dx = e.clientX - start.clientX;
      const dy = e.clientY - start.clientY;

      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        didDragRef.current = true;
        const deltaXPct = (dx / Math.max(rect.width, 1)) * 100;
        const deltaYPct = (dy / Math.max(rect.height, 1)) * 100;
        const nextX = Math.max(
          0,
          Math.min(maxX, Math.round((start.origX + deltaXPct) * 10) / 10)
        );
        const nextY = Math.max(
          1,
          Math.min(maxY, Math.round((start.origY + deltaYPct) * 10) / 10)
        );
        onMove(id, { x: nextX, y: nextY, rotation: effectiveRot });
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 80);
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
  }, [dragOffset, containerRef, effectiveRot, id, maxX, maxY, onMove]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isEditMode && !alwaysDraggable) return;
    if (isEditMode) onSelect?.(id);
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'input, textarea, select, label, [data-no-drag], [data-scrap-toolbar]'
      )
    ) {
      return;
    }
    if (!allowButtonDrag && target.closest('button')) return;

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
      origX: effectiveX,
      origY: effectiveY,
      zoomX: zoomX || 1,
      zoomY: zoomY || 1,
    };
    setDragOffset({ dx: 0, dy: 0 });
  };

  const canDrag = isEditMode || alwaysDraggable;
  const transformStyle = dragOffset
    ? `translate3d(${dragOffset.dx}px, ${dragOffset.dy}px, 0) rotate(${effectiveRot}deg)`
    : `rotate(${effectiveRot}deg)`;

  const toolbarVisibility = isSelected
    ? 'opacity-100 pointer-events-auto'
    : hasAnySelection
      ? 'opacity-0 pointer-events-none'
      : 'opacity-0 group-hover/scrap:opacity-100 focus-within:opacity-100';

  return (
    <div
      data-interactive-item="true"
      onPointerDown={handlePointerDown}
      onClickCapture={(e) => {
        if (didDragRef.current) {
          e.stopPropagation();
          e.preventDefault();
          didDragRef.current = false;
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (isEditMode) onSelect?.(id);
      }}
      style={{
        left: `${effectiveX}%`,
        top: `${effectiveY}%`,
        transform: transformStyle,
        touchAction: canDrag ? 'none' : 'auto',
        willChange: dragOffset ? 'transform' : 'auto',
      }}
      className={`group/scrap absolute ${
        dragOffset ? 'transition-none' : 'transition-[box-shadow] duration-150'
      } ${
        isSelected && isEditMode
          ? 'z-50 ring-2 ring-dashed ring-[#6b56c4]/85 rounded-md'
          : dragOffset
            ? 'z-50'
            : zIndexClass
      } ${canDrag ? 'cursor-grab active:cursor-grabbing hover:z-40' : ''} ${className}`}
    >
      {isEditMode && (
        <div
          data-scrap-toolbar="true"
          className={`${toolbarVisibility} transition-opacity absolute -top-6 right-0 flex items-center gap-0.5 bg-[#1e1b33]/95 text-[#fbf7ef] px-1.5 py-0.5 rounded shadow-md z-50`}
        >
          <span className="inline-flex items-center gap-0.5 text-[9px] font-medium px-1 opacity-80">
            <Move className="w-2.5 h-2.5" />
          </span>
          <button
            type="button"
            onClick={() =>
              onMove(id, {
                x: effectiveX,
                y: effectiveY,
                rotation: effectiveRot - 4,
              })
            }
            title="Tilt left"
            className="p-0.5 hover:bg-white/15 rounded"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() =>
              onMove(id, {
                x: effectiveX,
                y: effectiveY,
                rotation: effectiveRot + 4,
              })
            }
            title="Tilt right"
            className="p-0.5 hover:bg-white/15 rounded"
          >
            <RotateCw className="w-3 h-3" />
          </button>
        </div>
      )}
      {children}
    </div>
  );
};
