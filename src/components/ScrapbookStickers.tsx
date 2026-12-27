import React from 'react';
import { StickerKind } from '../types/scrapbook';

export type EphemeraCategory =
  | 'Puffy & Vinyl'
  | 'Postage Stamps'
  | 'Court Clippings'
  | 'Bistro & Chaat'
  | 'Paper & Tape';

export interface StickerMeta {
  kind: StickerKind;
  label: string;
  category: EphemeraCategory;
}

export const PUFFY_STICKER_SRC: Partial<Record<StickerKind, string>> = {
  puffy_heart: '/assets/stickers/puffy_heart.png',
  puffy_butterfly: '/assets/stickers/puffy_butterfly.png',
  puffy_bow: '/assets/stickers/puffy_bow.png',
  puffy_star: '/assets/stickers/puffy_star.png',
  puffy_moon: '/assets/stickers/puffy_moon.png',
  puffy_cake: '/assets/stickers/puffy_cake.png',
  craft_cake: '/assets/stickers/heart_cake_16.png',
  craft_sparkle: '/assets/stickers/holo_stars_pair.png',
  craft_holo_stars: '/assets/stickers/holo_star_single.png',
  puffy_ribbon_blue: '/assets/stickers/ribbon_blue.png',
  puffy_ribbon_purple: '/assets/stickers/ribbon_purple.png',
  craft_drink_blue: '/assets/stickers/drink_blueberry.png',
  doodle_party_hat: '/assets/stickers/party_hat.png',
  doodle_halftone_star: '/assets/stickers/marbled_star.png',
  craft_marbled_star: '/assets/stickers/marbled_star.png',
  craft_lipstick_kiss: '/assets/stickers/lipstick_kiss.png',
  bb_ball: '/assets/stickers/hoops_ball.png',
  bb_hoop: '/assets/stickers/hoop_net_cutout.png',
  bb_lebron: '/assets/stickers/curry_sticker.png',
  bb_af1: '/assets/stickers/nike_af1_low.png',
  bb_jordan: '/assets/stickers/nike_jordan_high.png',
  bb_swish: '/assets/stickers/bb_swish.png',
  bb_mvp: '/assets/stickers/bb_mvp.png',
  bb_slamdunk: '/assets/stickers/bb_slam_dunk.png',
  bb_net_banner: '/assets/stickers/bb_nothin_but_net.png',
  hp_snitch: '/assets/stickers/hogwarts_owl_snitch.png',
  hp_owl_letter: '/assets/stickers/hp_hedwig_sticker.png',
  hp_harry: '/assets/stickers/hp_harry_sticker.png',
  hp_dobby: '/assets/stickers/hp_dobby_sticker.png',
  hp_padlock: '/assets/stickers/hp_padlock.png',
  hp_key: '/assets/stickers/hp_skeleton_key.png',
  hp_platform: '/assets/stickers/hp_platform_badge.png',
  hp_crest: '/assets/stickers/hp_crest_sticker.png',
  hp_flame: '/assets/stickers/hp_flame_sticker.png',
  hp_sorting_hat: '/assets/stickers/hp_sorting_hat_sticker.png',
  hp_envelope: '/assets/stickers/hp_envelope_sticker.png',
  hp_cauldron: '/assets/stickers/hp_cauldron_sticker.png',
  hp_wand: '/assets/stickers/hp_wand_sticker.png',
  hp_title: '/assets/stickers/hp_title_sticker.png',
  hp_phoenix: '/assets/stickers/hp_phoenix_sticker.png',
  hp_map: '/assets/stickers/hp_map_sticker.png',
  hp_office: '/assets/stickers/hp_dumbledores_office.png',
  it_gelato: '/assets/stickers/italian_gelato_pasta.png',
  in_chai: '/assets/stickers/indian_kulhad_chai.png',
  food_cheesecake: '/assets/stickers/food_cheesecake.png',
  food_pasta: '/assets/stickers/food_pasta.png',
  food_pizza: '/assets/stickers/food_pizza.png',
  food_tiramisu: '/assets/stickers/food_tiramisu.png',
  food_gelato: '/assets/stickers/food_gelato.png',
  food_focaccia: '/assets/stickers/food_focaccia.png',
  food_bruschetta: '/assets/stickers/food_bruschetta.png',
  food_ravioli: '/assets/stickers/food_ravioli.png',
  food_arancini: '/assets/stickers/food_arancini.png',
  food_pani_puri: '/assets/stickers/food_pani_puri.png',
  food_dahi_chaat: '/assets/stickers/food_dahi_chaat.png',
  food_samosa: '/assets/stickers/food_samosa.png',
  food_naan_dal: '/assets/stickers/food_naan_dal.png',
  food_chai: '/assets/stickers/food_chai.png',
  food_mango_lassi: '/assets/stickers/food_mango_lassi.png',
  food_butter_chicken: '/assets/stickers/food_butter_chicken.png',
  food_aloo_tikki: '/assets/stickers/food_aloo_tikki.png',
  food_gulab_jamun: '/assets/stickers/food_gulab_jamun.png',
};

export const STICKER_CATALOG: StickerMeta[] = [
  // Realistic Puffy & Die-Cut Vinyl Stickers (Kraft, Red Gingham & Varsity Theme)
  { kind: 'puffy_heart', label: 'Puffy Glitter Heart', category: 'Puffy & Vinyl' },
  { kind: 'puffy_butterfly', label: 'Iridescent Butterfly', category: 'Puffy & Vinyl' },
  { kind: 'puffy_bow', label: 'Ribbon Bow', category: 'Puffy & Vinyl' },
  { kind: 'puffy_star', label: 'Puffy Pastel Star', category: 'Puffy & Vinyl' },
  { kind: 'puffy_moon', label: 'Moon & Star Cloud', category: 'Puffy & Vinyl' },
  { kind: 'puffy_cake', label: 'Birthday Cupcake', category: 'Puffy & Vinyl' },
  { kind: 'craft_cake', label: 'Heart Cake 16', category: 'Puffy & Vinyl' },
  { kind: 'craft_sparkle', label: 'Holo Glitter Stars', category: 'Puffy & Vinyl' },
  { kind: 'puffy_ribbon_blue', label: 'Cobalt Ribbon', category: 'Puffy & Vinyl' },
  { kind: 'puffy_ribbon_purple', label: 'Berry Ribbon', category: 'Puffy & Vinyl' },
  { kind: 'craft_drink_blue', label: 'Blueberry Drink', category: 'Puffy & Vinyl' },
  { kind: 'doodle_party_hat', label: 'Striped Party Hat', category: 'Puffy & Vinyl' },

  // Vintage Postage Stamps & Hogwarts Cutouts
  { kind: 'hp_platform', label: 'Platform 9¾ Sign', category: 'Postage Stamps' },
  { kind: 'hp_owl_letter', label: 'Hedwig Owl Sticker', category: 'Postage Stamps' },
  { kind: 'hp_crest', label: 'Hogwarts Crest Shield', category: 'Postage Stamps' },
  { kind: 'hp_harry', label: 'Harry Potter Sticker', category: 'Postage Stamps' },
  { kind: 'hp_dobby', label: 'Dobby House-Elf', category: 'Postage Stamps' },
  { kind: 'hp_sorting_hat', label: 'Sorting Hat Sticker', category: 'Postage Stamps' },
  { kind: 'hp_envelope', label: 'Wax-Sealed Envelope', category: 'Postage Stamps' },
  { kind: 'hp_cauldron', label: 'Bubbling Cauldron', category: 'Postage Stamps' },
  { kind: 'hp_wand', label: 'Sparking Magic Wand', category: 'Postage Stamps' },
  { kind: 'hp_flame', label: 'Phoenix Ember Flame', category: 'Postage Stamps' },
  { kind: 'hp_snitch', label: 'Golden Snitch', category: 'Postage Stamps' },
  { kind: 'hp_title', label: 'Harry Potter Wordmark', category: 'Postage Stamps' },
  { kind: 'hp_phoenix', label: 'Order of the Phoenix', category: 'Postage Stamps' },
  { kind: 'hp_map', label: 'Marauder’s Map', category: 'Postage Stamps' },
  { kind: 'hp_office', label: "Dumbledore's Office", category: 'Postage Stamps' },
  { kind: 'hp_key', label: 'Bronze Skeleton Key', category: 'Postage Stamps' },
  { kind: 'it_wine', label: 'Roma Airmail', category: 'Postage Stamps' },
  { kind: 'in_diya', label: 'New Delhi Post', category: 'Postage Stamps' },
  { kind: 'craft_heart', label: 'Dec 28 Postmark', category: 'Postage Stamps' },

  // Basketball Clippings, Sneakers & Stickers
  { kind: 'bb_lebron', label: 'Steph Curry #30 Bobble', category: 'Court Clippings' },
  { kind: 'bb_af1', label: 'Nike Air Force 1', category: 'Court Clippings' },
  { kind: 'bb_jordan', label: 'Nike High-Tops', category: 'Court Clippings' },
  { kind: 'bb_hoop', label: 'Basketball Hoop & Net', category: 'Court Clippings' },
  { kind: 'bb_swish', label: 'SWISH Decal', category: 'Court Clippings' },
  { kind: 'bb_mvp', label: 'M.V.P. Patch', category: 'Court Clippings' },
  { kind: 'bb_slamdunk', label: 'Slam Dunk Emblem', category: 'Court Clippings' },
  { kind: 'bb_net_banner', label: "Nothin' But Net", category: 'Court Clippings' },
  { kind: 'bb_ball', label: 'Blue Hoops Sticker', category: 'Court Clippings' },
  { kind: 'bb_scoreboard', label: 'Box Score Clipping', category: 'Court Clippings' },
  { kind: 'bb_whistle', label: 'Arena Pass #30', category: 'Court Clippings' },

  // Italian & North Indian / Chaat Die-Cut Food Stickers (Click for Recipes!)
  { kind: 'food_cheesecake', label: 'Berry Cheesecake', category: 'Bistro & Chaat' },
  { kind: 'food_pasta', label: 'Truffle Spaghetti', category: 'Bistro & Chaat' },
  { kind: 'food_pizza', label: 'Crispy Pizza Slice', category: 'Bistro & Chaat' },
  { kind: 'food_tiramisu', label: 'Mascarpone Tiramisu', category: 'Bistro & Chaat' },
  { kind: 'food_gelato', label: 'Gelato Waffle Cone', category: 'Bistro & Chaat' },
  { kind: 'food_focaccia', label: 'Garlic Focaccia', category: 'Bistro & Chaat' },
  { kind: 'food_bruschetta', label: 'Burrata Bruschetta', category: 'Bistro & Chaat' },
  { kind: 'food_ravioli', label: 'Basil Pesto Ravioli', category: 'Bistro & Chaat' },
  { kind: 'food_arancini', label: 'Crispy Arancini', category: 'Bistro & Chaat' },
  { kind: 'food_pani_puri', label: 'Pani Puri Platter', category: 'Bistro & Chaat' },
  { kind: 'food_dahi_chaat', label: 'Dahi Papdi Chaat', category: 'Bistro & Chaat' },
  { kind: 'food_samosa', label: 'Crispy Samosas', category: 'Bistro & Chaat' },
  { kind: 'food_naan_dal', label: 'Dal Makhani & Naan', category: 'Bistro & Chaat' },
  { kind: 'food_butter_chicken', label: 'Butter Chicken & Rice', category: 'Bistro & Chaat' },
  { kind: 'food_aloo_tikki', label: 'Aloo Tikki Chaat', category: 'Bistro & Chaat' },
  { kind: 'food_gulab_jamun', label: 'Warm Gulab Jamun', category: 'Bistro & Chaat' },
  { kind: 'food_chai', label: 'Kulhad Masala Chai', category: 'Bistro & Chaat' },
  { kind: 'food_mango_lassi', label: 'Saffron Mango Lassi', category: 'Bistro & Chaat' },
  { kind: 'it_receipt', label: 'Trattoria Check', category: 'Bistro & Chaat' },
  { kind: 'in_panipuri', label: 'Chaat Bazaar Token', category: 'Bistro & Chaat' },

  // Torn Book Pages, Tape & Craft Cutouts
  { kind: 'craft_marbled_star', label: 'Marbled Paper Star', category: 'Paper & Tape' },
  { kind: 'craft_lipstick_kiss', label: 'Stamped Kiss Cutout', category: 'Paper & Tape' },
  { kind: 'hp_quill', label: 'Vintage Book Tear', category: 'Paper & Tape' },
  { kind: 'craft_tape_stripe', label: 'Masking Tape Strip', category: 'Paper & Tape' },
  { kind: 'craft_tape_gingham', label: 'Blue & Purple Tape', category: 'Paper & Tape' },
  { kind: 'craft_button', label: 'Library Date Slip', category: 'Paper & Tape' },
];

const VintageStamp: React.FC<{
  title: string;
  sub: string;
  denom: string;
  bgClass: string;
  inkClass: string;
  className?: string;
}> = ({ title, sub, denom, bgClass, inkClass, className = '' }) => (
  <div
    className={`relative p-1 bg-[#f5efe0] border border-dashed border-[#b6a68c] shadow-[0_3px_7px_rgba(24,20,16,0.28)] paper-fibers select-none ${className}`}
  >
    <div
      className={`w-full h-full px-1.5 py-1 flex flex-col justify-between border ${bgClass} ${inkClass}`}
    >
      <div className="flex items-center justify-between text-[6.5px] font-mono-tabular uppercase tracking-wider opacity-85">
        <span>{sub}</span>
        <span>{denom}</span>
      </div>
      <div className="my-0.5 border-y border-current/25 py-0.5 text-center">
        <span className="font-display italic font-semibold text-[10px] leading-none block">
          {title}
        </span>
      </div>
      <span className="text-[6px] font-mono-tabular uppercase tracking-widest text-center opacity-75">
        Postage
      </span>
    </div>
  </div>
);

const TornPaperSlip: React.FC<{
  eyebrow: string;
  headline: string;
  footer?: string;
  bgClass?: string;
  className?: string;
}> = ({
  eyebrow,
  headline,
  footer,
  bgClass = 'bg-[#ebe4d4] text-[#2a2630] border-[#c7baa2]',
  className = '',
}) => (
  <div
    className={`relative px-2 py-1.5 border torn-paper-edge shadow-[0_3px_8px_rgba(24,20,16,0.24)] paper-fibers select-none ${bgClass} ${className}`}
  >
    <p className="font-mono-tabular text-[6.5px] uppercase tracking-widest opacity-70 truncate">
      {eyebrow}
    </p>
    <p className="font-display font-semibold text-[11px] leading-tight mt-0.5 truncate">
      {headline}
    </p>
    {footer && (
      <p className="font-handwriting text-[11px] leading-none mt-0.5 opacity-80 truncate">
        {footer}
      </p>
    )}
  </div>
);

export const StickerGraphic: React.FC<{
  kind: StickerKind;
  className?: string;
}> = ({ kind, className = 'w-16 h-16' }) => {
  const photoStickerSrc = PUFFY_STICKER_SRC[kind];
  if (photoStickerSrc) {
    return (
      <img
        src={photoStickerSrc}
        alt={kind.replace(/_/g, ' ')}
        referrerPolicy="no-referrer"
        draggable={false}
        className={`${className} object-contain sticker-cutout-shadow select-none pointer-events-none`}
      />
    );
  }

  switch (kind) {
    /* ---- Removed Pressed Botanicals ---- */
    case 'craft_fern':
    case 'it_olive':
    case 'in_marigold':
      return null;

    /* ---- Vintage Postage Stamps ---- */
    case 'hp_owl_letter':
    case 'hp_hat':
    case 'hp_butterbeer':
    case 'hp_potion':
      return (
        <VintageStamp
          title="Owl Post"
          sub="Hogsmeade"
          denom="9¾d"
          bgClass="bg-[#f5e7dc] border-[#965848]"
          inkClass="text-[#3b221a]"
          className={className}
        />
      );
    case 'hp_broom':
    case 'hp_scarf':
      return (
        <VintageStamp
          title="No. 9¾"
          sub="Express"
          denom="12d"
          bgClass="bg-[#e3ebf5] border-[#2e5285]"
          inkClass="text-[#143059]"
          className={className}
        />
      );
    case 'hp_stars':
    case 'hp_lightning':
      return (
        <VintageStamp
          title="Nocturne"
          sub="Star Post"
          denom="★"
          bgClass="bg-[#23201e] border-[#c4a678]"
          inkClass="text-[#f7f0e0]"
          className={className}
        />
      );
    case 'it_wine':
    case 'it_lemon':
      return (
        <VintageStamp
          title="Roma"
          sub="Trattoria"
          denom="50L"
          bgClass="bg-[#f7e7e4] border-[#b8463e]"
          inkClass="text-[#691c18]"
          className={className}
        />
      );
    case 'in_diya':
    case 'in_chili':
    case 'in_lassi':
    case 'in_spice_star':
      return (
        <VintageStamp
          title="Dilli"
          sub="Bazaar"
          denom="25p"
          bgClass="bg-[#f5ecd0] border-[#b38939]"
          inkClass="text-[#4a3210]"
          className={className}
        />
      );
    case 'craft_heart':
    case 'doodle_hearts_trio':
      return (
        <VintageStamp
          title="Dec 28"
          sub="Birthday"
          denom="★1"
          bgClass="bg-[#ede8fb] border-[#5b4294]"
          inkClass="text-[#2c1f54]"
          className={className}
        />
      );

    /* ---- Basketball Newspaper Clippings & Tickets ---- */
    case 'bb_scoreboard':
    case 'bb_trophy':
    case 'bb_foam_finger':
      return (
        <TornPaperSlip
          eyebrow="Sports Page"
          headline="OT VICTORY"
          footer="Final: 88 - 86"
          bgClass="bg-[#efe6d2] text-[#2b2017] border-[#b89f7c]"
          className={className}
        />
      );
    case 'bb_sneaker':
      return (
        <TornPaperSlip
          eyebrow="Arena Pass"
          headline="COURTSIDE 30"
          footer="Sec 104 · Row A"
          bgClass="bg-[#e3ebf8] text-[#142c5c] border-[#5c7fba]"
          className={className}
        />
      );
    case 'bb_hoop':
    case 'bb_whistle':
      return (
        <TornPaperSlip
          eyebrow="Coach Playbook"
          headline="3-PT PLAY"
          footer="Swish · Q4"
          bgClass="bg-[#ece6f7] text-[#2d1e54] border-[#8b73ba]"
          className={className}
        />
      );

    /* ---- Italian & Chaat Printed Memorabilia ---- */
    case 'it_receipt':
    case 'it_pasta':
    case 'it_tiramisu':
      return (
        <TornPaperSlip
          eyebrow="Via del Corso"
          headline="Buon Appetito"
          footer="Pasta & Gelato"
          bgClass="bg-[#f4eee0] text-[#2b2017] border-[#c7b393]"
          className={className}
        />
      );
    case 'it_espresso':
      return (
        <div
          aria-label="Espresso cup ring stain"
          className={`relative flex items-center justify-center ${className}`}
        >
          <div className="w-[74%] h-[74%] rounded-full border-[3.5px] border-[#6b4a2e]/30 blur-[0.3px] shadow-[inset_0_0_6px_rgba(107,74,46,0.18)]" />
          <div className="absolute w-[70%] h-[70%] rounded-full border border-[#593d25]/20 translate-x-0.5 -translate-y-0.5" />
        </div>
      );
    case 'in_panipuri':
    case 'in_samosa':
      return (
        <TornPaperSlip
          eyebrow="Token No. 42"
          headline="PANI PURI"
          footer="Extra Teekha"
          bgClass="bg-[#efe2ca] text-[#3b2616] border-[#bfa27a]"
          className={className}
        />
      );

    /* ---- Book Tears, Library Slips & Real Masking Tape ---- */
    case 'hp_quill':
    case 'hp_footprints':
      return (
        <div
          className={`relative bg-[#eee6d4] border border-[#cabca1] p-1.5 torn-paper-rough shadow-sm paper-fibers select-none overflow-hidden ${className}`}
        >
          <p className="font-serif-body italic text-[7.5px] leading-[1.35] text-[#3b2c1d] opacity-90">
            “Chapter IX: After midnight the owls crossed the warm sky carrying sealed parchment...”
          </p>
        </div>
      );
    case 'craft_tape_stripe':
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div
            className="w-full h-5 bg-[#e5d8bc]/85 border-y border-[#baa884]/50 tape-crinkle -rotate-3"
            style={{
              clipPath: 'polygon(2% 4%, 97% 0%, 100% 45%, 98% 96%, 1% 100%, 3% 50%)',
            }}
          />
        </div>
      );
    case 'craft_tape_gingham':
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div
            className="w-full h-5 paper-gingham-blue border-y border-[#3e5294]/45 tape-crinkle rotate-2"
            style={{
              clipPath: 'polygon(1% 2%, 98% 4%, 100% 50%, 97% 98%, 2% 96%, 0% 48%)',
            }}
          />
        </div>
      );
    case 'craft_safetypin':
    case 'craft_camera_doodle':
    case 'craft_button':
    case 'craft_smiley':
    default:
      return (
        <TornPaperSlip
          eyebrow="Date Due"
          headline="DEC 28"
          footer="Archival Return"
          bgClass="bg-[#ebe8f7] text-[#1f244d] border-[#8485ba]"
          className={className}
        />
      );
  }
};
