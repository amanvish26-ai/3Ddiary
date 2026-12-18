import React, { useRef, useState } from 'react';
import {
  Camera,
  Disc3,
  Heart,
  ImagePlus,
  Mail,
  Music,
  RefreshCw,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import type {
  CustomStickerAsset,
  NotebookPage,
  PhotoFrameStyle,
  PlacedSticker,
} from '../types/keepsake';
import { StickerLayer } from './StickerLayer';
import './PageCanvas.css';

interface PageCanvasProps {
  page: NotebookPage;
  pageNumberLabel?: string;
  isLastPage?: boolean;
  side: 'left' | 'right' | 'single';
  customStickers: CustomStickerAsset[];
  selectedStickerId: string | null;
  viewMode: boolean;
  isInteractive: boolean;
  onSelectSticker: (stickerInstanceId: string | null) => void;
  onUpdatePage: (pageId: string, patch: Partial<NotebookPage>) => void;
  onUploadPhotoToPage: (pageId: string, file: File) => void;
  onRemovePhotoFromPage: (pageId: string) => void;
  onUpdateSticker: (
    pageId: string,
    stickerInstanceId: string,
    patch: Partial<PlacedSticker>
  ) => void;
  onBringStickerForward: (pageId: string, stickerInstanceId: string) => void;
  onDuplicateSticker: (pageId: string, stickerInstanceId: string) => void;
  onDeleteSticker: (pageId: string, stickerInstanceId: string) => void;
  onOpenStickersDrawer?: () => void;
}

const FRAME_CYCLE: PhotoFrameStyle[] = ['polaroid', 'taped', 'deckled', 'clean'];

export const PageCanvas: React.FC<PageCanvasProps> = ({
  page,
  pageNumberLabel,
  isLastPage = false,
  side,
  customStickers,
  selectedStickerId,
  viewMode,
  isInteractive,
  onSelectSticker,
  onUpdatePage,
  onUploadPhotoToPage,
  onRemovePhotoFromPage,
  onUpdateSticker,
  onBringStickerForward,
  onDuplicateSticker,
  onDeleteSticker,
  onOpenStickersDrawer,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  const [vinylSpinning, setVinylSpinning] = useState(false);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadPhotoToPage(page.id, file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    if (viewMode || !page.hasPhotoSlot) return;
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onUploadPhotoToPage(page.id, file);
    }
  };

  const cycleFrameStyle = () => {
    if (!page.photo) return;
    const idx = FRAME_CYCLE.indexOf(page.photo.frameStyle);
    const nextStyle = FRAME_CYCLE[(idx + 1) % FRAME_CYCLE.length];
    onUpdatePage(page.id, {
      photo: { ...page.photo, frameStyle: nextStyle },
    });
  };

  const hasUploadedPhoto = Boolean(page.photo?.dataUrl);

  return (
    <div
      className={`page-canvas paper-${page.paperStyle} side-${side} kind-${page.kind}`}
      onClick={() => {
        if (isInteractive && selectedStickerId) {
          onSelectSticker(null);
        }
      }}
    >
      {/* Paper grain, watercolor blush, botanical corner & spine shading */}
      <div className="page-paper-overlay" aria-hidden="true" />
      <div className="page-spine-shadow" aria-hidden="true" />
      {page.kind !== 'cover' && (
        <>
          <div className="page-watercolor-wash" aria-hidden="true" />
          <div className="page-crimson-border" aria-hidden="true" />
          <svg
            viewBox="0 0 120 120"
            className="page-botanical-corner"
            aria-hidden="true"
          >
            <g
              stroke="rgba(168, 72, 86, 0.28)"
              strokeWidth="1.25"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M12 108 Q26 62 72 28" />
              <path d="M26 76 Q14 58 20 44" />
              <path d="M36 62 Q54 62 62 52" />
              <path d="M52 44 Q46 28 56 18" />
            </g>
            <circle cx="74" cy="26" r="5" fill="rgba(202, 76, 94, 0.24)" />
            <circle cx="19" cy="42" r="3.8" fill="rgba(202, 76, 94, 0.2)" />
            <circle cx="57" cy="17" r="3.2" fill="rgba(218, 174, 112, 0.28)" />
          </svg>
          <svg
            viewBox="0 0 90 90"
            className="page-botanical-top-right"
            aria-hidden="true"
          >
            <path
              d="M78 12 Q52 24 38 56"
              stroke="rgba(168, 72, 86, 0.24)"
              strokeWidth="1.2"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="36" cy="58" r="4.5" fill="rgba(202, 76, 94, 0.22)" />
            <circle cx="58" cy="24" r="3" fill="rgba(218, 174, 112, 0.26)" />
          </svg>
        </>
      )}

      {/* Optional Vintage Postmark Stamp */}
      {page.postmark && page.kind !== 'cover' && (
        <div className="page-postmark-stamp" aria-hidden="true">
          <span>{page.postmark}</span>
        </div>
      )}

      {/* Cover Layout */}
      {page.kind === 'cover' ? (
        <div className="cover-layout">
          <div className="cover-foil-border">
            <div className="cover-top-badge">
              <Sparkles size={12} />
              <span>{page.dateStamp || 'Volume I'}</span>
            </div>

            <div className="cover-title-block">
              {viewMode || !isInteractive ? (
                <h2 className="cover-title">{page.title}</h2>
              ) : (
                <input
                  type="text"
                  className="cover-title-input"
                  value={page.title}
                  aria-label="Cover title"
                  onChange={(e) => onUpdatePage(page.id, { title: e.target.value })}
                />
              )}

              {viewMode || !isInteractive ? (
                <p className="cover-subtitle">{page.subtitle}</p>
              ) : (
                <input
                  type="text"
                  className="cover-subtitle-input"
                  value={page.subtitle ?? ''}
                  placeholder="Add a romantic subtitle..."
                  aria-label="Cover subtitle"
                  onChange={(e) => onUpdatePage(page.id, { subtitle: e.target.value })}
                />
              )}
            </div>

            <div className="cover-emblem-window">
              <div className="cover-embossed-crest">
                <Heart size={28} />
                <span>Open to Page 1</span>
              </div>
            </div>

            <p className="cover-bottom-note">{page.note}</p>
          </div>
        </div>
      ) : (
        /* Inner Scrapbook / Photo / Dedication Page Layout */
        <div className="inner-page-layout">
          {/* Header row */}
          <header className="page-header-row">
            <div className="page-title-group">
              {viewMode || !isInteractive ? (
                <h3 className="page-heading">{page.title}</h3>
              ) : (
                <input
                  type="text"
                  className="page-heading-input"
                  value={page.title}
                  aria-label="Page title"
                  onChange={(e) => onUpdatePage(page.id, { title: e.target.value })}
                />
              )}
              {page.subtitle !== undefined &&
                (viewMode || !isInteractive ? (
                  page.subtitle ? <span className="page-subheading">{page.subtitle}</span> : null
                ) : (
                  <input
                    type="text"
                    className="page-subheading-input"
                    value={page.subtitle}
                    placeholder="Add subtitle..."
                    aria-label="Page subtitle"
                    onChange={(e) => onUpdatePage(page.id, { subtitle: e.target.value })}
                  />
                ))}
            </div>

            <div className="page-meta-right">
              {viewMode || !isInteractive ? (
                page.dateStamp ? (
                  <span className="page-date-stamp">{page.dateStamp}</span>
                ) : null
              ) : (
                <input
                  type="text"
                  className="page-date-input"
                  value={page.dateStamp ?? ''}
                  placeholder="Date"
                  aria-label="Page date stamp"
                  onChange={(e) => onUpdatePage(page.id, { dateStamp: e.target.value })}
                />
              )}
            </div>
          </header>

          {/* Optional Photo Frame / Dropzone */}
          {page.hasPhotoSlot && (
            <div
              className={`photo-slot-wrapper ${isDragOver ? 'is-drag-over' : ''}`}
              onDragOver={(e) => {
                if (viewMode || !isInteractive) return;
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only-input"
                onChange={handleFilePick}
              />

              {hasUploadedPhoto && page.photo ? (
                <div
                  className={`photo-frame frame-${page.photo.frameStyle}`}
                  style={{ transform: `rotate(${page.photo.rotation}deg)` }}
                >
                  <div className="photo-media-box">
                    <img
                      src={page.photo.dataUrl}
                      alt={page.photo.caption || page.title}
                      className="photo-img"
                      draggable={false}
                    />
                    {!viewMode && isInteractive && (
                      <div className="photo-hover-toolbar">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          title="Replace photo"
                        >
                          <RefreshCw size={13} />
                          <span>Replace</span>
                        </button>
                        <button
                          type="button"
                          onClick={cycleFrameStyle}
                          title="Change frame style"
                        >
                          <Wand2 size={13} />
                          <span>{page.photo.frameStyle}</span>
                        </button>
                        <button
                          type="button"
                          className="is-danger"
                          onClick={() => onRemovePhotoFromPage(page.id)}
                          title="Remove photo"
                          aria-label="Remove photo"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>

                  {page.photo.frameStyle !== 'clean' && (
                    <div className="photo-caption-strip">
                      {viewMode || !isInteractive ? (
                        <>
                          <span className="photo-caption-text">
                            {page.photo.caption}
                          </span>
                          {page.photo.dateLabel && (
                            <span className="photo-date-label">
                              {page.photo.dateLabel}
                            </span>
                          )}
                        </>
                      ) : (
                        <>
                          <input
                            type="text"
                            className="photo-caption-input"
                            value={page.photo.caption}
                            placeholder="Write a sweet caption..."
                            aria-label="Photo caption"
                            onChange={(e) =>
                              onUpdatePage(page.id, {
                                photo: { ...page.photo!, caption: e.target.value },
                              })
                            }
                          />
                          <input
                            type="text"
                            className="photo-date-input"
                            value={page.photo.dateLabel}
                            placeholder="Date"
                            aria-label="Photo date label"
                            onChange={(e) =>
                              onUpdatePage(page.id, {
                                photo: { ...page.photo!, dateLabel: e.target.value },
                              })
                            }
                          />
                        </>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                /* Empty Photo Dropzone (or tasteful View Mode keepsake frame) */
                <div
                  className={`photo-empty-polaroid ${viewMode ? 'is-view-mode' : ''}`}
                  onClick={() => {
                    if (!viewMode && isInteractive) {
                      fileInputRef.current?.click();
                    }
                  }}
                  role={!viewMode && isInteractive ? 'button' : undefined}
                  tabIndex={!viewMode && isInteractive ? 0 : -1}
                  onKeyDown={(e) => {
                    if (!viewMode && isInteractive && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                >
                  <div className="photo-empty-aperture">
                    <div className="photo-empty-icon-circle">
                      {viewMode ? <Heart size={22} /> : <ImagePlus size={22} />}
                    </div>
                    <p className="photo-empty-title">
                      {viewMode
                        ? 'A space saved for a favorite memory'
                        : page.id === 'page-first-photo'
                          ? 'Upload the first photo here'
                          : 'Drop a photo here or click to add'}
                    </p>
                    {!viewMode && (
                      <span className="photo-empty-hint">
                        <Camera size={12} />
                        <span>JPG, PNG, or WebP · Saved locally</span>
                      </span>
                    )}
                  </div>
                  <div className="photo-caption-strip">
                    <span className="photo-caption-text">
                      {page.photo?.caption ||
                        (page.id === 'page-first-photo'
                          ? 'Your very first photo to me ♥'
                          : 'Our next memory...')}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Handwritten Note Area */}
          <div
            className={`page-note-area ${
              page.hasPhotoSlot ? 'is-compact' : 'is-expanded'
            }`}
          >
            {viewMode || !isInteractive ? (
              <p className="page-note-display">{page.note}</p>
            ) : (
              <textarea
                className="page-note-textarea"
                value={page.note}
                placeholder="Write a memory, quote, or little note..."
                aria-label="Page handwritten note"
                rows={page.hasPhotoSlot ? 3 : 5}
                onChange={(e) => onUpdatePage(page.id, { note: e.target.value })}
              />
            )}
          </div>

          {/* Enriched Handmade Stationery Widgets */}
          {page.widget === 'secret-pocket' && (
            <div
              className={`widget-secret-pocket ${secretOpen ? 'is-open' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                if (isInteractive) setSecretOpen((o) => !o);
              }}
            >
              <div className="secret-pocket-header">
                <Mail size={14} />
                <span>
                  {secretOpen ? 'Tucked P.S. Note' : 'Tap to peek inside mini pocket'}
                </span>
              </div>
              {secretOpen && (
                <div
                  className="secret-pocket-card"
                  onClick={(e) => e.stopPropagation()}
                >
                  {viewMode || !isInteractive ? (
                    <p>{page.secretNote}</p>
                  ) : (
                    <textarea
                      value={page.secretNote ?? ''}
                      rows={3}
                      aria-label="Secret pocket note"
                      onChange={(e) =>
                        onUpdatePage(page.id, { secretNote: e.target.value })
                      }
                    />
                  )}
                </div>
              )}
            </div>
          )}

          {page.widget === 'song-card' && (
            <div
              className={`widget-song-card ${vinylSpinning ? 'is-spinning' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                if (isInteractive) setVinylSpinning((s) => !s);
              }}
            >
              <div className="song-vinyl-disc" aria-hidden="true">
                <Disc3 size={22} />
              </div>
              <div
                className="song-meta"
                onClick={(e) => {
                  if (!viewMode && isInteractive) e.stopPropagation();
                }}
              >
                {viewMode || !isInteractive ? (
                  <>
                    <strong className="song-title">{page.songTitle}</strong>
                    <span className="song-artist">{page.songArtist}</span>
                  </>
                ) : (
                  <>
                    <input
                      type="text"
                      className="song-title-input"
                      value={page.songTitle ?? ''}
                      aria-label="Song title"
                      onChange={(e) =>
                        onUpdatePage(page.id, { songTitle: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      className="song-artist-input"
                      value={page.songArtist ?? ''}
                      aria-label="Song artist or note"
                      onChange={(e) =>
                        onUpdatePage(page.id, { songArtist: e.target.value })
                      }
                    />
                  </>
                )}
              </div>
              <span className="song-play-pill">
                <Music size={12} />
                <span>{vinylSpinning ? 'Spinning' : 'Tap'}</span>
              </span>
            </div>
          )}

          {page.widget === 'memory-chips' && page.chips && page.chips.length > 0 && (
            <div className="widget-memory-chips">
              {page.chips.map((chip, idx) => (
                <span key={idx} className="memory-keepsake-chip">
                  <Heart size={10} />
                  <span>{chip}</span>
                </span>
              ))}
            </div>
          )}

          {isLastPage && (
            <div className="page-author-signature">
              <span>— From Aman Sharma ♥</span>
            </div>
          )}

          {/* Subtle bottom footer */}
          <footer className="page-footer-row">
            <span className="page-number-mark">{pageNumberLabel ?? ''}</span>
            {!viewMode && isInteractive && onOpenStickersDrawer && (
              <button
                type="button"
                className="page-add-sticker-hint"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenStickersDrawer();
                }}
              >
                + Add stickers
              </button>
            )}
          </footer>
        </div>
      )}

      {/* Interactive Stickers Layer */}
      <StickerLayer
        stickers={page.stickers}
        customStickers={customStickers}
        selectedStickerId={isInteractive ? selectedStickerId : null}
        viewMode={viewMode || !isInteractive}
        onSelectSticker={onSelectSticker}
        onUpdateSticker={(stickerId, patch) =>
          onUpdateSticker(page.id, stickerId, patch)
        }
        onBringForward={(stickerId) => onBringStickerForward(page.id, stickerId)}
        onDuplicateSticker={(stickerId) => onDuplicateSticker(page.id, stickerId)}
        onDeleteSticker={(stickerId) => onDeleteSticker(page.id, stickerId)}
      />
    </div>
  );
};
