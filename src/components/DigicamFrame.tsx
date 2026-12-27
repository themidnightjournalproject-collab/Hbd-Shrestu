import React, { useRef, useState } from 'react';
import { Camera, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { MediaFitConfig } from '../types/scrapbook';
import { ScrapbookVideoFrame } from './ScrapbookMedia';
import { isMediaFile, isVideoSrc } from '../utils/mediaStorage';

interface DigicamFrameProps {
  imageSrc: string;
  mediaType?: 'image' | 'video';
  photoFit?: MediaFitConfig;
  dateStamp: string;
  caption: string;
  isEditMode: boolean;
  monochrome?: boolean;
  globalMonochrome?: boolean;
  variant?: 'proof' | 'retro_cam';
  onUploadPhoto: (file: File) => void;
  onUpdateFit?: (fit: MediaFitConfig) => void;
  onToggleMonochrome?: () => void;
  onUpdateDateStamp: (val: string) => void;
  onUpdateCaption?: (val: string) => void;
  onOpenLightbox?: () => void;
}

export const DigicamFrame: React.FC<DigicamFrameProps> = ({
  imageSrc,
  mediaType,
  photoFit,
  dateStamp,
  caption,
  isEditMode,
  monochrome = false,
  globalMonochrome = false,
  variant = 'proof',
  onUploadPhoto,
  onUpdateFit,
  onToggleMonochrome,
  onUpdateDateStamp,
  onUpdateCaption,
  onOpenLightbox,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const isVideo = isVideoSrc(imageSrc, mediaType);
  const isContain = photoFit?.fitMode === 'contain';
  const isMonochrome = Boolean(globalMonochrome || monochrome);

  const handleScreenClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isEditMode) {
      if (!imageSrc || imgError || !isVideo) {
        inputRef.current?.click();
      }
      return;
    }
    if (imageSrc && !imgError && !isVideo) {
      onOpenLightbox?.();
    }
  };

  const handleDropPhoto = (e: React.DragEvent) => {
    setIsDragOver(false);
    if (!isEditMode) return;
    const file = e.dataTransfer.files?.[0];
    if (file && isMediaFile(file)) {
      e.preventDefault();
      e.stopPropagation();
      setImgError(false);
      onUploadPhoto(file);
    }
  };

  const toggleFit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdateFit?.({
      ...photoFit,
      fitMode: isContain ? 'cover' : 'contain',
    });
  };

  if (variant === 'retro_cam') {
    return (
      <div
        onDragOver={(e) => {
          if (!isEditMode) return;
          if (e.dataTransfer.types.includes('Files')) {
            e.preventDefault();
            e.stopPropagation();
            setIsDragOver(true);
          }
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDropPhoto}
        className={`relative w-60 sm:w-[272px] aspect-[520/345] select-none sticker-cutout-shadow transition-transform duration-150 ${
          isDragOver ? 'scale-[1.03]' : ''
        }`}
      >
        <img
          src="/assets/stickers/retro_digicam.png"
          alt="Retro silver compact digital camera"
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-contain pointer-events-none select-none"
        />

        {/* Interactive Glass LCD Screen Inset Aligned to Camera Display */}
        <div
          data-no-drag="true"
          onClick={handleScreenClick}
          title={
            isEditMode
              ? imageSrc && !imgError
                ? 'Click to view or swap photo'
                : 'Click or drop photo onto camera screen'
              : imageSrc && !imgError && !isVideo
                ? 'Click to view photo'
                : caption || 'Camera memory'
          }
          className={`absolute left-[8.5%] top-[14.5%] w-[58.5%] h-[66.5%] rounded-[2px] overflow-hidden ${
            isEditMode || (imageSrc && !imgError && !isVideo) ? 'cursor-pointer' : 'cursor-default'
          } group bg-[#12141a] ${
            isDragOver ? 'ring-2 ring-[#8e74f0]' : ''
          }`}
        >
          {imageSrc && !imgError ? (
            isVideo ? (
              <ScrapbookVideoFrame
                src={imageSrc}
                alt={caption || 'Camera video clipping'}
                variant="inline"
                compact
                onError={() => setImgError(true)}
                className={`w-full h-full ${isMonochrome ? 'grayscale contrast-[1.08]' : ''} ${
                  isContain ? 'object-contain bg-black' : 'object-cover'
                }`}
              />
            ) : (
              <>
                {isContain && (
                  <img
                    src={imageSrc}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover scale-115 blur-md opacity-45 pointer-events-none ${
                      isMonochrome ? 'grayscale' : ''
                    }`}
                  />
                )}
                <img
                  src={imageSrc}
                  alt={caption || 'Camera memory'}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`relative z-10 w-full h-full ${
                    isMonochrome ? 'grayscale contrast-[1.08]' : 'contrast-[1.04]'
                  } ${isContain ? 'object-contain' : 'object-cover'}`}
                />
              </>
            )
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1 p-1.5 text-center bg-gradient-to-b from-[#232736] to-[#141720] text-[#e7e9ef]">
              <Camera className="w-4 h-4 opacity-70 text-[#a9b4e8]" />
              {isEditMode && (
                <span className="font-handwriting text-sm leading-none">
                  Tap or drop photo
                </span>
              )}
            </div>
          )}

          {isDragOver && (
            <div className="absolute inset-0 z-30 bg-[#32469c]/75 flex items-center justify-center text-white text-[10px] font-medium">
              <Sparkles className="w-3 h-3 mr-1" />
              Drop on LCD
            </div>
          )}

          {/* Quartz Date Stamp */}
          {(dateStamp || isEditMode) && (
            <div className="absolute bottom-1 right-1.5 z-20">
              {isEditMode ? (
                <input
                  type="text"
                  value={dateStamp}
                  onChange={(e) => onUpdateDateStamp(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  placeholder="DATE"
                  className="w-16 bg-black/70 text-[#f0ba65] font-mono-tabular text-[8px] text-right px-1 focus:outline-none"
                />
              ) : (
                <span className="font-mono-tabular text-[8px] text-[#f0ba65] drop-shadow-xs pointer-events-none">
                  {dateStamp}
                </span>
              )}
            </div>
          )}

          {isEditMode && (
            <div className="absolute top-1 left-1 right-1 z-20 flex items-center justify-between gap-1">
              {onUpdateFit && imageSrc && !imgError && (
                <button
                  type="button"
                  onClick={toggleFit}
                  title={isContain ? 'Fill screen' : 'Smart Fit full photo'}
                  className="inline-flex items-center gap-0.5 bg-black/80 text-white text-[8px] px-1.5 py-0.5 rounded-xs cursor-pointer"
                >
                  {isContain ? <Maximize2 className="w-2.5 h-2.5" /> : <Minimize2 className="w-2.5 h-2.5" />}
                  {isContain ? 'Fill' : 'Fit'}
                </button>
              )}
              {onToggleMonochrome && imageSrc && !imgError && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleMonochrome();
                  }}
                  title="Toggle B&W monochrome finish"
                  className={`ml-auto inline-flex items-center gap-0.5 text-[8px] font-mono-tabular font-semibold px-1.5 py-0.5 rounded-xs cursor-pointer ${
                    isMonochrome ? 'bg-white text-[#151828]' : 'bg-black/80 text-white'
                  }`}
                >
                  B&amp;W
                </button>
              )}
            </div>
          )}

          {isEditMode && imageSrc && !imgError && (
            isVideo ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
                className="absolute bottom-1 left-1 z-20 inline-flex items-center gap-1 bg-black/80 text-white text-[9px] px-1.5 py-0.5 rounded-xs cursor-pointer"
              >
                <Camera className="w-2.5 h-2.5" />
                Swap
              </button>
            ) : (
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span className="inline-flex items-center gap-1 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded-xs">
                  <Camera className="w-3 h-3" />
                  Swap
                </span>
              </div>
            )
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setImgError(false);
              onUploadPhoto(file);
            }
            e.target.value = '';
          }}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        if (!isEditMode) return;
        if (e.dataTransfer.types.includes('Files')) {
          e.preventDefault();
          e.stopPropagation();
          setIsDragOver(true);
        }
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDropPhoto}
      className={`relative bg-[#f2ecdf] paper-fibers p-2.5 pb-2 border border-[#cfc4ae] scrap-shadow w-56 sm:w-60 select-none ${
        isDragOver ? 'ring-2 ring-[#4b388c]' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-4 w-12 h-3.5 bg-[#cdd8e8]/85 border-y border-[#96acc9]/45 tape-crinkle -rotate-6 z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 right-4 w-11 h-3.5 bg-[#dfd3b8]/85 border-y border-[#b5a382]/45 tape-crinkle rotate-6 z-10"
      />

      <div className="flex items-center justify-between text-[9px] font-mono-tabular uppercase tracking-widest text-[#696058] mb-1.5 px-0.5">
        <span>35mm Proof</span>
        <span>Frame No. 08</span>
      </div>

      <div
        data-no-drag="true"
        onClick={handleScreenClick}
        className="relative w-full h-32 bg-[#23222c] overflow-hidden border border-[#b5ab98] transition-transform duration-150 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg"
      >
        {imageSrc && !imgError ? (
          isVideo ? (
            <ScrapbookVideoFrame
              src={imageSrc}
              alt={caption || '35mm proof video'}
              variant="inline"
              compact
              onError={() => setImgError(true)}
              className={`w-full h-full ${isMonochrome ? 'grayscale contrast-[1.08]' : ''} ${
                isContain ? 'object-contain bg-black' : 'object-cover'
              }`}
            />
          ) : (
            <>
              {isContain && (
                <img
                  src={imageSrc}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover scale-115 blur-md opacity-45 pointer-events-none ${
                    isMonochrome ? 'grayscale' : ''
                  }`}
                />
              )}
              <img
                src={imageSrc}
                alt={caption || '35mm proof photograph'}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className={`relative z-10 w-full h-full ${
                  isMonochrome ? 'grayscale contrast-[1.08]' : 'sepia-[0.05] contrast-[1.03]'
                } ${isContain ? 'object-contain' : 'object-cover'}`}
              />
            </>
          )
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#b5b0a6] font-handwriting text-lg">
            {isEditMode ? 'Attach Photo / Video' : '35mm Proof'}
          </div>
        )}

        {isDragOver && (
          <div className="absolute inset-0 z-30 bg-[#32469c]/75 flex items-center justify-center text-white text-xs font-medium">
            Drop Here
          </div>
        )}

        <div className="absolute bottom-1.5 right-2 z-20 pointer-events-auto">
          {isEditMode ? (
            <input
              type="text"
              value={dateStamp}
              onChange={(e) => onUpdateDateStamp(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="w-20 bg-black/50 text-[#e8b468] font-mono-tabular text-[10px] text-right px-1 focus:outline-none"
            />
          ) : (
            <span className="font-mono-tabular text-[10px] text-[#e8b468] drop-shadow-xs">
              {dateStamp}
            </span>
          )}
        </div>

        {isEditMode && (
          <div className="absolute top-1.5 left-1.5 right-1.5 z-20 flex items-center gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
              title="Swap proof photograph"
              className="inline-flex items-center gap-1 bg-black/70 hover:bg-black/85 text-white text-[10px] px-2 py-1 rounded-xs transition-colors cursor-pointer"
            >
              <Camera className="w-3 h-3" />
              Photo
            </button>
            {onUpdateFit && imageSrc && !imgError && (
              <button
                type="button"
                onClick={toggleFit}
                className="inline-flex items-center gap-1 bg-[#2c4b96]/90 text-white text-[10px] px-2 py-1 rounded-xs cursor-pointer"
              >
                {isContain ? 'Fill' : 'Fit'}
              </button>
            )}
            {onToggleMonochrome && imageSrc && !imgError && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleMonochrome();
                }}
                title="Toggle B&W monochrome finish"
                className={`ml-auto inline-flex items-center gap-1 text-[10px] font-mono-tabular font-semibold px-2 py-1 rounded-xs cursor-pointer ${
                  isMonochrome ? 'bg-white text-[#151828]' : 'bg-black/75 text-white'
                }`}
              >
                B&amp;W
              </button>
            )}
          </div>
        )}
      </div>

      {isEditMode && onUpdateCaption ? (
        <input
          type="text"
          value={caption}
          onChange={(e) => onUpdateCaption(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          placeholder="Proof caption..."
          className="mt-1 w-full bg-[#faf6eb] border border-[#c7bca4] text-center font-handwriting text-sm text-[#38323e] focus:outline-none"
        />
      ) : (
        <p className="mt-1 text-center font-handwriting text-sm text-[#38323e] truncate">
          {caption || 'Birthday Contact Print'}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            setImgError(false);
            onUploadPhoto(file);
          }
          e.target.value = '';
        }}
        className="hidden"
      />
    </div>
  );
};
