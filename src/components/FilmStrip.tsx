import React, { useRef, useState } from 'react';
import { Camera, Maximize2, Minimize2 } from 'lucide-react';
import { FilmFrame, MediaFitConfig } from '../types/scrapbook';
import {
  AnimatedHogwartsInterior,
  resolveHogwartsRoomFromSrc,
} from './AnimatedHogwartsInterior';
import { ScrapbookVideoFrame } from './ScrapbookMedia';
import { isMediaFile, isVideoSrc } from '../utils/mediaStorage';

interface FilmStripProps {
  frames: FilmFrame[];
  isEditMode: boolean;
  globalMonochrome?: boolean;
  onUploadFrame: (frameId: string, file: File) => void;
  onUpdateFit?: (frameId: string, fit: MediaFitConfig) => void;
  onToggleMonochrome?: (frameId: string) => void;
  onUpdateLabel?: (frameId: string, label: string) => void;
  onOpenLightbox?: (frameId: string) => void;
}

export const FilmStrip: React.FC<FilmStripProps> = ({
  frames,
  isEditMode,
  globalMonochrome = false,
  onUploadFrame,
  onUpdateFit,
  onToggleMonochrome,
  onUpdateLabel,
  onOpenLightbox,
}) => {
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  return (
    <div className="relative bg-[#1d1c26] p-2 rounded-[2px] shadow-[0_8px_16px_rgba(18,15,20,0.42)] border border-[#3a384a] w-24 shrink-0 select-none">
      {/* Masking tape holding top of film strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#dfd3b8]/85 border-y border-[#b5a382]/40 tape-crinkle -rotate-2 z-10"
      />

      {/* Sprocket perforations + Frames */}
      <div className="flex flex-col gap-2">
        {frames.map((frame) => {
          const hpRoom = resolveHogwartsRoomFromSrc(frame.imageSrc);
          const hasImage = Boolean(hpRoom) || (Boolean(frame.imageSrc) && !failedIds[frame.id]);
          const isContain = frame.photoFit?.fitMode === 'contain';
          const isMonochrome = Boolean(globalMonochrome || frame.monochrome);
          const isDragHere = dragOverId === frame.id;

          return (
            <div key={frame.id} className="relative">
              <div className="flex items-center justify-between text-[8px] font-mono-tabular text-[#b8ab96] mb-0.5 px-0.5 tracking-wider">
                <span>PORTRA</span>
                {isEditMode && onUpdateLabel ? (
                  <input
                    type="text"
                    value={frame.label}
                    onChange={(e) => onUpdateLabel(frame.id, e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="w-10 bg-black/40 text-[#e8d9ba] text-right px-0.5 focus:outline-none"
                  />
                ) : (
                  <span>{frame.label}</span>
                )}
              </div>
              <div
                onDragOver={(e) => {
                  if (!isEditMode) return;
                  if (e.dataTransfer.types.includes('Files')) {
                    e.preventDefault();
                    e.stopPropagation();
                    setDragOverId(frame.id);
                  }
                }}
                onDragLeave={() => setDragOverId((c) => (c === frame.id ? null : c))}
                onDrop={(e) => {
                  setDragOverId(null);
                  if (!isEditMode) return;
                  const file = e.dataTransfer.files?.[0];
                  if (file && isMediaFile(file)) {
                    e.preventDefault();
                    e.stopPropagation();
                    setFailedIds((prev) => ({ ...prev, [frame.id]: false }));
                    onUploadFrame(frame.id, file);
                  }
                }}
                className="relative"
              >
                <button
                  type="button"
                  data-no-drag="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isEditMode) {
                      inputRefs.current[frame.id]?.click();
                    } else if (hasImage) {
                      onOpenLightbox?.(frame.id);
                    }
                  }}
                  disabled={!isEditMode && !hasImage}
                  title={
                    isEditMode
                      ? 'Drop or attach photo to 35mm frame'
                      : hasImage
                        ? 'Click to lift and enlarge photo'
                        : frame.label
                  }
                  className={`group relative w-full h-16 overflow-hidden bg-[#292736] border flex items-center justify-center transition-transform duration-150 ${
                    isDragHere
                      ? 'border-[#8e74f0] ring-2 ring-[#8e74f0] scale-[1.04]'
                      : isEditMode || hasImage
                        ? 'border-[#47455c] cursor-pointer hover:border-[#9e94ba] hover:scale-[1.03]'
                        : 'border-[#47455c] cursor-default'
                  }`}
                >
                  {hpRoom ? (
                    <AnimatedHogwartsInterior roomId={hpRoom} compact className="w-full h-full" />
                  ) : hasImage ? (
                    isVideoSrc(frame.imageSrc, frame.mediaType) ? (
                      <ScrapbookVideoFrame
                        src={frame.imageSrc}
                        alt={`35mm video frame ${frame.label}`}
                        variant="thumb"
                        onError={() =>
                          setFailedIds((prev) => ({ ...prev, [frame.id]: true }))
                        }
                        className={isMonochrome ? 'grayscale contrast-[1.08]' : ''}
                      />
                    ) : (
                      <>
                        {isContain && (
                          <img
                            src={frame.imageSrc}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className={`absolute inset-0 w-full h-full object-cover scale-115 blur-sm opacity-45 pointer-events-none ${
                              isMonochrome ? 'grayscale' : ''
                            }`}
                          />
                        )}
                        <img
                          src={frame.imageSrc}
                          alt={`35mm film frame ${frame.label}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedIds((prev) => ({ ...prev, [frame.id]: true }))
                          }
                          className={`relative z-10 w-full h-full ${
                            isMonochrome ? 'grayscale contrast-[1.08]' : 'contrast-[1.04]'
                          } ${isContain ? 'object-contain' : 'object-cover'}`}
                        />
                      </>
                    )
                  ) : isEditMode ? (
                    <div className="flex flex-col items-center justify-center text-[#a69e90] gap-1">
                      <Camera className="w-3.5 h-3.5 opacity-80" />
                      <span className="text-[9px]">Add</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-[#6e6778]">
                      <span className="font-mono-tabular text-[8px] uppercase tracking-wider">
                        {frame.label}
                      </span>
                    </div>
                  )}

                  {isEditMode && hasImage && !hpRoom && (
                    <div className="opacity-0 group-hover:opacity-100 absolute inset-0 z-20 bg-black/45 flex items-center justify-center transition-opacity">
                      <Camera className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </button>

                {isEditMode && hasImage && !hpRoom && onToggleMonochrome && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleMonochrome(frame.id);
                    }}
                    title="Toggle monochrome B&W film look"
                    className={`absolute bottom-0.5 left-0.5 z-30 px-1 py-0.5 text-[7px] font-mono-tabular font-bold rounded-xs cursor-pointer ${
                      isMonochrome ? 'bg-white text-[#151828]' : 'bg-black/80 text-white'
                    }`}
                  >
                    B&amp;W
                  </button>
                )}

                {isEditMode && hasImage && !hpRoom && onUpdateFit && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdateFit(frame.id, {
                        ...frame.photoFit,
                        fitMode: isContain ? 'cover' : 'contain',
                      });
                    }}
                    title={isContain ? 'Fill frame' : 'Fit full photo'}
                    className="absolute bottom-0.5 right-0.5 z-30 bg-[#2c4b96]/90 text-white p-0.5 rounded-xs cursor-pointer"
                  >
                    {isContain ? <Maximize2 className="w-2.5 h-2.5" /> : <Minimize2 className="w-2.5 h-2.5" />}
                  </button>
                )}
              </div>
              <input
                ref={(el) => {
                  inputRefs.current[frame.id] = el;
                }}
                type="file"
                accept="image/*,video/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setFailedIds((prev) => ({ ...prev, [frame.id]: false }));
                    onUploadFrame(frame.id, file);
                  }
                  e.target.value = '';
                }}
                className="hidden"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
