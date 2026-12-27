import React from 'react';
import storybookGreatHallUrl from '../assets/images/storybook_great_hall_1798356016908.jpg';
import storybookStaircaseUrl from '../assets/images/storybook_grand_staircase_1798351760853.jpg';
import storybookLibraryUrl from '../assets/images/storybook_spell_library_1798351760439.jpg';
import storybookCommonRoomUrl from '../assets/images/storybook_common_room_1798351761055.jpg';
import storybookCastleUrl from '../assets/images/hogwarts_castle_medieval_1796962301018.jpg';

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

interface RoomVisualConfig {
  label: string;
  caption: string;
  imageSrc?: string;
}

const ROOM_CONFIGS: Record<HogwartsInteriorRoomId, RoomVisualConfig> = {
  'great-hall': {
    label: 'Drawn storybook illustration of the Great Hall under a starry vaulted ceiling with floating candles',
    caption: 'Great Hall',
    imageSrc: storybookGreatHallUrl,
  },
  staircase: {
    label: 'Drawn storybook illustration of the Moving Grand Staircase with framed wizard portraits',
    caption: 'Grand Staircase',
    imageSrc: storybookStaircaseUrl,
  },
  library: {
    label: 'Drawn storybook illustration of the Hogwarts Spell Library with tall ladders and brass lamps',
    caption: 'Spell Library',
    imageSrc: storybookLibraryUrl,
  },
  'common-room': {
    label: 'Drawn storybook illustration of the starlit Ravenclaw Common Room with roaring fireplace',
    caption: 'Common Room',
    imageSrc: storybookCommonRoomUrl,
  },
};

export const AnimatedHogwartsInterior: React.FC<AnimatedHogwartsInteriorProps> = ({
  roomId,
  compact = false,
  className = 'w-full h-full',
}) => {
  const cfg = ROOM_CONFIGS[roomId] || ROOM_CONFIGS['great-hall'];

  if (cfg.imageSrc) {
    return (
      <div
        className={`${className} relative overflow-hidden bg-[#1e2138] select-none`}
        aria-label={cfg.label}
      >
        <img
          src={cfg.imageSrc}
          alt={cfg.label}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-500"
        />
        {/* Subtle Warm Storybook Candlelight & Ink Frame Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16132b]/55 via-transparent to-[#181936]/18 shadow-[inset_0_0_24px_rgba(24,18,12,0.38)]"
        />
        {!compact && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 24%, rgba(255,235,175,0.22) 1.5px, transparent 2px), radial-gradient(circle at 78% 18%, rgba(214,225,255,0.24) 1.5px, transparent 2px)',
            }}
          />
        )}
      </div>
    );
  }

  // Drawn Storybook Great Hall Scene (ink-washed Gothic vault, starry ceiling, floating candles, and warm castle hearth)
  return (
    <div
      className={`${className} relative overflow-hidden bg-gradient-to-b from-[#171e4a] via-[#2b2963] to-[#2e2038] select-none`}
      aria-label={cfg.label}
    >
      {/* Watercolor Twilight Backdrop from Storybook Castle Plate */}
      <img
        src={storybookCastleUrl}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        draggable={false}
        className="w-full h-full object-cover opacity-30 mix-blend-luminosity scale-110"
      />

      {/* Enchanted Starry Indigo Vaulted Ceiling & Ink Arches */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-[#121942]/92 via-[#24255c]/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hp-tile-night-stars opacity-75"
      />

      {/* Hand-Inked Gothic Stone Hall Arches & Tall Leaded Windows */}
      <div className="pointer-events-none absolute inset-x-3 top-2 bottom-4 flex items-stretch justify-between gap-2 opacity-85">
        {[0, 1, 2].map((col) => (
          <div
            key={col}
            className="flex-1 rounded-t-full border-2 border-[#c7b387]/55 bg-gradient-to-b from-[#2b3b7d]/45 via-[#3f346b]/30 to-[#3d291c]/70 relative overflow-hidden"
          >
            <div className="absolute inset-y-0 left-1/2 w-px bg-[#d6c297]/35" />
            <div className="absolute inset-x-0 top-1/2 h-px bg-[#d6c297]/35" />
          </div>
        ))}
      </div>

      {/* Hanging Royal Blue & Purple Storybook House Banners */}
      {!compact && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 inset-x-6 flex justify-around z-10"
        >
          {[
            { bg: 'bg-[#254488]', trim: 'border-[#ffd978]', mark: 'R' },
            { bg: 'bg-[#56388c]', trim: 'border-[#dfd2fa]', mark: '★' },
            { bg: 'bg-[#254488]', trim: 'border-[#ffd978]', mark: '16' },
            { bg: 'bg-[#56388c]', trim: 'border-[#dfd2fa]', mark: 'H' },
          ].map((b, i) => (
            <div
              key={i}
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 82%, 50% 100%, 0 82%)' }}
              className={`w-6 h-12 ${b.bg} border-x ${b.trim} flex items-center justify-center shadow-md`}
            >
              <span className="font-display italic font-bold text-[10px] text-[#fff2c2]">
                {b.mark}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Floating Enchanted Taper Candles Across the Vaulted Hall */}
      {(compact
        ? [
            { l: '22%', t: '24%' },
            { l: '50%', t: '18%' },
            { l: '78%', t: '26%' },
          ]
        : [
            { l: '14%', t: '22%', d: '0s' },
            { l: '26%', t: '32%', d: '0.4s' },
            { l: '38%', t: '18%', d: '0.8s' },
            { l: '50%', t: '28%', d: '0.2s' },
            { l: '62%', t: '19%', d: '1.0s' },
            { l: '74%', t: '30%', d: '0.5s' },
            { l: '86%', t: '21%', d: '0.9s' },
          ]
      ).map((c, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          style={{ left: c.l, top: c.t, animationDelay: 'd' in c ? c.d : '0s' }}
          className="pointer-events-none absolute -translate-x-1/2 z-20 flex flex-col items-center animate-hp-candle"
        >
          <span
            className={`${
              compact ? 'w-1.5 h-2' : 'w-2 h-3'
            } rounded-full bg-gradient-to-t from-[#f27c22] via-[#ffe273] to-[#fffde0] shadow-[0_0_12px_rgba(255,214,92,0.95)] animate-candle-flame`}
          />
          <span
            className={`${
              compact ? 'w-1 h-3' : 'w-1.5 h-5'
            } bg-[#f7eed9] border border-[#b59c72] rounded-xs shadow-sm`}
          />
        </div>
      ))}

      {/* Long Storybook Banquet Tables With Warm Golden Lantern Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-[#24160e] via-[#4a3121]/90 to-transparent border-t border-[#d4a962]/35 flex items-end justify-around px-6 pb-2"
      >
        <div className="w-[38%] h-4 bg-[#61412b] border border-[#a88254] rounded-t-xs shadow-inner" />
        <div className="w-[14%] h-6 bg-[#704b30] border border-[#c99d5e] rounded-t-xs shadow-md" />
        <div className="w-[38%] h-4 bg-[#61412b] border border-[#a88254] rounded-t-xs shadow-inner" />
      </div>
    </div>
  );
};
