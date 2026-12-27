import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';

/* ================= 1. ITALIAN RESTAURANT DREAM MEAL BUILDER ================= */
const ANTIPASTI = [
  {
    id: 'burrata',
    label: 'Creamy Burrata & Balsamic Fig',
    note: 'melted into warm sourdough',
    fact: '“Burrata” means “buttered” in Italian—invented in Puglia in the 1920s so cheesemakers could hide rich stracciatella cream inside fresh mozzarella.',
  },
  {
    id: 'focaccia',
    label: 'Rosemary & Sea-Salt Focaccia',
    note: 'dipped in herb olive oil',
    fact: 'Dimpling focaccia dough with fingertips creates tiny wells that trap golden olive oil and flaky sea salt for crisp yet pillowy pockets.',
  },
  {
    id: 'arancini',
    label: 'Crispy Truffle Arancini',
    note: 'molten mozzarella center',
    fact: 'Named “little oranges” (arancini) in Sicily after their golden round shape, risotto saffron rice was originally stuffed to carry on festive outings.',
  },
];

const MAINS = [
  {
    id: 'truffle',
    label: 'Handmade Truffle Tagliatelle',
    tag: 'Chef Signature',
    vibe: 'pasta royalty',
    fact: 'Bologna officially guards a solid-gold tagliatelle gauge—cooked ribbons should measure exactly 8mm wide to hug rich sauces.',
  },
  {
    id: 'vodka',
    label: 'Spicy Rigatoni alla Vodka',
    tag: 'Crowd Favorite',
    vibe: 'rich velvet sauce',
    fact: 'Adding a splash of vodka acts as an emulsifier, binding sweet acidic tomatoes and heavy cream together into a silky glaze.',
  },
  {
    id: 'margherita',
    label: 'Wood-Fired Basil Margherita',
    tag: 'Forno',
    vibe: 'blistered crispy crust',
    fact: 'Authentic Neapolitan pizza bakes at roughly 450°C for just 60–90 seconds, puffing the crust while keeping fresh mozzarella tender.',
  },
  {
    id: 'cacio',
    label: 'Classic Cacio e Pepe',
    tag: 'Roma',
    vibe: 'extra pecorino snowfall',
    fact: 'Roman shepherds invented Cacio e Pepe with only three ingredients—starch from starchy pasta water emulsifies Pecorino without a drop of cream.',
  },
];

const DOLCI = [
  {
    id: 'tiramisu',
    label: 'Mascarpone Espresso Tiramisu',
    note: 'dusted thick with cocoa',
    fact: '“Tiramisù” literally means “pick me up” in Italian, named in Treviso after its espresso and dark-cocoa energy boost.',
  },
  {
    id: 'gelato',
    label: 'Lavender & Pistachio Gelato',
    note: 'double scoop in crisp waffle',
    fact: 'True Italian gelato churns slower than American ice cream with far less air (overrun), making every spoonful richer and silkier.',
  },
  {
    id: 'affogato',
    label: 'Vanilla Bean Affogato',
    note: 'drowned in hot espresso',
    fact: 'In Italian culinary tradition, “affogato” means “drowned”—hot espresso melts the outer edge of cold gelato into a warm cream sauce.',
  },
];

const EXTRAS = [
  { id: 'parm', label: 'Never say "when" on grated parmesan' },
  { id: 'booth', label: 'Candlelit corner booth by the window' },
  { id: 'spoons', label: 'Two spoons (70% officially goes to Shreshtha)' },
  { id: 'limonata', label: 'Sparkling Amalfi Limonata pitcher' },
];

interface ItalianMealBuilderModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

export const ItalianMealBuilderModal: React.FC<ItalianMealBuilderModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [antipasto, setAntipasto] = useState(ANTIPASTI[0].id);
  const [main, setMain] = useState(MAINS[0].id);
  const [dolce, setDolce] = useState(DOLCI[1].id);
  const [selectedExtras, setSelectedExtras] = useState<string[]>(['parm', 'spoons']);
  const [served, setServed] = useState(false);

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
    if (isOpen) setServed(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';
  const pickedAntipasto = ANTIPASTI.find((a) => a.id === antipasto) || ANTIPASTI[0];
  const pickedMain = MAINS.find((m) => m.id === main) || MAINS[0];
  const pickedDolce = DOLCI.find((d) => d.id === dolce) || DOLCI[0];

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const personalizedReaction = (() => {
    const mainBit =
      pickedMain.id === 'truffle'
        ? 'Ordering truffle tagliatelle immediately elevates the whole table—waiter has been briefed not to blink until the parmesan bowl is empty.'
        : pickedMain.id === 'margherita'
          ? 'Wood-fired basil margherita with crispy blistered edges? Zero leftovers guaranteed, and the corner slices are already reserved.'
          : pickedMain.id === 'vodka'
            ? 'Spicy rigatoni alla vodka brings elite dinner energy—extra warm focaccia added automatically for dipping every drop.'
            : 'Classic cacio e pepe with extra cracked pepper proves elite taste without even needing to try.';

    const dolceBit =
      pickedDolce.id === 'tiramisu'
        ? `Finishing with mascarpone tiramisu means “one to share” still legally awards 75% to ${cleanName}.`
        : pickedDolce.id === 'gelato'
          ? `And no matter how full we claim we are, your second stomach opens instantly for ${pickedDolce.label}.`
          : `Ending with an espresso affogato means dinner officially extends by another two hours of catching up.`;

    return `${mainBit} ${dolceBit}`;
  })();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Trattoria Shreshtha Dream Meal Builder"
      onClick={onClose}
      className="no-print fixed inset-0 z-[75] flex items-center justify-center bg-[#141624]/82 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl paper-parchment border border-[#bfb094] shadow-2xl rounded-[2px] overflow-hidden"
      >
        <div className="h-2.5 w-full paper-gingham-blue border-b border-[#98aec9]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Italian kitchen builder"
          className="absolute top-4 right-3.5 p-1.5 text-[#494359] hover:bg-[#e5dcc9] rounded-xs transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 max-h-[85vh] overflow-y-auto text-[#25212d]">
          <div className="border-b border-dashed border-[#bda988] pb-3 mb-4 pr-8">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#48577a]">
              Trattoria {cleanName} · Kitchen Order Pad
            </p>
            <h2 className="font-display font-semibold text-2xl text-[#22273d]">
              Build Your Dream Italian Dinner
            </h2>
          </div>

          {!served ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Selection Columns */}
              <div className="md:col-span-7 space-y-4">
                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#584e68] mb-1.5">
                    1 · Antipasto (To Start)
                  </p>
                  <div className="space-y-1.5">
                    {ANTIPASTI.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setAntipasto(item.id)}
                        className={`w-full text-left px-3 py-2 border text-xs transition-colors cursor-pointer flex items-center justify-between ${
                          antipasto === item.id
                            ? 'bg-[#dfe7f4] border-[#445c85] text-[#1c2640] font-semibold'
                            : 'bg-[#f7f2e5] border-[#cfc1a6] text-[#2f293b] hover:bg-[#ece3cf]'
                        }`}
                      >
                        <span className="font-serif-body">{item.label}</span>
                        {antipasto === item.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#584e68] mb-1.5">
                    2 · Primi &amp; Wood-Fired Forno
                  </p>
                  <div className="space-y-1.5">
                    {MAINS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMain(item.id)}
                        className={`w-full text-left px-3 py-2 border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          main === item.id
                            ? 'bg-[#e8e0f4] border-[#5b4885] text-[#261c42] font-semibold'
                            : 'bg-[#f7f2e5] border-[#cfc1a6] text-[#2f293b] hover:bg-[#ece3cf]'
                        }`}
                      >
                        <span className="font-serif-body">{item.label}</span>
                        <span className="font-mono-tabular text-[9px] uppercase opacity-75 shrink-0">
                          {item.tag}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#584e68] mb-1.5">
                    3 · Dolce &amp; Caffè
                  </p>
                  <div className="space-y-1.5">
                    {DOLCI.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setDolce(item.id)}
                        className={`w-full text-left px-3 py-2 border text-xs transition-colors cursor-pointer flex items-center justify-between ${
                          dolce === item.id
                            ? 'bg-[#dfe7f4] border-[#445c85] text-[#1c2640] font-semibold'
                            : 'bg-[#f7f2e5] border-[#cfc1a6] text-[#2f293b] hover:bg-[#ece3cf]'
                        }`}
                      >
                        <span className="font-serif-body">{item.label}</span>
                        {dolce === item.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#584e68] mb-1.5">
                    4 · Table Rules (Pick Any)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {EXTRAS.map((ex) => {
                      const active = selectedExtras.includes(ex.id);
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => toggleExtra(ex.id)}
                          className={`text-left px-2.5 py-2 border text-[11px] leading-snug transition-colors cursor-pointer flex items-start gap-2 ${
                            active
                              ? 'bg-[#2c3454] border-[#1f2640] text-[#f5efe2]'
                              : 'bg-[#f6f1e4] border-[#cfc1a6] text-[#352f42] hover:bg-[#eae1ce]'
                          }`}
                        >
                          <span className="mt-0.5 font-mono-tabular text-[10px]">
                            {active ? '[✓]' : '[ ]'}
                          </span>
                          <span>{ex.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live Kitchen Order Ticket Preview */}
              <div className="md:col-span-5 flex flex-col justify-between bg-[#f8f3e8] border border-[#c7b89c] p-4 shadow-md paper-fibers torn-paper-edge">
                <div className="space-y-3">
                  <div className="border-b border-dashed border-[#bfb094] pb-2 text-center">
                    <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#63594c]">
                      Guest Check · Table 23
                    </p>
                    <p className="font-display italic font-bold text-lg text-[#242038]">
                      For {cleanName}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs font-serif-body text-[#2d2738]">
                    <div>
                      <span className="block font-mono-tabular text-[8.5px] uppercase text-[#6e6357]">
                        Antipasto
                      </span>
                      <span>{pickedAntipasto.label}</span>
                    </div>
                    <div>
                      <span className="block font-mono-tabular text-[8.5px] uppercase text-[#6e6357]">
                        Main Course
                      </span>
                      <span className="font-semibold">{pickedMain.label}</span>
                    </div>
                    <div>
                      <span className="block font-mono-tabular text-[8.5px] uppercase text-[#6e6357]">
                        Dolce
                      </span>
                      <span>{pickedDolce.label}</span>
                    </div>
                    {selectedExtras.length > 0 && (
                      <div>
                        <span className="block font-mono-tabular text-[8.5px] uppercase text-[#6e6357]">
                          Special Instructions
                        </span>
                        <ul className="list-disc pl-4 text-[11px] space-y-0.5 mt-0.5">
                          {EXTRAS.filter((e) => selectedExtras.includes(e.id)).map((e) => (
                            <li key={e.id}>{e.label}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="bg-[#f2ebdc] border border-[#d6c8ad] p-2.5 mt-2">
                      <span className="block font-mono-tabular text-[8.5px] uppercase tracking-wider text-[#4b5b82] mb-0.5">
                        Little Dish Fact
                      </span>
                      <p className="text-[11px] leading-snug text-[#352f42]">
                        {pickedMain.fact}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed border-[#bfb094] mt-4">
                  <div className="flex items-center justify-between font-mono-tabular text-xs mb-3 text-[#3a334a]">
                    <span>TOTAL BILL</span>
                    <span className="font-bold">ON THE HOUSE</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setServed(true)}
                    className="w-full py-2.5 bg-[#2d3859] hover:bg-[#212a45] text-[#f5efe2] font-medium text-xs uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
                  >
                    Ring Bell &amp; Serve Meal →
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5 py-2">
              <div className="relative bg-[#f8f3e8] border border-[#c7b89c] p-5 shadow-md torn-paper-edge paper-fibers space-y-3">
                <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#bfb094] pb-3">
                  <div>
                    <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#4b5c82]">
                      Kitchen Order Plated &amp; Served
                    </p>
                    <h3 className="font-display italic font-bold text-2xl text-[#232038] mt-0.5">
                      {pickedMain.label} + {pickedDolce.label}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-[10px] font-bold px-2.5 py-1 border-2 border-[#3b4b75] text-[#28375e] -rotate-3 shrink-0">
                    BELLISSIMO!
                  </span>
                </div>

                <p className="font-handwriting text-2xl leading-snug text-[#2d2540]">
                  “{personalizedReaction}”
                </p>

                <div className="bg-[#f2ead9] border border-[#d6c8ad] p-3 space-y-1.5">
                  <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#48577a]">
                    Little Culinary Facts From This Order
                  </p>
                  <p className="font-serif-body text-xs leading-relaxed text-[#352f42]">
                    • {pickedAntipasto.fact}
                  </p>
                  <p className="font-serif-body text-xs leading-relaxed text-[#352f42]">
                    • {pickedDolce.fact}
                  </p>
                </div>

                <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#64594c]">
                  Starter: {pickedAntipasto.label} · {selectedExtras.length} Custom Table Rules Active
                </p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setServed(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#efe7d5] hover:bg-[#e3d9c3] border border-[#bfb094] text-xs font-medium text-[#2c253b] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Build Another Feast
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-[#2d3859] hover:bg-[#212a45] text-[#f5efe2] text-xs font-medium cursor-pointer"
                >
                  Keep This Order
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ================= 2. INDIAN CHAAT STALL CUSTOMIZER ================= */
const CHAAT_BASES = [
  {
    id: 'panipuri',
    label: 'Crispy Pani Puri (6 pcs)',
    sub: 'hollow suji puris + potato mash',
    fact: 'Called golgappa in Delhi, puchka in Kolkata, and pani puri in Mumbai—legend traces its earliest ancestor (phulki) to the ancient kingdom of Magadha.',
  },
  {
    id: 'dahipapdi',
    label: 'Dahi Papdi Chaat',
    sub: 'chilled yogurt + flaky wafers',
    fact: 'Chaat stems from the Hindi verb “chāṭnā” (to lick cleanly)—designed to hit sweet, sour, spicy, salty, and crunchy textures in one spoonful.',
  },
  {
    id: 'samosa',
    label: 'Samosa Ragda Chaat',
    sub: 'crushed golden samosas + spiced peas',
    fact: 'Ragda is slow-cooked white vatana peas seasoned with black salt (kala namak), roasted cumin, and tang that cuts through hot pastry crust.',
  },
  {
    id: 'tikki',
    label: 'Stuffed Aloo Tikki Chaat',
    sub: 'tawa-crisped lentil patties',
    fact: 'Street vendors cook tikkis slowly around the outer rim of a giant iron tawa so every bite keeps an audible crunch under yogurt and chutneys.',
  },
];

const SPICE_LEVELS = [
  { id: 'meetha', label: 'Thoda Meetha', note: 'Sweet & gentle' },
  { id: 'chatpata', label: 'Classic Chatpata', note: 'Perfect tang' },
  { id: 'teekha', label: 'Extra Teekha', note: 'Green chili kick' },
  { id: 'volcanic', label: 'Bhaiya Special Hot', note: 'Happy tears mode' },
];

const CHAAT_TOPPINGS = [
  'Crispy Nylon Sev',
  'Ruby Pomegranate Pearls',
  'Fiery Mint-Coriander Pani',
  'Sweet Tamarind-Dates Chutney',
  'Roasted Cumin Whisked Dahi',
  'Crunchy Masala Boondi',
];

const CHAAT_FINALE = [
  {
    id: 'sukha',
    label: 'Two Extra Dry Sukha Puris (Mandatory)',
    fact: 'Sukha puris balance out chilly spiced water at the end of a round with warm dry masala spice and crisp crunch.',
  },
  {
    id: 'chai',
    label: 'Steaming Kulhad Ginger-Cardamom Chai',
    fact: 'Unbaked clay kulhads naturally infuse boiling masala chai with a gentle earthy aroma (“mitti ki khushboo”) you cannot get in glass.',
  },
  {
    id: 'naan',
    label: 'Butter Garlic Naan & Creamy Dal Makhani',
    fact: 'Invented in 1950s Delhi, real Dal Makhani simmers whole black urad lentils overnight over dying charcoal embers for signature creaminess.',
  },
];

interface ChaatStallCustomizerModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

export const ChaatStallCustomizerModal: React.FC<ChaatStallCustomizerModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [base, setBase] = useState(CHAAT_BASES[0].id);
  const [spice, setSpice] = useState(SPICE_LEVELS[2].id);
  const [toppings, setToppings] = useState<string[]>([
    'Crispy Nylon Sev',
    'Fiery Mint-Coriander Pani',
    'Sweet Tamarind-Dates Chutney',
  ]);
  const [finale, setFinale] = useState(CHAAT_FINALE[0].id);
  const [plated, setPlated] = useState(false);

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
    if (isOpen) setPlated(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';
  const pickedBase = CHAAT_BASES.find((b) => b.id === base) || CHAAT_BASES[0];
  const pickedSpice = SPICE_LEVELS.find((s) => s.id === spice) || SPICE_LEVELS[2];
  const pickedFinale = CHAAT_FINALE.find((f) => f.id === finale) || CHAAT_FINALE[0];

  const toggleTopping = (item: string) => {
    setToppings((prev) =>
      prev.includes(item) ? prev.filter((t) => t !== item) : [...prev, item]
    );
  };

  const bhaiyaReaction = (() => {
    const heatLine =
      pickedSpice.id === 'volcanic'
        ? `Bhaiya squinted respectfully and added an extra scoop of crushed green chili just for ${cleanName}—tissues handed over with pride.`
        : pickedSpice.id === 'teekha'
          ? 'Extra teekha approved! First bite crunch already echoes down the street.'
          : pickedSpice.id === 'chatpata'
            ? 'Perfect sweet-tangy balance: the exact kind where one plate immediately turns into “bhaiya, one more round please.”'
            : 'Sweet tamarind comfort mode activated—pure joy in every crunchy bite!';

    const endingLine =
      pickedFinale.id === 'sukha'
        ? 'Two bonus sukha puris crowned with extra masala handed over at the end, as per strict unwritten chaat law.'
        : pickedFinale.id === 'chai'
          ? 'Followed straight up with a steaming earthen kulhad of ginger cardamom chai for hours of talking.'
          : 'Paired with charred butter garlic naan and rich copper dal makhani—full North Indian feast achieved!';

    return `${heatLine} Loaded with ${toppings.length > 0 ? toppings.join(', ') : 'classic masala'}—${endingLine}`;
  })();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Midnight Chaat Stall Customizer"
      onClick={onClose}
      className="no-print fixed inset-0 z-[75] flex items-center justify-center bg-[#141524]/82 backdrop-blur-xs p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl paper-grid border border-[#bfb094] shadow-2xl rounded-[2px] overflow-hidden"
      >
        <div className="h-2.5 w-full paper-red-polka border-b border-[#b5946e]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close chaat customizer"
          className="absolute top-4 right-3.5 p-1.5 text-[#5a4634] hover:bg-[#e5dcc9] rounded-xs transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-7 max-h-[85vh] overflow-y-auto text-[#2b2017]">
          <div className="border-b border-dashed border-[#bda988] pb-3 mb-4 pr-8">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#8f2e28]">
              Chaat Bazaar Stall · Token #42
            </p>
            <h2 className="font-display font-semibold text-2xl text-[#2b2017]">
              Customize Your Chaat Plate
            </h2>
          </div>

          {!plated ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#584e68] mb-1.5">
                    1 · Choose Your Chaat Base
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {CHAAT_BASES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBase(item.id)}
                        className={`text-left px-3 py-2 border transition-colors cursor-pointer ${
                          base === item.id
                            ? 'bg-[#e6dcf4] border-[#594485] text-[#261c42]'
                            : 'bg-[#f7f2e5] border-[#cfc1a6] text-[#2f293b] hover:bg-[#ece3cf]'
                        }`}
                      >
                        <p className="font-serif-body text-xs font-semibold">{item.label}</p>
                        <p className="font-mono-tabular text-[9px] text-[#64596b] mt-0.5">
                          {item.sub}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#584e68] mb-1.5">
                    2 · Spice Calibration
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {SPICE_LEVELS.map((sp) => (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setSpice(sp.id)}
                        className={`text-center px-2 py-2 border transition-colors cursor-pointer ${
                          spice === sp.id
                            ? 'bg-[#2c3454] border-[#1e2440] text-[#f5efe2]'
                            : 'bg-[#f7f2e5] border-[#cfc1a6] text-[#2f293b] hover:bg-[#ece3cf]'
                        }`}
                      >
                        <p className="font-serif-body text-xs font-semibold leading-tight">
                          {sp.label}
                        </p>
                        <p className="font-mono-tabular text-[8.5px] opacity-80 mt-0.5">
                          {sp.note}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#584e68] mb-1.5">
                    3 · Chutneys &amp; Crunch Toppings
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {CHAAT_TOPPINGS.map((top) => {
                      const active = toppings.includes(top);
                      return (
                        <button
                          key={top}
                          type="button"
                          onClick={() => toggleTopping(top)}
                          className={`text-left px-2.5 py-1.5 border text-[11.5px] transition-colors cursor-pointer flex items-center gap-2 ${
                            active
                              ? 'bg-[#dfe7f4] border-[#445c85] text-[#1c2640] font-medium'
                              : 'bg-[#f7f2e5] border-[#cfc1a6] text-[#332c3d] hover:bg-[#eae1ce]'
                          }`}
                        >
                          <span className="font-mono-tabular text-[10px]">
                            {active ? '[✓]' : '[ ]'}
                          </span>
                          <span>{top}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#584e68] mb-1.5">
                    4 · Finishing Course
                  </p>
                  <div className="space-y-1.5">
                    {CHAAT_FINALE.map((fin) => (
                      <button
                        key={fin.id}
                        type="button"
                        onClick={() => setFinale(fin.id)}
                        className={`w-full text-left px-3 py-2 border text-xs transition-colors cursor-pointer flex items-center justify-between ${
                          finale === fin.id
                            ? 'bg-[#e6dcf4] border-[#594485] text-[#261c42] font-semibold'
                            : 'bg-[#f7f2e5] border-[#cfc1a6] text-[#2f293b] hover:bg-[#ece3cf]'
                        }`}
                      >
                        <span className="font-serif-body">{fin.label}</span>
                        {finale === fin.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Chaat Counter Token */}
              <div className="md:col-span-5 flex flex-col justify-between bg-[#f8f3e8] border border-[#c7b89c] p-4 shadow-md paper-fibers torn-paper-edge">
                <div className="space-y-3">
                  <div className="border-b border-dashed border-[#bfb094] pb-2 text-center">
                    <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#63594c]">
                      Stall Counter Slip · VIP
                    </p>
                    <p className="font-display italic font-bold text-lg text-[#29203d]">
                      {cleanName}’s Chaat Plate
                    </p>
                  </div>

                  <div className="space-y-2 text-xs font-serif-body text-[#2d2738]">
                    <div>
                      <span className="block font-mono-tabular text-[8.5px] uppercase text-[#6e6357]">
                        Base Plate
                      </span>
                      <span className="font-semibold">{pickedBase.label}</span>
                    </div>
                    <div>
                      <span className="block font-mono-tabular text-[8.5px] uppercase text-[#6e6357]">
                        Heat Meter
                      </span>
                      <span>{pickedSpice.label}</span>
                    </div>
                    <div>
                      <span className="block font-mono-tabular text-[8.5px] uppercase text-[#6e6357]">
                        Garnishes ({toppings.length})
                      </span>
                      <p className="text-[11px] leading-snug text-[#463d52]">
                        {toppings.length > 0 ? toppings.join(' · ') : 'Classic Masala Only'}
                      </p>
                    </div>
                    <div>
                      <span className="block font-mono-tabular text-[8.5px] uppercase text-[#6e6357]">
                        Bonus Side
                      </span>
                      <span>{pickedFinale.label}</span>
                    </div>
                    <div className="bg-[#f2ebdc] border border-[#d6c8ad] p-2.5 mt-2">
                      <span className="block font-mono-tabular text-[8.5px] uppercase tracking-wider text-[#554273] mb-0.5">
                        Little Chaat Fact
                      </span>
                      <p className="text-[11px] leading-snug text-[#352f42]">
                        {pickedBase.fact}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed border-[#bfb094] mt-4">
                  <button
                    type="button"
                    onClick={() => setPlated(true)}
                    className="w-full py-2.5 bg-[#4b3870] hover:bg-[#3a2a59] text-[#f5efe2] font-medium text-xs uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
                  >
                    Plate My Chaat →
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5 py-2">
              <div className="relative bg-[#f8f3e8] border border-[#c7b89c] p-5 shadow-md torn-paper-edge paper-fibers space-y-3">
                <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#bfb094] pb-3">
                  <div>
                    <p className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#554273]">
                      Leaf Bowl Handed Over · Fresh Crunch
                    </p>
                    <h3 className="font-display italic font-bold text-2xl text-[#261f38] mt-0.5">
                      {pickedBase.label} ({pickedSpice.label})
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-[10px] font-bold px-2.5 py-1 border-2 border-[#4b3870] text-[#3d2c5e] -rotate-3 shrink-0">
                    CHATPATA!
                  </span>
                </div>

                <p className="font-handwriting text-2xl leading-snug text-[#2d2540]">
                  “{bhaiyaReaction}”
                </p>

                <div className="bg-[#f2ead9] border border-[#d6c8ad] p-3 space-y-1.5">
                  <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#554273]">
                    Little Street Food Facts
                  </p>
                  <p className="font-serif-body text-xs leading-relaxed text-[#352f42]">
                    • {pickedBase.fact}
                  </p>
                  <p className="font-serif-body text-xs leading-relaxed text-[#352f42]">
                    • {pickedFinale.fact}
                  </p>
                </div>

                <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#64594c]">
                  Includes: {pickedFinale.label}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlated(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#efe7d5] hover:bg-[#e3d9c3] border border-[#bfb094] text-xs font-medium text-[#2c253b] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Customize Another Round
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-[#4b3870] hover:bg-[#3a2a59] text-[#f5efe2] text-xs font-medium cursor-pointer"
                >
                  Save Chaat Order
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
