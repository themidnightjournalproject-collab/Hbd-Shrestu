import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Cog,
  Flame,
  FlaskConical,
  Pencil,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AnimatedHogwartsInterior,
  HogwartsInteriorRoomId,
} from './AnimatedHogwartsInterior';
import maraudersMapImg from '../assets/images/marauders_medieval_map_1796962302232.jpg';
import fawkesPhoenixImg from '../assets/images/fawkes_phoenix_painting_1796963251323.jpg';
import quidditchPitchImg from '../assets/images/quidditch_twilight_pitch_1797741289423.jpg';

function playTicketMechanicalSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Mechanical lever clack
    const osc1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(190, now);
    osc1.frequency.exponentialRampToValueAtTime(75, now + 0.09);
    g1.gain.setValueAtTime(0.14, now);
    g1.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc1.connect(g1).connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.12);

    // Stamp thump at 0.62s
    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(140, now + 0.62);
    osc2.frequency.exponentialRampToValueAtTime(52, now + 0.78);
    g2.gain.setValueAtTime(0.18, now + 0.62);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc2.connect(g2).connect(ctx.destination);
    osc2.start(now + 0.62);
    osc2.stop(now + 0.82);

    // Brass bell chime at 1.25s
    const osc3 = ctx.createOscillator();
    const g3 = ctx.createGain();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(987.77, now + 1.25);
    g3.gain.setValueAtTime(0.09, now + 1.25);
    g3.gain.exponentialRampToValueAtTime(0.001, now + 1.75);
    osc3.connect(g3).connect(ctx.destination);
    osc3.start(now + 1.25);
    osc3.stop(now + 1.8);
  } catch {
    // Ignore autoplay blocks
  }
}

/* ============================================================================
   1. HOGWARTS EXPRESS VINTAGE TICKET MACHINE ANIMATION MODAL
============================================================================ */
interface TicketMachineModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

type MachineStage = 'pulling' | 'stamping' | 'dispensed';

export const TicketMachineModal: React.FC<TicketMachineModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [stage, setStage] = useState<MachineStage>('pulling');
  const [runCount, setRunCount] = useState(0);

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  useEffect(() => {
    if (!isOpen) return;
    setStage('pulling');
    playTicketMechanicalSound();
    const t1 = window.setTimeout(() => setStage('stamping'), 680);
    const t2 = window.setTimeout(() => setStage('dispensed'), 1400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isOpen, runCount]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isRunning = stage !== 'dispensed';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hogwarts Express Vintage Ticket Machine"
      onClick={onClose}
      className="no-print fixed inset-0 z-[80] flex items-center justify-center bg-[#141422]/85 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl paper-burnt-parchment-hp border-2 border-[#8c7148] shadow-2xl rounded-[4px] overflow-hidden"
      >
        <div className="h-2 w-full bg-gradient-to-r from-[#2c2544] via-[#7c5f35] to-[#2c2544]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close ticket machine"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#3e3124] hover:bg-[#e5d5b7] rounded-xs transition-colors z-30"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-6 text-[#241c17] max-h-[90vh] overflow-y-auto">
          <div className="text-center border-b border-dashed border-[#a68c64] pb-2.5 mb-4 pr-6">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#5c4732]">
              King’s Cross Station · Victorian Brass Edmondson Stamper
            </p>
            <h2 className="font-display font-bold text-2xl text-[#241b35] mt-0.5">
              Platform 9¾ Railway Ticket Machine
            </h2>
          </div>

          {/* Animated Victorian Cast-Iron & Brass Edmondson Ticket Stamping Machine */}
          <div className="relative mx-auto max-w-md select-none">
            <div className="relative flex items-end justify-center">
              {/* Main Cast-Iron & Etched Brass Machine Chassis */}
              <div
                className={`relative z-20 w-[86%] rounded-t-xl border-2 border-[#8a6a38] bg-gradient-to-b from-[#2f2319] via-[#1f1711] to-[#17110d] shadow-[0_14px_30px_rgba(12,8,4,0.55)] pt-3 pb-2 px-4 transition-transform duration-150 ${
                  stage === 'stamping' ? 'translate-y-1' : 'translate-y-0'
                }`}
              >
                {/* Riveted Brass Crest Plate */}
                <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#694d25] via-[#d2a95e] to-[#694d25] border border-[#3e2b11] px-3 py-1 rounded-xs shadow-inner">
                  <span className="w-2 h-2 rounded-full bg-[#2e200e] border border-[#f5dfa4]/60" />
                  <p className="font-mono-tabular text-[9px] font-bold uppercase tracking-[0.18em] text-[#221608]">
                    EDMONDSON TICKET PRESS · № 9¾
                  </p>
                  <span className="w-2 h-2 rounded-full bg-[#2e200e] border border-[#f5dfa4]/60" />
                </div>

                {/* Interior Visible Mechanics Window: Pressure Dial + Meshing Gears + Stamp Ram */}
                <div className="mt-2.5 grid grid-cols-12 gap-2.5 items-center bg-[#120d09] border-2 border-[#75582d] p-2.5 rounded-sm shadow-[inset_0_4px_12px_rgba(0,0,0,0.85)]">
                  {/* Analog Brass Pressure Dial (Pure CSS, Zero SVG) */}
                  <div className="col-span-4 flex flex-col items-center">
                    <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#f2e2be] to-[#d2ba88] border-4 border-[#9e7b42] shadow-md flex items-center justify-center">
                      <span className="absolute top-3 font-mono-tabular text-[6.5px] font-bold tracking-wider text-[#4d371e]">
                        STEAM
                      </span>
                      <div
                        style={{
                          transform:
                            stage === 'pulling'
                              ? 'rotate(-35deg)'
                              : stage === 'stamping'
                                ? 'rotate(65deg)'
                                : 'rotate(20deg)',
                          transition: 'transform 480ms cubic-bezier(0.22,1,0.36,1)',
                        }}
                        className="relative w-0.5 h-6 -translate-y-2.5 bg-[#8c2323] rounded-full origin-bottom"
                      />
                      <span className="absolute w-2.5 h-2.5 rounded-full bg-[#3a2a16] border border-[#c79e52]" />
                    </div>
                    <span className="mt-1 font-mono-tabular text-[8px] uppercase tracking-widest text-[#d4b77c]">
                      {stage === 'pulling' ? 'WINDING' : stage === 'stamping' ? 'PRESSING' : 'READY'}
                    </span>
                  </div>

                  {/* Meshing Rotating Brass Cogwheels */}
                  <div className="col-span-4 h-20 relative flex items-center justify-center border-x border-[#4a371e]/65 px-1 overflow-hidden">
                    <Cog
                      aria-hidden="true"
                      className={`w-10 h-10 text-[#d4a955] -mr-2 ${isRunning ? 'animate-spin' : ''}`}
                    />
                    <Cog
                      aria-hidden="true"
                      className={`w-7 h-7 text-[#b5873b] mt-5 ${isRunning ? 'animate-spin' : ''}`}
                    />
                  </div>

                  {/* Embossing Stamp Hammer & Ink Die */}
                  <div className="col-span-4 flex flex-col items-center justify-between h-20 py-0.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2.5 h-2.5 rounded-full border border-black/40 transition-colors ${
                          stage === 'dispensed'
                            ? 'bg-[#63d471] shadow-[0_0_8px_#63d471]'
                            : stage === 'stamping'
                              ? 'bg-[#e86443] shadow-[0_0_9px_#ff7854]'
                              : 'bg-[#f0c55b] shadow-[0_0_8px_#f0c55b]'
                        }`}
                      />
                      <span className="font-mono-tabular text-[8px] uppercase tracking-wider text-[#ebd5a2]">
                        {stage === 'pulling'
                          ? 'PULL'
                          : stage === 'stamping'
                            ? 'STAMP!'
                            : 'ISSUED'}
                      </span>
                    </div>

                    {/* Reciprocating Piston & Embossing Head */}
                    <div className="relative flex flex-col items-center h-12 justify-end">
                      <div
                        style={{
                          transform:
                            stage === 'stamping'
                              ? 'translateY(10px)'
                              : stage === 'pulling'
                                ? 'translateY(-4px)'
                                : 'translateY(0px)',
                          transition: 'transform 220ms cubic-bezier(0.22,1,0.36,1)',
                        }}
                        className="flex flex-col items-center"
                      >
                        <div className="w-2.5 h-4 bg-gradient-to-r from-[#8b6b38] via-[#e2bd73] to-[#7a5b2d]" />
                        <div className="w-10 h-3.5 rounded-xs bg-gradient-to-b from-[#d1a759] to-[#7a5a26] border border-[#3a2911] flex items-center justify-center">
                          <span className="font-mono-tabular text-[6.5px] font-bold text-[#241608]">
                            STAMP 9¾
                          </span>
                        </div>
                      </div>
                      {/* Bottom Steel Anvil Bed */}
                      <div className="w-12 h-2 bg-[#4a3724] border-t border-[#9a7844] rounded-xs mt-1" />
                    </div>
                  </div>
                </div>

                {/* Cast-Iron & Brass Delivery Mouth Slot */}
                <div className="mt-2.5 px-3 py-2 bg-gradient-to-b from-[#3d2e1e] to-[#211810] border-t-2 border-[#a88446] rounded-b-xs flex flex-col items-center">
                  <div className="w-[94%] h-4 bg-[#070504] rounded-full border-2 border-[#8c6b39] shadow-[inset_0_3px_8px_rgba(0,0,0,0.98)] flex items-center justify-center px-2">
                    <div className="w-full h-1.5 bg-black rounded-full" />
                  </div>
                </div>
              </div>

              {/* Mechanical Brass Side Pull Lever Attached Directly to Chassis */}
              <button
                key={`lever-${runCount}`}
                type="button"
                onClick={() => setRunCount((c) => c + 1)}
                title="Pull brass lever to punch another ticket"
                className="group relative -ml-2 mb-4 flex flex-col items-center cursor-pointer focus:outline-none z-30"
              >
                <div className="animate-lever-pull origin-bottom-left flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#fae29c] via-[#c7943a] to-[#5e4012] border-2 border-[#3b270b] shadow-xl group-hover:scale-110 transition-transform" />
                  <div className="w-3 h-24 bg-gradient-to-r from-[#85622c] via-[#e6c57b] to-[#70501f] border-x border-[#3d290c] -mt-1 rounded-b-sm" />
                </div>
                <div className="w-9 h-5 rounded-sm bg-[#3a2a19] border-2 border-[#9e7c44] -mt-1 shadow-md" />
                <span className="mt-1 font-mono-tabular text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-[#1e150e] text-[#f2dba6] border border-[#8c6e3b] whitespace-nowrap">
                  Pull Lever
                </span>
              </button>
            </div>

            {/* Perforated Edmondson Ticket Physically Feeding Out of the Brass Mouth Slot Above */}
            <div className="relative z-10 -mt-2 w-[82%] mx-auto overflow-hidden pt-1 pb-2 min-h-[172px]">
              <div
                key={`ticket-${runCount}`}
                style={{
                  transform:
                    stage === 'pulling'
                      ? 'translateY(-112%)'
                      : stage === 'stamping'
                        ? 'translateY(-42%)'
                        : 'translateY(0%)',
                  transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
                  clipPath:
                    'polygon(0 0, 100% 0, 100% 35%, 97% 42%, 100% 50%, 97% 58%, 100% 65%, 100% 100%, 0 100%, 0 65%, 3% 58%, 0 50%, 3% 42%, 0 35%)',
                }}
                className="relative w-full bg-[#f5ebd4] border-2 border-[#b59969] p-3.5 shadow-[0_14px_24px_rgba(20,12,6,0.34)] paper-fibers"
              >
                <div className="border border-[#967b50] p-3 relative">
                  <div className="flex items-center justify-between border-b border-dashed border-[#bfa67a] pb-1.5">
                    <span className="font-mono-tabular text-[9px] uppercase tracking-[0.18em] text-[#59432b]">
                      London to Hogwarts
                    </span>
                    <span className="font-mono-tabular text-[9px] uppercase tracking-wider text-[#463363] font-bold">
                      16th Birthday Edition
                    </span>
                  </div>

                  <div className="my-2 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display font-bold text-2xl text-[#2a1d3d] leading-none">
                        Platform 9¾
                      </p>
                      <p className="font-handwriting text-lg text-[#4a395e] mt-0.5">
                        Passenger: {cleanName} · Sweet 16 Express
                      </p>
                    </div>
                    <img
                      src="/assets/stickers/hp_platform_badge.png"
                      alt="Platform 9 3/4"
                      referrerPolicy="no-referrer"
                      className="w-14 h-10 object-contain shrink-0"
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[#574534] pt-1 border-t border-dashed border-[#bfa87e]">
                    <span>CARRIAGE 04 · SEAT 16</span>
                    <span>ADMIT ONE · NON-STOP</span>
                  </div>

                  {stage === 'dispensed' && (
                    <div className="animate-stamp-thump absolute right-4 bottom-5 border-2 border-[#6e2438] bg-[#f7efe0]/92 text-[#6e2438] px-2.5 py-0.5 font-mono-tabular text-[10px] font-bold uppercase tracking-[0.18em] shadow-xs pointer-events-none">
                      PUNCHED · DEC 28
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setRunCount((c) => c + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#efe3c9] hover:bg-[#e5d6b5] border border-[#ad9368] text-xs font-semibold text-[#2d233c] cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Punch Another Ticket</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#2e3554] hover:bg-[#222842] text-[#f5efe2] text-xs font-semibold cursor-pointer transition-colors"
            >
              Keep Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. DOBBY TRUE FREE DRAG-AND-DROP DRESSING ROOM MODAL
============================================================================ */
interface DobbyWardrobeModalProps {
  isOpen: boolean;
  initialFreed?: boolean;
  onFreeDobby?: () => void;
  onClose: () => void;
}

type DobbyCategory = 'sock' | 'hat' | 'scarf' | 'outfit' | 'prop';

interface WardrobeItem {
  id: string;
  category: DobbyCategory;
  label: string;
  note: string;
  swatch: string;
  isSock?: boolean;
  defaultX: number;
  defaultY: number;
}

interface PlacedGarment {
  instanceId: string;
  itemId: string;
  x: number;
  y: number;
}

const WARDROBE_ITEMS: WardrobeItem[] = [
  {
    id: 'sock-lavender',
    category: 'sock',
    label: 'Crimson Argyle Sock',
    note: 'Frees Dobby immediately!',
    swatch: '#b83a32',
    isSock: true,
    defaultX: 22,
    defaultY: 54,
  },
  {
    id: 'sock-starry',
    category: 'sock',
    label: 'Midnight Star Sock',
    note: 'Cozy midnight wool',
    swatch: '#2d457a',
    isSock: true,
    defaultX: 74,
    defaultY: 56,
  },
  {
    id: 'sock-stripes',
    category: 'sock',
    label: 'Striped Gold & Blue Sock',
    note: 'Mismatch perfection',
    swatch: '#b88c38',
    isSock: true,
    defaultX: 46,
    defaultY: 84,
  },
  {
    id: 'hat-wizard',
    category: 'hat',
    label: 'Midnight Wizard Hat',
    note: 'Velvet pointed brim',
    swatch: '#323863',
    defaultX: 49,
    defaultY: 16,
  },
  {
    id: 'hat-crown',
    category: 'hat',
    label: 'Sweet 16 Gold Crown',
    note: 'Birthday crown',
    swatch: '#d1a33f',
    defaultX: 49,
    defaultY: 18,
  },
  {
    id: 'hat-beanie',
    category: 'hat',
    label: 'Knitted Pom Beanie',
    note: 'Hermione’s cozy knit',
    swatch: '#694e94',
    defaultX: 49,
    defaultY: 18,
  },
  {
    id: 'hat-sorting',
    category: 'hat',
    label: 'Sorting Hat',
    note: 'Classic leather brim',
    swatch: '#6b492e',
    defaultX: 49,
    defaultY: 15,
  },
  {
    id: 'neck-scarf-blue',
    category: 'scarf',
    label: 'Blue & Gold Scarf',
    note: 'Warm house stripes',
    swatch: '#37528a',
    defaultX: 50,
    defaultY: 56,
  },
  {
    id: 'neck-scarf-plum',
    category: 'scarf',
    label: 'Plum & Silver Scarf',
    note: 'Velvet fringed wool',
    swatch: '#69458f',
    defaultX: 50,
    defaultY: 56,
  },
  {
    id: 'outfit-sweater',
    category: 'outfit',
    label: 'Cozy Starry Sweater',
    note: 'Over-sized knitted jumper',
    swatch: '#4c3e78',
    defaultX: 50,
    defaultY: 64,
  },
  {
    id: 'neck-bowtie',
    category: 'scarf',
    label: 'Plum Bow Tie',
    note: 'Dapper party look',
    swatch: '#6b3668',
    defaultX: 50,
    defaultY: 49,
  },
  {
    id: 'prop-specs',
    category: 'prop',
    label: 'Round Wizard Specs',
    note: 'Scholarly style',
    swatch: '#2b2833',
    defaultX: 50,
    defaultY: 32,
  },
  {
    id: 'prop-wand',
    category: 'prop',
    label: 'Glowing Spark Wand',
    note: 'Handheld magic',
    swatch: '#c9a050',
    defaultX: 25,
    defaultY: 46,
  },
  {
    id: 'prop-balloon',
    category: 'prop',
    label: 'Sweet 16 Star Balloon',
    note: 'Lavender foil float',
    swatch: '#8f75c4',
    defaultX: 78,
    defaultY: 28,
  },
];

const GarmentArtwork: React.FC<{ item: WardrobeItem; sizeClass?: string }> = ({
  item,
  sizeClass = 'w-14 h-14',
}) => {
  if (item.id === 'hat-sorting') {
    return (
      <img
        src="/assets/stickers/hp_sorting_hat_sticker.png"
        alt={item.label}
        referrerPolicy="no-referrer"
        draggable={false}
        className={`${sizeClass} object-contain drop-shadow-md`}
      />
    );
  }
  if (item.id === 'hat-wizard') {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex flex-col items-center justify-end drop-shadow-md`}
      >
        <div
          style={{ clipPath: 'polygon(50% 4%, 18% 82%, 82% 82%)' }}
          className="w-[78%] h-[76%] bg-gradient-to-b from-[#232b5e] via-[#323d7a] to-[#1b224a] relative flex items-center justify-center"
        >
          <span className="mt-2 text-[#f3cf72] text-[10px] leading-none">✦</span>
        </div>
        <div className="w-[82%] h-[10%] -mt-[2px] bg-gradient-to-r from-[#b5842c] via-[#f2cd6b] to-[#b5842c] rounded-full" />
        <div className="w-full h-[20%] -mt-[3px] rounded-full bg-gradient-to-b from-[#2b346b] to-[#171d42] border border-[#f0ca69]/70" />
      </div>
    );
  }
  if (item.id === 'hat-crown') {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex flex-col items-center justify-end drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]`}
      >
        {/* 5 Jeweled Crown Tip Pearls */}
        <div className="w-[92%] flex items-end justify-between px-[3%] -mb-[3px] z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ffe89e] border border-[#966816] translate-y-1.5" />
          <span className="w-2 h-2 rounded-full bg-[#ffe89e] border border-[#966816] -translate-y-0.5" />
          <span className="w-2 h-2 rounded-full bg-[#fff1bd] border border-[#966816] -translate-y-1.5" />
          <span className="w-2 h-2 rounded-full bg-[#ffe89e] border border-[#966816] -translate-y-0.5" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#ffe89e] border border-[#966816] translate-y-1.5" />
        </div>
        {/* 5-Point Metallic Gold Crown Body */}
        <div
          style={{
            clipPath:
              'polygon(4% 100%, 2% 28%, 22% 60%, 35% 12%, 50% 54%, 65% 12%, 78% 60%, 98% 28%, 96% 100%)',
          }}
          className="w-[94%] h-[62%] bg-gradient-to-b from-[#fff0a8] via-[#dda83a] to-[#9e6e14] relative"
        >
          <span className="absolute inset-x-0 bottom-0 h-[28%] bg-[#502d73]/85 border-t border-[#ffe694]" />
        </div>
        {/* Jeweled Royal Rim */}
        <div className="w-[90%] h-[22%] -mt-[2px] rounded-b-[4px] bg-gradient-to-r from-[#8f6210] via-[#f5cd67] to-[#8f6210] border border-[#fff2b8]/80 flex items-center justify-around px-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4b7be5] border border-white/80" />
          <span className="w-2 h-2 rounded-full bg-[#a855f7] border border-white/85" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#4b7be5] border border-white/80" />
        </div>
      </div>
    );
  }
  if (item.id === 'hat-beanie') {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex flex-col items-center justify-end drop-shadow-md`}
      >
        <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#f2e8ff] to-[#bba6de] border border-[#5f4787] -mb-1 z-10 shadow-xs" />
        <div className="w-[82%] h-[58%] rounded-t-full bg-gradient-to-b from-[#7f60ad] via-[#664994] to-[#4e3575] border-2 border-[#362254] relative overflow-hidden">
          <span className="absolute inset-y-0 left-1/3 w-px bg-[#b39bd9]/35" />
          <span className="absolute inset-y-0 right-1/3 w-px bg-[#b39bd9]/35" />
        </div>
        <div
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 3px, transparent 3px, transparent 6px)',
          }}
          className="w-[88%] h-[24%] -mt-[2px] rounded-[4px] bg-[#553b7d] border-2 border-[#362254]"
        />
      </div>
    );
  }
  if (item.id === 'neck-scarf-blue' || item.id === 'neck-scarf-plum') {
    const primary = item.id === 'neck-scarf-blue' ? '#2c4885' : '#653c8c';
    const stripe = item.id === 'neck-scarf-blue' ? '#e5bd5a' : '#d8d2ea';
    const border = item.id === 'neck-scarf-blue' ? '#172852' : '#3b2057';
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex flex-col items-center justify-start drop-shadow-md`}
      >
        {/* Wrapped Neck Collar */}
        <div
          style={{ backgroundColor: primary, borderColor: border }}
          className="w-[84%] h-[32%] rounded-full border-2 relative overflow-hidden z-10 flex items-center justify-center"
        >
          <span
            style={{ backgroundColor: stripe }}
            className="w-full h-[22%] opacity-85"
          />
        </div>
        {/* Two Hanging Fringed Scarf Tails */}
        <div className="w-[74%] h-[68%] -mt-[6%] flex justify-between px-[8%]">
          <div
            style={{ backgroundColor: primary, borderColor: border }}
            className="w-[38%] h-[88%] border-x-2 border-b-2 rounded-b-[2px] flex flex-col justify-evenly items-stretch rotate-[5deg] relative"
          >
            <span style={{ backgroundColor: stripe }} className="h-[16%] w-full" />
            <span style={{ backgroundColor: stripe }} className="h-[16%] w-full" />
            <div className="absolute -bottom-1.5 inset-x-0 flex justify-around">
              <span style={{ backgroundColor: stripe }} className="w-[18%] h-1.5 rounded-b-xs" />
              <span style={{ backgroundColor: stripe }} className="w-[18%] h-1.5 rounded-b-xs" />
              <span style={{ backgroundColor: stripe }} className="w-[18%] h-1.5 rounded-b-xs" />
            </div>
          </div>
          <div
            style={{ backgroundColor: primary, borderColor: border }}
            className="w-[38%] h-[78%] border-x-2 border-b-2 rounded-b-[2px] flex flex-col justify-evenly items-stretch -rotate-[4deg] relative"
          >
            <span style={{ backgroundColor: stripe }} className="h-[18%] w-full" />
            <span style={{ backgroundColor: stripe }} className="h-[18%] w-full" />
            <div className="absolute -bottom-1.5 inset-x-0 flex justify-around">
              <span style={{ backgroundColor: stripe }} className="w-[18%] h-1.5 rounded-b-xs" />
              <span style={{ backgroundColor: stripe }} className="w-[18%] h-1.5 rounded-b-xs" />
              <span style={{ backgroundColor: stripe }} className="w-[18%] h-1.5 rounded-b-xs" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (item.id === 'outfit-sweater') {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex items-start justify-center drop-shadow-md`}
      >
        {/* Left & Right Knit Sleeves */}
        <div className="w-[24%] h-[68%] mt-[10%] -mr-[6%] bg-[#473873] border-2 border-[#271d45] rounded-l-[6px] rounded-b-[4px] rotate-[22deg] origin-top-right flex items-end">
          <span className="w-full h-[18%] bg-[#c8a34b] border-t border-[#271d45]" />
        </div>
        {/* Sweater Torso */}
        <div className="w-[54%] h-[88%] mt-[6%] bg-gradient-to-b from-[#554487] to-[#3f306b] border-2 border-[#271d45] rounded-t-[10px] rounded-b-[4px] relative z-10 flex flex-col items-center justify-between overflow-hidden">
          <span className="w-[46%] h-[16%] rounded-b-full bg-[#e6d7b8]/25 border-b-2 border-[#c8a34b]" />
          <span className="text-[#f7d87c] font-display font-bold text-xs leading-none">
            ★
          </span>
          <span className="w-full h-[15%] bg-[#c8a34b] border-t border-[#271d45]" />
        </div>
        <div className="w-[24%] h-[68%] mt-[10%] -ml-[6%] bg-[#473873] border-2 border-[#271d45] rounded-r-[6px] rounded-b-[4px] -rotate-[22deg] origin-top-left flex items-end">
          <span className="w-full h-[18%] bg-[#c8a34b] border-t border-[#271d45]" />
        </div>
      </div>
    );
  }
  if (item.id === 'neck-bowtie') {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex items-center justify-center drop-shadow-md`}
      >
        <div className="w-[88%] h-[48%] flex items-center justify-center">
          <div
            style={{ clipPath: 'polygon(0% 8%, 100% 38%, 100% 62%, 0% 92%)' }}
            className="w-[44%] h-full bg-gradient-to-r from-[#522454] to-[#7d3c7a] rounded-l-[3px]"
          />
          <div className="w-[18%] h-[58%] -mx-[3%] z-10 rounded-[3px] bg-gradient-to-b from-[#964d92] to-[#4f214e] border border-[#e3c3ff]/65 shadow-xs" />
          <div
            style={{ clipPath: 'polygon(0% 38%, 100% 8%, 100% 92%, 0% 62%)' }}
            className="w-[44%] h-full bg-gradient-to-l from-[#522454] to-[#7d3c7a] rounded-r-[3px]"
          />
        </div>
      </div>
    );
  }
  if (item.id === 'prop-specs') {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex items-center justify-center drop-shadow-sm`}
      >
        <div className="w-[92%] flex items-center justify-center">
          <span className="w-[38%] aspect-square rounded-full border-[3px] border-[#262230] bg-[#cfe6ff]/30 shadow-inner" />
          <span className="w-[14%] h-[3px] border-t-[3px] border-[#262230] rounded-t-full -mt-1" />
          <span className="w-[38%] aspect-square rounded-full border-[3px] border-[#262230] bg-[#cfe6ff]/30 shadow-inner" />
        </div>
      </div>
    );
  }
  if (item.id === 'prop-wand') {
    return (
      <img
        src="/assets/stickers/hp_wand_sticker.png"
        alt={item.label}
        referrerPolicy="no-referrer"
        draggable={false}
        className={`${sizeClass} object-contain drop-shadow-md`}
      />
    );
  }
  if (item.category === 'sock') {
    const heelColor = item.id === 'sock-stripes' ? '#2c4885' : '#f2eef8';
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex items-center justify-center drop-shadow-md`}
      >
        {/* Wearable L-Shaped Knit Sock */}
        <div className="relative w-[78%] h-[88%]">
          <div
            style={{ backgroundColor: item.swatch }}
            className="absolute top-0 left-[12%] w-[44%] h-[68%] rounded-t-[4px] border-2 border-[#1e1b38] flex flex-col justify-between overflow-hidden"
          >
            <span
              style={{ backgroundColor: heelColor }}
              className="block w-full h-[22%] border-b border-[#1e1b38]/50"
            />
            <span className="block w-full h-[14%] bg-white/60 mb-1.5" />
          </div>
          <div
            style={{ backgroundColor: item.swatch }}
            className="absolute bottom-[4%] left-[12%] w-[82%] h-[38%] rounded-l-[12px] rounded-r-full border-2 border-[#1e1b38] overflow-hidden flex justify-end items-stretch"
          >
            <span
              style={{ backgroundColor: heelColor }}
              className="w-[26%] h-full border-l border-[#1e1b38]/40"
            />
          </div>
          <span
            style={{ backgroundColor: heelColor }}
            className="absolute bottom-[8%] left-[15%] w-[24%] h-[28%] rounded-full opacity-85"
          />
        </div>
      </div>
    );
  }
  if (item.id === 'prop-balloon') {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} relative flex flex-col items-center justify-center drop-shadow-md`}
      >
        <div className="w-[74%] h-[78%] rounded-full bg-gradient-to-br from-[#a385e0] via-[#5e4199] to-[#243d78] border-2 border-[#e4dcff] shadow-lg flex items-center justify-center font-display font-bold text-base text-white relative">
          <span className="absolute top-1.5 left-2 w-2 h-3 rounded-full bg-white/40 rotate-12" />
          16
        </div>
        <span className="w-px h-[22%] bg-[#8c78b3]" />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      style={{
        backgroundColor: item.swatch || '#36508c',
      }}
      className={`${sizeClass} rounded-[8px] border-2 border-white/80 shadow-md flex items-center justify-center text-white font-display font-bold text-[11px] uppercase tracking-wider px-1 text-center leading-tight`}
    >
      {item.label.split(' ')[0]}
    </div>
  );
};

interface ActiveDragState {
  item: WardrobeItem;
  instanceId?: string;
  clientX: number;
  clientY: number;
  startX: number;
  startY: number;
  moved: boolean;
}

export const DobbyWardrobeModal: React.FC<DobbyWardrobeModalProps> = ({
  isOpen,
  initialFreed = false,
  onFreeDobby,
  onClose,
}) => {
  const [placedItems, setPlacedItems] = useState<PlacedGarment[]>([]);
  const [justFreed, setJustFreed] = useState(initialFreed);
  const [activeDrag, setActiveDrag] = useState<ActiveDragState | null>(null);
  const [hoverDropZone, setHoverDropZone] = useState(false);

  const dropZoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialFreed) setJustFreed(true);
  }, [initialFreed]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!activeDrag) return;

    const handleMove = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - activeDrag.startX, e.clientY - activeDrag.startY);
      setActiveDrag((prev) =>
        prev
          ? {
              ...prev,
              clientX: e.clientX,
              clientY: e.clientY,
              moved: prev.moved || dist > 5,
            }
          : null
      );
      if (dropZoneRef.current) {
        const rect = dropZoneRef.current.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        setHoverDropZone(inside);
      }
    };

    const handleUp = (e: PointerEvent) => {
      const rect = dropZoneRef.current?.getBoundingClientRect();
      const inside =
        rect &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (activeDrag.moved && inside && rect) {
        const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
        const yPct = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));

        if (activeDrag.instanceId) {
          setPlacedItems((prev) =>
            prev.map((p) =>
              p.instanceId === activeDrag.instanceId ? { ...p, x: xPct, y: yPct } : p
            )
          );
        } else {
          setPlacedItems((prev) => [
            ...prev,
            {
              instanceId: `${activeDrag.item.id}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
              itemId: activeDrag.item.id,
              x: xPct,
              y: yPct,
            },
          ]);
          if (activeDrag.item.isSock) {
            setJustFreed(true);
            onFreeDobby?.();
          }
        }
      } else if (!activeDrag.moved && !activeDrag.instanceId) {
        // Click quick-place on Dobby
        const jitterX = (Math.random() - 0.5) * 6;
        const jitterY = (Math.random() - 0.5) * 6;
        setPlacedItems((prev) => [
          ...prev,
          {
            instanceId: `${activeDrag.item.id}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            itemId: activeDrag.item.id,
            x: activeDrag.item.defaultX + jitterX,
            y: activeDrag.item.defaultY + jitterY,
          },
        ]);
        if (activeDrag.item.isSock) {
          setJustFreed(true);
          onFreeDobby?.();
        }
      }

      setActiveDrag(null);
      setHoverDropZone(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [activeDrag, onFreeDobby]);

  if (!isOpen) return null;

  const getSizeClass = (cat: DobbyCategory) => {
    switch (cat) {
      case 'sock':
        return 'w-12 h-12';
      case 'hat':
        return 'w-22 h-18';
      case 'scarf':
        return 'w-20 h-16';
      case 'outfit':
        return 'w-26 h-22';
      case 'prop':
        return 'w-18 h-16';
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Dobby's Sock and Dress-Up Wardrobe"
      onClick={onClose}
      className="no-print fixed inset-0 z-[80] flex items-center justify-center bg-[#141524]/84 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl paper-burnt-parchment-hp border-2 border-[#8c7148] shadow-2xl rounded-[4px] overflow-hidden"
      >
        <div className="h-2 w-full bg-[#4a396b]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Dobby's wardrobe"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#493e59] hover:bg-[#e5dcc9] rounded-xs transition-colors z-20"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 max-h-[90vh] overflow-y-auto text-[#25202e]">
          <div className="border-b border-dashed border-[#b59f7b] pb-3 mb-4 pr-8">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#594b70]">
              Hogwarts Kitchens · True Free-Placement Drag &amp; Drop
            </p>
            <h2 className="font-display font-bold text-2xl text-[#241e38] mt-0.5">
              Dobby’s Sock &amp; Dress-Up Wardrobe
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* LEFT STAGE: FREE-DROP DOBBY DRESSING CANVAS */}
            <div className="md:col-span-6 flex flex-col gap-2">
              <div
                className={`w-full px-3 py-2 border text-center transition-colors ${
                  justFreed
                    ? 'bg-[#e5dff5] border-[#7762a6] text-[#281e45]'
                    : 'bg-[#fcf7eb] border-[#cab794] text-[#3a3026]'
                }`}
              >
                <p className="font-handwriting text-lg leading-tight font-semibold">
                  {justFreed
                    ? '“Master has given Dobby a sock! Dobby is a FREE elf!!”'
                    : '“Drag any scarf, hat, sweater, or sock anywhere on Dobby!”'}
                </p>
              </div>

              <div
                ref={dropZoneRef}
                className={`relative w-full h-80 sm:h-96 bg-[#f7efe0]/92 border-2 overflow-hidden flex items-center justify-center transition-all paper-fibers select-none ${
                  hoverDropZone
                    ? 'border-dashed border-[#4d3b7d] bg-[#ece3f7]/85 shadow-lg'
                    : 'border-[#c4b18e]'
                }`}
              >
                <img
                  src="/assets/stickers/hp_dobby_sticker.png"
                  alt="Dobby the House-Elf"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`w-48 h-60 object-contain sticker-cutout-shadow pointer-events-none ${
                    justFreed ? 'animate-dobby-joy' : ''
                  }`}
                />

                {/* Free-placed draggable garments anywhere on stage */}
                {placedItems.map((placed) => {
                  const item = WARDROBE_ITEMS.find((w) => w.id === placed.itemId);
                  if (!item) return null;
                  const isMoving = activeDrag?.instanceId === placed.instanceId;
                  return (
                    <div
                      key={placed.instanceId}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        setActiveDrag({
                          item,
                          instanceId: placed.instanceId,
                          clientX: e.clientX,
                          clientY: e.clientY,
                          startX: e.clientX,
                          startY: e.clientY,
                          moved: false,
                        });
                      }}
                      style={{
                        left: `${placed.x}%`,
                        top: `${placed.y}%`,
                        touchAction: 'none',
                      }}
                      title="Drag anywhere to reposition"
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-grab active:cursor-grabbing ${
                        isMoving ? 'opacity-30' : 'hover:scale-105 transition-transform'
                      }`}
                    >
                      <GarmentArtwork item={item} sizeClass={getSizeClass(item.category)} />
                      <button
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPlacedItems((prev) =>
                            prev.filter((p) => p.instanceId !== placed.instanceId)
                          );
                        }}
                        aria-label={`Remove ${item.label}`}
                        className="opacity-0 group-hover:opacity-100 absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#382b52] text-white text-[10px] flex items-center justify-center shadow-sm cursor-pointer transition-opacity"
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#5c506b]">
                <span>{placedItems.length} item(s) placed · Drag to move freely</span>
                <button
                  type="button"
                  onClick={() => setPlacedItems([])}
                  className="text-[#4a396b] hover:underline cursor-pointer"
                >
                  Reset Outfit
                </button>
              </div>
            </div>

            {/* RIGHT SHELF: POINTER-DRAGGABLE ITEMS (SCARVES, HATS, SWEATER, SOCKS, PROPS) */}
            <div className="md:col-span-6 flex flex-col justify-between gap-3">
              <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#544769]">
                Drag &amp; drop anywhere on Dobby (or click to place):
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[368px] overflow-y-auto pr-1">
                {WARDROBE_ITEMS.map((item) => {
                  const placedCount = placedItems.filter((p) => p.itemId === item.id).length;
                  return (
                    <div
                      key={item.id}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        setActiveDrag({
                          item,
                          clientX: e.clientX,
                          clientY: e.clientY,
                          startX: e.clientX,
                          startY: e.clientY,
                          moved: false,
                        });
                      }}
                      style={{ touchAction: 'none' }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setPlacedItems((prev) => [
                            ...prev,
                            {
                              instanceId: `${item.id}-${Date.now()}`,
                              itemId: item.id,
                              x: item.defaultX,
                              y: item.defaultY,
                            },
                          ]);
                          if (item.isSock) {
                            setJustFreed(true);
                            onFreeDobby?.();
                          }
                        }
                      }}
                      className={`flex items-center gap-2 px-2.5 py-2 border cursor-grab active:cursor-grabbing transition-all select-none ${
                        placedCount > 0
                          ? 'bg-[#e6def5] border-[#59448a] shadow-sm'
                          : 'bg-[#f8f2e4] hover:bg-[#efe6d2] border-[#cab998]'
                      }`}
                    >
                      <GarmentArtwork item={item} sizeClass="w-8 h-8 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-serif-body font-semibold text-xs text-[#251f36] truncate">
                          {item.label}
                        </p>
                        <p className="font-mono-tabular text-[9px] text-[#665b73] truncate">
                          {placedCount > 0 ? `Placed (${placedCount})` : item.note}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-[#2e3554] hover:bg-[#222842] text-[#f5efe2] text-xs font-semibold cursor-pointer transition-colors"
                >
                  Done Dressing Dobby
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Floating Ghost Garment Following Cursor During Free Drag */}
      {activeDrag && activeDrag.moved && (
        <div
          aria-hidden="true"
          style={{ left: activeDrag.clientX, top: activeDrag.clientY }}
          className="fixed -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[120] scale-110"
        >
          <GarmentArtwork
            item={activeDrag.item}
            sizeClass={getSizeClass(activeDrag.item.category)}
          />
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   3. ACTUAL MEDIEVAL MARAUDER'S MAP MODAL
============================================================================ */
interface MaraudersMapModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

const MAP_SPOTS: {
  id: string;
  label: string;
  xPct: number;
  yPct: number;
  note: string;
}[] = [
  {
    id: 'great-hall',
    label: 'The Great Hall',
    xPct: 62,
    yPct: 64,
    note: 'Enchanted indigo candles floating overhead for Shreshtha’s 16th birthday banquet!',
  },
  {
    id: 'secret-staircase',
    label: 'Secret Staircase',
    xPct: 75,
    yPct: 33,
    note: 'Shortcut behind the tapestry—leads directly to midnight chocolate frog stashes.',
  },
  {
    id: 'great-courtyard',
    label: 'Great Courtyard',
    xPct: 50,
    yPct: 50,
    note: 'Footsteps spotted: two best friends laughing past curfew with warm butterbeers.',
  },
  {
    id: 'forbidden-forest',
    label: 'Forbidden Forest',
    xPct: 58,
    yPct: 16,
    note: 'Off limits after sunset unless accompanied by Hedwig or a Patronus!',
  },
  {
    id: 'blackwater-lake',
    label: 'Blackwater Lake',
    xPct: 18,
    yPct: 71,
    note: 'Giant squid spotted waving all eight arms to wish you a Happy 16th Birthday!',
  },
];

export const MaraudersMapModal: React.FC<MaraudersMapModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [revealed, setRevealed] = useState(false);
  const [activeSpotId, setActiveSpotId] = useState<string>('great-hall');

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  useEffect(() => {
    if (isOpen) {
      setRevealed(false);
      setActiveSpotId('great-hall');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeSpot = MAP_SPOTS.find((s) => s.id === activeSpotId) || MAP_SPOTS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Marauder's Medieval Map"
      onClick={onClose}
      className="no-print fixed inset-0 z-[80] flex items-center justify-center bg-[#141422]/85 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl paper-burnt-parchment border-2 border-[#8c724b] shadow-2xl rounded-[3px] overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Marauder's Map"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#4a3d2d] hover:bg-[#dfd1b5] rounded-xs transition-colors z-30"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 max-h-[90vh] overflow-y-auto text-[#2d2115]">
          {!revealed ? (
            <div className="py-10 px-4 text-center space-y-5 border border-[#b59c72] bg-[#f2e6cc]/80 paper-fibers">
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#664e32]">
                Messrs. Moony, Wormtail, Padfoot &amp; Prongs
              </p>
              <h2 className="font-display italic font-bold text-3xl sm:text-4xl text-[#332212]">
                The Marauder’s Map
              </h2>
              <p className="font-serif-body text-sm text-[#574129] max-w-md mx-auto">
                This folded medieval vellum appears blank until you tap your wand and speak the secret oath.
              </p>
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="px-6 py-3 bg-[#462f1d] hover:bg-[#332113] text-[#f7ecd6] font-display italic text-lg border border-[#8f6f47] shadow-lg cursor-pointer transition-transform hover:scale-[1.02]"
              >
                “I solemnly swear that I am up to no good”
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#a68c64] pb-2.5 pr-8">
                <div>
                  <p className="font-mono-tabular text-[9px] uppercase tracking-[0.2em] text-[#695035]">
                    Medieval Hogwarts Cartography · {cleanName}’s 16th Year
                  </p>
                  <h2 className="font-display font-bold text-2xl text-[#2e1f11]">
                    The Marauder’s Map (Tap Any Landmark)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="px-3.5 py-1.5 bg-[#462f1d] hover:bg-[#332113] text-[#f7ecd6] font-display italic text-sm cursor-pointer transition-colors"
                >
                  “Mischief Managed”
                </button>
              </div>

              {/* Detailed Medieval Marauder's Map Parchment */}
              <div className="relative w-full aspect-[4/3] border-2 border-[#7a5f3b] bg-[#e6d5b4] overflow-hidden shadow-inner">
                <img
                  src={maraudersMapImg}
                  alt="Detailed Marauder's Map of Hogwarts"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-cover select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-radial from-transparent via-transparent to-[#2e1e0d]/35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#5e4425]/45 rounded-[2px]"
                />

                {/* Ink Footsteps Trail Walking Toward Selected Spot */}
                {[0.24, 0.42, 0.6, 0.78].map((t, idx) => {
                  const fx = 50 + (activeSpot.xPct - 50) * t + (idx % 2 === 0 ? -1.4 : 1.4);
                  const fy = 52 + (activeSpot.yPct - 52) * t + (idx % 2 === 0 ? -1.2 : 1.2);
                  return (
                    <span
                      key={idx}
                      aria-hidden="true"
                      style={{ left: `${fx}%`, top: `${fy}%`, animationDelay: `${idx * 160}ms` }}
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2.5 rounded-full bg-[#3a2210]/70 blur-[0.2px] animate-pulse"
                    />
                  );
                })}

                {/* Clickable Medieval Landmark Pins */}
                {MAP_SPOTS.map((spot) => {
                  const isActive = spot.id === activeSpotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveSpotId(spot.id)}
                      style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 text-[10px] font-mono-tabular uppercase tracking-wider border shadow-md transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#4d2638] text-[#f8eedb] border-[#e8cfa2] scale-110 z-20'
                          : 'bg-[#f4e8cf]/95 text-[#362413] border-[#7d613b] hover:bg-[#fff6e3] z-10'
                      }`}
                    >
                      {spot.label}
                    </button>
                  );
                })}
              </div>

              {/* Selected Room Sighting Note */}
              <div className="bg-[#f7edd7]/90 border border-[#b39970] p-3.5 flex items-start justify-between gap-3 paper-fibers">
                <div>
                  <p className="font-mono-tabular text-[9px] uppercase tracking-[0.18em] text-[#664e32]">
                    Footstep Sighting · {activeSpot.label}
                  </p>
                  <p className="font-handwriting text-2xl leading-snug text-[#2d1e10]">
                    “{activeSpot.note}”
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. HOGWARTS INTERIORS GALLERY & STORIES MODAL
============================================================================ */
export interface HogwartsRoomDef {
  id: HogwartsInteriorRoomId;
  title: string;
  subtitle: string;
  defaultStory: string;
}

export const HOGWARTS_INTERIOR_ROOMS: HogwartsRoomDef[] = [
  {
    id: 'great-hall',
    title: 'The Great Hall',
    subtitle: 'Enchanted Ceiling & Floating Candles',
    defaultStory:
      'Long oak banquet tables glowing beneath a velvet midnight ceiling—set for Shreshtha’s Sweet 16 feast with warm butterbeer and treacle tart.',
  },
  {
    id: 'staircase',
    title: 'Moving Grand Staircase',
    subtitle: 'Portrait Gallery & Shifting Landings',
    defaultStory:
      'Every landing shifts right as you try to take a shortcut—yet somehow the stairs always steer straight toward adventure and late-night laughter.',
  },
  {
    id: 'library',
    title: 'Hogwarts Spell Library',
    subtitle: 'Tall Lantern Alcoves & Ancient Tomes',
    defaultStory:
      'Floor-to-ceiling leather spellbooks, whispered inside jokes behind tall stacks, and brass reading lamps humming into the early hours.',
  },
  {
    id: 'common-room',
    title: 'Starlit Common Room',
    subtitle: 'Stone Hearth & Velvet Armchairs',
    defaultStory:
      'Crackling hearthfire, plush indigo armchairs, rainy castle windows, and our favorite corner for midnight talks after curfew.',
  },
];

interface HogwartsCastleModalProps {
  isOpen: boolean;
  recipientName: string;
  isEditMode?: boolean;
  customStories?: Record<string, string>;
  onSaveStory?: (roomId: string, story: string) => void;
  onClose: () => void;
}

export const HogwartsCastleModal: React.FC<HogwartsCastleModalProps> = ({
  isOpen,
  recipientName,
  isEditMode = false,
  customStories,
  onSaveStory,
  onClose,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lumosLit, setLumosLit] = useState(true);
  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        setActiveIndex((prev) => (prev + 1) % HOGWARTS_INTERIOR_ROOMS.length);
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        setActiveIndex(
          (prev) => (prev - 1 + HOGWARTS_INTERIOR_ROOMS.length) % HOGWARTS_INTERIOR_ROOMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const current = HOGWARTS_INTERIOR_ROOMS[activeIndex] || HOGWARTS_INTERIOR_ROOMS[0];
  const activeStory = customStories?.[`castleStory_${current.id}`] ?? current.defaultStory;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hogwarts Interiors & Stories"
      onClick={onClose}
      className="no-print fixed inset-0 z-[80] flex items-center justify-center bg-[#141424]/85 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl paper-parchment border-2 border-[#8c7450] shadow-2xl rounded-[3px] overflow-hidden"
      >
        <div className="h-2 w-full bg-[#2e3a61]" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Hogwarts interior gallery"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#493e59] hover:bg-[#e5dcc9] rounded-xs transition-colors z-30"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 max-h-[90vh] overflow-y-auto text-[#25202e]">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-dashed border-[#bfa984] pb-2.5 mb-4 pr-8">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#544a6b]">
                Animated Castle Tour · Click Rooms &amp; Stories
              </p>
              <h2 className="font-display font-bold text-2xl text-[#221e38]">
                Hogwarts Interiors · {cleanName}’s Tour
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLumosLit((v) => !v)}
                className={`px-2.5 py-1 border text-[10px] font-mono-tabular uppercase tracking-wider cursor-pointer transition-colors ${
                  lumosLit
                    ? 'bg-[#362b5c] border-[#d6c28e] text-[#ffeba8]'
                    : 'bg-[#ebe1cb] border-[#bfa87e] text-[#3a2f4d]'
                }`}
              >
                {lumosLit ? '✦ Lumos Maxima' : 'Cast Lumos'}
              </button>
              <span className="font-mono-tabular text-[11px] font-semibold text-[#473769]">
                Room {activeIndex + 1} / {HOGWARTS_INTERIOR_ROOMS.length}
              </span>
            </div>
          </div>

          {/* Animated Illustrated Interior Stage with Prev/Next */}
          <div
            className={`relative w-full aspect-[4/3] border-2 border-[#8f7954] bg-[#1e233b] overflow-hidden shadow-lg transition-all duration-500 ${
              lumosLit ? 'brightness-110' : 'brightness-90 saturate-90'
            }`}
          >
            <AnimatedHogwartsInterior roomId={current.id} className="w-full h-full" />
            {lumosLit && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-radial from-[#ffdf85]/18 via-transparent to-transparent"
              />
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#12101d]/85 via-[#12101d]/30 to-transparent" />
            <div className="absolute bottom-3 left-4 right-14 text-[#f8f1e2]">
              <p className="font-mono-tabular text-[9px] uppercase tracking-[0.2em] text-[#dcd0f2]">
                {current.subtitle}
              </p>
              <p className="font-display font-bold text-xl leading-tight">{current.title}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) =>
                    (prev - 1 + HOGWARTS_INTERIOR_ROOMS.length) %
                    HOGWARTS_INTERIOR_ROOMS.length
                )
              }
              aria-label="Previous Hogwarts room"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#f5efe0]/92 hover:bg-white border border-[#8f7954] text-[#241e38] font-bold flex items-center justify-center shadow-md cursor-pointer"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % HOGWARTS_INTERIOR_ROOMS.length)
              }
              aria-label="Next Hogwarts room"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#f5efe0]/92 hover:bg-white border border-[#8f7954] text-[#241e38] font-bold flex items-center justify-center shadow-md cursor-pointer"
            >
              ›
            </button>
          </div>

          {/* Clickable Room Thumbnail Strip */}
          <div className="mt-3 grid grid-cols-4 gap-2">
            {HOGWARTS_INTERIOR_ROOMS.map((room, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group text-left border p-1 transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#362c5c] border-[#d6c28e] text-[#faf3e4] shadow-md -translate-y-0.5'
                      : 'bg-[#f4ecda] border-[#c4b18e] text-[#282038] hover:border-[#534678]'
                  }`}
                >
                  <div className="w-full h-14 overflow-hidden bg-[#1e233b]">
                    <AnimatedHogwartsInterior
                      roomId={room.id}
                      compact
                      className="w-full h-full group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <p className="mt-1 font-mono-tabular text-[8.5px] uppercase tracking-wider truncate px-0.5">
                    {room.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Story Card (Editable in Edit Mode) */}
          <div className="mt-3.5 bg-[#faf4e6] border border-[#c9b795] p-3.5 paper-fibers">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#56496e]">
                Room Chronicle · {current.title}
              </p>
              {isEditMode && (
                <span className="font-mono-tabular text-[8.5px] uppercase tracking-wider text-[#62488f]">
                  Editable Story
                </span>
              )}
            </div>
            {isEditMode && onSaveStory ? (
              <textarea
                value={activeStory}
                onChange={(e) => onSaveStory(current.id, e.target.value)}
                rows={2}
                className="mt-1 w-full bg-[#fffdf7] border border-[#bda882] px-2.5 py-1.5 font-handwriting text-xl leading-snug text-[#272038] focus:outline-none"
              />
            ) : (
              <p className="font-handwriting text-2xl leading-snug text-[#272038] mt-0.5">
                “{activeStory}”
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   5. HOGWARTS CLASS WORK SYLLABUS & CHECKLIST MODAL
============================================================================ */
interface ClassWorkModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

const CLASS_WORK_ITEMS = [
  {
    id: 'cw-potions',
    subject: 'Potions · Dungeon Classroom',
    spell: 'Golden Snitch Muddle & Frothy Butterbeer Elixir',
    homework: 'Brew extra cinnamon-vanilla butterbeer for midnight movie marathons.',
  },
  {
    id: 'cw-charms',
    subject: 'Charms · Professor Flitwick',
    spell: 'Lumos Celebratio & Leviosa Confetti',
    homework: 'Cast glowing silver & gold stars whenever cake candles are lit.',
  },
  {
    id: 'cw-dada',
    subject: 'Defense Against the Dark Arts',
    spell: 'Expecto Patronum',
    homework: 'Practice calling on your happiest inside-joke memory for instant protection.',
  },
  {
    id: 'cw-transfig',
    subject: 'Transfiguration · Professor McGonagall',
    spell: 'Pillowcase-to-Velvet-Robe Charm',
    homework: 'Remember to tuck one mismatched crimson sock aside for Dobby!',
  },
  {
    id: 'cw-astronomy',
    subject: 'Astronomy · Midnight Tower',
    spell: 'December 28 Star Charting',
    homework: 'Trace the brightest Sweet 16 winter constellations over the Black Lake.',
  },
  {
    id: 'cw-herbology',
    subject: 'Herbology · Greenhouse Three',
    spell: 'Golden Gillyweed Preservation',
    homework: 'Sketch shimmering water-blooms safely between pages 4 & 5 of your keepsake.',
  },
];

export const ClassWorkModal: React.FC<ClassWorkModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({
    'cw-potions': true,
  });
  const [expandedId, setExpandedId] = useState<string>('cw-potions');

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const doneCount = CLASS_WORK_ITEMS.filter((c) => doneMap[c.id]).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hogwarts Class Work Ledger"
      onClick={onClose}
      className="no-print fixed inset-0 z-[80] flex items-center justify-center bg-[#141422]/84 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl paper-ruled border border-[#b59f79] shadow-2xl rounded-[3px] overflow-hidden"
      >
        <div className="h-2 w-full bg-[#3f315e]" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close class work"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#493e59] hover:bg-[#e5dcc9] rounded-xs transition-colors z-20"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8 max-h-[86vh] overflow-y-auto text-[#25202e]">
          <div className="flex items-end justify-between border-b border-dashed border-[#bda882] pb-3 mb-4 pr-8">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#594b70]">
                Hogwarts 16th-Year Syllabus · {cleanName}
              </p>
              <h2 className="font-display font-bold text-2xl text-[#241f38] mt-0.5">
                Official Class Work &amp; Spells
              </h2>
            </div>
            <span className="font-mono-tabular text-xs font-semibold text-[#473769]">
              {doneCount} / {CLASS_WORK_ITEMS.length} Signed
            </span>
          </div>

          <div className="space-y-2.5">
            {CLASS_WORK_ITEMS.map((item) => {
              const checked = Boolean(doneMap[item.id]);
              const isOpenRow = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`border transition-colors paper-fibers ${
                    checked
                      ? 'bg-[#eae4f2]/75 border-[#9b89bf]'
                      : 'bg-[#faf4e6] border-[#cfc0a2]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setDoneMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      aria-label={`Mark ${item.subject} completed`}
                      className={`w-6 h-6 shrink-0 border flex items-center justify-center transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#463669] border-[#463669] text-[#f5efe4]'
                          : 'bg-white border-[#a89674] hover:border-[#463669]'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpenRow ? '' : item.id)}
                      className="flex-1 text-left cursor-pointer"
                    >
                      <p className="font-mono-tabular text-[9.5px] uppercase tracking-wider text-[#5a4f6e]">
                        {item.subject}
                      </p>
                      <p
                        className={`font-display font-semibold text-base text-[#241e38] ${
                          checked ? 'line-through opacity-75' : ''
                        }`}
                      >
                        {item.spell}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpenRow ? '' : item.id)}
                      className="font-mono-tabular text-[9px] uppercase tracking-wider text-[#4b3c6b] hover:underline cursor-pointer shrink-0"
                    >
                      {isOpenRow ? 'Hide' : 'Notes'}
                    </button>
                  </div>

                  {isOpenRow && (
                    <div className="px-4 pb-3 pt-1 border-t border-dashed border-[#cfc0a2] text-left">
                      <p className="font-handwriting text-xl leading-snug text-[#2f2642]">
                        {item.homework}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   6. HARRY POTTER GLOWING WAND LUMOS BIRTHDAY SPELL (CRISP SPELL FONT)
============================================================================ */
interface HarrySpellOverlayProps {
  isOpen: boolean;
  recipientName: string;
  isEditMode?: boolean;
  spellWish?: string;
  onUpdateWish?: (wish: string) => void;
  onClose: () => void;
}

export const HarrySpellOverlay: React.FC<HarrySpellOverlayProps> = ({
  isOpen,
  recipientName,
  isEditMode = false,
  spellWish,
  onUpdateWish,
  onClose,
}) => {
  const [castSeed, setCastSeed] = useState(0);
  const [inlineEditing, setInlineEditing] = useState(false);
  const [wandPoint, setWandPoint] = useState<{ x: number; y: number; done: boolean }>({
    x: 100,
    y: 78,
    done: false,
  });
  const [upperRevealPct, setUpperRevealPct] = useState(0);
  const [lowerRevealPct, setLowerRevealPct] = useState(0);

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';
  const displayedWish = spellWish || `Happy 16th Birthday, ${cleanName}!`;
  const canEditWish = isEditMode || inlineEditing;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    let rafId = 0;

    setUpperRevealPct(0);
    setLowerRevealPct(0);
    setWandPoint({ x: 110, y: 78, done: false });

    const TOTAL_MS = 3000;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / TOTAL_MS);

      let pt: { x: number; y: number } = { x: 710, y: 178 };

      if (t <= 0.44) {
        const p1 = t / 0.44;
        setUpperRevealPct(p1 * 100);
        setLowerRevealPct(0);
        pt = {
          x: 110 + 590 * p1,
          y: 78 + Math.sin(p1 * Math.PI * 3) * 14,
        };
      } else if (t <= 0.5) {
        setUpperRevealPct(100);
        setLowerRevealPct(0);
        const bridgeP = (t - 0.44) / 0.06;
        pt = {
          x: 700 - 610 * bridgeP,
          y: 78 + 98 * bridgeP,
        };
      } else {
        setUpperRevealPct(100);
        const p2 = Math.min(1, (t - 0.5) / 0.5);
        setLowerRevealPct(p2 * 100);
        pt = {
          x: 90 + 640 * p2,
          y: 176 + Math.sin(p2 * Math.PI * 3) * 14,
        };
      }

      setWandPoint({ x: pt.x, y: pt.y, done: t >= 1 });

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, castSeed]);

  if (!isOpen) return null;

  const wandLeftPct = (wandPoint.x / 820) * 100;
  const wandTopPct = (wandPoint.y / 250) * 100;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Harry Potter Birthday Spell"
      onClick={onClose}
      className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-[#090d1f]/92 backdrop-blur-sm p-4 overflow-hidden select-none"
    >
      {/* Ambient Sapphire & Gold Spell Sparks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '12%', top: '18%', size: 'w-7 h-7', rot: 'rotate-12' },
          { left: '24%', top: '72%', size: 'w-6 h-6', rot: '-rotate-12' },
          { left: '78%', top: '20%', size: 'w-8 h-8', rot: 'rotate-6' },
          { left: '84%', top: '68%', size: 'w-6 h-6', rot: '-rotate-6' },
          { left: '48%', top: '12%', size: 'w-7 h-7', rot: 'rotate-12' },
          { left: '56%', top: '82%', size: 'w-7 h-7', rot: '-rotate-12' },
          { left: '34%', top: '30%', size: 'w-5 h-5', rot: 'rotate-12' },
          { left: '68%', top: '34%', size: 'w-5 h-5', rot: '-rotate-6' },
        ].map((sp, i) => (
          <img
            key={`${castSeed}-${i}`}
            src="/assets/stickers/holo_star_single.png"
            alt=""
            referrerPolicy="no-referrer"
            style={{ left: sp.left, top: sp.top }}
            className={`absolute ${sp.size} ${sp.rot} object-contain animate-wand-spark opacity-90`}
          />
        ))}
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl flex flex-col items-center text-center px-3 py-6"
      >
        {/* Harry Casting + Moving Wand Sweeping & Illuminating Magical Spell Typography */}
        <div className="relative w-full flex flex-col md:flex-row items-center justify-center gap-3">
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="absolute top-[16%] right-[10%] w-16 h-16 rounded-full bg-radial from-[#b8e2ff] via-[#75b8ff]/55 to-transparent blur-sm animate-wand-spark pointer-events-none z-20"
            />
            <img
              src="/assets/stickers/hp_harry_sticker.png"
              alt="Harry Potter casting a glowing Lumos birthday spell"
              referrerPolicy="no-referrer"
              className="w-36 h-44 sm:w-44 sm:h-52 object-contain sticker-cutout-shadow animate-dobby-joy relative z-10"
            />
          </div>

          <div className="relative w-full max-w-2xl py-6 flex flex-col items-center justify-center gap-2 select-none">
            <div className="relative overflow-hidden w-full text-center">
              <p
                style={{
                  clipPath: `inset(0 ${100 - upperRevealPct}% 0 0)`,
                }}
                className="font-spell text-5xl sm:text-7xl tracking-[0.08em] text-[#e5e9ff] drop-shadow-[0_0_22px_rgba(148,186,255,0.9)] transition-all duration-75"
              >
                HAPPY
              </p>
            </div>
            <div className="relative overflow-hidden w-full text-center">
              <p
                style={{
                  clipPath: `inset(0 ${100 - lowerRevealPct}% 0 0)`,
                }}
                className="font-spell text-5xl sm:text-7xl tracking-[0.06em] text-[#f2e8ff] drop-shadow-[0_0_22px_rgba(196,158,255,0.9)] transition-all duration-75"
              >
                BIRTHDAY
              </p>
            </div>

            {/* Physical Magic Wand Gliding Directly at the Active Tip */}
            {!wandPoint.done && (
              <div
                aria-hidden="true"
                style={{
                  left: `${wandLeftPct}%`,
                  top: `${wandTopPct}%`,
                }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-30"
              >
                <div className="relative">
                  <span className="absolute -left-4 -top-4 w-9 h-9 rounded-full bg-radial from-[#ffffff] via-[#9bd4ff]/85 to-transparent blur-[2px]" />
                  <img
                    src="/assets/stickers/hp_wand_sticker.png"
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-12 h-24 object-contain -rotate-[38deg] origin-top-left drop-shadow-[0_0_14px_rgba(145,205,255,0.95)]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="font-mono-tabular text-xs uppercase tracking-[0.28em] text-[#cce2ff] mt-1">
          “Lumos Celebratio · Sweet Sixteen Wand Enchantment!”
        </p>

        {canEditWish && onUpdateWish ? (
          <input
            type="text"
            value={displayedWish}
            onChange={(e) => onUpdateWish(e.target.value)}
            className="mt-2 w-full max-w-lg bg-[#161c38] border border-[#7288c9] px-3 py-1.5 font-spell text-xl sm:text-2xl text-center text-[#fff2c2] focus:outline-none"
          />
        ) : (
          <p className="animate-spell-sweep font-spell text-2xl sm:text-3xl text-[#fff0bf] mt-2 drop-shadow-[0_0_12px_rgba(255,212,115,0.65)]">
            {displayedWish}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setCastSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#324685] hover:bg-[#415aa8] text-[#f5f7ff] border border-[#96b8ff] text-xs font-semibold cursor-pointer transition-colors shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Cast Spell Again</span>
          </button>
          {onUpdateWish && (
            <button
              type="button"
              onClick={() => setInlineEditing((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#231d47] hover:bg-[#312863] text-[#f0e6ff] border border-[#9d83d9] text-xs font-semibold cursor-pointer transition-colors shadow-lg"
            >
              {canEditWish ? <Check className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
              <span>{canEditWish ? 'Done Editing' : 'Edit Spell Wish'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#f5efe0] hover:bg-white text-[#241f36] text-xs font-semibold cursor-pointer transition-colors shadow-lg"
          >
            Return to Scrapbook
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   7. DUMBLEDORE'S OFFICE — FAWKES THE PHOENIX EMERGES MODAL
============================================================================ */
interface PhoenixModalProps {
  isOpen: boolean;
  recipientName: string;
  isEditMode?: boolean;
  customQuote?: string;
  customWish?: string;
  onSaveTexts?: (patch: { phoenixQuote?: string; phoenixWish?: string }) => void;
  onClose: () => void;
}

function playPhoenixSongChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.06, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.65);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.7);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1400);
  } catch {
    // Ignore autoplay errors
  }
}

interface PhoenixEmber {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
}

interface PhoenixFlightSample {
  x: number;
  y: number;
  angleDeg: number;
  scale: number;
  wingPhase: number;
  perchBlend: number;
  facingLeft: boolean;
}

function samplePhoenixFlight(elapsedMs: number): PhoenixFlightSample {
  const flightDuration = 3400;
  if (elapsedMs < 260) {
    return {
      x: -46,
      y: 72,
      angleDeg: 10,
      scale: 0.45,
      wingPhase: elapsedMs * 0.018,
      perchBlend: 0,
      facingLeft: false,
    };
  }

  const rawT = Math.min(1, (elapsedMs - 260) / flightDuration);

  if (rawT >= 1) {
    const idleSec = (elapsedMs - 260 - flightDuration) / 1000;
    return {
      x: 240,
      y: 170 + Math.sin(idleSec * 2.4) * 1.8,
      angleDeg: Math.sin(idleSec * 1.4) * 2.2,
      scale: 1.0,
      wingPhase: idleSec * 3.1,
      perchBlend: 1,
      facingLeft: false,
    };
  }

  // Smooth S-curve + soaring figure-eight around Dumbledore's Office into perch
  const p = rawT;
  const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

  let x: number;
  let y: number;
  if (p < 0.38) {
    // Sweep in from upper-left window across to lower-right
    const u = p / 0.38;
    const ue = 1 - Math.pow(1 - u, 2.1);
    x = -38 + ue * 412;
    y = 74 + Math.sin(u * Math.PI) * 74 - u * 16;
  } else if (p < 0.72) {
    // Bank upward across the arched starlit window
    const u = (p - 0.38) / 0.34;
    const ue = 0.5 - Math.cos(u * Math.PI) / 2;
    x = 374 - ue * 256;
    y = 132 - Math.sin(u * Math.PI) * 84 - u * 18;
  } else {
    // Graceful descent flare onto the golden brass perch at (240, 170)
    const u = (p - 0.72) / 0.28;
    const ue = 1 - Math.pow(1 - u, 3);
    x = 118 + ue * 122;
    y = 114 - Math.sin(u * Math.PI) * 28 + ue * 56;
  }

  const facingLeft = p >= 0.38 && p < 0.72;
  const wingBoost = p > 0.72 ? (1 - (p - 0.72) / 0.28) * 0.8 + 0.2 : 1;
  const angleDeg = facingLeft
    ? -10 + Math.sin(p * Math.PI * 5) * 6
    : p > 0.76
      ? (1 - (p - 0.76) / 0.24) * 14
      : 12 - Math.sin(p * Math.PI * 4) * 7;

  const perchBlend = p > 0.82 ? (p - 0.82) / 0.18 : 0;

  return {
    x,
    y,
    angleDeg,
    scale: 0.62 + ease * 0.38,
    wingPhase: (elapsedMs / 1000) * (12.5 * wingBoost + 2.4),
    perchBlend,
    facingLeft,
  };
}

export const PhoenixModal: React.FC<PhoenixModalProps> = ({
  isOpen,
  recipientName,
  isEditMode = false,
  customQuote,
  customWish,
  onSaveTexts,
  onClose,
}) => {
  const [burstSeed, setBurstSeed] = useState(0);
  const [flightPhase, setFlightPhase] = useState<'office' | 'soaring' | 'perched'>('office');
  const [frameState, setFrameState] = useState<{
    bird: PhoenixFlightSample;
    embers: PhoenixEmber[];
    clockSec: number;
  }>(() => ({
    bird: samplePhoenixFlight(0),
    embers: [],
    clockSec: 0,
  }));

  const embersRef = useRef<PhoenixEmber[]>([]);
  const emberIdRef = useRef(1);
  const lastSpawnRef = useRef(0);

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';
  const quoteText =
    customQuote ??
    `It is our choices, ${cleanName}, that show what we truly are—and choosing golden afternoons with you is pure magic.`;
  const wishText = customWish ?? 'May your 16th year soar brighter than phoenix song!';

  useEffect(() => {
    if (!isOpen) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    embersRef.current = [];
    lastSpawnRef.current = 0;

    if (prefersReduced) {
      setFlightPhase('perched');
      setFrameState({
        bird: samplePhoenixFlight(5000),
        embers: [],
        clockSec: 4,
      });
      playPhoenixSongChime();
      return;
    }

    setFlightPhase('office');
    let soundPlayed = false;
    let currentPhase: 'office' | 'soaring' | 'perched' = 'office';
    const startMs = performance.now();
    let prevMs = startMs;
    let rafId = 0;

    const tick = (nowMs: number) => {
      const elapsed = nowMs - startMs;
      const dt = Math.min(0.05, (nowMs - prevMs) / 1000);
      prevMs = nowMs;

      const bird = samplePhoenixFlight(elapsed);

      if (elapsed >= 260 && !soundPlayed) {
        soundPlayed = true;
        playPhoenixSongChime();
      }

      const nextPhase: 'office' | 'soaring' | 'perched' =
        elapsed < 260 ? 'office' : elapsed < 3660 ? 'soaring' : 'perched';
      if (nextPhase !== currentPhase) {
        currentPhase = nextPhase;
        setFlightPhase(nextPhase);
      }

      // Spawn golden-crimson ember sparkles from wings and tail
      const spawnInterval = nextPhase === 'soaring' ? 38 : 135;
      if (elapsed >= 260 && nowMs - lastSpawnRef.current >= spawnInterval) {
        lastSpawnRef.current = nowMs;
        const count = nextPhase === 'soaring' ? 2 : 1;
        const colors = ['#ffe594', '#ffab38', '#ff6438', '#ffd266'];
        for (let i = 0; i < count; i += 1) {
          embersRef.current.push({
            id: emberIdRef.current++,
            x: bird.x + (Math.random() - 0.5) * 26,
            y: bird.y + (Math.random() - 0.5) * 18,
            vx: (bird.facingLeft ? 22 : -22) * (0.4 + Math.random()) + (Math.random() - 0.5) * 18,
            vy: -14 - Math.random() * 24,
            r: 1.5 + Math.random() * 2.5,
            alpha: 0.95,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
        if (embersRef.current.length > 42) {
          embersRef.current = embersRef.current.slice(-42);
        }
      }

      embersRef.current = embersRef.current
        .map((em) => ({
          ...em,
          x: em.x + em.vx * dt,
          y: em.y + em.vy * dt,
          alpha: em.alpha - dt * (nextPhase === 'soaring' ? 0.85 : 0.65),
        }))
        .filter((em) => em.alpha > 0.04);

      setFrameState({
        bird,
        embers: embersRef.current,
        clockSec: elapsed / 1000,
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, burstSeed]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { bird, embers, clockSec } = frameState;
  const flap = Math.sin(bird.wingPhase);
  const flapAlt = Math.cos(bird.wingPhase);
  const wingSpread = 1 - bird.perchBlend * 0.62;
  const nearWingLift = flap * 44 * wingSpread;
  const farWingLift = -flap * 34 * wingSpread + 6;
  const tailWaveA = Math.sin(clockSec * 5.2) * 14;
  const tailWaveB = Math.cos(clockSec * 4.4) * 11;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fawkes the Phoenix flying in Dumbledore's Office"
      onClick={onClose}
      className="no-print fixed inset-0 z-[85] flex items-center justify-center bg-[#140e1d]/86 backdrop-blur-sm p-4 overflow-hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl paper-burnt-parchment-hp border-2 border-[#a88246] shadow-[0_24px_56px_rgba(12,6,20,0.72)] rounded-[4px] overflow-hidden"
      >
        <div className="h-2 w-full bg-gradient-to-r from-[#572038] via-[#d49639] to-[#342a63]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Phoenix modal"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#3e2b20] hover:bg-[#e5d5b7] rounded-xs transition-colors z-30 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 text-[#291d16]">
          <div className="flex items-center justify-center gap-3 border-b border-dashed border-[#a6885c] pb-3 mb-4 pr-6">
            <img
              src="/assets/stickers/hp_dumbledores_office.png"
              alt="Dumbledore's Office parchment plaque"
              referrerPolicy="no-referrer"
              className="w-20 h-16 object-contain sticker-cutout-shadow shrink-0 -rotate-2"
            />
            <div className="text-left">
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#6b4829]">
                Dumbledore’s Office · Order of the Phoenix
              </p>
              <h2 className="font-display font-bold text-2xl text-[#2d1c3d] mt-0.5">
                {flightPhase === 'office'
                  ? 'Golden Embers Swirl Inside…'
                  : flightPhase === 'soaring'
                    ? 'Fawkes Soars Across the Study!'
                    : 'Fawkes Perched on the Golden Stand'}
              </h2>
            </div>
          </div>

          {/* Painted Dumbledore's Study + Articulated Flying Phoenix */}
          <div
            onClick={() => setBurstSeed((b) => b + 1)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setBurstSeed((b) => b + 1);
              }
            }}
            title="Click to make Fawkes fly around the study again!"
            className="relative mx-auto w-full h-72 sm:h-80 border-2 border-[#8c6b3a] bg-[#18121f] overflow-hidden shadow-xl cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2c86b] rounded-[2px]"
          >
            <img
              src={fawkesPhoenixImg}
              alt="Dumbledore's Study Painting"
              referrerPolicy="no-referrer"
              draggable={false}
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-85"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140c1f]/90 via-[#2a1830]/25 to-[#120b21]/55"
            />

            {/* Golden Brass Perch Stand */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[49%] bottom-2 -translate-x-1/2 flex flex-col items-center opacity-90"
            >
              <span className="w-20 h-1.5 rounded-full bg-gradient-to-r from-[#8f6420] via-[#ffe28a] to-[#8f6420] shadow-md" />
              <span className="w-1.5 h-16 bg-gradient-to-b from-[#d9a845] to-[#6b4814]" />
              <span className="w-12 h-2 rounded-t-full bg-gradient-to-r from-[#754f16] via-[#d9a845] to-[#754f16]" />
            </div>

            {/* Golden-Crimson Ember Trail */}
            {embers.map((em) => (
              <span
                key={em.id}
                aria-hidden="true"
                style={{
                  left: `${(em.x / 480) * 100}%`,
                  top: `${(em.y / 260) * 100}%`,
                  width: `${em.r * 2.2}px`,
                  height: `${em.r * 2.2}px`,
                  opacity: em.alpha,
                  backgroundColor: em.color,
                  boxShadow: `0 0 8px ${em.color}`,
                }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full z-10"
              />
            ))}

            {flightPhase !== 'office' && (
              <div
                style={{
                  left: `${(bird.x / 480) * 100}%`,
                  top: `${(bird.y / 260) * 100}%`,
                  transform: `translate(-50%, -50%) scaleX(${bird.facingLeft ? -1 : 1}) rotate(${bird.angleDeg}deg) scale(${0.96 + Math.abs(flap) * 0.08 * wingSpread})`,
                }}
                className="pointer-events-none absolute z-20 transition-transform duration-75"
              >
                <span
                  aria-hidden="true"
                  style={{ opacity: 0.35 + Math.abs(flap) * 0.4 }}
                  className="absolute -inset-2 rounded-full bg-radial from-[#ffba42] via-[#ff6230]/40 to-transparent blur-md"
                />
                <img
                  src="/assets/stickers/hp_phoenix_sticker.png"
                  alt="Fawkes the Phoenix"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="relative w-28 h-28 object-contain drop-shadow-[0_0_24px_rgba(255,174,66,0.8)]"
                />
              </div>
            )}

            {/* Compact Badge Status */}
            <div className="pointer-events-none absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[10px] font-mono-tabular uppercase tracking-[0.14em] text-[#ffe8ad]">
              <span className="px-2 py-0.5 bg-[#1b1224]/75 border border-[#a88246]/55">
                {flightPhase === 'office'
                  ? 'Archway Glowing…'
                  : flightPhase === 'soaring'
                    ? '✦ Flying Across the Study'
                    : '✦ Perched · Tap to Fly Again'}
              </span>
            </div>
          </div>

          <div className="mt-4 bg-[#f8eed9]/92 border border-[#b59767] p-4 text-center paper-fibers">
            {isEditMode && onSaveTexts ? (
              <div className="space-y-2">
                <textarea
                  value={quoteText}
                  onChange={(e) => onSaveTexts({ phoenixQuote: e.target.value })}
                  rows={2}
                  className="w-full bg-[#fffdf7] border border-[#b59767] px-2.5 py-1.5 font-display italic text-sm text-[#664526] focus:outline-none"
                />
                <input
                  type="text"
                  value={wishText}
                  onChange={(e) => onSaveTexts({ phoenixWish: e.target.value })}
                  className="w-full bg-[#fffdf7] border border-[#b59767] px-2.5 py-1 font-handwriting text-xl text-center text-[#36244f] focus:outline-none"
                />
              </div>
            ) : (
              <>
                <p className="font-display italic text-sm text-[#664526]">“{quoteText}”</p>
                <p className="font-handwriting text-xl text-[#36244f] mt-1">{wishText}</p>
              </>
            )}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setBurstSeed((b) => b + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#6e2a3e] hover:bg-[#571f30] text-[#fff4de] text-xs font-semibold cursor-pointer transition-colors"
            >
              <Flame className="w-3.5 h-3.5 text-[#ffd075]" />
              <span>Fly Around Study Again</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#2e3554] hover:bg-[#222842] text-[#f5efe2] text-xs font-semibold cursor-pointer transition-colors"
            >
              Return to Office
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   8. HOGWARTS POTIONS BREWING CAULDRON MINI-GAME (DRAG & DROP + RECIPES)
============================================================================ */
interface PotionsBrewModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

type PotionAnimationKind =
  | 'golden_sparkles'
  | 'phoenix_embers'
  | 'starlight_orbs'
  | 'frothy_foam'
  | 'aurora_ribbons'
  | 'botanical_swirl'
  | 'heart_mist';

interface PotionIngredient {
  id: string;
  name: string;
  shortLabel: string;
  element: string;
  note: string;
  color: string;
  glowColor: string;
}

const POTION_INGREDIENTS: PotionIngredient[] = [
  {
    id: 'lavender',
    name: 'Crimson Hibiscus Petals',
    shortLabel: 'Hibiscus',
    element: 'Ember',
    note: 'Warm berry swirls & birthday sparkle',
    color: '#c1272d',
    glowColor: '#f5a8a3',
  },
  {
    id: 'moonstone',
    name: 'Moonstone Powder',
    shortLabel: 'Moonstone',
    element: 'Starlight',
    note: 'Silver shimmer & lucky starlight',
    color: '#7da8f7',
    glowColor: '#c7dcff',
  },
  {
    id: 'snitch',
    name: 'Golden Snitch Dust',
    shortLabel: 'Snitch Dust',
    element: 'Gold',
    note: 'Instant Sweet 16 reflex sparkle',
    color: '#f2c14e',
    glowColor: '#ffe79e',
  },
  {
    id: 'phoenix',
    name: 'Phoenix Tear Drop',
    shortLabel: 'Phoenix Tear',
    element: 'Ember',
    note: 'Warm ruby-amber resilience glow',
    color: '#e86f5e',
    glowColor: '#ffb5a8',
  },
  {
    id: 'chai',
    name: 'Spiced Cardamom',
    shortLabel: 'Cardamom',
    element: 'Hearth',
    note: 'Cozy rainy-day chatter warmth',
    color: '#d98c45',
    glowColor: '#f7c894',
  },
  {
    id: 'butterbeer',
    name: 'Butterbeer Foam',
    shortLabel: 'Butterbeer',
    element: 'Foam',
    note: 'Creamy Three Broomsticks sweetness',
    color: '#f0ce75',
    glowColor: '#fff1bf',
  },
  {
    id: 'mint',
    name: 'Peppermint Sprig',
    shortLabel: 'Peppermint',
    element: 'Breeze',
    note: 'Crisp emerald clarity & fresh mist',
    color: '#57ba95',
    glowColor: '#9ef2d2',
  },
  {
    id: 'blackberry',
    name: 'Blackberry Dew',
    shortLabel: 'Blackberry',
    element: 'Velvet',
    note: 'Deep plum sparkle from dusk gardens',
    color: '#a8518a',
    glowColor: '#e89fd0',
  },
];

interface SignatureRecipeSpec {
  id: string;
  ingredients: string[];
  title: string;
  tagline: string;
  vialTint: string;
  secondaryTint: string;
  animationKind: PotionAnimationKind;
  hint: string;
  effectFor: (name: string) => string;
}

const SIGNATURE_POTION_RECIPES: SignatureRecipeSpec[] = [
  {
    id: 'solaris_triumph',
    ingredients: ['snitch', 'moonstone', 'phoenix'],
    title: 'Solaris Triumph Draught',
    tagline: 'Triple-Core Golden Legend',
    vialTint: '#f2b749',
    secondaryTint: '#e86651',
    animationKind: 'phoenix_embers',
    hint: 'Winged gold, lunar silver, and the ember of a rebirth tear.',
    effectFor: (name) =>
      `Grants ${name} dazzling golden momentum, fearless ambition, and sixteen sunlit victories!`,
  },
  {
    id: 'astral_midnight',
    ingredients: ['lavender', 'moonstone', 'blackberry'],
    title: 'Astral Midnight Velvet',
    tagline: 'Star-Gazer Observatory Brew',
    vialTint: '#6c52b5',
    secondaryTint: '#a7c6ff',
    animationKind: 'starlight_orbs',
    hint: 'Twilight petals crushed with moonstone and dusky garden berries.',
    effectFor: (name) =>
      `Fills ${name}’s late-night playlists with stardust clarity and dreamy purple nebula trails.`,
  },
  {
    id: 'hogsmeade_hearth',
    ingredients: ['chai', 'butterbeer', 'mint'],
    title: 'Hogsmeade Hearth Cordial',
    tagline: 'Cozy Tavern Comfort Potion',
    vialTint: '#d69049',
    secondaryTint: '#f7e4b2',
    animationKind: 'frothy_foam',
    hint: 'Toasted spice, Three Broomsticks froth, and a cool green leaf.',
    effectFor: (name) =>
      `Wraps ${name} and friends in permanent rainy-afternoon warmth and frothy laughter.`,
  },
  {
    id: 'felix_felicis',
    ingredients: ['snitch', 'moonstone'],
    title: 'Felix Felicis · Sweet 16 Luck',
    tagline: 'Liquid Birthday Gold',
    vialTint: '#f2c652',
    secondaryTint: '#fff2b2',
    animationKind: 'golden_sparkles',
    hint: 'Catch a Golden Snitch spark under pale Moonstone light.',
    effectFor: (name) =>
      `Every wish on ${name}’s 16th birthday list turns pure gold before sunset!`,
  },
  {
    id: 'common_room_elixir',
    ingredients: ['lavender', 'butterbeer'],
    title: 'Starlight Common Room Elixir',
    tagline: 'Velvet Fireplace Draught',
    vialTint: '#a687e2',
    secondaryTint: '#f5dc99',
    animationKind: 'aurora_ribbons',
    hint: 'Purple blossoms stirred straight into creamy Butterbeer foam.',
    effectFor: (name) =>
      `Instant cozy fireplace laughter, endless inside jokes, and midnight snack refills for ${name}.`,
  },
  {
    id: 'sunfire_tonic',
    ingredients: ['phoenix', 'chai'],
    title: 'Dumbledore’s Spiced Sunfire Tonic',
    tagline: 'Warm Courage Infusion',
    vialTint: '#e36f52',
    secondaryTint: '#f0a657',
    animationKind: 'phoenix_embers',
    hint: 'One tear from Fawkes warmed with cracked kitchen cardamom.',
    effectFor: (name) =>
      `Unstoppable courage and warm, golden confidence through every chapter of 16 for ${name}!`,
  },
  {
    id: 'silver_mist',
    ingredients: ['mint', 'blackberry'],
    title: 'Silver Mist Quidditch Refresher',
    tagline: 'Frosty Pitch Electrolyte',
    vialTint: '#48b89f',
    secondaryTint: '#b8649e',
    animationKind: 'botanical_swirl',
    hint: 'Sharp garden peppermint chilled with dark plum berry dew.',
    effectFor: (name) =>
      `Sharpens ${name}’s Seeker focus for fourth-quarter comebacks and championship sprints.`,
  },
  {
    id: 'conservatory_mist',
    ingredients: ['lavender', 'mint'],
    title: 'Moonlit Conservatory Mist',
    tagline: 'Herbology Greenhouse Dew',
    vialTint: '#78b8a8',
    secondaryTint: '#bba2ed',
    animationKind: 'botanical_swirl',
    hint: 'Purple slumber herbs paired with crisp emerald leaves.',
    effectFor: (name) =>
      `Turns any stressful week into a calm, sunlit greenhouse stroll for ${name}.`,
  },
  {
    id: 'gryffindor_dawn',
    ingredients: ['phoenix', 'snitch'],
    title: 'Gryffindor Dawn Nectar',
    tagline: 'Scarlet & Gold Spark',
    vialTint: '#de5b4f',
    secondaryTint: '#f5cb5c',
    animationKind: 'golden_sparkles',
    hint: 'Scarlet phoenix flame chasing flying Snitch dust.',
    effectFor: (name) =>
      `Sparks bold birthday confidence and celebratory confetti every time ${name} walks in.`,
  },
  {
    id: 'honeydukes_fizz',
    ingredients: ['blackberry', 'butterbeer'],
    title: 'Velvet Honeydukes Fizz',
    tagline: 'Sugared Berry Cream Soda',
    vialTint: '#b55c93',
    secondaryTint: '#f5dfa2',
    animationKind: 'heart_mist',
    hint: 'Sweet shop blackberry syrup topped with frothy tavern cream.',
    effectFor: (name) =>
      `Bubbles over with sweet-tooth delight and celebration toast cheers for ${name}!`,
  },
];

interface BrewedResult {
  recipeId: string | null;
  title: string;
  tagline: string;
  vialTint: string;
  secondaryTint: string;
  effect: string;
  animationKind: PotionAnimationKind;
  isSignature: boolean;
  ingredientNames: string[];
}

const DISCOVERED_POTIONS_KEY = 'shreshtha-discovered-potions-v1';

function playCauldronSound(kind: 'drop' | 'stir' | 'bottle') {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (kind === 'drop') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (kind === 'stir') {
      [293.66, 369.99, 440].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.06, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.18);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.2);
      });
    } else {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.08, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.38);
      });
    }
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 800);
  } catch {
    // Ignore autoplay blocks
  }
}

function resolvePotionResult(
  selectedIds: string[],
  stirCount: number,
  cleanName: string
): BrewedResult {
  const sortedRecipes = [...SIGNATURE_POTION_RECIPES].sort(
    (a, b) => b.ingredients.length - a.ingredients.length
  );
  const pickedIngredients = selectedIds
    .map((id) => POTION_INGREDIENTS.find((item) => item.id === id))
    .filter((item): item is PotionIngredient => Boolean(item));

  for (const recipe of sortedRecipes) {
    if (recipe.ingredients.every((req) => selectedIds.includes(req))) {
      return {
        recipeId: recipe.id,
        title: recipe.title,
        tagline: recipe.tagline,
        vialTint: recipe.vialTint,
        secondaryTint: recipe.secondaryTint,
        effect: recipe.effectFor(cleanName),
        animationKind: recipe.animationKind,
        isSignature: true,
        ingredientNames: pickedIngredients.map((i) => i.shortLabel),
      };
    }
  }

  const first = pickedIngredients[0] || POTION_INGREDIENTS[0];
  const last = pickedIngredients[pickedIngredients.length - 1] || POTION_INGREDIENTS[1];
  const animPool: PotionAnimationKind[] = [
    'aurora_ribbons',
    'starlight_orbs',
    'botanical_swirl',
    'golden_sparkles',
  ];
  const animPick = animPool[(selectedIds.length + stirCount) % animPool.length];
  return {
    recipeId: null,
    title: `${first.element} & ${last.element} Elixir #16`,
    tagline:
      stirCount >= 3
        ? 'Triple-Swirled Custom Experiment'
        : 'Experimental Apothecary Blend',
    vialTint: first.color,
    secondaryTint: last.glowColor,
    effect: `An original ${pickedIngredients.map((p) => p.shortLabel).join(' + ')} creation brewed exclusively for ${cleanName}’s Sweet 16.`,
    animationKind: animPick,
    isSignature: false,
    ingredientNames: pickedIngredients.map((i) => i.shortLabel),
  };
}

const IngredientVialArt: React.FC<{ ingredient: PotionIngredient; className?: string }> = ({
  ingredient,
  className = 'w-9 h-9',
}) => (
  <div
    aria-hidden="true"
    style={{
      background: `radial-gradient(circle at 35% 30%, ${ingredient.glowColor}, ${ingredient.color} 72%)`,
    }}
    className={`${className} rounded-full border-2 border-[#f4f2fc]/90 shadow-[inset_0_2px_6px_rgba(255,255,255,0.55),0_4px_10px_rgba(16,18,40,0.35)] flex items-center justify-center`}
  >
    <FlaskConical className="w-4 h-4 text-white drop-shadow" />
  </div>
);

const BrewedBottleVisual: React.FC<{ brewed: BrewedResult }> = ({ brewed }) => (
  <div className="relative flex items-center justify-center w-36 h-40 mx-auto">
    <div
      aria-hidden="true"
      style={{
        background: `radial-gradient(circle, ${brewed.vialTint}88 0%, ${brewed.secondaryTint}33 52%, transparent 74%)`,
      }}
      className="pointer-events-none absolute inset-0 rounded-full blur-md animate-pulse"
    />

    {/* Unique Potion Animation Particles */}
    {brewed.animationKind === 'golden_sparkles' && (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={idx}
            style={{
              left: `${18 + idx * 16}%`,
              top: `${16 + ((idx * 23) % 58)}%`,
              animationDelay: `${idx * 0.28}s`,
            }}
            className="absolute text-[#ffe89e] text-sm animate-wand-spark"
          >
            ✦
          </span>
        ))}
      </div>
    )}

    {brewed.animationKind === 'phoenix_embers' && (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={idx}
            style={{
              left: `${22 + idx * 14}%`,
              bottom: '18%',
              backgroundColor: idx % 2 === 0 ? '#ffb570' : '#ff6b57',
              animationDelay: `${idx * 0.25}s`,
            }}
            className="absolute w-2 h-2 rounded-full animate-cauldron-bubble"
          />
        ))}
      </div>
    )}

    {brewed.animationKind === 'starlight_orbs' && (
      <div aria-hidden="true" className="pointer-events-none absolute inset-1 animate-potion-vortex">
        <span className="absolute top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#c9dcff] shadow-[0_0_8px_#c9dcff]" />
        <span className="absolute bottom-2 left-3 w-2 h-2 rounded-full bg-[#dfbeff] shadow-[0_0_8px_#dfbeff]" />
        <span className="absolute bottom-3 right-3 w-2 h-2 rounded-full bg-[#ffe89c] shadow-[0_0_8px_#ffe89c]" />
      </div>
    )}

    {(brewed.animationKind === 'aurora_ribbons' || brewed.animationKind === 'botanical_swirl') && (
      <div
        aria-hidden="true"
        style={{ borderColor: brewed.secondaryTint }}
        className="pointer-events-none absolute inset-3 rounded-full border-2 border-dashed opacity-70 animate-potion-vortex"
      />
    )}

    {brewed.animationKind === 'heart_mist' && (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[0, 1, 2].map((idx) => (
          <span
            key={idx}
            style={{
              left: `${24 + idx * 24}%`,
              bottom: '28%',
              animationDelay: `${idx * 0.4}s`,
              color: brewed.secondaryTint,
            }}
            className="absolute text-xs animate-cauldron-bubble"
          >
            ♥
          </span>
        ))}
      </div>
    )}

    {brewed.animationKind === 'frothy_foam' && (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            style={{
              left: `${25 + idx * 15}%`,
              bottom: '34%',
              animationDelay: `${idx * 0.3}s`,
            }}
            className="absolute w-3 h-3 rounded-full bg-[#fff3d1]/90 border border-[#d69b49]/40 animate-cauldron-bubble"
          />
        ))}
      </div>
    )}

    <div className="relative z-10 flex flex-col items-center">
      <div
        style={{
          boxShadow: `0 0 28px ${brewed.vialTint}aa`,
        }}
        className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/80 bg-[#1a2042] flex items-center justify-center p-2"
      >
        <img
          src="/assets/stickers/hp_cauldron_sticker.png"
          alt={brewed.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain sticker-cutout-shadow"
        />
      </div>
      <span className="mt-1.5 px-2.5 py-0.5 bg-[#f6f4fb] border border-[#8e9ec7] font-mono-tabular text-[9px] font-bold tracking-wider text-[#1e2d5c] rounded-[2px]">
        N° 16 ELIXIR
      </span>
    </div>
  </div>
);

interface ActiveIngredientDrag {
  ingredient: PotionIngredient;
  clientX: number;
  clientY: number;
  startX: number;
  startY: number;
  moved: boolean;
}

export const PotionsBrewModal: React.FC<PotionsBrewModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [stirCount, setStirCount] = useState(0);
  const [brewed, setBrewed] = useState<BrewedResult | null>(null);
  const [activeDrag, setActiveDrag] = useState<ActiveIngredientDrag | null>(null);
  const [hoverCauldron, setHoverCauldron] = useState(false);
  const [splashBurst, setSplashBurst] = useState<{ key: number; color: string } | null>(null);
  const [showJournal, setShowJournal] = useState(false);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(DISCOVERED_POTIONS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const cauldronDropRef = useRef<HTMLDivElement>(null);
  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  const addIngredientDrop = (ing: PotionIngredient) => {
    if (brewed) return;
    setSelectedIds((prev) => {
      if (prev.includes(ing.id)) return prev;
      if (prev.length >= 3) return [...prev.slice(1), ing.id];
      return [...prev, ing.id];
    });
    setSplashBurst({ key: Date.now(), color: ing.color });
    playCauldronSound('drop');
  };

  useEffect(() => {
    if (!activeDrag) return;
    const handleMove = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - activeDrag.startX, e.clientY - activeDrag.startY);
      const moved = activeDrag.moved || dist > 6;
      setActiveDrag((prev) =>
        prev ? { ...prev, clientX: e.clientX, clientY: e.clientY, moved } : null
      );
      if (cauldronDropRef.current) {
        const r = cauldronDropRef.current.getBoundingClientRect();
        const inside =
          e.clientX >= r.left - 12 &&
          e.clientX <= r.right + 12 &&
          e.clientY >= r.top - 12 &&
          e.clientY <= r.bottom + 12;
        setHoverCauldron(inside);
      }
    };

    const handleUp = (e: PointerEvent) => {
      const ing = activeDrag.ingredient;
      const dist = Math.hypot(e.clientX - activeDrag.startX, e.clientY - activeDrag.startY);
      const wasDrag = activeDrag.moved || dist > 6;
      let droppedOnCauldron = false;
      if (cauldronDropRef.current) {
        const r = cauldronDropRef.current.getBoundingClientRect();
        droppedOnCauldron =
          e.clientX >= r.left - 12 &&
          e.clientX <= r.right + 12 &&
          e.clientY >= r.top - 12 &&
          e.clientY <= r.bottom + 12;
      }

      if (wasDrag && droppedOnCauldron) {
        addIngredientDrop(ing);
      } else if (!wasDrag) {
        // Click toggles ingredient for quick accessibility
        setSelectedIds((prev) => {
          if (prev.includes(ing.id)) {
            return prev.filter((item) => item !== ing.id);
          }
          setSplashBurst({ key: Date.now(), color: ing.color });
          playCauldronSound('drop');
          if (prev.length >= 3) return [...prev.slice(1), ing.id];
          return [...prev, ing.id];
        });
      }
      setActiveDrag(null);
      setHoverCauldron(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [activeDrag, brewed]);

  if (!isOpen) return null;

  const pickedIngredients = selectedIds
    .map((id) => POTION_INGREDIENTS.find((ing) => ing.id === id))
    .filter((ing): ing is PotionIngredient => Boolean(ing));

  const primaryGlow = brewed
    ? brewed.vialTint
    : pickedIngredients[pickedIngredients.length - 1]?.color || '#6ec47e';
  const secondaryGlow = brewed
    ? brewed.secondaryTint
    : pickedIngredients[0]?.glowColor || '#97e3aa';

  const handleBottle = () => {
    if (selectedIds.length < 2) return;
    const result = resolvePotionResult(selectedIds, stirCount, cleanName);
    setBrewed(result);
    playCauldronSound('bottle');
    if (result.recipeId && !discoveredIds.includes(result.recipeId)) {
      const updated = [...discoveredIds, result.recipeId];
      setDiscoveredIds(updated);
      try {
        localStorage.setItem(DISCOVERED_POTIONS_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
    }
  };

  const resetCauldron = () => {
    setSelectedIds([]);
    setStirCount(0);
    setBrewed(null);
    setSplashBurst(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hogwarts Potions Class Brewing Game"
      onClick={onClose}
      className="no-print fixed inset-0 z-[85] flex items-center justify-center bg-[#12101f]/86 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl paper-burnt-parchment-hp border-2 border-[#7b6799] shadow-2xl rounded-[4px] overflow-hidden"
      >
        <div className="h-2 w-full bg-gradient-to-r from-[#2e3a61] via-[#5c4688] to-[#2e3a61]" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Potions Classroom"
          className="absolute top-3.5 right-3.5 p-1.5 text-[#3e2b20] hover:bg-[#e5d5b7] rounded-xs transition-colors z-30"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-6 max-h-[88vh] overflow-y-auto text-[#25202e]">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-dashed border-[#a68e66] pb-2.5 mb-4 pr-8">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#55476e]">
                Dungeon Potions Workbench · Drag &amp; Drop 2–3 Ingredients
              </p>
              <h2 className="font-display font-bold text-2xl text-[#241e38]">
                Brew a Sweet 16 Birthday Potion
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowJournal((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 border text-xs font-semibold cursor-pointer transition-colors ${
                showJournal
                  ? 'bg-[#382b57] border-[#251b3d] text-[#f9f3e4]'
                  : 'bg-[#f8f1e1] border-[#9c845f] text-[#2e2445] hover:bg-[#efe3cb]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                Recipe Log ({discoveredIds.length}/{SIGNATURE_POTION_RECIPES.length})
              </span>
            </button>
          </div>

          {showJournal ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-serif-body text-xs text-[#3b314d]">
                  Experiment by dragging different ingredient combinations into the cauldron to unlock all {SIGNATURE_POTION_RECIPES.length} signature Hogwarts brews.
                </p>
                <button
                  type="button"
                  onClick={() => setShowJournal(false)}
                  className="px-3 py-1 bg-[#463675] hover:bg-[#35275c] text-[#f7f2e8] text-[11px] font-semibold cursor-pointer shrink-0"
                >
                  Back to Cauldron
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[54vh] overflow-y-auto pr-1">
                {SIGNATURE_POTION_RECIPES.map((recipe) => {
                  const found = discoveredIds.includes(recipe.id);
                  return (
                    <div
                      key={recipe.id}
                      className={`p-3 border paper-fibers ${
                        found
                          ? 'bg-[#faf4e6] border-[#786299]'
                          : 'bg-[#ede3ce]/85 border-[#bfa882] opacity-85'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            style={{
                              background: found
                                ? `linear-gradient(135deg, ${recipe.secondaryTint}, ${recipe.vialTint})`
                                : '#9c8f78',
                            }}
                            className="w-3.5 h-3.5 rounded-full border border-black/25 shrink-0"
                          />
                          <span className="font-display font-bold text-sm text-[#241c38] truncate">
                            {found ? recipe.title : 'Undiscovered Formula'}
                          </span>
                        </div>
                        {found && <Check className="w-3.5 h-3.5 text-[#3e7d58] shrink-0" />}
                      </div>
                      <p className="font-serif-body text-[11px] text-[#4e4361] mt-1 leading-snug">
                        {found ? recipe.tagline : `Alchemist Clue: ${recipe.hint}`}
                      </p>
                      {found && (
                        <p className="font-mono-tabular text-[9.5px] text-[#66567e] mt-1">
                          {recipe.ingredients
                            .map(
                              (id) =>
                                POTION_INGREDIENTS.find((p) => p.id === id)?.shortLabel || id
                            )
                            .join(' + ')}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              {/* Cauldron Drop Zone */}
              <div
                ref={cauldronDropRef}
                className={`sm:col-span-5 flex flex-col items-center justify-between bg-[#1c1829] border-2 p-4 rounded-[3px] relative overflow-hidden transition-all select-none ${
                  hoverCauldron
                    ? 'border-dashed border-[#f2c652] ring-2 ring-[#f2c652]/40 scale-[1.01]'
                    : 'border-[#5a4c78]'
                }`}
              >
                {/* Blended Magical Glow + Spinning Vortex */}
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle, ${primaryGlow} 0%, ${secondaryGlow} 50%, transparent 72%)`,
                  }}
                  className="pointer-events-none absolute top-14 w-44 h-24 rounded-full opacity-45 blur-md transition-colors duration-500"
                />
                {stirCount > 0 && !brewed && (
                  <div
                    aria-hidden="true"
                    style={{ borderColor: secondaryGlow }}
                    className="pointer-events-none absolute top-14 w-36 h-14 rounded-full border border-dashed opacity-45 animate-potion-vortex"
                  />
                )}

                {/* Splash Ripple on Ingredient Drop */}
                {splashBurst && (
                  <span
                    key={splashBurst.key}
                    aria-hidden="true"
                    style={{ borderColor: splashBurst.color }}
                    className="pointer-events-none absolute top-20 w-24 h-12 rounded-full border-2 animate-potion-splash z-20"
                  />
                )}

                <div className="w-full text-center relative z-10">
                  <p className="font-mono-tabular text-[9.5px] uppercase tracking-widest text-[#e5dcfa]/85">
                    {hoverCauldron
                      ? 'Release to Drop Into Cauldron!'
                      : 'Drop Ingredients Into Cauldron'}
                  </p>
                </div>

                {/* Rising Simmer Bubbles */}
                <div className="relative h-11 w-full flex items-end justify-center gap-3 overflow-visible z-10">
                  {[0, 1, 2, 3, 4].map((b) => (
                    <span
                      key={`${stirCount}-${b}`}
                      style={{
                        backgroundColor: b % 2 === 0 ? primaryGlow : secondaryGlow,
                        animationDelay: `${b * 0.28}s`,
                      }}
                      className="w-2.5 h-2.5 rounded-full opacity-85 animate-cauldron-bubble shadow-sm"
                    />
                  ))}
                </div>

                <img
                  src="/assets/stickers/hp_cauldron_sticker.png"
                  alt="Bubbling potion cauldron"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`relative z-10 w-36 h-36 object-contain sticker-cutout-shadow transition-transform duration-300 ${
                    hoverCauldron
                      ? 'scale-108'
                      : stirCount % 2 === 1
                        ? 'rotate-2 scale-105'
                        : ''
                  }`}
                />

                {/* Active Dropped Chips */}
                <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 min-h-[28px] mt-1">
                  {pickedIngredients.length === 0 ? (
                    <span className="font-mono-tabular text-[10px] text-[#afa3c7]">
                      Cauldron empty (0/3 drops)
                    </span>
                  ) : (
                    pickedIngredients.map((ing) => (
                      <span
                        key={ing.id}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#2d2642] border border-[#67578c] text-[#f5efe4] text-[10px] font-mono-tabular"
                      >
                        <span
                          style={{ backgroundColor: ing.color }}
                          className="w-2 h-2 rounded-full"
                        />
                        <span>{ing.shortLabel}</span>
                        {!brewed && (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedIds((prev) => prev.filter((item) => item !== ing.id))
                            }
                            aria-label={`Remove ${ing.name}`}
                            className="text-[#c8bede] hover:text-white cursor-pointer ml-0.5"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))
                  )}
                </div>

                <div className="relative z-10 mt-3 flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    type="button"
                    disabled={selectedIds.length === 0 || Boolean(brewed)}
                    onClick={() => {
                      setStirCount((c) => c + 1);
                      playCauldronSound('stir');
                    }}
                    className="px-2.5 py-1.5 bg-[#463675] hover:bg-[#57448f] disabled:opacity-45 text-[#f7f2e8] text-[11px] font-semibold cursor-pointer"
                  >
                    Stir ↻ {stirCount > 0 ? `(${stirCount})` : ''}
                  </button>
                  <button
                    type="button"
                    disabled={selectedIds.length === 0 || Boolean(brewed)}
                    onClick={resetCauldron}
                    className="px-2.5 py-1.5 bg-[#312947] hover:bg-[#3e3459] disabled:opacity-45 text-[#dfd6f2] text-[11px] cursor-pointer"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    disabled={selectedIds.length < 2 || Boolean(brewed)}
                    onClick={handleBottle}
                    className="px-3 py-1.5 bg-[#d9aa43] hover:bg-[#c99932] disabled:opacity-45 text-[#1f192b] text-[11px] font-bold cursor-pointer"
                  >
                    Bottle Potion
                  </button>
                </div>
              </div>

              {/* Ingredient Apothecary Shelf or Animated Bottled Reveal */}
              <div className="sm:col-span-7 flex flex-col justify-between">
                {brewed ? (
                  <div className="bg-[#faf4e6] border-2 border-[#7b6799] p-4 sm:p-5 space-y-2.5 paper-fibers text-center">
                    <div className="flex items-center justify-center gap-2">
                      <FlaskConical className="w-4 h-4 text-[#5b458a]" />
                      <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#4b3b6b]">
                        {brewed.isSignature ? `Signature Recipe · ${brewed.tagline}` : brewed.tagline}
                      </p>
                    </div>

                    <BrewedBottleVisual brewed={brewed} />

                    <h3 className="font-display font-bold text-2xl text-[#221c38]">
                      {brewed.title}
                    </h3>
                    <p className="font-mono-tabular text-[10px] text-[#5e5173]">
                      Infused with: {brewed.ingredientNames.join(' · ')}
                    </p>
                    <p className="font-handwriting text-2xl leading-snug text-[#342a4d] max-w-md mx-auto">
                      “{brewed.effect}”
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={resetCauldron}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#433566] hover:bg-[#322650] text-[#f5efe4] text-xs font-semibold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Brew Another Potion
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#4d3f66]">
                      Drag an ingredient vial into the cauldron (or click to toggle):
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {POTION_INGREDIENTS.map((ing) => {
                        const active = selectedIds.includes(ing.id);
                        const isDraggingThis = activeDrag?.ingredient.id === ing.id && activeDrag.moved;
                        return (
                          <div
                            key={ing.id}
                            role="button"
                            tabIndex={0}
                            onPointerDown={(e) => {
                              e.preventDefault();
                              setActiveDrag({
                                ingredient: ing,
                                clientX: e.clientX,
                                clientY: e.clientY,
                                startX: e.clientX,
                                startY: e.clientY,
                                moved: false,
                              });
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                addIngredientDrop(ing);
                              }
                            }}
                            style={{ touchAction: 'none' }}
                            className={`flex items-center gap-2.5 p-2 border text-left transition-all cursor-grab active:cursor-grabbing select-none paper-fibers ${
                              isDraggingThis
                                ? 'opacity-40 border-dashed border-[#5b458a]'
                                : active
                                  ? 'bg-[#e8def7] border-[#5b458a] shadow-md -translate-y-0.5'
                                  : 'bg-[#faf4e6] border-[#cfc0a2] hover:border-[#786599]'
                            }`}
                          >
                            <IngredientVialArt ingredient={ing} className="w-9 h-9 shrink-0" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-display font-bold text-sm text-[#241d38] truncate">
                                  {ing.name}
                                </span>
                                {active && <Check className="w-3.5 h-3.5 text-[#5b458a] shrink-0" />}
                              </div>
                              <p className="font-serif-body text-[11px] text-[#554c66] leading-snug line-clamp-2">
                                {ing.note}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Drag Ghost */}
      {activeDrag && activeDrag.moved && (
        <div
          aria-hidden="true"
          style={{ left: activeDrag.clientX, top: activeDrag.clientY }}
          className="fixed -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[130] flex flex-col items-center"
        >
          <IngredientVialArt
            ingredient={activeDrag.ingredient}
            className="w-14 h-14 drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)] scale-110"
          />
          <span className="px-2 py-0.5 bg-[#221a38]/90 text-[#f9f1de] font-mono-tabular text-[9px] uppercase tracking-wider rounded-xs shadow-md">
            {activeDrag.ingredient.shortLabel}
          </span>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   9. PLAYABLE <15s CATCH THE GOLDEN SNITCH MINI-GAME
============================================================================ */
interface QuidditchGameModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

interface SnitchSparkleParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
}

const SNITCH_SPARKLE_COLORS = ['#ffe373', '#fff4b8', '#d7c2ff', '#a7c8ff', '#ffcfdf'];
const MAX_FLIGHT_MS = 12800; // + 1.5s celebration/farewell stays strictly < 15s total

function playSnitchSparkleAudio(step: 1 | 2 | 3 | 'farewell', muted: boolean) {
  if (muted) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes =
      step === 1
        ? [659.25, 880]
        : step === 2
          ? [783.99, 1046.5]
          : step === 3
            ? [587.33, 783.99, 987.77, 1318.51]
            : [659.25, 523.25];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.075);
      gain.gain.setValueAtTime(0.085, now + idx * 0.075);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.075 + 0.34);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.075);
      osc.stop(now + idx * 0.075 + 0.36);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 750);
  } catch {
    // Ignore audio context autoplay limits
  }
}

export const QuidditchGameModal: React.FC<QuidditchGameModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [phase, setPhase] = useState<'playing' | 'celebrating' | 'farewell'>('playing');
  const [catches, setCatches] = useState(0);
  const [muted, setMuted] = useState(false);
  const [snitchState, setSnitchState] = useState({ x: 50, y: 48, tilt: -6, facing: 1 });
  const [sparkles, setSparkles] = useState<SnitchSparkleParticle[]>([]);
  const [timeProgress, setTimeProgress] = useState(1);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const flightRef = useRef({
    x: 50,
    y: 48,
    vx: 0.42,
    vy: -0.34,
    nextTurnAt: 0,
    wobblePhase: 0,
    facing: 1,
    catches: 0,
    lastCatchTs: 0,
    startTs: 0,
  });

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  // Reset freshly every time the modal opens
  useEffect(() => {
    if (!isOpen) return;
    const angle = Math.random() * Math.PI * 2;
    const spd = 0.48;
    flightRef.current = {
      x: 50,
      y: 48,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd,
      nextTurnAt: performance.now() + 550,
      wobblePhase: Math.random() * Math.PI * 2,
      facing: Math.cos(angle) >= 0 ? 1 : -1,
      catches: 0,
      lastCatchTs: 0,
      startTs: performance.now(),
    };
    setPhase('playing');
    setCatches(0);
    setSparkles([]);
    setTimeProgress(1);
    setSnitchState({ x: 50, y: 48, tilt: -4, facing: 1 });
  }, [isOpen]);

  // Escape key closes cleanly
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen]);

  // Playful, unpredictable Snitch flight loop + <15s safety window
  useEffect(() => {
    if (!isOpen || phase !== 'playing') return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const f = flightRef.current;
      const elapsed = now - f.startTs;
      const remainingRatio = Math.max(0, 1 - elapsed / MAX_FLIGHT_MS);
      setTimeProgress(remainingRatio);

      if (elapsed >= MAX_FLIGHT_MS) {
        setPhase('farewell');
        playSnitchSparkleAudio('farewell', muted);
        return;
      }

      const dt = Math.min(2.2, (now - lastTs) / 16.67);
      lastTs = now;

      // Periodic playful unpredictable turns & speed variation
      if (now >= f.nextTurnAt) {
        f.nextTurnAt = now + 420 + Math.random() * 520;
        const speedBoost = 1 + f.catches * 0.14;
        const baseAngle = Math.atan2(f.vy, f.vx);
        const turnDelta = (Math.random() - 0.5) * Math.PI * 1.45;
        const nextAngle = baseAngle + turnDelta;
        const nextSpeed = (0.42 + Math.random() * 0.34) * speedBoost;
        f.vx = Math.cos(nextAngle) * nextSpeed;
        f.vy = Math.sin(nextAngle) * nextSpeed;
      }

      f.wobblePhase += 0.11 * dt;
      const flutterX = Math.cos(f.wobblePhase * 1.3) * 0.16;
      const flutterY = Math.sin(f.wobblePhase * 1.9) * 0.22;

      f.x += (f.vx + flutterX) * dt;
      f.y += (f.vy + flutterY) * dt;

      if (f.x < 12 || f.x > 88) {
        f.vx *= -1;
        f.x = Math.max(12, Math.min(88, f.x));
      }
      if (f.y < 18 || f.y > 82) {
        f.vy *= -1;
        f.y = Math.max(18, Math.min(82, f.y));
      }

      if (Math.abs(f.vx) > 0.06) {
        f.facing = f.vx >= 0 ? 1 : -1;
      }
      const tilt = Math.max(-18, Math.min(18, f.vy * 22));

      setSnitchState({ x: f.x, y: f.y, tilt, facing: f.facing });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, phase, muted]);

  // Automatically return to main scrapbook page after short celebratory / wrap-up animation
  useEffect(() => {
    if (!isOpen) return;
    if (phase === 'celebrating') {
      const timer = window.setTimeout(() => {
        onCloseRef.current();
      }, 1700);
      return () => window.clearTimeout(timer);
    }
    if (phase === 'farewell') {
      const timer = window.setTimeout(() => {
        onCloseRef.current();
      }, 1250);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, phase]);

  if (!isOpen) return null;

  const spawnSparklesAt = (originX: number, originY: number, count: number) => {
    const batchBase = Date.now() + Math.floor(Math.random() * 10000);
    const created: SnitchSparkleParticle[] = Array.from({ length: count }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.4;
      const radius = 6 + Math.random() * 10;
      return {
        id: batchBase + idx,
        x: originX + Math.cos(angle) * radius * 0.35,
        y: originY + Math.sin(angle) * radius * 0.35,
        dx: Math.cos(angle) * radius,
        dy: Math.sin(angle) * radius,
        color: SNITCH_SPARKLE_COLORS[idx % SNITCH_SPARKLE_COLORS.length],
        size: 10 + (idx % 3) * 4,
      };
    });

    setSparkles((prev) => [...prev.slice(-18), ...created]);
    window.setTimeout(() => {
      const ids = new Set(created.map((p) => p.id));
      setSparkles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 680);
  };

  const handleCatchSnitch = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (phase !== 'playing') return;

    const now = performance.now();
    const f = flightRef.current;
    if (now - f.lastCatchTs < 140) return;
    f.lastCatchTs = now;

    const nextCatches = Math.min(3, f.catches + 1) as 1 | 2 | 3;
    f.catches = nextCatches;
    setCatches(nextCatches);

    spawnSparklesAt(f.x, f.y, nextCatches === 3 ? 16 : 9);
    playSnitchSparkleAudio(nextCatches, muted);

    if (nextCatches >= 3) {
      setPhase('celebrating');
      return;
    }

    // Playful dash away to a new random angle after a catch
    const dashAngle = Math.random() * Math.PI * 2;
    const dashSpeed = 0.72 + nextCatches * 0.14;
    f.vx = Math.cos(dashAngle) * dashSpeed;
    f.vy = Math.sin(dashAngle) * dashSpeed;
    f.nextTurnAt = now + 380;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Catch the Golden Snitch"
      onClick={onClose}
      className="no-print fixed inset-0 z-[85] flex items-center justify-center bg-[#121629]/84 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl paper-parchment border-2 border-[#8c7450] shadow-2xl rounded-[4px] overflow-hidden"
      >
        <div className="h-2 w-full bg-gradient-to-r from-[#3f316b] via-[#e4b852] to-[#3f316b]" />

        <div className="p-4 sm:p-5 text-[#25202e]">
          {/* Simple Unobtrusive Header */}
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#bfa984] pb-2.5 mb-3">
            <div>
              <h2 className="font-display font-bold text-2xl text-[#221e38] leading-tight">
                Catch the Golden Snitch
              </h2>
              <p className="font-handwriting text-lg text-[#564878] leading-none mt-0.5">
                {phase === 'playing'
                  ? 'Tap the flying Snitch 3 times!'
                  : phase === 'celebrating'
                    ? `Gotcha! Happy 16th, ${cleanName}!`
                    : 'Returning to your scrapbook...'}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* 3 Adorable Catch Pips */}
              <div
                aria-label={`${catches} of 3 catches`}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-[#f5ecd7] border border-[#c4af87] rounded-xs"
              >
                {[1, 2, 3].map((pip) => {
                  const caught = catches >= pip;
                  return (
                    <span
                      key={pip}
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full border transition-all duration-200 ${
                        caught
                          ? 'bg-[#e8b948] border-[#996b17] text-[#291a04] scale-110 shadow-[0_0_8px_rgba(242,193,78,0.8)]'
                          : 'bg-[#ebe2cd] border-[#c4b18e] text-[#9b8c72]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </span>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                className="p-1.5 bg-[#f0e6cf] hover:bg-[#e5d7b8] border border-[#b59f79] text-[#2b223d] cursor-pointer rounded-xs"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Catch the Snitch"
                className="p-1.5 text-[#493e59] hover:bg-[#e5dcc9] rounded-xs transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Dreamy Enchanted Twilight Pitch */}
          <div className="relative w-full h-80 sm:h-92 bg-[#141a3d] border-2 border-[#7b6745] overflow-hidden select-none shadow-inner rounded-xs">
            <img
              src={quidditchPitchImg}
              alt="Enchanted Hogwarts Quidditch Stadium at Twilight"
              referrerPolicy="no-referrer"
              draggable={false}
              className="pointer-events-none absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#101638]/40 via-[#1d2252]/20 to-[#0e1530]/75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-[18%] flex items-end gap-6 opacity-55"
            >
              {[18, 28, 18].map((h, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="w-7 h-7 rounded-full border-2 border-[#f2d079] shadow-[0_0_8px_rgba(242,208,121,0.5)]" />
                  <span style={{ height: `${h}px` }} className="w-1 bg-[#f2d079]" />
                </div>
              ))}
            </div>

            {/* Flying Golden Snitch */}
            {phase === 'playing' && (
              <button
                type="button"
                onClick={handleCatchSnitch}
                style={{
                  left: `${snitchState.x}%`,
                  top: `${snitchState.y}%`,
                  transform: `translate(-50%, -50%) scaleX(${snitchState.facing}) rotate(${snitchState.tilt}deg)`,
                }}
                aria-label="Catch the Golden Snitch"
                className="absolute w-20 h-16 flex items-center justify-center cursor-pointer focus:outline-none z-20 active:scale-90 transition-transform duration-75"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-1 rounded-full bg-[#ffe27a]/35 blur-md animate-pulse"
                />
                <img
                  src="/assets/stickers/hogwarts_owl_snitch.png"
                  alt="Golden Snitch"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="relative w-18 h-14 object-contain animate-snitch-flutter drop-shadow-[0_0_16px_rgba(255,222,108,0.9)] select-none"
                />
              </button>
            )}

            {/* Magical Sparkle Bursts on Catch */}
            {sparkles.map((sp) => (
              <span
                key={sp.id}
                aria-hidden="true"
                style={{
                  left: `${sp.x + sp.dx}%`,
                  top: `${sp.y + sp.dy}%`,
                  color: sp.color,
                  fontSize: `${sp.size}px`,
                }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 animate-score-pop z-30 drop-shadow-[0_0_8px_rgba(255,230,130,0.9)]"
              >
                ✦
              </span>
            ))}

            {/* Celebratory Animation After 3rd Catch */}
            {phase === 'celebrating' && (
              <div className="absolute inset-0 bg-[#171c3d]/72 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-6 z-40 animate-card-unfold-3d">
                <div className="relative flex items-center justify-center mb-2">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-5 rounded-full bg-[#ffe073]/30 blur-lg animate-pulse"
                  />
                  <img
                    src="/assets/stickers/hogwarts_owl_snitch.png"
                    alt="Caught Golden Snitch"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="relative w-24 h-20 object-contain animate-snitch-flutter drop-shadow-[0_0_20px_rgba(255,226,120,0.95)]"
                  />
                </div>
                <p className="font-spell text-2xl sm:text-3xl font-bold text-[#ffe68e] drop-shadow-[0_2px_10px_rgba(255,220,100,0.65)]">
                  Snitch Caught! ✨
                </p>
                <p className="font-handwriting text-2xl text-[#ebe5ff] mt-1">
                  Magical Sweet 16 reflex, {cleanName}!
                </p>
              </div>
            )}

            {/* Quick Wrap-Up if 13s Window Finishes */}
            {phase === 'farewell' && (
              <div className="absolute inset-0 bg-[#171c3d]/75 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-6 z-40">
                <img
                  src="/assets/stickers/hogwarts_owl_snitch.png"
                  alt="Golden Snitch flying away"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-20 h-16 object-contain opacity-90 animate-snitch-flutter mb-2"
                />
                <p className="font-handwriting text-2xl text-[#f7eedc]">
                  The Golden Snitch zipped back to Hogwarts! ✨
                </p>
              </div>
            )}

            {/* Gentle Unobtrusive Flight Timer Bar */}
            {phase === 'playing' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-[#0f1328]/70 z-30"
              >
                <div
                  style={{ width: `${Math.round(timeProgress * 100)}%` }}
                  className="h-full bg-gradient-to-r from-[#b8a1f5] via-[#ffe078] to-[#b8a1f5] transition-[width] duration-75"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
