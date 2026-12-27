import React, { useEffect, useMemo, useState } from 'react';
import {
  Book,
  Contrast,
} from 'lucide-react';
import { DEFAULT_SCRAPBOOK } from './data/defaultScrapbook';
import {
  LightboxPhotoEntry,
  PageSide,
  PlayableModalKind,
  PolaroidItem,
  ScrapbookBook,
  ScrapbookSpread,
  SelectedItemRef,
  StickerItem,
  StickyNoteItem,
} from './types/scrapbook';
import { loadScrapbook, saveScrapbook } from './utils/storage';
import { FlippingBook } from './components/FlippingBook';
import { LeftPageFace, RightPageFace } from './components/BookPageFaces';
import {
  PhotoLightboxModal,
  PopupCakeModal,
  SecretModalPayload,
  SecretRevealModal,
} from './components/ScrapbookModals';
import { HogwartsHouseModal } from './components/QuizAndHouseModal';
import {
  ChaatStallCustomizerModal,
  ItalianMealBuilderModal,
} from './components/FoodBuildersModal';
import {
  BasketballArenaModal,
  BasketballPlaybookModal,
  LeBronGreetingModal,
} from './components/BasketballArenaModal';
import {
  ClassWorkModal,
  DobbyWardrobeModal,
  HarrySpellOverlay,
  HogwartsCastleModal,
  MaraudersMapModal,
  PotionsBrewModal,
  QuidditchGameModal,
  TicketMachineModal,
} from './components/HarryPotterModals';
import { VintageScrapbookBackdrop } from './components/VintageScrapbookBackdrop';

const SEED_BACKUP_URL =
  '/assets/aistudio/for-shreshtha-scrapbook-backup-2026-12-27__3__d2b67fe0.json';
const SEED_BACKUP_VERSION = '2026-12-27T10:18:11.771Z';
const SEED_MARKER_KEY = 'birthday_keepsake_seed_version';

function stripButterflyPopup(book: ScrapbookBook): ScrapbookBook {
  return {
    ...book,
    spreads: book.spreads.map((sp) => {
      if (sp.popupCake && sp.popupCake.variant !== 'cake') {
        const { popupCake: _removedPopup, ...restSpread } = sp;
        const nextPositions = sp.itemPositions ? { ...sp.itemPositions } : undefined;
        if (nextPositions && 'popupCake' in nextPositions) {
          delete nextPositions.popupCake;
        }
        return {
          ...restSpread,
          itemPositions: nextPositions,
        };
      }
      return sp;
    }),
  };
}

async function fetchSeedBackup(): Promise<ScrapbookBook> {
  const res = await fetch(SEED_BACKUP_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch backup JSON: ${res.status}`);
  }
  const parsed = await res.json();
  const candidate = (parsed?.book ? parsed.book : parsed) as ScrapbookBook;
  if (
    !candidate ||
    typeof candidate !== 'object' ||
    !Array.isArray(candidate.spreads) ||
    candidate.spreads.length === 0
  ) {
    throw new Error('Seed backup JSON is invalid.');
  }
  return stripButterflyPopup(candidate);
}

function normalizeBook(candidate: ScrapbookBook): ScrapbookBook {
  const isOlderV3 = !candidate.version || candidate.version < 3;
  const isOlderV5 = !candidate.version || candidate.version < 5;
  const isOlderV6 = !candidate.version || candidate.version < 6;
  const isOlderV13 = !candidate.version || candidate.version < 13;
  const isOlderV14 = !candidate.version || candidate.version < 14;
  const isOlderV15 = !candidate.version || candidate.version < 15;
  const isOlderV16 = !candidate.version || candidate.version < 16;
  const isOlderV17 = !candidate.version || candidate.version < 17;
  const isOlderV18 = !candidate.version || candidate.version < 18;
  const isOlderV19 = !candidate.version || candidate.version < 19;
  const isOlderV20 = !candidate.version || candidate.version < 20;
  const isOlderV21 = !candidate.version || candidate.version < 21;
  const isOlderV22 = !candidate.version || candidate.version < 22;
  const isOlderV23 = !candidate.version || candidate.version < 23;
  const isOlderV24 = !candidate.version || candidate.version < 24;
  const isOlderV25 = !candidate.version || candidate.version < 25;
  const isOlderV26 = !candidate.version || candidate.version < 26;
  const isOlderV27 = !candidate.version || candidate.version < 27;

  const recipientName =
    isOlderV5 && (!candidate.recipientName || candidate.recipientName === 'For Maya')
      ? 'For Shreshtha'
      : candidate.recipientName;

  const rawCoverColor = candidate.coverColor as string | undefined;
  const validCoverColor =
    rawCoverColor === 'kraft' ||
    rawCoverColor === 'periwinkle' ||
    rawCoverColor === 'lavender' ||
    rawCoverColor === 'sky' ||
    rawCoverColor === 'violet'
      ? rawCoverColor
      : 'kraft';

  const coverColor = isOlderV13 || (isOlderV22 && validCoverColor === 'lavender') ? 'kraft' : validCoverColor;

  const upgradedSpreads: ScrapbookSpread[] = candidate.spreads.map((sp, idx) => {
    const fallback =
      DEFAULT_SCRAPBOOK.spreads.find((d) => d.id === sp.id) ||
      DEFAULT_SCRAPBOOK.spreads.find((d) => d.theme === sp.theme) ||
      DEFAULT_SCRAPBOOK.spreads[idx];
    const legacy = sp as ScrapbookSpread & { navLabel?: string };
    const existingStickers = Array.isArray(sp.stickers) ? sp.stickers : [];
    const hasOnlyStarterStickers =
      existingStickers.length > 0 &&
      existingStickers.every((s) =>
        /^st-(cov|hog|bb|it|in|fin)-\d+$/.test(s.id)
      );
    const stickers =
      (isOlderV15 && hasOnlyStarterStickers && fallback?.stickers) ||
      (isOlderV6 && (hasOnlyStarterStickers || (isOlderV3 && existingStickers.length <= 5)) && fallback?.stickers)
        ? fallback.stickers
        : existingStickers.length > 0
          ? existingStickers
          : fallback?.stickers || [];

    const defaultPolaroids = fallback?.polaroids || [];
    const existingPolaroids = Array.isArray(sp.polaroids) ? sp.polaroids : [];
    const isOlderV10 = !candidate.version || candidate.version < 10;

    const isOlderV12 = !candidate.version || candidate.version < 12;

    const mergedPolaroids: PolaroidItem[] = existingPolaroids.map((p) => {
      const matchFallback = defaultPolaroids.find((fp) => fp.id === p.id);
      const isPressedLavenderImg = p.imageSrc?.includes('pressed_lavender_botanical_1796824421894');
      return {
        ...p,
        x: isOlderV12 && p.id === 'pol-cover-3' && p.x === 6 && matchFallback ? matchFallback.x : p.x,
        y: isOlderV12 && p.id === 'pol-cover-3' && p.y === 53 && matchFallback ? matchFallback.y : p.y,
        imageSrc:
          isPressedLavenderImg || p.imageSrc?.startsWith('/src/assets/images/')
            ? ''
            : p.imageSrc || matchFallback?.imageSrc || '',
        caption: isPressedLavenderImg && matchFallback ? matchFallback.caption : p.caption,
        shape: p.shape || matchFallback?.shape,
        pin: p.pin || matchFallback?.pin,
        date: p.date ?? matchFallback?.date,
        memoryNote: isPressedLavenderImg && matchFallback ? matchFallback.memoryNote : p.memoryNote ?? matchFallback?.memoryNote,
        foodNote: p.foodNote
          ? {
              ...p.foodNote,
              funFact: p.foodNote.funFact ?? matchFallback?.foodNote?.funFact,
            }
          : matchFallback?.foodNote,
      };
    });

    if (isOlderV10) {
      for (const dp of defaultPolaroids) {
        if (!mergedPolaroids.some((ep) => ep.id === dp.id)) {
          mergedPolaroids.push(structuredClone(dp));
        }
      }
    }

    const polaroids = mergedPolaroids;

    const blackTag =
      isOlderV5 && sp.blackTag === 'MAYA'
        ? 'SHRESHTHA'
        : (sp.blackTag ?? fallback?.blackTag);

    const letterSalutation =
      isOlderV5 && sp.letterSalutation === 'My Dearest Maya,'
        ? 'My Dearest Shreshtha,'
        : sp.letterSalutation;

    const ticketStub = {
      ...(sp.ticketStub || fallback?.ticketStub),
      surpriseMessage:
        sp.ticketStub?.surpriseMessage ?? fallback?.ticketStub?.surpriseMessage,
    };

    const filmStripFrames = (sp.filmStrip?.frames || []).map((fr) => {
      const matchFrame = fallback?.filmStrip?.frames?.find((ff) => ff.id === fr.id);
      const needsHogwartsReplace =
        isOlderV19 &&
        fr.imageSrc?.includes('scrapbook_hogwarts_study_1796746216836') &&
        matchFrame?.imageSrc;
      const isPressedLavenderFrame = fr.imageSrc?.includes('pressed_lavender_botanical_1796824421894');
      return {
        ...fr,
        imageSrc: needsHogwartsReplace
          ? matchFrame.imageSrc
          : isPressedLavenderFrame || fr.imageSrc?.startsWith('/src/assets/images/')
            ? ''
            : fr.imageSrc || matchFrame?.imageSrc || '',
      };
    });

    const isOlderV11 = !candidate.version || candidate.version < 11;

    const mergedFoodMenu = sp.foodMenu
      ? {
          ...sp.foodMenu,
          title:
            isOlderV27 &&
            sp.id === 'spread-italian' &&
            sp.foodMenu.title === 'Trattoria Shreshtha'
              ? 'Trattoria La Dolce Vita'
              : sp.foodMenu.title,
          subtitle: isOlderV12 && fallback?.foodMenu?.subtitle
            ? fallback.foodMenu.subtitle
            : sp.foodMenu.subtitle,
          items: sp.foodMenu.items.map((item) => {
            const matchItem = fallback?.foodMenu?.items?.find((fi) => fi.id === item.id);
            return {
              ...item,
              funFact: item.funFact ?? matchItem?.funFact,
            };
          }),
        }
      : fallback?.foodMenu;

    const mergedNotes = Array.isArray(sp.notes)
      ? sp.notes.map((n) => {
          const matchNote = fallback?.notes?.find((fn) => fn.id === n.id);
          if (!isOlderV12 || !matchNote) return n;
          if ((n.id === 'note-it-1' || n.id === 'note-in-1') && n.x === 47) {
            return { ...n, x: matchNote.x };
          }
          if (n.id === 'note-bball-1' && n.y === 58) {
            return { ...n, y: matchNote.y };
          }
          return n;
        })
      : [];

    const mergedItemPositions =
      isOlderV12 &&
      sp.theme === 'basketball' &&
      sp.itemPositions?.bballCourt?.y === 49
        ? {
            ...sp.itemPositions,
            bballCourt: { ...sp.itemPositions.bballCourt, y: 53 },
          }
        : sp.itemPositions;

    const upgradedCoverSpread =
      isOlderV14 && sp.id === 'spread-cover' && fallback
        ? {
            ...sp,
            milestoneDigits: fallback.milestoneDigits,
            stickers: fallback.stickers,
            notes: fallback.notes,
            filmStrip: fallback.filmStrip,
            digicam: {
              ...fallback.digicam,
              imageSrc: sp.digicam?.imageSrc?.startsWith('data:')
                ? sp.digicam.imageSrc
                : fallback.digicam.imageSrc,
            },
            itemPositions: fallback.itemPositions,
            polaroids: fallback.polaroids.map((fp) => {
              const userPhoto = existingPolaroids.find(
                (ep) => ep.id === fp.id && ep.imageSrc?.startsWith('data:')
              );
              return userPhoto ? { ...fp, imageSrc: userPhoto.imageSrc } : structuredClone(fp);
            }),
          }
        : null;

    if (upgradedCoverSpread) {
      return {
        ...upgradedCoverSpread,
        tabLabel: 'Friendship',
        friendshipQuiz: sp.friendshipQuiz ?? fallback?.friendshipQuiz,
        easterEgg: sp.easterEgg ?? fallback?.easterEgg,
      };
    }

    const upgradedHogwartsV16 =
      isOlderV16 && sp.id === 'spread-hogwarts' && fallback
        ? {
            ...sp,
            polaroids: [
              ...fallback.polaroids.map((fp) => {
                const userPhoto = existingPolaroids.find(
                  (ep) => ep.id === fp.id && ep.imageSrc?.startsWith('data:')
                );
                return userPhoto ? { ...fp, imageSrc: userPhoto.imageSrc } : structuredClone(fp);
              }),
              ...existingPolaroids.filter((ep) => ep.id !== 'pol-hog-1' && ep.id !== 'pol-hog-2'),
            ],
            stickers: existingStickers.filter((st) => !/^st-hog-\d+$/.test(st.id)),
            notes: mergedNotes.filter((n) => !/^note-hog-\d+$/.test(n.id)),
          }
        : null;

    if (upgradedHogwartsV16) {
      return {
        ...upgradedHogwartsV16,
        hogwartsLetter: sp.hogwartsLetter ?? fallback?.hogwartsLetter,
        hedwigSecret: sp.hedwigSecret ?? fallback?.hedwigSecret,
        easterEgg: sp.easterEgg ?? fallback?.easterEgg,
      };
    }

    const milestoneDigits =
      isOlderV16 &&
      sp.id === 'spread-cover' &&
      sp.milestoneDigits?.[0] === '2' &&
      sp.milestoneDigits?.[1] === '5'
        ? ['1', '6']
        : sp.milestoneDigits;

    const upgradedLetterBody =
      isOlderV16 && sp.id === 'spread-memories' && fallback
        ? sp.letterBody.replace(/Year 25/g, 'Year 16')
        : sp.letterBody;

    const upgradedNotes =
      isOlderV16 && sp.id === 'spread-memories'
        ? mergedNotes.map((n) =>
            n.title === 'Year 25 Bucket List' ? { ...n, title: 'Year 16 Bucket List' } : n
          )
        : mergedNotes;

    const upgradedPolaroids =
      isOlderV16 && sp.id === 'spread-memories'
        ? polaroids.map((p) => (p.date === 'Year 25' ? { ...p, date: 'Year 16' } : p))
        : polaroids;

    const upgradedTicketStub =
      isOlderV16 &&
      sp.id === 'spread-memories' &&
      ticketStub.surpriseMessage?.title === 'Year #25 Bucket List Unlocked!'
        ? {
            ...ticketStub,
            surpriseMessage: {
              ...ticketStub.surpriseMessage,
              title: 'Year #16 Bucket List Unlocked!',
            },
          }
        : ticketStub;

    const upgradedBasketballV17 = isOlderV17 && sp.theme === 'basketball' && fallback;
    const upgradedStickersV18 =
      isOlderV18 &&
      (sp.theme === 'basketball' || sp.theme === 'italian' || sp.theme === 'indian') &&
      fallback;
    const upgradedFoodStickersV19 =
      isOlderV19 && (sp.theme === 'italian' || sp.theme === 'indian') && fallback;

    const rawFinalStickers = upgradedFoodStickersV19
      ? [
          ...fallback.stickers,
          ...stickers.filter((st) => !/^st-(it|in)-\d+$/.test(st.id)),
        ]
      : upgradedStickersV18
        ? [
            ...fallback.stickers,
            ...stickers.filter((st) => !/^st-(bb|it|in)-\d+$/.test(st.id)),
          ]
        : upgradedBasketballV17
          ? [
              ...fallback.stickers,
              ...stickers.filter((st) => !/^st-bb-\d+$/.test(st.id)),
            ]
          : stickers;

    const finalStickers = rawFinalStickers.filter(
      (st) =>
        st.kind !== 'hp_padlock' &&
        st.kind !== 'craft_fern' &&
        st.kind !== 'it_olive' &&
        st.kind !== 'in_marigold'
    );

    const basePolaroids =
      isOlderV19 && sp.theme === 'hogwarts'
        ? upgradedPolaroids.filter(
            (p) =>
              p.id !== 'pol-hog-1' &&
              !p.imageSrc?.includes('scrapbook_hogwarts_study_1796746216836')
          )
        : upgradedPolaroids;

    const cleanedPolaroids =
      isOlderV20 && sp.id === 'spread-finale'
        ? basePolaroids.map((p) => {
            if (p.id === 'pol-fin-1') {
              return {
                ...p,
                y: p.y === 14 ? 7 : p.y,
                scale: p.scale ?? 0.88,
              };
            }
            if (p.id === 'pol-fin-2') {
              return {
                ...p,
                y: p.y === 14 ? 9 : p.y,
                scale: p.scale ?? 0.88,
              };
            }
            return p;
          })
        : basePolaroids;

    const finalTicketStub = upgradedBasketballV17
      ? fallback.ticketStub
      : isOlderV11 && sp.theme === 'basketball' && fallback?.ticketStub
        ? fallback.ticketStub
        : upgradedTicketStub;

    const rawFinalLetterBody =
      (upgradedBasketballV17 || (isOlderV18 && sp.theme === 'basketball')) &&
      fallback &&
      (sp.letterBody.includes('Watch The Game') || sp.letterBody.includes('fresh Air Forces'))
        ? fallback.letterBody
        : upgradedLetterBody;
    const finalLetterBody = rawFinalLetterBody
      ? rawFinalLetterBody.replace(/lavender wax seal/gi, 'crimson wax seal')
      : rawFinalLetterBody;

    const finalItemPositions =
      upgradedBasketballV17 &&
      mergedItemPositions?.bballCourt &&
      mergedItemPositions.bballCourt.x === 52
        ? {
            ...mergedItemPositions,
            bballCourt: fallback.itemPositions?.bballCourt ?? mergedItemPositions.bballCourt,
          }
        : mergedItemPositions;

    const migratedPolaroidsV23 = isOlderV23
      ? cleanedPolaroids.map((p) => ({
          ...p,
          date: p.date === 'Dec 08' ? 'Dec 28' : p.date,
        }))
      : cleanedPolaroids;

    const migratedStickersV23 =
      isOlderV23 && sp.id === 'spread-hogwarts' && fallback?.stickers?.length
        ? [
            ...finalStickers,
            ...fallback.stickers.filter(
              (fs) => !finalStickers.some((es) => es.id === fs.id)
            ),
          ]
        : finalStickers;

    const migratedTicketStubV23 =
      isOlderV23 && finalTicketStub
        ? {
            ...finalTicketStub,
            label: finalTicketStub.label
              ?.replace(/#08/g, '#28'),
            headline:
              sp.theme === 'basketball'
                ? finalTicketStub.headline?.replace(/Shoot Hoops/g, 'Play as Curry #30')
                : finalTicketStub.headline,
            detailRight:
              finalTicketStub.detailRight === 'Dec 08'
                ? 'Dec 28'
                : sp.theme === 'basketball' && finalTicketStub.detailRight === 'Jersey #23'
                  ? 'Jersey #30'
                  : finalTicketStub.detailRight,
            surpriseMessage: finalTicketStub.surpriseMessage
              ? {
                  ...finalTicketStub.surpriseMessage,
                  subtitle: finalTicketStub.surpriseMessage.subtitle?.replace(
                    /Jersey #23/g,
                    'Jersey #30'
                  ),
                }
              : finalTicketStub.surpriseMessage,
          }
        : finalTicketStub;

    const migratedMilestoneV23 =
      isOlderV23 && sp.theme === 'basketball' && milestoneDigits?.[0] === '2' && milestoneDigits?.[1] === '3'
        ? (['3', '0'] as [string, string])
        : isOlderV23 &&
            (sp.id === 'spread-memories' || sp.id === 'spread-denim') &&
            milestoneDigits?.[0] === '0' &&
            milestoneDigits?.[1] === '8'
          ? (['2', '8'] as [string, string])
          : milestoneDigits;

    const migratedLetterBodyV23 =
      isOlderV23 && finalLetterBody
        ? finalLetterBody
            .replace(/tap LeBron and flip your #23 card below/gi, 'shoot hoops as Steph Curry #30 or flip your #30 All-Star card below')
            .replace(/December 08/g, 'December 28')
            .replace(/Dec 08/g, 'Dec 28')
        : finalLetterBody;

    const migratedBasketballCardV23 =
      isOlderV23 && (sp.basketballCard ?? fallback?.basketballCard)
        ? {
            ...(sp.basketballCard ?? fallback!.basketballCard!),
            jerseyNo:
              (sp.basketballCard ?? fallback!.basketballCard!).jerseyNo === '23'
                ? '30'
                : (sp.basketballCard ?? fallback!.basketballCard!).jerseyNo,
          }
        : (sp.basketballCard ?? fallback?.basketballCard);

    const migratedQuizV23 =
      isOlderV23 && (sp.friendshipQuiz ?? fallback?.friendshipQuiz)
        ? {
            ...(sp.friendshipQuiz ?? fallback!.friendshipQuiz!),
            questions: (sp.friendshipQuiz ?? fallback!.friendshipQuiz!).questions.map((q) => ({
              ...q,
              prompt: q.prompt.replace(/#23/g, '#30'),
            })),
          }
        : (sp.friendshipQuiz ?? fallback?.friendshipQuiz);

    const migratedEasterEggV23 =
      isOlderV23 && (sp.easterEgg ?? fallback?.easterEgg)
        ? {
            ...(sp.easterEgg ?? fallback!.easterEgg!),
            secretBody: (sp.easterEgg ?? fallback!.easterEgg!).secretBody.replace(/Rule #23/g, 'Rule #30'),
          }
        : (sp.easterEgg ?? fallback?.easterEgg);

    const migratedHogwartsLetterV23 =
      isOlderV23 && (sp.hogwartsLetter ?? fallback?.hogwartsLetter)
        ? {
            ...(sp.hogwartsLetter ?? fallback!.hogwartsLetter!),
            supplies: (sp.hogwartsLetter ?? fallback!.hogwartsLetter!).supplies.map((s) =>
              s.replace(/Lavender & Silver/g, 'Royal Blue & Silver')
            ),
          }
        : (sp.hogwartsLetter ?? fallback?.hogwartsLetter);

    const migratedFloatingLettersV23 =
      isOlderV23 && (sp.floatingLetters ?? fallback?.floatingLetters)
        ? (sp.floatingLetters ?? fallback!.floatingLetters!).map((fl) => ({
            ...fl,
            label: fl.label.replace(/Lavender Post/g, 'Royal Owl Post'),
          }))
        : (sp.floatingLetters ?? fallback?.floatingLetters);

    return {
      ...sp,
      tabLabel:
        isOlderV11 && sp.id === 'spread-cover'
          ? 'Friendship'
          : isOlderV24 && sp.id === 'spread-denim' && sp.tabLabel === 'Denim'
            ? 'Photos'
            : sp.tabLabel || legacy.navLabel || fallback?.tabLabel || `Page ${idx + 1}`,
      cutoutWord:
        isOlderV11 && sp.id === 'spread-cover'
          ? fallback?.cutoutWord
          : (sp.cutoutWord ?? fallback?.cutoutWord),
      milestoneDigits: migratedMilestoneV23,
      letterBody: migratedLetterBodyV23,
      blackTag,
      letterSalutation,
      ticketStub: migratedTicketStubV23,
      speechBubble: sp.speechBubble ?? fallback?.speechBubble,
      calendarMonth: sp.calendarMonth ?? fallback?.calendarMonth,
      calendarDay:
        isOlderV23 && (sp.calendarDay === 8 || sp.calendarDay === undefined)
          ? (fallback?.calendarDay ?? 28)
          : (sp.calendarDay ?? fallback?.calendarDay),
      hogwartsLetter: migratedHogwartsLetterV23,
      hedwigSecret: sp.hedwigSecret ?? fallback?.hedwigSecret,
      floatingLetters: migratedFloatingLettersV23,
      basketballCard: migratedBasketballCardV23,
      foodMenu: mergedFoodMenu,
      easterEgg: migratedEasterEggV23,
      finalEnvelope: sp.finalEnvelope
        ? isOlderV27
          ? {
              ...sp.finalEnvelope,
              fromLabel:
                typeof sp.finalEnvelope.fromLabel === 'string'
                  ? sp.finalEnvelope.fromLabel.replace(/Best Friend/gi, 'Your Friend')
                  : sp.finalEnvelope.fromLabel,
              signOff:
                typeof sp.finalEnvelope.signOff === 'string'
                  ? sp.finalEnvelope.signOff.replace(/Bestie/gi, 'Shreshtha')
                  : sp.finalEnvelope.signOff,
            }
          : sp.finalEnvelope
        : fallback?.finalEnvelope,
      letterSignOff:
        isOlderV27 && typeof sp.letterSignOff === 'string'
          ? sp.letterSignOff.replace(/Bestie/gi, 'Your Friend')
          : (sp.letterSignOff ?? fallback?.letterSignOff),
      friendshipQuiz: undefined,
      houseQuizEnabled: sp.houseQuizEnabled ?? fallback?.houseQuizEnabled,
      customTexts: (() => {
        const raw = sp.customTexts ?? fallback?.customTexts;
        if (!raw || typeof raw !== 'object') return raw;
        if (!isOlderV27) return raw;
        const cleaned: Record<string, string> = {};
        for (const [k, v] of Object.entries(raw)) {
          cleaned[k] = typeof v === 'string' ? v.replace(/Bestie\s*/gi, '') : v;
        }
        return cleaned;
      })(),
      popupCake: (() => {
        const rawCake = sp.popupCake ?? fallback?.popupCake;
        // Butterfly/bouquet pop-up has been removed
        if (!rawCake || rawCake.variant !== 'cake') {
          return undefined;
        }
        return rawCake;
      })(),
      extraHiddenNotes:
        (Array.isArray(sp.extraHiddenNotes) && sp.extraHiddenNotes.length > 0
          ? sp.extraHiddenNotes
          : fallback?.extraHiddenNotes
        )?.map((n) =>
          n
            ? {
                ...n,
                label:
                  n.id === 'hn-mem-1' && n.label === 'Midnight Pocket Note'
                    ? 'Memory Pocket Note'
                    : n.label,
                secretBody:
                  typeof n.secretBody === 'string'
                    ? n.secretBody.replace(/\bbestie\b/gi, 'birthday')
                    : n.secretBody,
              }
            : n
        ),
      pocketItems: Array.isArray(sp.pocketItems)
        ? sp.pocketItems.map((pi) =>
            pi && typeof pi.imageSrc === 'string' && pi.imageSrc.startsWith('/src/assets/images/')
              ? { ...pi, imageSrc: '' }
              : pi
          )
        : fallback?.pocketItems,
      denimPhotoStrip: (() => {
        const strip =
          sp.denimPhotoStrip && Array.isArray(sp.denimPhotoStrip.frames) && sp.denimPhotoStrip.frames.length
            ? sp.denimPhotoStrip
            : fallback?.denimPhotoStrip;
        if (!strip || !Array.isArray(strip.frames)) return strip;
        return {
          ...strip,
          frames: strip.frames.map((fr) =>
            fr && typeof fr.imageSrc === 'string' && fr.imageSrc.startsWith('/src/assets/images/')
              ? { ...fr, imageSrc: '' }
              : fr
          ),
        };
      })(),
      stickers:
        (isOlderV26 &&
          (sp.id === 'spread-hogwarts' ||
            sp.id === 'spread-basketball' ||
            sp.id === 'spread-italian' ||
            sp.id === 'spread-indian' ||
            sp.id === 'spread-memories' ||
            sp.id === 'spread-finale' ||
            sp.id === 'spread-denim') &&
          fallback?.stickers) ||
        (isOlderV24 &&
          (sp.id === 'spread-finale' ||
            sp.id === 'spread-denim' ||
            sp.id === 'spread-hogwarts') &&
          fallback?.stickers)
          ? fallback.stickers
          : migratedStickersV23,
      filmStrip: sp.filmStrip
        ? { ...sp.filmStrip, frames: filmStripFrames }
        : fallback?.filmStrip || { enabled: false, frames: [] },
      notes: upgradedNotes,
      itemPositions: (() => {
        let posMap = finalItemPositions;
        if ((isOlderV24 || isOlderV26 || isOlderV27) && sp.id === 'spread-hogwarts') {
          const isUnmovedHarry =
            !posMap?.hpHarry || (posMap.hpHarry.x === 24 && posMap.hpHarry.y === 56);
          const isUnmovedWand =
            !posMap?.hpDecorWandL ||
            (posMap.hpDecorWandL.x === 76 && posMap.hpDecorWandL.y === 40);
          posMap = {
            ...(posMap || {}),
            ...(isOlderV26
              ? {
                  hpMap: { x: 36.2, y: 52.8, rotation: 0 },
                  hpTitle: { x: 62.7, y: 74, rotation: -2 },
                  hpHarry: { x: 67, y: 47, rotation: 0 },
                  hpDecorWandL: { x: 26, y: 19, rotation: -12 },
                }
              : {
                  ...(isUnmovedHarry
                    ? { hpHarry: { x: 67, y: 47, rotation: 0 } }
                    : posMap?.hpHarry
                      ? { hpHarry: { ...posMap.hpHarry, y: Math.min(posMap.hpHarry.y, 64) } }
                      : {}),
                  ...(isUnmovedWand
                    ? { hpDecorWandL: { x: 26, y: 19, rotation: -12 } }
                    : {}),
                  ...(posMap?.hpTitle
                    ? { hpTitle: { ...posMap.hpTitle, y: Math.min(posMap.hpTitle.y, 74) } }
                    : {}),
                }),
          };
        }
        if (isOlderV26 && sp.id === 'spread-basketball') {
          posMap = {
            ...(posMap || {}),
            bballHoop: { x: 5.2, y: 46.7, rotation: 0 },
          };
        }
        if ((isOlderV25 || isOlderV26) && sp.id === 'spread-denim') {
          posMap = {
            ...(posMap || {}),
            jeanPocket: isOlderV26
              ? { x: 3.1, y: 10, rotation: -0.5 }
              : {
                  ...(posMap?.jeanPocket || { x: 3.1, y: 10, rotation: -0.5 }),
                  x: Math.min(posMap?.jeanPocket?.x ?? 3.1, 8),
                  y: Math.min(posMap?.jeanPocket?.y ?? 10, 10),
                },
          };
        }
        return posMap;
      })(),
      polaroids: migratedPolaroidsV23.map((p) =>
        p.imageSrc?.startsWith('/src/assets/images/') ? { ...p, imageSrc: '' } : p
      ),
    };
  });

  const hasMemoriesSpread = upgradedSpreads.some((sp) => sp.id === 'spread-memories');
  const defaultMemories = DEFAULT_SCRAPBOOK.spreads.find(
    (sp) => sp.id === 'spread-memories'
  );
  if (isOlderV15 && !hasMemoriesSpread && defaultMemories) {
    const finaleIdx = upgradedSpreads.findIndex((sp) => sp.theme === 'finale');
    if (finaleIdx >= 0) {
      upgradedSpreads.splice(finaleIdx, 0, structuredClone(defaultMemories));
    } else {
      upgradedSpreads.push(structuredClone(defaultMemories));
    }
  }

  const hasFinaleSpread = upgradedSpreads.some((sp) => sp.theme === 'finale');
  const defaultFinale = DEFAULT_SCRAPBOOK.spreads.find((sp) => sp.theme === 'finale');
  if (!hasFinaleSpread && defaultFinale) {
    upgradedSpreads.push(structuredClone(defaultFinale));
  }

  const hasDenimSpread = upgradedSpreads.some(
    (sp) => sp.id === 'spread-denim' || sp.theme === 'denim'
  );
  const defaultDenim = DEFAULT_SCRAPBOOK.spreads.find(
    (sp) => sp.id === 'spread-denim' || sp.theme === 'denim'
  );
  if (!hasDenimSpread && defaultDenim) {
    upgradedSpreads.push(structuredClone(defaultDenim));
  }

  return {
    ...DEFAULT_SCRAPBOOK,
    ...candidate,
    version: 28,
    monochromeMode: Boolean(candidate.monochromeMode),
    recipientName,
    coverColor,
    coverPhoto: candidate.coverPhoto || '',
    coverPhotoFit: candidate.coverPhotoFit || { scale: 1, offsetX: 0, offsetY: 0 },
    coverLabel:
      !candidate.coverLabel || candidate.coverLabel === 'A Handmade Birthday Keepsake'
        ? 'Happy 16th Birthday'
        : candidate.coverLabel,
    coverYear: (candidate.coverYear || DEFAULT_SCRAPBOOK.coverYear)
      .replace(/December 08/g, 'December 28')
      .replace(/Dec 08/g, 'Dec 28'),
    backCoverNote: candidate.backCoverNote || DEFAULT_SCRAPBOOK.backCoverNote,
    spreads: upgradedSpreads,
  };
}

export default function App() {
  const [book, setBook] = useState<ScrapbookBook>(DEFAULT_SCRAPBOOK);
  const [isLoaded, setIsLoaded] = useState(false);
  // 0 = closed hardcover; 1..spreads.length = open two-page spread
  const [openSheet, setOpenSheet] = useState(0);
  const isEditMode = false;
  const selectedItem: SelectedItemRef | null = null;
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [secretModal, setSecretModal] = useState<SecretModalPayload | null>(null);
  const [playableModal, setPlayableModal] = useState<PlayableModalKind | null>(null);
  const [discoveredEggs, setDiscoveredEggs] = useState<Record<string, boolean>>({});
  const [openedEnvelope, setOpenedEnvelope] = useState(false);
  const [harrySpellOpen, setHarrySpellOpen] = useState(false);
  const [dobbyFreed, setDobbyFreed] = useState(false);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        try {
          const seeded = await fetchSeedBackup();
          if (!active) return;
          setBook(seeded);
          await saveScrapbook(seeded);
          try {
            localStorage.setItem(SEED_MARKER_KEY, SEED_BACKUP_VERSION);
          } catch {
            // Ignore localStorage quota issues
          }
        } catch {
          const saved = await loadScrapbook();
          if (!active) return;
          if (saved && Array.isArray(saved.spreads) && saved.spreads.length > 0) {
            setBook(stripButterflyPopup(normalizeBook(saved)));
          } else {
            setBook(stripButterflyPopup(DEFAULT_SCRAPBOOK));
          }
        }
      } catch {
        if (active) {
          setBook(stripButterflyPopup(DEFAULT_SCRAPBOOK));
        }
      } finally {
        if (active) {
          setIsLoaded(true);
        }
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        setOpenSheet((prev) => Math.min(book.spreads.length + 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setOpenSheet((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [book.spreads.length]);

  const isBookOpen = openSheet > 0 && openSheet <= book.spreads.length;
  const isAwayFromFrontCover = openSheet > 0;
  const safeSpreadIndex = Math.max(0, Math.min(openSheet - 1, book.spreads.length - 1));
  const activeSpread = book.spreads[safeSpreadIndex];

  const lightboxPhotos: LightboxPhotoEntry[] = useMemo(() => {
    const entries: LightboxPhotoEntry[] = [];
    for (const sp of book.spreads) {
      for (const p of sp.polaroids) {
        if (p.imageSrc) {
          entries.push({
            id: p.id,
            imageSrc: p.imageSrc,
            mediaType: p.mediaType,
            caption: p.caption,
            date: p.date,
            memoryNote: p.memoryNote,
            foodNote: p.foodNote,
            spreadTitle: sp.tabLabel,
            monochrome: Boolean(p.monochrome),
          });
        }
      }
      if (sp.filmStrip?.enabled) {
        for (const f of sp.filmStrip.frames) {
          if (f.imageSrc) {
            entries.push({
              id: f.id,
              imageSrc: f.imageSrc,
              mediaType: f.mediaType,
              caption: `${sp.tabLabel} · Film ${f.label}`,
              spreadTitle: sp.tabLabel,
              monochrome: Boolean(f.monochrome),
            });
          }
        }
      }
      if (sp.digicam?.enabled && sp.digicam.imageSrc) {
        entries.push({
          id: `digicam-${sp.id}`,
          imageSrc: sp.digicam.imageSrc,
          mediaType: sp.digicam.mediaType,
          caption: sp.digicam.caption || `${sp.tabLabel} · Digicam`,
          date: sp.digicam.dateStamp,
          spreadTitle: sp.tabLabel,
          monochrome: Boolean(sp.digicam.monochrome),
        });
      }
      if (sp.denimPhotoStrip?.frames?.length) {
        for (const f of sp.denimPhotoStrip.frames) {
          if (f.imageSrc) {
            entries.push({
              id: f.id,
              imageSrc: f.imageSrc,
              mediaType: f.mediaType,
              caption: `${sp.tabLabel} · ${f.label}`,
              spreadTitle: sp.tabLabel,
              monochrome: Boolean(f.monochrome),
            });
          }
        }
      }
      if (sp.customTexts?.finPocketPhoto1Src) {
        entries.push({
          id: `pocket-slot-${sp.id}-photo1`,
          imageSrc: sp.customTexts.finPocketPhoto1Src,
          mediaType: sp.customTexts.finPocketPhoto1MediaType === 'video' ? 'video' : 'image',
          caption: sp.customTexts.finPocketPhoto1Title || 'sweet 16 ♡',
          spreadTitle: sp.tabLabel,
          monochrome: sp.customTexts.finPocketPhoto1Mono === 'true',
        });
      }
      if (sp.customTexts?.finPocketPhoto2Src) {
        entries.push({
          id: `pocket-slot-${sp.id}-photo2`,
          imageSrc: sp.customTexts.finPocketPhoto2Src,
          mediaType: sp.customTexts.finPocketPhoto2MediaType === 'video' ? 'video' : 'image',
          caption: sp.customTexts.finPocketPhoto2Title || 'blooms ✦',
          spreadTitle: sp.tabLabel,
          monochrome: sp.customTexts.finPocketPhoto2Mono === 'true',
        });
      }
      if (sp.pocketItems?.length) {
        for (const ci of sp.pocketItems) {
          if (ci.kind === 'photo' && ci.imageSrc) {
            entries.push({
              id: `pocket-photo-${ci.id}`,
              imageSrc: ci.imageSrc,
              mediaType: ci.mediaType,
              caption: ci.title,
              memoryNote: ci.body,
              spreadTitle: sp.tabLabel,
              monochrome: Boolean(ci.monochrome),
            });
          }
        }
      }
    }
    return entries;
  }, [book.spreads]);

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxPhotoId) return null;
    const idx = lightboxPhotos.findIndex((p) => p.id === lightboxPhotoId);
    return idx >= 0 ? idx : null;
  }, [lightboxPhotoId, lightboxPhotos]);

  const noop = () => {};
  const noopUpdateSpread = (_spreadId: string, _patch: Partial<ScrapbookSpread>) => {};
  const noopUpdatePolaroid = (_spreadId: string, _id: string, _patch: Partial<PolaroidItem>) => {};
  const noopDeleteById = (_spreadId: string, _id: string) => {};
  const noopUploadById = (_spreadId: string, _id: string, _file: File) => {};
  const noopDropPhoto = (_spreadId: string, _side: PageSide, _file: File, _x: number, _y: number) => {};
  const noopUpdateNote = (_spreadId: string, _id: string, _patch: Partial<StickyNoteItem>) => {};
  const noopUpdateSticker = (_spreadId: string, _id: string, _patch: Partial<StickerItem>) => {};
  const noopUploadFile = (_spreadId: string, _file: File) => {};

  return (
    <div className="min-h-screen desk-wood text-[#221f1b] flex flex-col justify-center relative overflow-hidden">
      <VintageScrapbookBackdrop />
      {!isLoaded && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1c1612]/65 backdrop-blur-[2px]">
          <div className="px-6 py-4 bg-[#fbf8f1] border border-[#cfc3ad] shadow-2xl rounded-xs text-center">
            <p className="font-handwriting text-2xl font-bold text-[#221f1b]">
              Opening Keepsake...
            </p>
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#695e4f] mt-1">
              Loading scrapbook photos
            </p>
          </div>
        </div>
      )}

      {/* ================= FULL-DESK 3D FLIPPABLE BOOK STAGE ================= */}
      <main className="no-print relative z-10 w-full px-3 sm:px-8 lg:px-10 py-8 pb-20 flex items-center justify-center">
        <div className="flex-1 min-w-0">
          <FlippingBook
            book={book}
            openSheet={openSheet}
            isEditMode={isEditMode}
            selectedItem={selectedItem}
            discoveredEggs={discoveredEggs}
            openedEnvelope={openedEnvelope}
            onSelectItem={noop}
            onClearSelection={noop}
            onOpenLightbox={(photoId) => setLightboxPhotoId(photoId)}
            onOpenSecretModal={(payload) => setSecretModal(payload)}
            onOpenPlayableModal={(kind) => setPlayableModal(kind)}
            onMarkEggDiscovered={(eggId) =>
              setDiscoveredEggs((prev) => ({ ...prev, [eggId]: true }))
            }
            onMarkEnvelopeOpened={() => setOpenedEnvelope(true)}
            onChangeOpenSheet={setOpenSheet}
            onUpdateBookMeta={noop}
            onUploadCoverPhoto={noop}
            onClearCoverPhoto={noop}
            onUpdateSpread={noopUpdateSpread}
            onUpdatePolaroid={noopUpdatePolaroid}
            onDeletePolaroid={noopDeleteById}
            onUploadPolaroidPhoto={noopUploadById}
            onDropNewPhoto={noopDropPhoto}
            onUpdateNote={noopUpdateNote}
            onDeleteNote={noopDeleteById}
            onUpdateSticker={noopUpdateSticker}
            onDeleteSticker={noopDeleteById}
            onUploadFilmFrame={noopUploadById}
            onUploadDigicamPhoto={noopUploadFile}
            dobbyFreed={dobbyFreed}
            onFreeDobby={() => setDobbyFreed(true)}
            onTriggerHarrySpell={() => setHarrySpellOpen(true)}
          />
        </div>
      </main>

      {/* ================= DISCREET FLOATING DESK CORNERS ================= */}
      <div className="no-print fixed bottom-4 left-4 sm:left-6 z-40 flex flex-wrap items-center gap-2">
        {isAwayFromFrontCover && (
          <button
            type="button"
            onClick={() => setOpenSheet(0)}
            title="Close book cover"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#f4eee0]/95 hover:bg-[#fcf8ef] border border-[#967754] text-[#2b2017] rounded-xs shadow-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Book className="w-3.5 h-3.5 text-[#8f2e28]" />
            Cover
          </button>
        )}

        {isBookOpen && (
          <button
            type="button"
            onClick={() =>
              setBook((prev) => ({
                ...prev,
                monochromeMode: !prev.monochromeMode,
              }))
            }
            title="Toggle classic silver-gelatin monochrome filter across all scrapbook photos"
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border rounded-xs shadow-md transition-colors whitespace-nowrap cursor-pointer ${
              book.monochromeMode
                ? 'bg-[#1c1f2e] border-[#11131d] text-[#f5f3fa]'
                : 'bg-[#f4eee0]/95 border-[#967754] text-[#2b2017] hover:bg-[#fcf8ef]'
            }`}
          >
            <Contrast className="w-3.5 h-3.5" />
            {book.monochromeMode ? 'Monochrome On' : 'Monochrome'}
          </button>
        )}
      </div>

      {/* Full Printable Keepsake */}
      <div className="hidden print:block space-y-8 p-4">
        {book.spreads.map((sp) => (
          <div
            key={`print-${sp.id}`}
            className="print-spread grid grid-cols-2 border border-[#cfc4b0] h-[720px]"
          >
            <LeftPageFace
              spread={sp}
              isEditMode={false}
              onUpdateSpread={() => {}}
              onUpdatePolaroid={() => {}}
              onDeletePolaroid={() => {}}
              onUploadPolaroidPhoto={() => {}}
              onDropNewPhoto={() => {}}
              onUpdateNote={() => {}}
              onDeleteNote={() => {}}
              onUpdateSticker={() => {}}
              onDeleteSticker={() => {}}
            />
            <RightPageFace
              spread={sp}
              isEditMode={false}
              onUpdateSpread={() => {}}
              onUpdatePolaroid={() => {}}
              onDeletePolaroid={() => {}}
              onUploadPolaroidPhoto={() => {}}
              onDropNewPhoto={() => {}}
              onUpdateNote={() => {}}
              onDeleteNote={() => {}}
              onUpdateSticker={() => {}}
              onDeleteSticker={() => {}}
              onUploadFilmFrame={() => {}}
              onUploadDigicamPhoto={() => {}}
            />
          </div>
        ))}
      </div>

      {/* Enlarged Photo Album Lightbox */}
      <PhotoLightboxModal
        photos={lightboxPhotos}
        activeIndex={activeLightboxIndex}
        globalMonochrome={Boolean(book.monochromeMode)}
        onClose={() => setLightboxPhotoId(null)}
        onSelectIndex={(idx) => {
          const item = lightboxPhotos[idx];
          if (item) setLightboxPhotoId(item.id);
        }}
      />

      {/* Interactive Letters, Hedwig Owl Post, Food Treats, Easter Eggs & Final Envelope */}
      <SecretRevealModal
        payload={secretModal}
        isEditMode={isEditMode}
        onClose={() => setSecretModal(null)}
      />

      {/* Playable Scrapbook Worlds: Hogwarts House, Italian & Chaat Builders, Mini Basketball Arena */}
      <HogwartsHouseModal
        isOpen={playableModal === 'hogwarts_house'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <ItalianMealBuilderModal
        isOpen={playableModal === 'italian_builder'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <ChaatStallCustomizerModal
        isOpen={playableModal === 'chaat_customizer'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <BasketballArenaModal
        isOpen={playableModal === 'basketball_arena'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <BasketballPlaybookModal
        isOpen={playableModal === 'basketball_playbook'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <LeBronGreetingModal
        isOpen={playableModal === 'basketball_lebron'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <TicketMachineModal
        isOpen={playableModal === 'hogwarts_ticket_machine'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <DobbyWardrobeModal
        isOpen={playableModal === 'hogwarts_dobby'}
        initialFreed={dobbyFreed}
        onFreeDobby={() => setDobbyFreed(true)}
        onClose={() => setPlayableModal(null)}
      />
      <MaraudersMapModal
        isOpen={playableModal === 'hogwarts_map'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <HogwartsCastleModal
        isOpen={playableModal === 'hogwarts_castle'}
        recipientName={book.recipientName}
        isEditMode={false}
        customStories={
          (book.spreads.find((s) => s.theme === 'hogwarts') || activeSpread)?.customTexts
        }
        onClose={() => setPlayableModal(null)}
      />
      <ClassWorkModal
        isOpen={playableModal === 'hogwarts_classwork'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <PotionsBrewModal
        isOpen={playableModal === 'hogwarts_potions'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <QuidditchGameModal
        isOpen={playableModal === 'hogwarts_quidditch'}
        recipientName={book.recipientName}
        onClose={() => setPlayableModal(null)}
      />
      <PopupCakeModal
        isOpen={playableModal === 'popup_cake'}
        recipientName={book.recipientName}
        isEditMode={false}
        cakeHeadline={
          (book.spreads.find((s) => s.popupCake?.enabled && s.popupCake?.variant === 'cake')
            ?.popupCake || {
            cakeHeadline: 'Make a Sweet 16 Wish!',
          }).cakeHeadline
        }
        wishMessage={
          (book.spreads.find((s) => s.popupCake?.enabled && s.popupCake?.variant === 'cake')
            ?.popupCake || {
            wishMessage: 'Sixteen candles, zero limits—here is to our wildest, happiest chapter yet!',
          }).wishMessage
        }
        onClose={() => setPlayableModal(null)}
      />
      <HarrySpellOverlay
        isOpen={harrySpellOpen}
        recipientName={book.recipientName}
        isEditMode={false}
        spellWish={
          (book.spreads.find((s) => s.theme === 'hogwarts') || activeSpread)?.customTexts
            ?.spellWish
        }
        onClose={() => setHarrySpellOpen(false)}
      />
    </div>
  );
}
