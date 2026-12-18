import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Image as ImageIcon,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { NotebookPage, PaperStyle } from '../types/keepsake';
import './Drawers.css';

interface PagesDrawerProps {
  open: boolean;
  pages: NotebookPage[];
  activePageIndex: number;
  viewMode: boolean;
  onClose: () => void;
  onSelectPage: (index: number) => void;
  onAddPage: (paperStyle: PaperStyle, hasPhotoSlot: boolean) => void;
  onMovePage: (index: number, direction: 'up' | 'down') => void;
  onDeletePage: (pageId: string) => void;
}

const PAPER_OPTIONS: { value: PaperStyle; label: string }[] = [
  { value: 'cream', label: 'Cream' },
  { value: 'lined', label: 'Lined' },
  { value: 'dotted', label: 'Dotted' },
  { value: 'grid', label: 'Grid' },
  { value: 'kraft', label: 'Kraft' },
];

export const PagesDrawer: React.FC<PagesDrawerProps> = ({
  open,
  pages,
  activePageIndex,
  viewMode,
  onClose,
  onSelectPage,
  onAddPage,
  onMovePage,
  onDeletePage,
}) => {
  const [newPaperStyle, setNewPaperStyle] = useState<PaperStyle>('cream');
  const [newHasPhoto, setNewHasPhoto] = useState(true);

  if (!open) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="drawer-panel is-left"
        onClick={(e) => e.stopPropagation()}
        aria-label="Notebook pages"
      >
        <div className="drawer-header">
          <div className="drawer-title-row">
            <BookOpen size={18} />
            <h2>Pages ({pages.length})</h2>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close pages drawer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="pages-list">
            {pages.map((page, idx) => {
              const isActive = idx === activePageIndex;
              const canMoveUp = !viewMode && !page.isCover && idx > 1;
              const canMoveDown =
                !viewMode && !page.isCover && idx < pages.length - 1;
              const canDelete = !viewMode && !page.isCover && pages.length > 2;

              return (
                <div
                  key={page.id}
                  className={`page-list-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    onSelectPage(idx);
                    onClose();
                  }}
                >
                  <div className={`page-thumb paper-${page.paperStyle}`}>
                    {page.photo?.dataUrl ? (
                      <img src={page.photo.dataUrl} alt="" />
                    ) : (
                      <span className="page-thumb-label">
                        {page.isCover ? 'Cover' : idx}
                      </span>
                    )}
                  </div>

                  <div className="page-list-info">
                    <div className="page-list-title">{page.title}</div>
                    <div className="page-list-meta">
                      <span>{page.paperStyle.replace('-', ' ')}</span>
                      {page.stickers.length > 0 && (
                        <span>· {page.stickers.length} stickers</span>
                      )}
                      {page.photo?.dataUrl && (
                        <span className="has-photo-tag">
                          <ImageIcon size={10} /> photo
                        </span>
                      )}
                    </div>
                  </div>

                  {!viewMode && !page.isCover && (
                    <div
                      className="page-list-actions"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        disabled={!canMoveUp}
                        onClick={() => onMovePage(idx, 'up')}
                        title="Move page earlier"
                        aria-label="Move page earlier"
                      >
                        <ArrowUp size={13} />
                      </button>
                      <button
                        type="button"
                        disabled={!canMoveDown}
                        onClick={() => onMovePage(idx, 'down')}
                        title="Move page later"
                        aria-label="Move page later"
                      >
                        <ArrowDown size={13} />
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          className="is-danger"
                          onClick={() => onDeletePage(page.id)}
                          title="Delete page"
                          aria-label="Delete page"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!viewMode && (
            <div className="add-page-box">
              <h3>Add a New Page</h3>
              <div className="paper-chips-row">
                {PAPER_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`paper-chip ${
                      newPaperStyle === opt.value ? 'is-selected' : ''
                    }`}
                    onClick={() => setNewPaperStyle(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={newHasPhoto}
                  onChange={(e) => setNewHasPhoto(e.target.checked)}
                />
                <span>Include a Polaroid photo slot</span>
              </label>
              <button
                type="button"
                className="primary-drawer-btn"
                onClick={() => onAddPage(newPaperStyle, newHasPhoto)}
              >
                <Plus size={16} />
                <span>Add Scrapbook Page</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
