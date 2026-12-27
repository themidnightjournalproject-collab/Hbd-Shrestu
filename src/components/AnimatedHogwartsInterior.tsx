import React from 'react';

export type HogwartsInteriorRoomId =
  | 'great-hall'
  | 'staircase'
  | 'library'
  | 'common-room';

interface AnimatedHogwartsInteriorProps {
  roomId: HogwartsInteriorRoomId;
  compact?: boolean;
  className?: string;
}

export function resolveHogwartsRoomFromSrc(src?: string): HogwartsInteriorRoomId | null {
  if (!src) return null;
  if (src === 'animated-hogwarts:great-hall' || src.includes('interior_great_hall')) {
    return 'great-hall';
  }
  if (src === 'animated-hogwarts:staircase' || src.includes('interior_staircase')) {
    return 'staircase';
  }
  if (src === 'animated-hogwarts:library' || src.includes('interior_library')) {
    return 'library';
  }
  if (src === 'animated-hogwarts:common-room' || src.includes('interior_common_room')) {
    return 'common-room';
  }
  return null;
}

const ROOM_META: Record<
  HogwartsInteriorRoomId,
  { label: string; transformOrigin: string; glowColor: string; objectPos: string }
> = {
  'great-hall': {
    label: 'The Great Hall under an enchanted starry ceiling with floating candles',
    transformOrigin: 'top left',
    objectPos: '0% 0%',
    glowColor: 'rgba(134, 168, 255, 0.22)',
  },
  staircase: {
    label: 'The Grand Staircase with towering gilded wizard portraits',
    transformOrigin: 'top right',
    objectPos: '100% 0%',
    glowColor: 'rgba(255, 210, 128, 0.20)',
  },
  library: {
    label: 'The Hogwarts Library with mahogany bookshelves and study lamps',
    transformOrigin: 'bottom left',
    objectPos: '0% 100%',
    glowColor: 'rgba(255, 198, 108, 0.22)',
  },
  'common-room': {
    label: 'Cozy Hogwarts common room glowing beside a roaring stone fireplace',
    transformOrigin: 'bottom right',
    objectPos: '100% 100%',
    glowColor: 'rgba(255, 146, 82, 0.24)',
  },
};

export const AnimatedHogwartsInterior: React.FC<AnimatedHogwartsInteriorProps> = ({
  roomId,
  compact = false,
  className = 'w-full h-full',
}) => {
  const meta = ROOM_META[roomId];
  const paletteMap: Record<HogwartsInteriorRoomId, { bg: string; sticker: string; caption: string }> = {
    'great-hall': {
      bg: 'from-[#1a2252] via-[#2f2b66] to-[#171c3d]',
      sticker: '/assets/stickers/hp_crest_sticker.png',
      caption: 'Great Hall',
    },
    library: {
      bg: 'from-[#22204a] via-[#3d2d6b] to-[#181936]',
      sticker: '/assets/stickers/hp_map_sticker.png',
      caption: 'Library',
    },
    staircase: {
      bg: 'from-[#1e2c5c] via-[#354482] to-[#1b2042]',
      sticker: '/assets/stickers/hp_platform_badge.png',
      caption: 'Grand Staircase',
    },
    'common-room': {
      bg: 'from-[#2b1f4f] via-[#4a3278] to-[#1b1a3d]',
      sticker: '/assets/stickers/hp_sorting_hat_sticker.png',
      caption: 'Common Room',
    },
  };
  const scene = paletteMap[roomId] || paletteMap['great-hall'];

  return (
    <div
      className={`${className} relative overflow-hidden bg-gradient-to-b ${scene.bg} select-none flex flex-col items-center justify-center p-2`}
      aria-label={meta.label}
    >
      {/* Subtle Illustrated Arch Window & Starlight Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-2 bottom-2 rounded-t-full border border-[#c9d4f5]/28 bg-gradient-to-b from-white/5 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 24%, rgba(255,232,163,0.45) 1.2px, transparent 1.8px), radial-gradient(circle at 76% 18%, rgba(222,212,255,0.5) 1.1px, transparent 1.8px), radial-gradient(circle at 60% 68%, rgba(255,232,163,0.3) 1px, transparent 1.6px)',
        }}
      />
      <img
        src={scene.sticker}
        alt={meta.label}
        referrerPolicy="no-referrer"
        draggable={false}
        className={`relative z-10 object-contain sticker-cutout-shadow ${
          compact ? 'w-11 h-11' : 'w-16 h-16'
        }`}
      />
      {!compact && (
        <span className="relative z-10 mt-1 font-mono-tabular text-[7.5px] uppercase tracking-[0.18em] text-[#e6e9fc]/90">
          {scene.caption}
        </span>
      )}
    </div>
  );
};
