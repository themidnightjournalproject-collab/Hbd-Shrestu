/**
 * Reads an uploaded image File and downscales/compresses it cleanly on an
 * offscreen canvas so high-res phone photos save rapidly in IndexedDB and
 * keep JSON backup files fast and portable.
 */
export async function processUploadedPhoto(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (JPG, PNG, or WebP).');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read the selected photo.'));
    reader.readAsDataURL(file);
  });

  // Skip resizing tiny images (< 220 KB) to preserve crisp transparency/details
  if (file.size < 220 * 1024) {
    return dataUrl;
  }

  return await new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1400;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const compressed = canvas.toDataURL(outputType, 0.85);
      resolve(compressed);
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export function classifyAspectRatio(
  width: number,
  height: number
): 'portrait' | 'square' | 'landscape' {
  if (!width || !height) return 'square';
  const ratio = width / height;
  if (ratio >= 1.18) return 'landscape';
  if (ratio <= 0.86) return 'portrait';
  return 'square';
}

export async function detectMediaAspect(
  src: string,
  mediaType?: 'image' | 'video'
): Promise<'portrait' | 'square' | 'landscape'> {
  if (!src) return 'square';
  if (mediaType === 'video' || src.startsWith('data:video/') || src.startsWith('blob:')) {
    return await new Promise((resolve) => {
      const vid = document.createElement('video');
      vid.preload = 'metadata';
      vid.onloadedmetadata = () => {
        resolve(classifyAspectRatio(vid.videoWidth, vid.videoHeight));
      };
      vid.onerror = () => resolve('square');
      vid.src = src;
    });
  }

  return await new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve(classifyAspectRatio(img.naturalWidth, img.naturalHeight));
    };
    img.onerror = () => resolve('square');
    img.src = src;
  });
}

