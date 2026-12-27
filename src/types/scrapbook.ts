export type SpreadTheme =
  | 'cover'
  | 'hogwarts'
  | 'basketball'
  | 'italian'
  | 'indian'
  | 'finale'
  | 'denim'
  | 'custom';

export type PageSide = 'left' | 'right';

export type TapeStyle = 'gold' | 'burgundy' | 'sage' | 'saffron' | 'kraft';

export type NoteVariant = 'cream' | 'kraft' | 'sage' | 'blush';

export type StickerKind =
  | 'hp_snitch'
  | 'hp_hat'
  | 'hp_butterbeer'
  | 'hp_lightning'
  | 'hp_owl_letter'
  | 'hp_stars'
  | 'hp_footprints'
  | 'hp_potion'
  | 'hp_scarf'
  | 'hp_broom'
  | 'hp_quill'
  | 'bb_ball'
  | 'bb_hoop'
  | 'bb_sneaker'
  | 'bb_trophy'
  | 'bb_whistle'
  | 'bb_foam_finger'
  | 'bb_scoreboard'
  | 'it_pasta'
  | 'it_espresso'
  | 'it_tiramisu'
  | 'it_wine'
  | 'it_olive'
  | 'it_gelato'
  | 'it_lemon'
  | 'it_receipt'
  | 'in_panipuri'
  | 'in_chai'
  | 'in_chili'
  | 'in_marigold'
  | 'in_samosa'
  | 'in_lassi'
  | 'in_diya'
  | 'in_spice_star'
  | 'craft_cake'
  | 'craft_heart'
  | 'craft_sparkle'
  | 'craft_fern'
  | 'craft_smiley'
  | 'craft_button'
  | 'craft_safetypin'
  | 'craft_tape_stripe'
  | 'craft_tape_gingham'
  | 'craft_camera_doodle'
  | 'doodle_halftone_star'
  | 'doodle_hearts_trio'
  | 'doodle_xoxo'
  | 'doodle_squiggle'
  | 'doodle_sparkles_sketch'
  | 'doodle_party_hat'
  | 'doodle_balloons'
  | 'doodle_starburst_green'
  | 'puffy_butterfly'
  | 'puffy_heart'
  | 'puffy_star'
  | 'puffy_bow'
  | 'puffy_moon'
  | 'puffy_cake'
  | 'puffy_ribbon_blue'
  | 'puffy_ribbon_purple'
  | 'craft_drink_blue'
  | 'craft_holo_stars'
  | 'craft_lipstick_kiss'
  | 'craft_marbled_star'
  | 'hp_harry'
  | 'hp_dobby'
  | 'hp_padlock'
  | 'hp_key'
  | 'hp_platform'
  | 'hp_crest'
  | 'hp_flame'
  | 'hp_sorting_hat'
  | 'hp_envelope'
  | 'hp_cauldron'
  | 'hp_wand'
  | 'hp_title'
  | 'hp_phoenix'
  | 'hp_map'
  | 'hp_office'
  | 'bb_lebron'
  | 'bb_af1'
  | 'bb_jordan'
  | 'bb_swish'
  | 'bb_mvp'
  | 'bb_slamdunk'
  | 'bb_net_banner'
  | 'food_cheesecake'
  | 'food_pasta'
  | 'food_pizza'
  | 'food_tiramisu'
  | 'food_gelato'
  | 'food_focaccia'
  | 'food_bruschetta'
  | 'food_ravioli'
  | 'food_arancini'
  | 'food_pani_puri'
  | 'food_dahi_chaat'
  | 'food_samosa'
  | 'food_naan_dal'
  | 'food_chai'
  | 'food_mango_lassi'
  | 'food_butter_chicken'
  | 'food_aloo_tikki'
  | 'food_gulab_jamun';

export type PolaroidShape = 'polaroid' | 'snapshot' | 'heart' | 'star' | 'circle';
export type PolaroidPin = 'tape' | 'pushpin' | 'none';
export type MediaFitMode = 'cover' | 'contain' | 'smart';

export interface MediaFitConfig {
  fitMode?: MediaFitMode;
  zoom?: number;
  offsetX?: number;
  offsetY?: number;
}

export interface SelectedItemRef {
  spreadId: string;
  type: 'polaroid' | 'sticker' | 'note' | 'scrap';
  id: string;
}

export interface StickerItem {
  id: string;
  kind: StickerKind;
  side: PageSide;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  puffy?: boolean;
}

export interface PolaroidItem {
  id: string;
  side: PageSide;
  x: number;
  y: number;
  rotation: number;
  scale?: number;
  imageSrc: string;
  mediaType?: 'image' | 'video';
  photoFit?: MediaFitConfig;
  caption: string;
  date?: string;
  memoryNote?: string;
  foodNote?: {
    dish: string;
    note: string;
    badge?: string;
    funFact?: string;
  };
  tapeStyle: TapeStyle;
  aspect: 'portrait' | 'square' | 'landscape';
  shape?: PolaroidShape;
  pin?: PolaroidPin;
  monochrome?: boolean;
}

export interface StickyNoteItem {
  id: string;
  side: PageSide;
  x: number;
  y: number;
  rotation: number;
  title: string;
  body: string;
  variant: NoteVariant;
}

export interface FilmFrame {
  id: string;
  imageSrc: string;
  mediaType?: 'image' | 'video';
  photoFit?: MediaFitConfig;
  label: string;
  monochrome?: boolean;
}

export interface TicketStub {
  label: string;
  headline: string;
  detailLeft: string;
  detailRight: string;
  stamp: string;
  surpriseMessage?: {
    title: string;
    subtitle?: string;
    body: string;
  };
}

export type CoverColor = 'kraft' | 'periwinkle' | 'lavender' | 'sky' | 'violet';

export interface SpreadItemPosition {
  x: number;
  y: number;
  rotation?: number;
}

export interface HogwartsLetterData {
  recipientLine: string;
  body: string;
  signOff: string;
  supplies: string[];
}

export interface HedwigSecretData {
  headline: string;
  message: string;
}

export interface FloatingLetterData {
  id: string;
  label: string;
  whisper: string;
}

export interface BasketballCardData {
  playerName: string;
  jerseyNo: string;
  position: string;
  stats: { label: string; value: string }[];
  secretNote: string;
}

export interface FoodMenuItem {
  id: string;
  dish: string;
  icon: 'pasta' | 'pizza' | 'gelato' | 'tiramisu' | 'panipuri' | 'chaat' | 'naan' | 'chai';
  tag: string;
  funnyMessage: string;
  treatName: string;
  funFact?: string;
}

export interface FoodMenuData {
  title: string;
  subtitle: string;
  items: FoodMenuItem[];
}

export interface EasterEggData {
  id: string;
  charm: 'snitch' | 'whistle' | 'gelato' | 'marigold' | 'star' | 'feather';
  label: string;
  secretTitle: string;
  secretBody: string;
}

export interface FinalEnvelopeData {
  sealInitial: string;
  toLabel: string;
  fromLabel: string;
  letterHeading: string;
  letterBody: string;
  signOff: string;
}

export interface FriendshipQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  reaction: string;
}

export interface FriendshipQuizData {
  title: string;
  subtitle: string;
  questions: FriendshipQuizQuestion[];
  rewardNote: string;
}

export type PlayableModalKind =
  | 'friendship_quiz'
  | 'hogwarts_house'
  | 'hogwarts_ticket_machine'
  | 'hogwarts_dobby'
  | 'hogwarts_map'
  | 'hogwarts_castle'
  | 'hogwarts_classwork'
  | 'hogwarts_potions'
  | 'hogwarts_quidditch'
  | 'popup_cake'
  | 'popup_bouquet'
  | 'italian_builder'
  | 'chaat_customizer'
  | 'basketball_arena'
  | 'basketball_playbook'
  | 'basketball_lebron';

export interface HiddenNoteItem {
  id: string;
  side: PageSide;
  x: number;
  y: number;
  rotation: number;
  label: string;
  secretTitle: string;
  secretBody: string;
  variant: 'envelope' | 'pocket' | 'flap';
}

export interface PopupCakeConfig {
  enabled: boolean;
  variant?: 'cake' | 'bouquet';
  cardTitle: string;
  cakeHeadline: string;
  wishMessage: string;
  candlesCount: number;
}

export interface PocketCustomItem {
  id: string;
  kind: 'note' | 'gift' | 'photo';
  title: string;
  body: string;
  imageSrc?: string;
  mediaType?: 'image' | 'video';
  monochrome?: boolean;
}

export interface ScrapbookSpread {
  id: string;
  tabLabel: string;
  theme: SpreadTheme;
  paperStyle: 'grid' | 'parchment';
  cutoutWord?: string;
  blackTag?: string;
  speechBubble?: string;
  calendarMonth?: string;
  calendarDay?: number;
  milestoneDigits: string[];
  letterSalutation: string;
  letterBody: string;
  letterSignOff: string;
  ticketStub: TicketStub;
  polaroids: PolaroidItem[];
  stickers: StickerItem[];
  filmStrip: {
    enabled: boolean;
    frames: FilmFrame[];
  };
  digicam: {
    enabled: boolean;
    imageSrc: string;
    mediaType?: 'image' | 'video';
    photoFit?: MediaFitConfig;
    dateStamp: string;
    caption: string;
    monochrome?: boolean;
  };
  notes: StickyNoteItem[];
  itemPositions?: Record<string, SpreadItemPosition>;
  hogwartsLetter?: HogwartsLetterData;
  hedwigSecret?: HedwigSecretData;
  floatingLetters?: FloatingLetterData[];
  basketballCard?: BasketballCardData;
  foodMenu?: FoodMenuData;
  easterEgg?: EasterEggData;
  finalEnvelope?: FinalEnvelopeData;
  friendshipQuiz?: FriendshipQuizData;
  houseQuizEnabled?: boolean;
  customTexts?: Record<string, string>;
  extraHiddenNotes?: HiddenNoteItem[];
  popupCake?: PopupCakeConfig;
  pocketItems?: PocketCustomItem[];
  denimPhotoStrip?: {
    title?: string;
    frames: FilmFrame[];
  };
}

export interface ScrapbookBook {
  version: number;
  recipientName: string;
  coverLabel: string;
  coverYear: string;
  coverColor?: CoverColor;
  coverPhoto?: string;
  coverPhotoFit?: {
    fitMode?: MediaFitMode;
    scale: number;
    offsetX: number;
    offsetY: number;
  };
  backCoverNote?: string;
  spineBookmarkLabel?: string;
  monochromeMode?: boolean;
  updatedAt: string;
  spreads: ScrapbookSpread[];
}

export interface ScrapbookCheckpoint {
  id: string;
  label: string;
  savedAt: string;
  spreadCount: number;
  photoCount: number;
  book: ScrapbookBook;
}

export interface LightboxPhotoEntry {
  id: string;
  imageSrc: string;
  mediaType?: 'image' | 'video';
  caption: string;
  date?: string;
  memoryNote?: string;
  foodNote?: {
    dish: string;
    note: string;
    badge?: string;
    funFact?: string;
  };
  spreadTitle: string;
  monochrome?: boolean;
}
