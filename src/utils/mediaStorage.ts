import { processUploadedPhoto } from './imageUtils';

const VIDEO_DB_NAME = 'birthday-keepsake-videos-db';
const VIDEO_DB_VERSION = 1;
const VIDEO_STORE = 'video_blobs';
export const IDB_VIDEO_PREFIX = 'idb-video:';
const MAX_VIDEO_BYTES = 120 * 1024 * 1024; // 120 MB safety cap

const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i;

const resolvedUrlCache = new Map<string, string>();
const inflightLoads = new Map<string, Promise<string | null>>();

function openVideoDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(VIDEO_DB_NAME, VIDEO_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(VIDEO_STORE)) {
        db.createObjectStore(VIDEO_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function isVideoFile(file: File): boolean {
  if (file.type && file.type.startsWith('video/')) return true;
  return VIDEO_EXT_RE.test(file.name);
}

export function isImageFile(file: File): boolean {
  return Boolean(file.type && file.type.startsWith('image/'));
}

export function isMediaFile(file: File): boolean {
  return isImageFile(file) || isVideoFile(file);
}

export function isVideoSrc(src?: string | null, mediaType?: 'image' | 'video'): boolean {
  if (mediaType === 'video') return true;
  if (!src) return false;
  return (
    src.startsWith(IDB_VIDEO_PREFIX) ||
    src.startsWith('data:video/') ||
    VIDEO_EXT_RE.test(src)
  );
}

export async function saveVideoBlob(blob: Blob): Promise<string> {
  if (blob.size > MAX_VIDEO_BYTES) {
    throw new Error('Video is larger than 120 MB. Please choose a shorter clipping.');
  }
  const id = `vid-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const key = `${IDB_VIDEO_PREFIX}${id}`;

  const db = await openVideoDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(VIDEO_STORE, 'readwrite');
    const store = tx.objectStore(VIDEO_STORE);
    const req = store.put(blob, key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });

  // Prime in-memory object URL cache immediately for instant playback
  const objectUrl = URL.createObjectURL(blob);
  resolvedUrlCache.set(key, objectUrl);
  return key;
}

export async function resolveMediaUrl(src?: string | null): Promise<string | null> {
  if (!src) return null;
  if (!src.startsWith(IDB_VIDEO_PREFIX)) return src;

  const cached = resolvedUrlCache.get(src);
  if (cached) return cached;

  const inflight = inflightLoads.get(src);
  if (inflight) return inflight;

  const loader = (async () => {
    try {
      const db = await openVideoDb();
      const blob = await new Promise<Blob | null>((resolve, reject) => {
        const tx = db.transaction(VIDEO_STORE, 'readonly');
        const store = tx.objectStore(VIDEO_STORE);
        const req = store.get(src);
        req.onsuccess = () => resolve((req.result as Blob) ?? null);
        req.onerror = () => reject(req.error);
      });
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      resolvedUrlCache.set(src, url);
      return url;
    } catch {
      return null;
    } finally {
      inflightLoads.delete(src);
    }
  })();

  inflightLoads.set(src, loader);
  return loader;
}

export async function deleteVideoBlob(src?: string | null): Promise<void> {
  if (!src || !src.startsWith(IDB_VIDEO_PREFIX)) return;
  const cached = resolvedUrlCache.get(src);
  if (cached) {
    URL.revokeObjectURL(cached);
    resolvedUrlCache.delete(src);
  }
  try {
    const db = await openVideoDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(VIDEO_STORE, 'readwrite');
      const store = tx.objectStore(VIDEO_STORE);
      const req = store.delete(src);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore cleanup error
  }
}

export async function processUploadedMedia(
  file: File
): Promise<{ src: string; mediaType: 'image' | 'video' }> {
  if (isVideoFile(file)) {
    const src = await saveVideoBlob(file);
    return { src, mediaType: 'video' };
  }
  if (isImageFile(file)) {
    const src = await processUploadedPhoto(file);
    return { src, mediaType: 'image' };
  }
  throw new Error('Please choose a photo (JPG, PNG, WebP) or video clipping (MP4, WebM, MOV).');
}
