import React, { useEffect, useRef, useState } from 'react';
import { Film, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { isVideoSrc, resolveMediaUrl } from '../utils/mediaStorage';

export function useResolvedMediaUrl(src?: string | null, mediaType?: 'image' | 'video') {
  const isVideo = isVideoSrc(src, mediaType);
  const needsAsync = Boolean(src && src.startsWith('idb-video:'));
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(needsAsync ? null : src ?? null);
  const [loading, setLoading] = useState<boolean>(needsAsync);

  useEffect(() => {
    let active = true;
    if (!src) {
      setResolvedUrl(null);
      setLoading(false);
      return;
    }
    if (!src.startsWith('idb-video:')) {
      setResolvedUrl(src);
      setLoading(false);
      return;
    }
    setLoading(true);
    resolveMediaUrl(src).then((url) => {
      if (!active) return;
      setResolvedUrl(url);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [src]);

  return { resolvedUrl, isVideo, loading };
}

interface ScrapbookVideoFrameProps {
  src: string;
  alt?: string;
  variant?: 'inline' | 'thumb' | 'lightbox';
  className?: string;
  onError?: () => void;
  /** When true (e.g., edit mode swap), tapping the play button still plays instead of swapping */
  compact?: boolean;
}

export const ScrapbookVideoFrame: React.FC<ScrapbookVideoFrameProps> = ({
  src,
  alt = 'Scrapbook video clipping',
  variant = 'inline',
  className = 'w-full h-full object-cover',
  onError,
  compact = false,
}) => {
  const { resolvedUrl, loading } = useResolvedMediaUrl(src, 'video');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
    setIsPlaying(false);
  }, [src]);

  if (loading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#181b30] text-[#b8c4e8] gap-1">
        <Film className="w-4 h-4 opacity-80" />
        <span className="font-mono-tabular text-[8px] uppercase tracking-wider">Loading</span>
      </div>
    );
  }

  if (!resolvedUrl || videoFailed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#1e2033] text-[#c7cde6] gap-1 p-2 text-center">
        <Film className="w-4 h-4 opacity-75" />
        <span className="font-mono-tabular text-[8px] uppercase tracking-wider">
          Clip unavailable
        </span>
      </div>
    );
  }

  if (variant === 'lightbox') {
    return (
      <video
        src={resolvedUrl}
        aria-label={alt}
        controls
        playsInline
        autoPlay
        loop
        onError={() => {
          setVideoFailed(true);
          onError?.();
        }}
        className="w-full h-full object-contain bg-[#121324]"
      />
    );
  }

  if (variant === 'thumb') {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#14172b]">
        <video
          src={resolvedUrl}
          aria-label={alt}
          muted
          playsInline
          preload="metadata"
          onError={() => {
            setVideoFailed(true);
            onError?.();
          }}
          className={`${className} pointer-events-none`}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/22"
        >
          <span className="w-6 h-6 rounded-full bg-[#1e2d5c]/88 border border-white/75 text-white flex items-center justify-center shadow-md">
            <Play className="w-3 h-3 ml-0.5 fill-current" />
          </span>
        </span>
      </div>
    );
  }

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {
        // Fallback to muted play if browser autoplay/audio policy blocks unmuted
        el.muted = true;
        setIsMuted(true);
        el.play().catch(() => {});
      });
    } else {
      el.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    const next = !el.muted;
    el.muted = next;
    setIsMuted(next);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#14172b]">
      <video
        ref={videoRef}
        src={resolvedUrl}
        aria-label={alt}
        playsInline
        loop
        preload="metadata"
        muted={isMuted}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setVideoFailed(true);
          onError?.();
        }}
        className={className}
      />

      {/* Play / Pause Control Right Inside the Photo Area */}
      <button
        type="button"
        data-no-drag="true"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause video clipping' : 'Play video clipping'}
        title={isPlaying ? 'Pause video' : 'Play video'}
        className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity cursor-pointer focus:outline-none ${
          isPlaying ? 'opacity-0 hover:opacity-100 bg-black/15' : 'opacity-100 bg-black/22 hover:bg-black/30'
        }`}
      >
        <span
          className={`${
            compact ? 'w-8 h-8' : 'w-10 h-10'
          } rounded-full bg-[#243066]/90 hover:bg-[#4f367a]/95 border border-white/85 text-white flex items-center justify-center shadow-[0_6px_18px_rgba(12,16,42,0.5)] transition-transform active:scale-95`}
        >
          {isPlaying ? (
            <Pause className={compact ? 'w-3.5 h-3.5 fill-current' : 'w-4 h-4 fill-current'} />
          ) : (
            <Play className={compact ? 'w-3.5 h-3.5 ml-0.5 fill-current' : 'w-4 h-4 ml-0.5 fill-current'} />
          )}
        </span>
      </button>

      {/* Mute / Unmute Corner Button While Playing */}
      {isPlaying && (
        <button
          type="button"
          data-no-drag="true"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          title={isMuted ? 'Unmute' : 'Mute'}
          className="absolute bottom-1.5 left-1.5 z-20 p-1 rounded-full bg-[#151a36]/82 hover:bg-[#2a3875] border border-white/40 text-white cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
        </button>
      )}
    </div>
  );
};
