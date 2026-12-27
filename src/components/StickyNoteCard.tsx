import React, { useRef, useState } from 'react';
import { ArrowLeftRight, Palette, RotateCcw, RotateCw, Trash2 } from 'lucide-react';
import { NoteVariant, PageSide, StickyNoteItem } from '../types/scrapbook';

interface StickyNoteCardProps {
  note: StickyNoteItem;
  isEditMode: boolean;
  isSelected?: boolean;
  hasAnySelection?: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  onSelect?: (id: string) => void;
  onUpdate: (id: string, patch: Partial<StickyNoteItem>) => void;
  onDelete: (id: string) => void;
}

const NOTE_PALETTE: Record<NoteVariant, string> = {
  cream: 'bg-[#f4eee0] border-[#cfc2aa] text-[#2b2017]',
  kraft: 'bg-[#e3d7c1] border-[#bfa986] text-[#2b231c]',
  sage: 'bg-[#e3ebf5] border-[#8fa6c7] text-[#182d4a]',
  blush: 'bg-[#f5e2de] border-[#cfa39c] text-[#451f1c]',
};

const VARIANTS: NoteVariant[] = ['cream', 'kraft', 'sage', 'blush'];

export const StickyNoteCard: React.FC<StickyNoteCardProps> = ({
  note,
  isEditMode,
  isSelected = false,
  hasAnySelection = false,
  containerRef,
  onSelect,
  onUpdate,
  onDelete,
}) => {
  const [dragOffset, setDragOffset] = useState<{ dx: number; dy: number } | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isEditMode) return;
    onSelect?.(note.id);
    const target = e.target as HTMLElement;
    if (target.closest('button, input, textarea')) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      origX: note.x,
      origY: note.y,
    };
    setDragOffset({ dx: 0, dy: 0 });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    setDragOffset({
      dx: e.clientX - dragStartRef.current.clientX,
      dy: e.clientY - dragStartRef.current.clientY,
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
      -2,
      Math.min(70, Math.round((dragStartRef.current.origX + (dx / Math.max(rect.width, 1)) * 100) * 10) / 10)
    );
    const nextY = Math.max(
      2,
      Math.min(78, Math.round((dragStartRef.current.origY + (dy / Math.max(rect.height, 1)) * 100) * 10) / 10)
    );

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      onUpdate(note.id, { x: nextX, y: nextY });
    }
    dragStartRef.current = null;
    setDragOffset(null);
  };

  const cycleVariant = () => {
    const idx = VARIANTS.indexOf(note.variant);
    onUpdate(note.id, { variant: VARIANTS[(idx + 1) % VARIANTS.length] });
  };

  const toggleSide = () => {
    const nextSide: PageSide = note.side === 'left' ? 'right' : 'left';
    onUpdate(note.id, { side: nextSide, x: 14, y: 60 });
  };

  const transformStyle = dragOffset
    ? `translate3d(${dragOffset.dx}px, ${dragOffset.dy}px, 0) rotate(${note.rotation}deg)`
    : `rotate(${note.rotation}deg)`;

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
        if (isEditMode) onSelect?.(note.id);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        left: `${note.x}%`,
        top: `${note.y}%`,
        transform: transformStyle,
        touchAction: isEditMode ? 'none' : 'auto',
      }}
      className={`group absolute w-44 sm:w-48 p-3 border paper-fibers torn-paper-edge transition-shadow duration-150 ${
        NOTE_PALETTE[note.variant]
      } ${
        isSelected && isEditMode
          ? 'z-50 ring-2 ring-[#8f2e28] shadow-xl'
          : 'z-20 scrap-shadow'
      } ${isEditMode ? 'cursor-grab active:cursor-grabbing hover:z-40' : ''}`}
    >
      {/* Top translucent crinkled masking tape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-[#dfd3b8]/85 border-y border-[#b5a382]/40 tape-crinkle rotate-1"
      />

      {isEditMode ? (
        <div className="space-y-1">
          <input
            type="text"
            value={note.title}
            onChange={(e) => onUpdate(note.id, { title: e.target.value })}
            placeholder="Note heading..."
            className="w-full bg-transparent font-display font-semibold text-xs border-b border-black/15 pb-0.5 focus:outline-none focus:border-[#8f2e28]"
          />
          <textarea
            value={note.body}
            onChange={(e) => onUpdate(note.id, { body: e.target.value })}
            rows={3}
            placeholder="Write a handwritten note..."
            className="w-full bg-transparent font-handwriting text-[16px] leading-snug resize-none focus:outline-none"
          />
        </div>
      ) : (
        <div className="space-y-1">
          <p className="font-display font-semibold text-xs tracking-wide">{note.title}</p>
          <p className="font-handwriting text-[16px] leading-snug opacity-95">
            {note.body}
          </p>
        </div>
      )}

      {isEditMode && (
        <div
          className={`${toolbarVisibility} transition-opacity absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-0.5 bg-[#2b2017] text-[#f5f0e6] px-1.5 py-1 rounded shadow-lg z-50`}
        >
          <button
            type="button"
            onClick={() => onUpdate(note.id, { rotation: note.rotation - 3 })}
            title="Tilt left"
            className="p-1 hover:bg-white/15 rounded"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => onUpdate(note.id, { rotation: note.rotation + 3 })}
            title="Tilt right"
            className="p-1 hover:bg-white/15 rounded"
          >
            <RotateCw className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={cycleVariant}
            title="Change paper scrap shade"
            className="p-1 hover:bg-white/15 rounded"
          >
            <Palette className="w-3 h-3" />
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
            onClick={() => onDelete(note.id)}
            title="Remove note"
            className="p-1 hover:bg-[#7d3540] rounded"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};
