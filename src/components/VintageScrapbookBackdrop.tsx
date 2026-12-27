import React from 'react';
import { AnimatedHogwartsInterior } from './AnimatedHogwartsInterior';

export const VintageScrapbookBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {/* Cool Midnight Indigo & Plum Ambient Desk Lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(162, 168, 232, 0.16) 0%, rgba(44, 38, 86, 0.42) 64%, rgba(12, 13, 30, 0.88) 100%)',
        }}
      />

      {/* Subtle CSS Blueprint Drafting Lines (zero SVG) */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #b6c2f0 1px, transparent 1px), linear-gradient(to bottom, #b6c2f0 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* TOP-LEFT CLUSTER: Slate Blue + Royal Gingham + Midnight Chronicle + Hedwig Postcard */}
      <div className="absolute -top-6 -left-8 w-[350px] sm:w-[460px] h-[350px] -rotate-6">
        {/* Base Indigo-Slate Sheet */}
        <div className="absolute inset-4 bg-[#2e355c] torn-paper-rough scrapbook-deep-shadow opacity-92 paper-fibers" />

        {/* Torn Royal Blue Gingham Scrap */}
        <div className="absolute top-3 left-16 w-60 h-44 paper-gingham-blue torn-paper-edge border border-[#6e85ba]/45 rotate-2 scrapbook-deep-shadow" />

        {/* Overlapping Chronicle Clipping */}
        <div className="absolute top-10 left-10 w-64 h-48 paper-newsprint torn-paper-rough border border-[#8d96b8]/70 p-3.5 rotate-3 scrapbook-deep-shadow">
          <p className="font-display font-bold text-[10px] tracking-[0.2em] uppercase text-[#20274a] border-b border-[#535e87]/55 pb-1">
            The Birthday Chronicle · Vol. I
          </p>
          <p className="font-serif-body italic text-[10px] leading-snug text-[#313654] mt-1.5">
            “Owls spotted circling under midnight-blue skies carrying wax-sealed birthday dispatches tied in violet ribbon…”
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-[7.5px] leading-tight text-[#42496b]/90 font-serif-body">
            <span>Extraordinary celebrations declared across every page from dusk till dawn.</span>
            <span>All Platform 9¾ carriages stocked with warm butterbeer and birthday cake.</span>
          </div>
          <div className="absolute -top-2.5 right-6 w-16 h-5 bg-[#c5cae6]/88 border-y border-[#7f89b5]/50 tape-crinkle rotate-6" />
        </div>

        {/* Torn Cursive Letter Fragment + Metallic Paperclip (pure CSS) */}
        <div className="absolute top-40 left-4 w-56 h-38 paper-script-scrap torn-paper-edge border border-[#969ec2]/70 p-3 -rotate-4 scrapbook-deep-shadow">
          <span
            aria-hidden="true"
            className="absolute -top-3 left-5 w-3.5 h-8 rounded-full border-2 border-[#b4bfe3] shadow-sm"
          />
          <p className="font-handwriting text-sm leading-tight text-[#25274a]/92 pt-1">
            My Dearest Friend,
            <br />
            Keep every inside joke, wish, and late-night memory tucked safely between these pages…
          </p>
        </div>

        {/* Taped Vintage Owl Archival Card */}
        <div className="hidden sm:block absolute top-14 left-58 w-32 bg-[#f4f2fa] p-1.5 pb-4 border border-[#a9b0cf] rotate-7 polaroid-shadow">
          <div className="w-full h-24 overflow-hidden bg-[#1e2340] flex items-center justify-center p-2">
            <img
              src="/assets/stickers/hp_hedwig_sticker.png"
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain sticker-cutout-shadow"
            />
          </div>
          <p className="mt-1 font-handwriting text-xs text-center text-[#24284a]">
            owl post · dec 28
          </p>
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 paper-gingham-blue border-y border-[#6e85ba]/55 tape-crinkle -rotate-3" />
        </div>
      </div>

      {/* TOP-RIGHT CLUSTER: Violet Gingham + Wax-Sealed Airmail Envelope + Postage Stamp */}
      <div className="absolute -top-5 -right-6 w-[340px] sm:w-[440px] h-[340px] rotate-4">
        <div className="absolute top-2 right-4 w-68 h-54 paper-periwinkle-gingham torn-paper-rough opacity-90 -rotate-3 scrapbook-deep-shadow" />

        {/* Slate-Cream Airmail Envelope With Royal Plum Wax Seal */}
        <div className="absolute top-8 right-12 w-68 h-44 bg-[#eceaf5] border border-[#969ec2] p-4 rotate-3 scrapbook-deep-shadow paper-fibers">
          <div
            className="absolute inset-x-0 top-0 h-20 border-b border-[#8890b8]/60 bg-[#dfe3f2]/80"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />
          <div
            className="absolute top-12 left-1/2 -translate-x-1/2 w-10 h-10 bg-[#4b3178] border border-[#8e74ba] text-[#f5f2fc] flex items-center justify-center shadow-md"
            style={{ borderRadius: '48% 52% 50% 50% / 52% 47% 53% 48%' }}
          >
            <span className="font-display italic font-bold text-base">H</span>
          </div>
          <p className="mt-20 font-handwriting text-base text-[#232547]">
            For Shreshtha · Sweet 16 Keepsake
          </p>
          <p className="font-mono-tabular text-[8px] uppercase tracking-[0.2em] text-[#4b5178]">
            By Snowy Owl Express
          </p>
        </div>

        {/* Perforated Vintage Postage Stamp #1 */}
        <div className="hidden sm:flex absolute top-38 right-6 w-20 h-24 bg-[#f4f2fa] border-2 border-dotted border-[#6f78a8] p-1.5 flex-col items-center justify-between -rotate-12 scrapbook-deep-shadow">
          <span className="font-mono-tabular text-[7px] uppercase tracking-widest text-[#3e2e6e]">
            OWL POST
          </span>
          <div className="w-12 h-11 bg-[#1e316e] flex items-center justify-center border border-[#849be0]">
            <span className="font-display font-bold text-lg text-[#f2f0fa]">9¾</span>
          </div>
          <span className="font-mono-tabular text-[6.5px] uppercase tracking-wider text-[#363d63]">
            DEC 28 · 16¢
          </span>
        </div>

        {/* Ink Cancellation Postmark Ring */}
        <div className="hidden md:flex absolute top-28 right-26 w-16 h-16 rounded-full border-2 border-dashed border-[#4e4680]/55 items-center justify-center -rotate-12">
          <span className="font-mono-tabular text-[6.5px] uppercase tracking-widest text-[#3b3466]/80 text-center leading-tight">
            HOGWARTS
            <br />
            28 DEC
          </span>
        </div>
      </div>

      {/* BOTTOM-LEFT CLUSTER: Plum Folio + Royal Ribbon Bookmark + Marbled Star Card + Ruled Note */}
      <div className="absolute -bottom-6 -left-6 w-[350px] sm:w-[460px] h-[310px] rotate-3">
        {/* Royal Plum Ribbon Bookmark Tail */}
        <div
          className="hidden sm:block absolute bottom-20 left-56 w-7 h-36 bg-gradient-to-b from-[#4f3882] to-[#2d1e54] border-x border-[#937ec4]/45 shadow-lg rotate-12"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)' }}
        />

        {/* Deep Indigo Airmail Corner */}
        <div className="absolute bottom-2 left-4 w-72 h-44 bg-[#313a66] torn-paper-rough border border-[#5f6b9e]/65 -rotate-3 scrapbook-deep-shadow paper-fibers" />

        {/* Taped Marbled Star Keepsake Card */}
        <div className="hidden sm:flex flex-col items-center justify-center absolute bottom-12 left-8 w-36 bg-[#f5f3fa] p-2 pb-3 border border-[#b0b5d4] -rotate-6 polaroid-shadow">
          <div className="w-full h-24 overflow-hidden paper-hp-starchart border border-[#6e7ba8] flex items-center justify-center">
            <img
              src="/assets/stickers/marbled_star.png"
              alt=""
              referrerPolicy="no-referrer"
              className="w-16 h-16 object-contain sticker-cutout-shadow"
            />
          </div>
          <p className="mt-1 font-handwriting text-xs text-center text-[#24284a]">
            december 28 · 16
          </p>
          <div className="absolute -top-2.5 left-4 w-14 h-4 paper-stripes-purple border-y border-[#8275b5]/50 tape-crinkle rotate-6" />
        </div>

        {/* Handwritten Torn Ruled Note */}
        <div className="absolute bottom-8 left-32 sm:left-40 w-56 paper-ruled torn-paper-edge border border-[#aab0cf] p-3.5 rotate-2 scrapbook-deep-shadow">
          <p className="font-mono-tabular text-[7.5px] uppercase tracking-[0.18em] text-[#453175]">
            P.S. Birthday Note
          </p>
          <p className="font-handwriting text-sm leading-snug text-[#222645] mt-1">
            Catch the golden snitch, brew a luck potion, and never forget how loved you are!
          </p>
          <div className="absolute -top-2 right-5 w-12 h-4 bg-[#c9cfe8]/90 border-y border-[#808ab8]/45 tape-crinkle -rotate-6" />
        </div>
      </div>

      {/* BOTTOM-RIGHT CLUSTER: Photorealistic Hogwarts Library Polaroid + Sealed Dispatches + Postage Stamp */}
      <div className="absolute -bottom-6 -right-8 w-[350px] sm:w-[460px] h-[320px] -rotate-3">
        <div className="absolute bottom-2 right-4 w-76 h-48 paper-hp-starchart torn-paper-rough border border-[#5f6b9e]/60 rotate-3 scrapbook-deep-shadow" />

        {/* Taped Hogwarts Letters Bundle Photograph */}
        <div className="hidden sm:block absolute bottom-12 right-10 w-38 bg-[#f4f2fa] p-1.5 pb-4 border border-[#a9b0cf] rotate-4 polaroid-shadow">
          <div className="w-full h-24 overflow-hidden bg-[#272b52] flex items-center justify-center p-2">
            <img
              src="/assets/stickers/hp_envelope_sticker.png"
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain sticker-cutout-shadow"
            />
          </div>
          <p className="mt-1 font-handwriting text-xs text-center text-[#24284a]">
            sealed dispatches
          </p>
          <div className="absolute -top-2.5 right-4 w-14 h-4 bg-[#c9cfe8]/90 border-y border-[#7f89b5]/55 tape-crinkle -rotate-6" />
        </div>

        {/* Photorealistic Hogwarts Library Polaroid */}
        <div className="hidden md:block absolute bottom-24 right-44 w-30 bg-[#f2f0fa] p-1.5 pb-3 border border-[#9fa6c9] -rotate-12 polaroid-shadow">
          <div className="w-full h-20 overflow-hidden bg-[#171b36]">
            <AnimatedHogwartsInterior roomId="library" compact className="w-full h-full" />
          </div>
          <p className="mt-0.5 font-handwriting text-[10px] text-center text-[#252847] leading-none">
            restricted section
          </p>
          <div className="absolute -top-2 left-3 w-11 h-3.5 paper-gingham-blue border-y border-[#6e85ba]/50 tape-crinkle rotate-8" />
        </div>

        {/* Perforated Postage Stamp #2 */}
        <div className="hidden sm:flex absolute bottom-8 right-52 w-22 h-16 bg-[#f4f2fa] border-2 border-dotted border-[#6f78a8] p-1.5 flex-col items-center justify-center rotate-6 scrapbook-deep-shadow">
          <span className="font-mono-tabular text-[7px] uppercase tracking-widest text-[#3b4575]">
            AIR MAIL
          </span>
          <span className="font-display italic font-bold text-sm text-[#4a2f80]">
            Sweet 16
          </span>
          <span className="font-mono-tabular text-[6px] uppercase text-[#4b5178]">
            DEC 28 · SPECIAL
          </span>
        </div>
      </div>
    </div>
  );
};
