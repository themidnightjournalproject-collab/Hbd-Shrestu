import React, { useRef, useState } from 'react';
import { Camera, Layers, Plus, StickyNote, Trash2, X } from 'lucide-react';
import {
  PageSide,
  ScrapbookSpread,
  SpreadTheme,
  StickerKind,
} from '../types/scrapbook';
import {
  EphemeraCategory,
  STICKER_CATALOG,
  StickerGraphic,
} from './ScrapbookStickers';

interface CraftDrawerProps {
  isOpen: boolean;
  spreads: ScrapbookSpread[];
  activeIndex: number;
  onClose: () => void;
  onAddSticker: (kind: StickerKind, side: PageSide) => void;
  onScatterStickers: (category: EphemeraCategory) => void;
  onAttachPhotos: (files: FileList | null, side: PageSide) => void;
  onOpenCamera?: (side: PageSide) => void;
  onAddNote: (side: PageSide) => void;
  onSelectSpread: (idx: number) => void;
  onAddSpread: (tabLabel: string, theme: SpreadTheme) => void;
  onDeleteSpread: (id: string) => void;
}

const CATEGORIES: EphemeraCategory[] = [
  'Puffy & Vinyl',
  'Postage Stamps',
  'Court Clippings',
  'Bistro & Chaat',
  'Paper & Tape',
];

export const CraftDrawer: React.FC<CraftDrawerProps> = ({
  isOpen,
  spreads,
  activeIndex,
  onClose,
  onAddSticker,
  onScatterStickers,
  onAttachPhotos,
  onOpenCamera,
  onAddNote,
  onSelectSpread,
  onAddSpread,
  onDeleteSpread,
}) => {
  const [tab, setTab] = useState<'ephemera' | 'photos' | 'pages'>('ephemera');
  const [category, setCategory] = useState<EphemeraCategory>('Puffy & Vinyl');
  const [targetSide, setTargetSide] = useState<PageSide>('left');
  const [newTabLabel, setNewTabLabel] = useState('');
  const [newTheme, setNewTheme] = useState<SpreadTheme>('custom');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const filteredItems = STICKER_CATALOG.filter((s) => s.category === category);

  return (
    <aside
      aria-label="Scrapbook ephemera and photo drawer"
      className="no-print fixed bottom-16 left-4 sm:left-6 z-50 w-[336px] sm:w-[388px] bg-[#f4eee0] border border-[#bdb09a] rounded-sm shadow-2xl overflow-hidden paper-fibers"
    >
      {/* Top Archival Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#eae2cf] border-b border-[#d0c3ab]">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab('ephemera')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-xs transition-colors whitespace-nowrap ${
              tab === 'ephemera'
                ? 'bg-[#2b2017] text-[#f5efe4]'
                : 'text-[#5a4634] hover:bg-black/5'
            }`}
          >
            Ephemera
          </button>
          <button
            type="button"
            onClick={() => setTab('photos')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-xs transition-colors whitespace-nowrap ${
              tab === 'photos'
                ? 'bg-[#2b2017] text-[#f5efe4]'
                : 'text-[#5a4634] hover:bg-black/5'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            Photos &amp; Notes
          </button>
          <button
            type="button"
            onClick={() => setTab('pages')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-xs transition-colors whitespace-nowrap ${
              tab === 'pages'
                ? 'bg-[#2b2017] text-[#f5efe4]'
                : 'text-[#5a4634] hover:bg-black/5'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Pages
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close drawer"
          className="p-1.5 text-[#6b533e] hover:text-[#2b2017] rounded-xs"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Left / Right Page Target Switch */}
      {tab !== 'pages' && (
        <div className="px-4 py-2 bg-[#f1ead9] border-b border-[#d9ceb9] flex items-center justify-between text-xs">
          <span className="text-[#5e564a] font-serif-body italic">Paste onto:</span>
          <div className="inline-flex bg-[#e2d8c4] p-0.5 rounded-xs">
            <button
              type="button"
              onClick={() => setTargetSide('left')}
              className={`px-2.5 py-1 rounded-xs font-medium transition-colors ${
                targetSide === 'left'
                  ? 'bg-[#fbf7ef] text-[#231f28] shadow-xs'
                  : 'text-[#5a5348]'
              }`}
            >
              Left Page
            </button>
            <button
              type="button"
              onClick={() => setTargetSide('right')}
              className={`px-2.5 py-1 rounded-xs font-medium transition-colors ${
                targetSide === 'right'
                  ? 'bg-[#fbf7ef] text-[#231f28] shadow-xs'
                  : 'text-[#5a5348]'
              }`}
            >
              Right Page
            </button>
          </div>
        </div>
      )}

      {/* Body */}
      <div className="p-4 max-h-[360px] overflow-y-auto">
        {tab === 'ephemera' && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2 py-1 text-[11px] font-medium rounded-xs border transition-colors ${
                    category === cat
                      ? 'bg-[#8f2e28] text-[#f5f0e6] border-[#8f2e28]'
                      : 'bg-[#faf6ec] border-[#cbc0aa] text-[#453424] hover:bg-[#ece4d4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onScatterStickers(category)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#f2e7d2] hover:bg-[#e8d9be] border border-[#b5946e] text-[#2b2017] rounded-xs transition-colors"
            >
              Layer {category} Across Spread
            </button>

            <div className="grid grid-cols-3 gap-2">
              {filteredItems.map((st) => (
                <button
                  key={st.kind}
                  type="button"
                  onClick={() => onAddSticker(st.kind, targetSide)}
                  className="flex flex-col items-center gap-1.5 p-2 rounded-xs bg-[#fbf7ee] border border-[#d6cab2] hover:border-[#8f2e28] hover:bg-white transition-colors"
                >
                  <div className="ephemera-shadow">
                    <StickerGraphic kind={st.kind} className="w-12 h-12" />
                  </div>
                  <span className="text-[10px] text-[#3a2d21] font-medium leading-tight text-center">
                    {st.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === 'photos' && (
          <div className="space-y-3">
            {onOpenCamera && (
              <button
                type="button"
                onClick={() => onOpenCamera(targetSide)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium bg-[#4f367a] text-[#f5f0ff] rounded-xs hover:bg-[#614594] transition-colors cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                Take Instant Polaroid
              </button>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium bg-[#2b2017] text-[#f5efe4] rounded-xs hover:bg-[#3d2e21] transition-colors cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              Attach Photo(s) or Video(s)
            </button>
            <button
              type="button"
              onClick={() => onAddNote(targetSide)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium bg-[#fbf7ee] border border-[#c9bda4] text-[#2b2017] rounded-xs hover:bg-[#ede5d3] transition-colors cursor-pointer"
            >
              <StickyNote className="w-4 h-4 text-[#5b4294]" />
              Add Handwritten Note Slip
            </button>
            <p className="text-[11px] font-serif-body italic text-[#5e5548] leading-relaxed">
              You can also drag photo or video clipping files (MP4, WebM, MOV) straight onto any open page or click an existing frame to swap it. Photos automatically Smart Fit!
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={(e) => {
                onAttachPhotos(e.target.files, targetSide);
                e.target.value = '';
              }}
              className="hidden"
            />
          </div>
        )}

        {tab === 'pages' && (
          <div className="space-y-4">
            <ul className="divide-y divide-[#dfd5c2] border border-[#cfc3ab] rounded-xs bg-[#fbf7ee]">
              {spreads.map((sp, idx) => (
                <li
                  key={sp.id}
                  className="flex items-center justify-between px-3 py-2 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => onSelectSpread(idx)}
                    className={`text-left flex-1 truncate ${
                      idx === activeIndex
                        ? 'font-semibold text-[#8f2e28]'
                        : 'text-[#2b2017] hover:text-[#8f2e28]'
                    }`}
                  >
                    {idx + 1}. {sp.tabLabel}
                  </button>
                  {spreads.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteSpread(sp.id)}
                      title="Delete spread"
                      className="p-1 text-[#6e6b8f] hover:text-[#5b4294]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>

            <div className="space-y-2 pt-2 border-t border-[#d4c8b2]">
              <input
                type="text"
                value={newTabLabel}
                onChange={(e) => setNewTabLabel(e.target.value)}
                placeholder="New tab label (e.g. Road Trip)"
                className="w-full bg-[#fbf7ee] border border-[#ccc0a8] rounded-xs px-3 py-2 text-xs focus:outline-none focus:border-[#7c5d3e]"
              />
              <select
                value={newTheme}
                onChange={(e) => setNewTheme(e.target.value as SpreadTheme)}
                className="w-full bg-[#fbf7ee] border border-[#ccc0a8] rounded-xs px-3 py-2 text-xs focus:outline-none focus:border-[#7c5d3e]"
              >
                <option value="custom">Paper: Aged Graph Ledger</option>
                <option value="denim">Paper: Denim Jean Pocket</option>
                <option value="hogwarts">Paper: Parchment &amp; Ink</option>
                <option value="basketball">Paper: Courtside Ledger</option>
                <option value="italian">Paper: Trattoria Cream</option>
                <option value="indian">Paper: Bazaar Rag Paper</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  onAddSpread(newTabLabel.trim() || 'Memories', newTheme);
                  setNewTabLabel('');
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#2b2017] text-[#f5efe4] rounded-xs hover:bg-[#3d2e21]"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Page Spread
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
