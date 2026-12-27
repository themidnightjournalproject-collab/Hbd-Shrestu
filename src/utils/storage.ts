import { ScrapbookBook, ScrapbookCheckpoint } from '../types/scrapbook';

const DB_NAME = 'birthday-keepsake-scrapbook-db';
const DB_VERSION = 1;
const STORE_STATE = 'scrapbook_state';
const STORE_CHECKPOINTS = 'scrapbook_checkpoints';
const ACTIVE_KEY = 'active_book';
const LOCAL_META_KEY = 'birthday_keepsake_last_saved';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_STATE)) {
        db.createObjectStore(STORE_STATE);
      }
      if (!db.objectStoreNames.contains(STORE_CHECKPOINTS)) {
        db.createObjectStore(STORE_CHECKPOINTS, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadScrapbook(): Promise<ScrapbookBook | null> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_STATE, 'readonly');
      const store = tx.objectStore(STORE_STATE);
      const req = store.get(ACTIVE_KEY);
      req.onsuccess = () => resolve((req.result as ScrapbookBook) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function saveScrapbook(book: ScrapbookBook): Promise<void> {
  const payload: ScrapbookBook = {
    ...book,
    updatedAt: new Date().toISOString(),
  };
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_STATE, 'readwrite');
    const store = tx.objectStore(STORE_STATE);
    const req = store.put(payload, ACTIVE_KEY);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
  try {
    localStorage.setItem(LOCAL_META_KEY, payload.updatedAt);
  } catch {
    // Ignore storage quota issues for the lightweight timestamp mirror
  }
}

export function countAttachedPhotos(book: ScrapbookBook): number {
  let count = book.coverPhoto ? 1 : 0;
  for (const spread of book.spreads) {
    count += spread.polaroids.filter((p) => Boolean(p.imageSrc)).length;
    if (spread.filmStrip.enabled) {
      count += spread.filmStrip.frames.filter((f) => Boolean(f.imageSrc)).length;
    }
    if (spread.digicam.enabled && spread.digicam.imageSrc) {
      count += 1;
    }
    if (spread.denimPhotoStrip?.frames?.length) {
      count += spread.denimPhotoStrip.frames.filter((f) => Boolean(f.imageSrc)).length;
    }
    if (spread.pocketItems?.length) {
      count += spread.pocketItems.filter((ci) => ci.kind === 'photo' && Boolean(ci.imageSrc)).length;
    }
    if (spread.customTexts?.finPocketPhoto1Src) count += 1;
    if (spread.customTexts?.finPocketPhoto2Src) count += 1;
  }
  return count;
}

export async function listCheckpoints(): Promise<ScrapbookCheckpoint[]> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CHECKPOINTS, 'readonly');
      const store = tx.objectStore(STORE_CHECKPOINTS);
      const req = store.getAll();
      req.onsuccess = () => {
        const items = (req.result as ScrapbookCheckpoint[]) || [];
        items.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function createCheckpoint(
  book: ScrapbookBook,
  label: string
): Promise<ScrapbookCheckpoint> {
  const checkpoint: ScrapbookCheckpoint = {
    id: `cp-${Date.now()}`,
    label: label.trim() || 'Saved Checkpoint',
    savedAt: new Date().toISOString(),
    spreadCount: book.spreads.length,
    photoCount: countAttachedPhotos(book),
    book: structuredClone(book),
  };

  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_CHECKPOINTS, 'readwrite');
    const store = tx.objectStore(STORE_CHECKPOINTS);
    const req = store.put(checkpoint);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });

  // Keep most recent 12 checkpoints so IndexedDB stays tidy
  const all = await listCheckpoints();
  if (all.length > 12) {
    const excess = all.slice(12);
    const tx = db.transaction(STORE_CHECKPOINTS, 'readwrite');
    const store = tx.objectStore(STORE_CHECKPOINTS);
    for (const item of excess) {
      store.delete(item.id);
    }
  }

  return checkpoint;
}

export async function deleteCheckpoint(id: string): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_CHECKPOINTS, 'readwrite');
    const store = tx.objectStore(STORE_CHECKPOINTS);
    const req = store.delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export function exportScrapbookBackup(book: ScrapbookBook): void {
  const backupEnvelope = {
    app: 'The Birthday Keepsake',
    exportedAt: new Date().toISOString(),
    book,
  };
  const json = JSON.stringify(backupEnvelope, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const datePart = new Date().toISOString().slice(0, 10);
  const safeName = (book.recipientName || 'friend')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${safeName || 'birthday'}-scrapbook-backup-${datePart}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function parseBackupFile(file: File): Promise<ScrapbookBook> {
  const text = await file.text();
  const parsed = JSON.parse(text);
  const candidate = parsed?.book ? parsed.book : parsed;
  if (
    !candidate ||
    typeof candidate !== 'object' ||
    !Array.isArray(candidate.spreads) ||
    candidate.spreads.length === 0
  ) {
    throw new Error('This file does not look like a valid scrapbook backup.');
  }
  return candidate as ScrapbookBook;
}
