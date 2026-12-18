export type PaperStyle =
  | 'linen-cover'
  | 'vellum'
  | 'cream'
  | 'lined'
  | 'dotted'
  | 'grid'
  | 'kraft';

export type PhotoFrameStyle = 'polaroid' | 'taped' | 'deckled' | 'clean';

export interface CustomStickerAsset {
  id: string;
  name: string;
  dataUrl: string;
  createdAt: number;
}

export interface PlacedSticker {
  id: string;
  /** Built-in sticker ID (e.g. 'builtin:wax-heart') or custom sticker ID */
  stickerId: string;
  /** X position as percentage (0 - 100) of page width */
  x: number;
  /** Y position as percentage (0 - 100) of page height */
  y: number;
  /** Width as percentage (8 - 55) of page width */
  width: number;
  /** Rotation in degrees (-180 to 180) */
  rotation: number;
  zIndex: number;
}

export interface PagePhoto {
  id: string;
  dataUrl: string;
  caption: string;
  dateLabel: string;
  frameStyle: PhotoFrameStyle;
  rotation: number;
}

export type PageKind = 'cover' | 'dedication' | 'photo' | 'scrapbook';

export type PageWidgetKind = 'secret-pocket' | 'song-card' | 'memory-chips';

export interface NotebookPage {
  id: string;
  kind: PageKind;
  title: string;
  subtitle?: string;
  paperStyle: PaperStyle;
  note: string;
  dateStamp?: string;
  /** Whether this page includes a dedicated photo dropzone/frame */
  hasPhotoSlot: boolean;
  photo: PagePhoto | null;
  stickers: PlacedSticker[];
  /** Built-in cover cannot be deleted or reordered past index 0 */
  isCover?: boolean;
  /** Optional rich stationery widget so pages feel full & interactive */
  widget?: PageWidgetKind;
  secretNote?: string;
  songTitle?: string;
  songArtist?: string;
  chips?: string[];
  postmark?: string;
}

export interface EnvelopeMeta {
  toLabel: string;
  fromLabel: string;
  sealInitial: string;
}

export interface KeepsakeState {
  version: number;
  pages: NotebookPage[];
  customStickers: CustomStickerAsset[];
  envelopeMeta: EnvelopeMeta;
  updatedAt: number;
}

export type IntroPhase =
  | 'sealed'
  | 'unsealing'
  | 'sliding'
  | 'fanned'
  | 'settling'
  | 'opened';
