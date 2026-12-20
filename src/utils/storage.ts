import { createStarterKeepsakeState } from '../data/starterNotebook';
import type { KeepsakeState } from '../types/keepsake';

const STORAGE_KEY = 'our_little_keepsake_v1';

export function loadKeepsakeState(): KeepsakeState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createStarterKeepsakeState();
    }
    const parsed = JSON.parse(raw) as KeepsakeState;
    if (!parsed || !Array.isArray(parsed.pages) || parsed.pages.length === 0) {
      return createStarterKeepsakeState();
    }
    const starter = createStarterKeepsakeState();
    const starterById = new Map(starter.pages.map((p) => [p.id, p]));
    const isOldVersion = (parsed.version ?? 1) < starter.version;

    // For version < 8, use the refreshed curated keepsake pages while preserving custom photos
    if ((parsed.version ?? 1) < 8) {
      const existingFirstPhoto = parsed.pages.find((p) => p.id === 'page-first-photo')?.photo;
      const existingSecondPhoto = parsed.pages.find((p) => p.id === 'page-pressed-moments')?.photo;
      const upgradedPages = starter.pages.map((seed) => {
        if (seed.id === 'page-first-photo' && existingFirstPhoto?.dataUrl) {
          return {
            ...seed,
            photo: existingFirstPhoto,
          };
        }
        if (seed.id === 'page-pressed-moments' && existingSecondPhoto?.dataUrl) {
          return {
            ...seed,
            photo: existingSecondPhoto,
          };
        }
        return seed;
      });
      const prevMeta = parsed.envelopeMeta ?? starter.envelopeMeta;
      const shouldUpdateToLabel =
        prevMeta.toLabel === 'For My Favorite Person' ||
        prevMeta.toLabel === 'Something kept just for you';

      return {
        version: starter.version,
        pages: upgradedPages,
        customStickers: Array.isArray(parsed.customStickers) ? parsed.customStickers : [],
        envelopeMeta: {
          ...prevMeta,
          toLabel: shouldUpdateToLabel ? 'For My Flawless Person' : prevMeta.toLabel,
        },
        updatedAt: Date.now(),
      };
    }

    const pages = parsed.pages.map((p) => {
      const seed = starterById.get(p.id);
      let nextPage = p;

      if (p.id === 'page-first-photo') {
        const existingPhoto = p.photo ?? seed?.photo ?? null;
        if (existingPhoto && !existingPhoto.dataUrl) {
          nextPage = {
            ...nextPage,
            hasPhotoSlot: true,
            photo: {
              ...existingPhoto,
              dataUrl: '/adya-first-photo.jpg',
            },
          };
        }
      }

      if (isOldVersion && seed) {
        nextPage = {
          ...nextPage,
          widget: nextPage.widget ?? seed.widget,
          secretNote: nextPage.secretNote ?? seed.secretNote,
          songTitle: nextPage.songTitle ?? seed.songTitle,
          songArtist: nextPage.songArtist ?? seed.songArtist,
          chips: nextPage.chips ?? seed.chips,
          postmark: nextPage.postmark ?? seed.postmark,
        };
      }

      return nextPage;
    });

    const prevMeta = parsed.envelopeMeta ?? {
      toLabel: 'For My Flawless Person',
      fromLabel: 'Kept with love',
      sealInitial: '♥',
    };
    const shouldUpdateToLabel =
      (parsed.version ?? 1) < 4 &&
      (prevMeta.toLabel === 'For My Favorite Person' ||
        prevMeta.toLabel === 'Something kept just for you');

    return {
      version: starter.version,
      pages,
      customStickers: Array.isArray(parsed.customStickers) ? parsed.customStickers : [],
      envelopeMeta: {
        ...prevMeta,
        toLabel: shouldUpdateToLabel ? 'For My Flawless Person' : prevMeta.toLabel,
      },
      updatedAt: parsed.updatedAt ?? Date.now(),
    };
  } catch {
    return createStarterKeepsakeState();
  }
}

export function saveKeepsakeState(state: KeepsakeState): { ok: boolean; error?: string } {
  try {
    const serialized = JSON.stringify({
      ...state,
      updatedAt: Date.now(),
    });
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof DOMException && err.name === 'QuotaExceededError'
        ? 'Browser storage is full. Try exporting a JSON backup or using fewer/smaller images.'
        : 'Could not save changes to browser storage.';
    return { ok: false, error: message };
  }
}

export function resetKeepsakeStorage(): KeepsakeState {
  const starter = createStarterKeepsakeState();
  saveKeepsakeState(starter);
  return starter;
}

export function exportKeepsakeJson(state: KeepsakeState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const datePart = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `our-keepsake-${datePart}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function importKeepsakeJson(file: File): Promise<KeepsakeState> {
  const text = await file.text();
  const parsed = JSON.parse(text) as KeepsakeState;
  if (!parsed || !Array.isArray(parsed.pages) || parsed.pages.length === 0) {
    throw new Error('Invalid keepsake backup file.');
  }
  const hasCover = parsed.pages.some((p) => p.isCover);
  if (!hasCover) {
    parsed.pages[0].isCover = true;
  }
  return {
    version: parsed.version ?? 1,
    pages: parsed.pages,
    customStickers: Array.isArray(parsed.customStickers) ? parsed.customStickers : [],
    envelopeMeta: parsed.envelopeMeta ?? {
      toLabel: 'For My Flawless Person',
      fromLabel: 'Kept with love',
      sealInitial: '♥',
    },
    updatedAt: Date.now(),
  };
}
