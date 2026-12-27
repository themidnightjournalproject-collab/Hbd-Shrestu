import React, { useEffect, useRef, useState } from 'react';
import {
  CoverColor,
  PageSide,
  PlayableModalKind,
  PolaroidItem,
  ScrapbookBook,
  ScrapbookSpread,
  SelectedItemRef,
  StickerItem,
  StickyNoteItem,
} from '../types/scrapbook';
import {
  BackCoverFace,
  FrontCoverFace,
  LeftPageFace,
  RightPageFace,
} from './BookPageFaces';
import { SecretModalPayload } from './ScrapbookModals';

const BOOK_WIDTH = 1140;
const BOOK_HEIGHT = 720;

interface FlippingBookProps {
  book: ScrapbookBook;
  openSheet: number; // 0 = closed front cover, 1..spreads.length = open spread, spreads.length + 1 = closed back cover
  isEditMode: boolean;
  selectedItem: SelectedItemRef | null;
  discoveredEggs: Record<string, boolean>;
  openedEnvelope: boolean;
  onSelectItem: (spreadId: string, item: Omit<SelectedItemRef, 'spreadId'>) => void;
  onClearSelection: () => void;
  onOpenLightbox: (photoId: string) => void;
  onOpenSecretModal: (payload: SecretModalPayload) => void;
  onOpenPlayableModal: (kind: PlayableModalKind) => void;
  onMarkEggDiscovered: (eggId: string) => void;
  onMarkEnvelopeOpened: () => void;
  onChangeOpenSheet: (nextSheet: number) => void;
  onUpdateBookMeta: (patch: {
    recipientName?: string;
    coverLabel?: string;
    coverYear?: string;
    coverColor?: CoverColor;
    coverPhoto?: string;
    coverPhotoFit?: { scale: number; offsetX: number; offsetY: number };
    backCoverNote?: string;
    spineBookmarkLabel?: string;
    monochromeMode?: boolean;
  }) => void;
  onUploadCoverPhoto: (file: File) => void;
  onClearCoverPhoto: () => void;
  onUpdateSpread: (spreadId: string, patch: Partial<ScrapbookSpread>) => void;
  onUpdatePolaroid: (spreadId: string, id: string, patch: Partial<PolaroidItem>) => void;
  onDeletePolaroid: (spreadId: string, id: string) => void;
  onUploadPolaroidPhoto: (spreadId: string, id: string, file: File) => void;
  onDropNewPhoto: (spreadId: string, side: PageSide, file: File, x: number, y: number) => void;
  onUpdateNote: (spreadId: string, id: string, patch: Partial<StickyNoteItem>) => void;
  onDeleteNote: (spreadId: string, id: string) => void;
  onUpdateSticker: (spreadId: string, id: string, patch: Partial<StickerItem>) => void;
  onDeleteSticker: (spreadId: string, id: string) => void;
  onUploadFilmFrame: (spreadId: string, frameId: string, file: File) => void;
  onUploadDigicamPhoto: (spreadId: string, file: File) => void;
  onEnableEditMode?: () => void;
  dobbyFreed?: boolean;
  onFreeDobby?: () => void;
  onTriggerHarrySpell?: () => void;
}

const TAB_COLORS = [
  'bg-[#2b4d91] text-[#eef2ff]',
  'bg-[#4f367a] text-[#f5f0ff]',
  'bg-[#1e2d5c] text-[#eef2ff]',
  'bg-[#5b4294] text-[#f5f0ff]',
  'bg-[#36508c] text-[#eef2ff]',
  'bg-[#3f2c66] text-[#f5f0ff]',
  'bg-[#241d42] text-[#f0ebff]',
  'bg-[#27407a] text-[#eef2ff]',
];

const BOARD_COLORS: Record<CoverColor, string> = {
  kraft: 'bg-[#2a2757] border-[#1a183b]',
  periwinkle: 'bg-[#1f3c7a] border-[#142754]',
  lavender: 'bg-[#4e347a] border-[#332054]',
  sky: 'bg-[#2b528f] border-[#1c3763]',
  violet: 'bg-[#36235e] border-[#21143d]',
};

const RIBBON_COLORS: Record<string, string> = {
  cover: 'bg-[#2b4d91]',
  hogwarts: 'bg-[#4f367a]',
  basketball: 'bg-[#1d428a]',
  italian: 'bg-[#36508c]',
  indian: 'bg-[#5b4294]',
  finale: 'bg-[#241d42]',
  denim: 'bg-[#1f3c73]',
  custom: 'bg-[#3f2c66]',
};

export const FlippingBook: React.FC<FlippingBookProps> = ({
  book,
  openSheet,
  isEditMode,
  selectedItem,
  discoveredEggs,
  openedEnvelope,
  onSelectItem,
  onClearSelection,
  onOpenLightbox,
  onOpenSecretModal,
  onOpenPlayableModal,
  onMarkEggDiscovered,
  onMarkEnvelopeOpened,
  onChangeOpenSheet,
  onUpdateBookMeta,
  onUploadCoverPhoto,
  onClearCoverPhoto,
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
  onEnableEditMode,
  dobbyFreed,
  onFreeDobby,
  onTriggerHarrySpell,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const bookContainerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [animatingSheet, setAnimatingSheet] = useState<number | null>(null);
  const [dragState, setDragState] = useState<{
    sheetIdx: number;
    direction: 'forward' | 'backward';
    angle: number; // 0 to -180
    startX: number;
    moved: boolean;
  } | null>(null);

  const prevSheetRef = useRef(openSheet);
  const flutterTimerRef = useRef<number | null>(null);
  const lastDragEndAtRef = useRef(0);

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const horizontalAllowance = vw >= 1024 ? vw - 164 : vw - 32;
      const verticalAllowance = vh - 96;
      const nextScale = Math.min(
        1,
        Math.max(0.28, horizontalAllowance / BOOK_WIDTH),
        Math.max(0.28, verticalAllowance / BOOK_HEIGHT)
      );
      setScale(Math.round(nextScale * 1000) / 1000);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    if (prevSheetRef.current !== openSheet) {
      const turned =
        openSheet > prevSheetRef.current
          ? openSheet - 1
          : prevSheetRef.current - 1;
      setAnimatingSheet(turned);
      prevSheetRef.current = openSheet;
      const t = window.setTimeout(() => {
        setAnimatingSheet((curr) => (curr === turned ? null : curr));
      }, 520);
      return () => window.clearTimeout(t);
    }
  }, [openSheet]);

  const totalSpreads = book.spreads.length;
  const maxSheet = totalSpreads + 1;
  const isClosedFront = openSheet === 0;
  const isClosedBack = openSheet >= maxSheet;
  const isBookOpen = !isClosedFront && !isClosedBack;
  const coverColor: CoverColor = book.coverColor || 'kraft';

  const activeSpreadIdx = Math.max(0, Math.min(openSheet - 1, totalSpreads - 1));
  const activeSpread = book.spreads[activeSpreadIdx];

  const jumpToSheet = (targetSheet: number) => {
    if (flutterTimerRef.current) {
      window.clearInterval(flutterTimerRef.current);
      flutterTimerRef.current = null;
    }
    if (targetSheet === openSheet) return;
    const diff = targetSheet - openSheet;
    if (Math.abs(diff) === 1) {
      onChangeOpenSheet(targetSheet);
      return;
    }
    let current = openSheet;
    const step = diff > 0 ? 1 : -1;
    current += step;
    onChangeOpenSheet(current);
    flutterTimerRef.current = window.setInterval(() => {
      current += step;
      onChangeOpenSheet(current);
      if (current === targetSheet && flutterTimerRef.current) {
        window.clearInterval(flutterTimerRef.current);
        flutterTimerRef.current = null;
      }
    }, 150);
  };

  const startSheetDrag = (
    e: React.PointerEvent<HTMLElement>,
    sheetIdx: number,
    direction: 'forward' | 'backward'
  ) => {
    if (flutterTimerRef.current) {
      window.clearInterval(flutterTimerRef.current);
      flutterTimerRef.current = null;
    }
    setAnimatingSheet(null);
    e.stopPropagation();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without pointer capture
    }
    setDragState({
      sheetIdx,
      direction,
      angle: direction === 'forward' ? 0 : -180,
      startX: e.clientX,
      moved: false,
    });
  };

  const moveSheetDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragState || !bookContainerRef.current) return;
    const pageWidth = bookContainerRef.current.getBoundingClientRect().width / 2;
    const dx = e.clientX - dragState.startX;
    const turnDelta = dragState.direction === 'forward' ? -dx : dx;
    const moved = dragState.moved || turnDelta > 8;

    if (dragState.direction === 'forward') {
      const progress = Math.max(0, Math.min(1, -dx / Math.max(pageWidth * 0.8, 150)));
      setDragState({ ...dragState, angle: -progress * 180, moved });
    } else {
      const progress = Math.max(0, Math.min(1, dx / Math.max(pageWidth * 0.8, 150)));
      setDragState({ ...dragState, angle: -180 + progress * 180, moved });
    }
  };

  const endSheetDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragState) return;
    const { sheetIdx, direction, angle, moved } = dragState;
    setDragState(null);
    lastDragEndAtRef.current = Date.now();
    e.stopPropagation();

    if (!moved) {
      if (direction === 'forward') {
        onChangeOpenSheet(Math.min(maxSheet, sheetIdx + 1));
      } else {
        onChangeOpenSheet(Math.max(0, sheetIdx));
      }
      return;
    }

    if (direction === 'forward') {
      if (angle < -30) {
        onChangeOpenSheet(Math.min(maxSheet, sheetIdx + 1));
      }
    } else {
      if (angle > -150) {
        onChangeOpenSheet(Math.max(0, sheetIdx));
      }
    }
  };

  // Sheets 0 .. totalSpreads (totalSpreads + 1 physical leaves so the final page flips onto BackCoverFace)
  const turningSheets = Array.from({ length: totalSpreads + 1 }, (_, i) => i);

  const containerShift = isClosedFront
    ? 'translateX(-25%)'
    : isClosedBack
      ? 'translateX(25%)'
      : 'translateX(0%)';

  return (
    <div
      ref={stageRef}
      className="w-full flex items-center justify-center overflow-visible"
    >
      <div
        style={{
          width: `${BOOK_WIDTH * scale}px`,
          height: `${BOOK_HEIGHT * scale}px`,
        }}
        className="relative shrink-0"
      >
        <div
          style={{
            width: `${BOOK_WIDTH}px`,
            height: `${BOOK_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="book-perspective"
        >
          <div
            ref={bookContainerRef}
            style={{ transform: containerShift }}
            className="relative w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] book-sheet-3d"
          >
            {/* Physical Bookmark Tabs Sticking Out Right Side (Editable in Edit Mode) */}
            <div
              aria-label="Chapter bookmark tabs"
              className={`no-print flex flex-col gap-2 absolute -right-14 top-12 z-20 transition-opacity duration-300 ${
                !isBookOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              {book.spreads.map((sp, idx) => {
                const targetSheet = idx + 1;
                const isCurrent = openSheet === targetSheet;
                const colorCls = TAB_COLORS[idx % TAB_COLORS.length];
                return isEditMode ? (
                  <div
                    key={sp.id}
                    onClick={() => jumpToSheet(targetSheet)}
                    className={`w-24 pl-4 pr-1.5 py-1.5 rounded-r-md shadow-sm transition-transform duration-150 flex items-center cursor-pointer ${colorCls} ${
                      isCurrent
                        ? 'translate-x-2 font-semibold shadow-md ring-1 ring-white/50'
                        : 'opacity-85 hover:translate-x-1 hover:opacity-100'
                    }`}
                  >
                    <input
                      type="text"
                      value={sp.tabLabel}
                      onFocus={() => jumpToSheet(targetSheet)}
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                      onChange={(e) =>
                        onUpdateSpread(sp.id, { tabLabel: e.target.value })
                      }
                      aria-label={`Edit bookmark tab ${idx + 1}`}
                      className="w-full bg-white/15 border border-white/25 rounded-[2px] px-1 py-0.5 text-[10.5px] font-display italic text-white focus:bg-white focus:text-[#1c2345] focus:outline-none"
                    />
                  </div>
                ) : (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => jumpToSheet(targetSheet)}
                    className={`w-20 pl-5 pr-2.5 py-2 text-left text-[11px] font-display italic rounded-r-md shadow-sm transition-transform duration-150 cursor-pointer ${colorCls} ${
                      isCurrent
                        ? 'translate-x-2 font-semibold shadow-md'
                        : 'opacity-80 hover:translate-x-1 hover:opacity-100'
                    }`}
                  >
                    {sp.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Left & Right Hardcover Boards (independently timed so neither side flashes empty while opening/closing covers) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-2.5 -bottom-2.5 -left-2.5 right-1/2 rounded-l-lg border-y border-l book-shadow transition-opacity duration-500 ${
                BOARD_COLORS[coverColor] || BOARD_COLORS.kraft
              } ${
                openSheet >= 1 && openSheet <= totalSpreads
                  ? 'opacity-100 delay-150'
                  : 'opacity-0'
              }`}
            >
              <div className="pointer-events-none absolute inset-y-2.5 left-1.5 w-2.5 book-pages-stack-left rounded-l-xs" />
            </div>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-2.5 -bottom-2.5 left-1/2 -right-2.5 rounded-r-lg border-y border-r book-shadow transition-opacity duration-500 ${
                BOARD_COLORS[coverColor] || BOARD_COLORS.kraft
              } ${
                openSheet >= 1 && openSheet <= totalSpreads
                  ? 'opacity-100'
                  : 'opacity-0'
              }`}
            >
              <div className="pointer-events-none absolute inset-y-2.5 right-1.5 w-2.5 book-pages-stack-right rounded-r-xs" />
            </div>

            {/* Ribbon Bookmark Hanging from Spine (Editable Label in Edit Mode) */}
            <div
              className={`absolute -top-3 left-1/2 -translate-x-1/2 min-w-5 px-1 h-14 flex items-center justify-center ${
                RIBBON_COLORS[activeSpread?.theme || 'cover'] || 'bg-[#b83a32]'
              } z-50 shadow-sm transition-opacity duration-300 ${
                !isBookOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)',
              }}
            >
              {isEditMode ? (
                <input
                  type="text"
                  value={book.spineBookmarkLabel ?? ''}
                  placeholder="★"
                  maxLength={6}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  onChange={(e) =>
                    onUpdateBookMeta({ spineBookmarkLabel: e.target.value })
                  }
                  aria-label="Spine ribbon bookmark text"
                  className="w-7 -mt-2 bg-white/20 border border-white/35 text-center font-mono-tabular text-[8px] font-bold text-white placeholder:text-white/70 focus:bg-white focus:text-[#1c2345] focus:outline-none"
                />
              ) : book.spineBookmarkLabel ? (
                <span className="-mt-2 font-mono-tabular text-[8px] font-bold tracking-wider text-white/95">
                  {book.spineBookmarkLabel}
                </span>
              ) : null}
            </div>

            {/* 3D Turning Leaves */}
            {turningSheets.map((sheetIdx) => {
              const isFlipped = sheetIdx < openSheet;
              const isBeingDragged = dragState?.sheetIdx === sheetIdx;
              const isAnimating = animatingSheet === sheetIdx;

              const isFrontVisible = sheetIdx === openSheet;
              const isBackVisible = sheetIdx === openSheet - 1;
              const isSheetInteractive =
                isFrontVisible || isBackVisible || isBeingDragged;

              const rotateAngle = isBeingDragged
                ? dragState.angle
                : isFlipped
                  ? -180
                  : 0;

              const zIndex =
                isBeingDragged || isAnimating
                  ? totalSpreads + 45
                  : isFlipped
                    ? sheetIdx + 1
                    : totalSpreads + 12 - sheetIdx;

              const isBackCoverSheet = sheetIdx === totalSpreads;
              const isFrontCoverSheet = sheetIdx === 0;
              const spreadForBack = !isBackCoverSheet ? book.spreads[sheetIdx] : null;
              const spreadForFront = sheetIdx > 0 ? book.spreads[sheetIdx - 1] : null;

              return (
                <div
                  key={`sheet-${sheetIdx}`}
                  aria-hidden={!isSheetInteractive}
                  style={{
                    transformOrigin: 'left center',
                    transform: `rotateY(${rotateAngle}deg)`,
                    zIndex,
                    transition: isBeingDragged
                      ? 'none'
                      : 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className={`book-sheet-3d absolute top-0 right-0 w-1/2 h-full ${
                    isSheetInteractive ? '' : 'pointer-events-none'
                  }`}
                >
                  {/* FRONT FACE */}
                  <div
                    className={`book-face absolute inset-0 overflow-hidden shadow-md ${
                      isFrontVisible && !isBeingDragged
                        ? 'pointer-events-auto'
                        : 'pointer-events-none'
                    } ${
                      isFrontCoverSheet ? 'rounded-r-lg book-shadow' : 'rounded-r-xs'
                    }`}
                  >
                    {sheetIdx === 0 ? (
                      <FrontCoverFace
                        recipientName={book.recipientName}
                        coverLabel={book.coverLabel}
                        coverYear={book.coverYear}
                        coverColor={coverColor}
                        coverPhoto={book.coverPhoto}
                        coverPhotoFit={book.coverPhotoFit}
                        isEditMode={isEditMode}
                        onEnableEditMode={onEnableEditMode}
                        onUpdateBookMeta={onUpdateBookMeta}
                        onUploadCoverPhoto={onUploadCoverPhoto}
                        onClearCoverPhoto={onClearCoverPhoto}
                        onEdgePointerDown={(e) => startSheetDrag(e, 0, 'forward')}
                        onEdgePointerMove={moveSheetDrag}
                        onEdgePointerUp={endSheetDrag}
                        onOpenClick={() => onChangeOpenSheet(1)}
                      />
                    ) : spreadForFront ? (
                      <RightPageFace
                        spread={spreadForFront}
                        isEditMode={isEditMode}
                        globalMonochrome={Boolean(book.monochromeMode)}
                        selectedItem={selectedItem}
                        discoveredEggs={discoveredEggs}
                        openedEnvelope={openedEnvelope}
                        onEnableEditMode={onEnableEditMode}
                        onSelectItem={(item) => onSelectItem(spreadForFront.id, item)}
                        onClearSelection={onClearSelection}
                        onOpenLightbox={onOpenLightbox}
                        onOpenSecretModal={onOpenSecretModal}
                        onOpenPlayableModal={onOpenPlayableModal}
                        onMarkEggDiscovered={onMarkEggDiscovered}
                        onMarkEnvelopeOpened={onMarkEnvelopeOpened}
                        onUpdateSpread={(patch) =>
                          onUpdateSpread(spreadForFront.id, patch)
                        }
                        onUpdatePolaroid={(id, patch) =>
                          onUpdatePolaroid(spreadForFront.id, id, patch)
                        }
                        onDeletePolaroid={(id) =>
                          onDeletePolaroid(spreadForFront.id, id)
                        }
                        onUploadPolaroidPhoto={(id, file) =>
                          onUploadPolaroidPhoto(spreadForFront.id, id, file)
                        }
                        onDropNewPhoto={(side, file, x, y) =>
                          onDropNewPhoto(spreadForFront.id, side, file, x, y)
                        }
                        onUpdateNote={(id, patch) =>
                          onUpdateNote(spreadForFront.id, id, patch)
                        }
                        onDeleteNote={(id) =>
                          onDeleteNote(spreadForFront.id, id)
                        }
                        onUpdateSticker={(id, patch) =>
                          onUpdateSticker(spreadForFront.id, id, patch)
                        }
                        onDeleteSticker={(id) =>
                          onDeleteSticker(spreadForFront.id, id)
                        }
                        onUploadFilmFrame={(frameId, file) =>
                          onUploadFilmFrame(spreadForFront.id, frameId, file)
                        }
                        onUploadDigicamPhoto={(file) =>
                          onUploadDigicamPhoto(spreadForFront.id, file)
                        }
                        dobbyFreed={dobbyFreed}
                        onFreeDobby={onFreeDobby}
                        onTriggerHarrySpell={onTriggerHarrySpell}
                        onFlipNext={() =>
                          onChangeOpenSheet(Math.min(maxSheet, sheetIdx + 1))
                        }
                        onEdgePointerDown={(e) =>
                          startSheetDrag(e, sheetIdx, 'forward')
                        }
                        onEdgePointerMove={moveSheetDrag}
                        onEdgePointerUp={endSheetDrag}
                      />
                    ) : null}
                  </div>

                  {/* BACK FACE */}
                  <div
                    className={`book-face book-face-back absolute inset-0 overflow-hidden shadow-md ${
                      isBackVisible && !isBeingDragged
                        ? 'pointer-events-auto'
                        : 'pointer-events-none'
                    } ${
                      isBackCoverSheet ? 'rounded-l-lg book-shadow' : 'rounded-l-xs'
                    }`}
                  >
                    {isBackCoverSheet ? (
                      <BackCoverFace
                        recipientName={book.recipientName}
                        backCoverNote={
                          book.backCoverNote ??
                          `Made with love for ${book.recipientName.replace(/^For\s+/i, '')} · Happy Birthday!`
                        }
                        coverColor={coverColor}
                        isEditMode={isEditMode}
                        onUpdateBackNote={(val) =>
                          onUpdateBookMeta({ backCoverNote: val })
                        }
                        onEdgePointerDown={(e) =>
                          startSheetDrag(e, sheetIdx, 'backward')
                        }
                        onEdgePointerMove={moveSheetDrag}
                        onEdgePointerUp={endSheetDrag}
                        onFlipBack={() => onChangeOpenSheet(totalSpreads)}
                        onReturnToFront={() => jumpToSheet(0)}
                      />
                    ) : spreadForBack ? (
                      <LeftPageFace
                        spread={spreadForBack}
                        isEditMode={isEditMode}
                        globalMonochrome={Boolean(book.monochromeMode)}
                        selectedItem={selectedItem}
                        discoveredEggs={discoveredEggs}
                        openedEnvelope={openedEnvelope}
                        onEnableEditMode={onEnableEditMode}
                        onSelectItem={(item) => onSelectItem(spreadForBack.id, item)}
                        onClearSelection={onClearSelection}
                        onOpenLightbox={onOpenLightbox}
                        onOpenSecretModal={onOpenSecretModal}
                        onOpenPlayableModal={onOpenPlayableModal}
                        onMarkEggDiscovered={onMarkEggDiscovered}
                        onMarkEnvelopeOpened={onMarkEnvelopeOpened}
                        onUpdateSpread={(patch) =>
                          onUpdateSpread(spreadForBack.id, patch)
                        }
                        onUpdatePolaroid={(id, patch) =>
                          onUpdatePolaroid(spreadForBack.id, id, patch)
                        }
                        onDeletePolaroid={(id) =>
                          onDeletePolaroid(spreadForBack.id, id)
                        }
                        onUploadPolaroidPhoto={(id, file) =>
                          onUploadPolaroidPhoto(spreadForBack.id, id, file)
                        }
                        onDropNewPhoto={(side, file, x, y) =>
                          onDropNewPhoto(spreadForBack.id, side, file, x, y)
                        }
                        onUpdateNote={(id, patch) =>
                          onUpdateNote(spreadForBack.id, id, patch)
                        }
                        onDeleteNote={(id) =>
                          onDeleteNote(spreadForBack.id, id)
                        }
                        onUpdateSticker={(id, patch) =>
                          onUpdateSticker(spreadForBack.id, id, patch)
                        }
                        onDeleteSticker={(id) =>
                          onDeleteSticker(spreadForBack.id, id)
                        }
                        onUploadDigicamPhoto={(file) =>
                          onUploadDigicamPhoto(spreadForBack.id, file)
                        }
                        dobbyFreed={dobbyFreed}
                        onFreeDobby={onFreeDobby}
                        onTriggerHarrySpell={onTriggerHarrySpell}
                        onFlipPrev={() => onChangeOpenSheet(Math.max(0, sheetIdx))}
                        onEdgePointerDown={(e) =>
                          startSheetDrag(e, sheetIdx, 'backward')
                        }
                        onEdgePointerMove={moveSheetDrag}
                        onEdgePointerUp={endSheetDrag}
                      />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
