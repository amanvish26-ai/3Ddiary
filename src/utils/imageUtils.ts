export interface ProcessImageOptions {
  maxDimension?: number;
  preserveTransparency?: boolean;
  quality?: number;
}

/**
 * Compresses and resizes user-uploaded photos or custom PNG stickers
 * so they fit comfortably in localStorage while staying sharp on retina screens.
 */
export async function processImageFile(
  file: File,
  options: ProcessImageOptions = {}
): Promise<string> {
  const {
    maxDimension = 1360,
    preserveTransparency = false,
    quality = 0.86,
  } = options;

  const isSvg = file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg');
  if (isSvg) {
    return readFileAsDataUrl(file);
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(rawDataUrl);

  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return rawDataUrl;
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  if (preserveTransparency || file.type === 'image/png' || file.type === 'image/webp') {
    const usePng = preserveTransparency;
    if (usePng) {
      return canvas.toDataURL('image/png');
    }
    // For photos that came in as PNG, check if JPEG saves substantial space
    const jpegUrl = canvas.toDataURL('image/jpeg', quality);
    const pngUrl = canvas.toDataURL('image/png');
    return jpegUrl.length < pngUrl.length ? jpegUrl : pngUrl;
  }

  return canvas.toDataURL('image/jpeg', quality);
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read file as data URL.'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('File read error.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to decode image.'));
    img.src = src;
  });
}

export function createId(prefix: string): string {
  const randomPart = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${randomPart}`;
}
