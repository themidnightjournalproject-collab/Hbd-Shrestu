import React, { useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import { FilmFrame } from '../types/scrapbook';
import {
  AnimatedHogwartsInterior,
  resolveHogwartsRoomFromSrc,
} from './AnimatedHogwartsInterior';
import { ScrapbookVideoFrame } from './ScrapbookMedia';
import { isVideoSrc } from '../utils/mediaStorage';

interface FilmStripProps {
  frames: FilmFrame[];
  isEditMode: boolean;
  onUploadFrame: (frameId: string, file: File) => void;
  onUpdateLabel?: (frameId: string, label: string) => void;
  onOpenLightbox?: (frameId: string) => void;
}

export const FilmStrip: React.FC<FilmStripProps> = ({
  frames,
  isEditMode,
  onUploadFrame,
  onUpdateLabel,
  onOpenLightbox,
}) => {
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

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
                    ? 'Attach photo to 35mm contact frame'
                    : hasImage
                      ? 'Click to lift and enlarge photo'
                      : frame.label
                }
                className={`group relative w-full h-16 overflow-hidden bg-[#292736] border border-[#47455c] flex items-center justify-center transition-transform duration-150 ${
                  isEditMode || hasImage
                    ? 'cursor-pointer hover:border-[#9e94ba] hover:scale-[1.03]'
                    : 'cursor-default'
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
                    />
                  ) : (
                    <img
                      src={frame.imageSrc}
                      alt={`35mm film frame ${frame.label}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [frame.id]: true }))
                      }
                      className="w-full h-full object-cover contrast-[1.04]"
                    />
                  )
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#a69e90] gap-1">
                    <Camera className="w-3.5 h-3.5 opacity-80" />
                    <span className="text-[9px]">Add</span>
                  </div>
                )}

                {isEditMode && hasImage && (
                  <div className="opacity-0 group-hover:opacity-100 absolute inset-0 bg-black/45 flex items-center justify-center transition-opacity">
                    <Camera className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
              </button>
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
