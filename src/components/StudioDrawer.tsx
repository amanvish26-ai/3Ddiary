import React, { useRef } from 'react';
import {
  Download,
  Heart,
  ImagePlus,
  RotateCcw,
  Sparkles,
  Sticker,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { BUILT_IN_STICKERS } from '../data/builtInStickers';
import type {
  CustomStickerAsset,
  EnvelopeMeta,
  NotebookPage,
  PhotoFrameStyle,
} from '../types/keepsake';
import './Drawers.css';

interface StudioDrawerProps {
  open: boolean;
  activeTab: 'photos' | 'stickers' | 'backup';
  onTabChange: (tab: 'photos' | 'stickers' | 'backup') => void;
  pages: NotebookPage[];
  activePageIndex: number;
  customStickers: CustomStickerAsset[];
  envelopeMeta: EnvelopeMeta;
  onClose: () => void;
  onJumpToPage: (pageIndex: number) => void;
  onUploadPhotoToPage: (pageId: string, file: File) => void;
  onUpdatePage: (pageId: string, patch: Partial<NotebookPage>) => void;
  onRemovePhotoFromPage: (pageId: string) => void;
  onPlaceSticker: (stickerId: string, defaultWidth?: number) => void;
  onUploadCustomSticker: (file: File) => void;
  onDeleteCustomSticker: (stickerAssetId: string) => void;
  onUpdateEnvelopeMeta: (patch: Partial<EnvelopeMeta>) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onResetDemo: () => void;
}

export const StudioDrawer: React.FC<StudioDrawerProps> = ({
  open,
  activeTab,
  onTabChange,
  pages,
  activePageIndex,
  customStickers,
  envelopeMeta,
  onClose,
  onJumpToPage,
  onUploadPhotoToPage,
  onUpdatePage,
  onRemovePhotoFromPage,
  onPlaceSticker,
  onUploadCustomSticker,
  onDeleteCustomSticker,
  onUpdateEnvelopeMeta,
  onExportBackup,
  onImportBackup,
  onResetDemo,
}) => {
  const stickerInputRef = useRef<HTMLInputElement | null>(null);
  const backupInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const tab = activeTab;
  const setTab = onTabChange;

  const activePage = pages[activePageIndex] ?? pages[0];
  const photoPages = pages
    .map((page, index) => ({ page, index }))
    .filter(({ page }) => !page.isCover && page.kind !== 'dedication');

  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="drawer-panel is-right"
        onClick={(e) => e.stopPropagation()}
        aria-label="Upload and sticker studio"
      >
        <div className="drawer-header">
          <div className="drawer-title-row">
            <Sparkles size={18} />
            <h2>Keepsake Studio</h2>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close keepsake studio"
          >
            <X size={18} />
          </button>
        </div>

        <div className="studio-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'photos'}
            className={tab === 'photos' ? 'is-active' : ''}
            onClick={() => setTab('photos')}
          >
            <ImagePlus size={14} />
            <span>Photos</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'stickers'}
            className={tab === 'stickers' ? 'is-active' : ''}
            onClick={() => setTab('stickers')}
          >
            <Sticker size={14} />
            <span>Stickers</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'backup'}
            className={tab === 'backup' ? 'is-active' : ''}
            onClick={() => setTab('backup')}
          >
            <Heart size={14} />
            <span>Envelope &amp; Backup</span>
          </button>
        </div>

        <div className="drawer-body">
          {/* PHOTOS TAB */}
          {tab === 'photos' && (
            <div className="studio-section">
              <p className="studio-intro-copy">
                Upload the first photo on <strong>Page 1 · First Photo</strong> or add
                snapshots to any scrapbook page.
              </p>

              <div className="photo-manager-list">
                {photoPages.map(({ page, index }) => {
                  const hasPhoto = Boolean(page.photo?.dataUrl);
                  return (
                    <div
                      key={page.id}
                      className={`photo-manager-card ${
                        index === activePageIndex ? 'is-current' : ''
                      }`}
                    >
                      <div className="photo-manager-top">
                        <button
                          type="button"
                          className="photo-manager-jump"
                          onClick={() => onJumpToPage(index)}
                        >
                          {page.title}
                        </button>
                        {!page.hasPhotoSlot && (
                          <button
                            type="button"
                            className="tiny-ghost-btn"
                            onClick={() =>
                              onUpdatePage(page.id, { hasPhotoSlot: true })
                            }
                          >
                            + Enable Photo Slot
                          </button>
                        )}
                      </div>

                      {page.hasPhotoSlot && (
                        <div className="photo-manager-body">
                          <label className="photo-manager-preview">
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only-input"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) onUploadPhotoToPage(page.id, file);
                                e.target.value = '';
                              }}
                            />
                            {hasPhoto && page.photo ? (
                              <img src={page.photo.dataUrl} alt={page.title} />
                            ) : (
                              <div className="photo-manager-empty">
                                <Upload size={16} />
                                <span>Upload</span>
                              </div>
                            )}
                          </label>

                          <div className="photo-manager-fields">
                            <input
                              type="text"
                              placeholder="Caption..."
                              value={page.photo?.caption ?? ''}
                              disabled={!page.photo}
                              onChange={(e) => {
                                if (!page.photo) return;
                                onUpdatePage(page.id, {
                                  photo: { ...page.photo, caption: e.target.value },
                                });
                              }}
                            />
                            <div className="photo-manager-row">
                              <select
                                value={page.photo?.frameStyle ?? 'polaroid'}
                                disabled={!page.photo}
                                aria-label="Frame style"
                                onChange={(e) => {
                                  if (!page.photo) return;
                                  onUpdatePage(page.id, {
                                    photo: {
                                      ...page.photo,
                                      frameStyle: e.target.value as PhotoFrameStyle,
                                    },
                                  });
                                }}
                              >
                                <option value="polaroid">Polaroid</option>
                                <option value="taped">Taped</option>
                                <option value="deckled">Deckled</option>
                                <option value="clean">Clean</option>
                              </select>

                              {hasPhoto && (
                                <button
                                  type="button"
                                  className="tiny-danger-btn"
                                  onClick={() => onRemovePhotoFromPage(page.id)}
                                  title="Clear photo"
                                >
                                  <Trash2 size={13} />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STICKERS TAB */}
          {tab === 'stickers' && (
            <div className="studio-section">
              <div className="active-target-banner">
                Placing onto: <strong>{activePage.title}</strong>
              </div>

              <div className="custom-sticker-uploader">
                <input
                  ref={stickerInputRef}
                  type="file"
                  accept="image/png,image/webp,image/svg+xml,image/jpeg"
                  className="sr-only-input"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onUploadCustomSticker(file);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  className="primary-drawer-btn"
                  onClick={() => stickerInputRef.current?.click()}
                >
                  <Upload size={15} />
                  <span>Upload Custom Sticker (PNG / SVG)</span>
                </button>
              </div>

              {customStickers.length > 0 && (
                <>
                  <h3 className="drawer-subheading">Your Custom Stickers</h3>
                  <div className="sticker-grid">
                    {customStickers.map((asset) => (
                      <div key={asset.id} className="sticker-tile">
                        <button
                          type="button"
                          className="sticker-tile-btn"
                          onClick={() => onPlaceSticker(asset.id, 20)}
                          title={`Place ${asset.name}`}
                        >
                          <img src={asset.dataUrl} alt={asset.name} />
                        </button>
                        <button
                          type="button"
                          className="sticker-tile-delete"
                          onClick={() => onDeleteCustomSticker(asset.id)}
                          title="Delete custom sticker"
                          aria-label={`Delete ${asset.name}`}
                        >
                          <X size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <h3 className="drawer-subheading">Stationery &amp; Keepsake Stickers</h3>
              <div className="sticker-grid">
                {BUILT_IN_STICKERS.map((sticker) => (
                  <div key={sticker.id} className="sticker-tile">
                    <button
                      type="button"
                      className="sticker-tile-btn"
                      onClick={() =>
                        onPlaceSticker(sticker.id, sticker.defaultWidth)
                      }
                      title={`Add ${sticker.name}`}
                    >
                      {sticker.render('drawer-sticker-preview')}
                      <span className="sticker-tile-name">{sticker.name}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ENVELOPE & BACKUP TAB */}
          {tab === 'backup' && (
            <div className="studio-section">
              <h3 className="drawer-subheading">Envelope Dedication</h3>
              <div className="form-stack">
                <label className="field-label">
                  <span>To / Heading</span>
                  <input
                    type="text"
                    value={envelopeMeta.toLabel}
                    onChange={(e) =>
                      onUpdateEnvelopeMeta({ toLabel: e.target.value })
                    }
                  />
                </label>
                <label className="field-label">
                  <span>From / Kicker</span>
                  <input
                    type="text"
                    value={envelopeMeta.fromLabel}
                    onChange={(e) =>
                      onUpdateEnvelopeMeta({ fromLabel: e.target.value })
                    }
                  />
                </label>
                <label className="field-label">
                  <span>Wax Seal Symbol / Initial</span>
                  <input
                    type="text"
                    maxLength={2}
                    value={envelopeMeta.sealInitial}
                    onChange={(e) =>
                      onUpdateEnvelopeMeta({ sealInitial: e.target.value })
                    }
                  />
                </label>
              </div>

              <h3 className="drawer-subheading">Backup &amp; Restore</h3>
              <p className="studio-intro-copy">
                Everything is saved automatically in this browser. Export a JSON
                backup anytime so your keepsake never gets lost.
              </p>

              <div className="backup-actions-col">
                <button
                  type="button"
                  className="secondary-drawer-btn"
                  onClick={onExportBackup}
                >
                  <Download size={15} />
                  <span>Export JSON Backup</span>
                </button>

                <input
                  ref={backupInputRef}
                  type="file"
                  accept="application/json,.json"
                  className="sr-only-input"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onImportBackup(file);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  className="secondary-drawer-btn"
                  onClick={() => backupInputRef.current?.click()}
                >
                  <Upload size={15} />
                  <span>Import JSON Backup</span>
                </button>

                <button
                  type="button"
                  className="danger-drawer-btn"
                  onClick={onResetDemo}
                >
                  <RotateCcw size={15} />
                  <span>Reset Demo Notebook</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
