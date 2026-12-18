import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import type {
  CustomStickerAsset,
  NotebookPage,
  PlacedSticker,
} from '../types/keepsake';
import { PageCanvas } from './PageCanvas';
import './Flipbook.css';

interface FlipbookProps {
  pages: NotebookPage[];
  activePageIndex: number;
  customStickers: CustomStickerAsset[];
  selectedStickerId: string | null;
  viewMode: boolean;
  onActivePageChange: (pageIndex: number) => void;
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
  onOpenStickersDrawer: () => void;
  onAddPage: () => void;
}

function getSpreadForPage(pageIndex: number): number {
  if (pageIndex <= 0) return 0;
  return Math.ceil(pageIndex / 2);
}

function getTotalSpreads(pageCount: number): number {
  if (pageCount <= 1) return 1;
  return 1 + Math.ceil((pageCount - 1) / 2);
}

function getSpreadPages(
  pages: NotebookPage[],
  spreadIndex: number
): { left: NotebookPage | null; right: NotebookPage | null; leftIdx: number; rightIdx: number } {
  if (spreadIndex <= 0) {
    return {
      left: null,
      right: pages[0] ?? null,
      leftIdx: -1,
      rightIdx: 0,
    };
  }
  const leftIdx = spreadIndex * 2 - 1;
  const rightIdx = spreadIndex * 2;
  return {
    left: pages[leftIdx] ?? null,
    right: pages[rightIdx] ?? null,
    leftIdx: pages[leftIdx] ? leftIdx : -1,
    rightIdx: pages[rightIdx] ? rightIdx : -1,
  };
}

export const Flipbook: React.FC<FlipbookProps> = ({
  pages,
  activePageIndex,
  customStickers,
  selectedStickerId,
  viewMode,
  onActivePageChange,
  onSelectSticker,
  onUpdatePage,
  onUploadPhotoToPage,
  onRemovePhotoFromPage,
  onUpdateSticker,
  onBringStickerForward,
  onDuplicateSticker,
  onDeleteSticker,
  onOpenStickersDrawer,
  onAddPage,
}) => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 620 : false
  );
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 620);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const totalSpreads = getTotalSpreads(pages.length);
  const currentSpread = Math.min(getSpreadForPage(activePageIndex), totalSpreads - 1);

  const goToSpread = useCallback(
    (targetSpread: number) => {
      const clamped = Math.max(0, Math.min(totalSpreads - 1, targetSpread));
      if (clamped === currentSpread) return;
      onSelectSticker(null);
      const nextPageIdx =
        clamped === 0 ? 0 : Math.min(clamped * 2 - 1, pages.length - 1);
      onActivePageChange(nextPageIdx);
    },
    [currentSpread, onActivePageChange, onSelectSticker, pages.length, totalSpreads]
  );

  const goNext = useCallback(() => {
    if (isMobile) {
      if (activePageIndex >= pages.length - 1) return;
      onSelectSticker(null);
      onActivePageChange(activePageIndex + 1);
    } else {
      goToSpread(currentSpread + 1);
    }
  }, [activePageIndex, currentSpread, goToSpread, isMobile, onActivePageChange, onSelectSticker, pages.length]);

  const goPrev = useCallback(() => {
    if (isMobile) {
      if (activePageIndex <= 0) return;
      onSelectSticker(null);
      onActivePageChange(activePageIndex - 1);
    } else {
      goToSpread(currentSpread - 1);
    }
  }, [activePageIndex, currentSpread, goToSpread, isMobile, onActivePageChange, onSelectSticker]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const renderPageContent = (
    page: NotebookPage | null,
    pageIndex: number,
    side: 'left' | 'right' | 'single'
  ) => {
    if (!page) {
      return (
        <div className={`endpaper-board side-${side}`}>
          <div className="endpaper-inner">
            <span className="endpaper-script">To be continued...</span>
            {!viewMode && (
              <button type="button" className="endpaper-add-btn" onClick={onAddPage}>
                <Plus size={15} />
                <span>Add a new memory page</span>
              </button>
            )}
          </div>
        </div>
      );
    }

    const label =
      page.kind === 'cover'
        ? ''
        : page.kind === 'dedication'
          ? 'Dedication'
          : `Page ${Math.max(1, pageIndex - 1)}`;

    return (
      <PageCanvas
        page={page}
        pageNumberLabel={label}
        isLastPage={pageIndex === pages.length - 1}
        side={side}
        customStickers={customStickers}
        selectedStickerId={selectedStickerId}
        viewMode={viewMode}
        isInteractive={true}
        onSelectSticker={onSelectSticker}
        onUpdatePage={onUpdatePage}
        onUploadPhotoToPage={onUploadPhotoToPage}
        onRemovePhotoFromPage={onRemovePhotoFromPage}
        onUpdateSticker={onUpdateSticker}
        onBringStickerForward={onBringStickerForward}
        onDuplicateSticker={onDuplicateSticker}
        onDeleteSticker={onDeleteSticker}
        onOpenStickersDrawer={onOpenStickersDrawer}
      />
    );
  };

  if (isMobile) {
    const mobilePage = pages[activePageIndex] ?? pages[0];
    const canPrev = activePageIndex > 0;
    const canNext = activePageIndex < pages.length - 1;

    return (
      <div
        className="flipbook-stage is-mobile"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 54) {
            if (dx < 0) goNext();
            else goPrev();
          }
        }}
      >
        <div className="mobile-book-shell">
          <div className="mobile-book-spine" aria-hidden="true" />
          <div className="mobile-page-sheet" key={mobilePage?.id}>
            {renderPageContent(mobilePage, activePageIndex, 'single')}
          </div>
        </div>

        <div className="flipbook-controls">
          <button
            type="button"
            className="nav-circle-btn"
            onClick={goPrev}
            disabled={!canPrev}
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="spread-indicator">
            {mobilePage?.title || `Page ${activePageIndex + 1}`} ·{' '}
            {activePageIndex + 1} / {pages.length}
          </span>
          <button
            type="button"
            className="nav-circle-btn"
            onClick={goNext}
            disabled={!canNext}
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  const activeSpread = getSpreadPages(pages, currentSpread);
  const isClosedCover = currentSpread === 0;
  const canPrev = currentSpread > 0;
  const canNext = currentSpread < totalSpreads - 1;

  const spreadLabel =
    currentSpread === 0
      ? 'Cover'
      : `${activeSpread.left?.title ?? ''} ${
          activeSpread.right ? `· ${activeSpread.right.title}` : ''
        }`;

  return (
    <div className="flipbook-stage is-desktop">
      <div className="flipbook-desk-wrapper">
        <button
          type="button"
          className="desk-edge-nav is-prev"
          onClick={goPrev}
          disabled={!canPrev}
          aria-label="Previous spread"
          title="Previous page (Left Arrow)"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Continuous float wrapper + tilted smaller 3D Diary */}
        <div className="book-float-carrier">
          <div
            className={`book-3d-rig ${
              isClosedCover ? 'is-closed-cover' : 'is-open-spread'
            }`}
          >
            <div className="book-ambient-shadow" aria-hidden="true" />

            {!isClosedCover && (
              <div className="book-hardcover-back is-left" aria-hidden="true" />
            )}
            <div className="book-hardcover-back is-right" aria-hidden="true" />

            {/* Extruded 3D Spine Side Wall (visible on tilted closed cover) */}
            {isClosedCover && (
              <div className="book-3d-spine-wall" aria-hidden="true">
                <span className="spine-rib" />
                <span className="spine-rib" />
                <span className="spine-rib" />
              </div>
            )}

            {/* Extruded 3D Cream Page Thickness Walls (Left, Right, Bottom) */}
            {!isClosedCover && (
              <>
                <div className="book-3d-pages-wall is-left" aria-hidden="true" />
                <div className="book-3d-pages-bottom is-left" aria-hidden="true" />
              </>
            )}
            <div className="book-3d-pages-wall is-right" aria-hidden="true" />
            <div className="book-3d-pages-bottom is-right" aria-hidden="true" />

            <div className="book-ribbon-bookmark" aria-hidden="true" />

            <div className="book-central-spine" aria-hidden="true">
              <div className="spine-stitching" />
            </div>

            <div
              className={`book-slot slot-left ${
                !activeSpread.left ? 'is-empty-cover-slot' : ''
              }`}
            >
              {activeSpread.left && (
                <div
                  className="page-card-shell page-fade-in"
                  key={`L-${activeSpread.left.id}`}
                  onPointerDown={() => {
                    if (
                      activeSpread.leftIdx >= 0 &&
                      activeSpread.leftIdx !== activePageIndex
                    ) {
                      onActivePageChange(activeSpread.leftIdx);
                    }
                  }}
                >
                  {renderPageContent(
                    activeSpread.left,
                    activeSpread.leftIdx,
                    'left'
                  )}
                  {canPrev && (
                    <button
                      type="button"
                      className="corner-turn-zone is-left"
                      onClick={(e) => {
                        e.stopPropagation();
                        goPrev();
                      }}
                      aria-label="Turn to previous page"
                      title="Previous page"
                    />
                  )}
                </div>
              )}
            </div>

            <div className="book-slot slot-right">
              <div
                className="page-card-shell page-fade-in"
                key={`R-${activeSpread.right?.id ?? 'end'}`}
                onPointerDown={() => {
                  if (
                    activeSpread.rightIdx >= 0 &&
                    activeSpread.rightIdx !== activePageIndex
                  ) {
                    onActivePageChange(activeSpread.rightIdx);
                  }
                }}
              >
                {renderPageContent(
                  activeSpread.right,
                  activeSpread.rightIdx,
                  'right'
                )}
                {canNext && (
                  <button
                    type="button"
                    className="corner-turn-zone is-right"
                    onClick={(e) => {
                      e.stopPropagation();
                      goNext();
                    }}
                    aria-label="Turn to next page"
                    title="Next page"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="desk-edge-nav is-next"
          onClick={goNext}
          disabled={!canNext}
          aria-label="Next spread"
          title="Next page (Right Arrow)"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="flipbook-controls">
        <button
          type="button"
          className="nav-pill-btn"
          onClick={goPrev}
          disabled={!canPrev}
        >
          <ChevronLeft size={15} />
          <span>Prev</span>
        </button>

        <div className="spread-dots-group" role="tablist" aria-label="Book spreads">
          {Array.from({ length: totalSpreads }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`spread-dot ${idx === currentSpread ? 'is-active' : ''}`}
              onClick={() => goToSpread(idx)}
              aria-label={idx === 0 ? 'Go to cover' : `Go to spread ${idx}`}
            />
          ))}
        </div>

        <span className="spread-indicator" title={spreadLabel}>
          {currentSpread === 0
            ? 'Cover · Click right edge to open'
            : `Spread ${currentSpread} of ${totalSpreads - 1}`}
        </span>

        <button
          type="button"
          className="nav-pill-btn"
          onClick={goNext}
          disabled={!canNext}
        >
          <span>Next</span>
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};
