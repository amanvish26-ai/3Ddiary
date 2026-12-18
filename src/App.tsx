import { useCallback, useRef, useState } from 'react';
import {
  BookOpen,
  Eye,
  Heart,
  ImagePlus,
  MailOpen,
  Pencil,
  RotateCcw,
  Sticker,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DeskAtmosphere } from './components/DeskAtmosphere';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { Flipbook } from './components/Flipbook';
import { PagesDrawer } from './components/PagesDrawer';
import { SongPlayer } from './components/SongPlayer';
import { StudioDrawer } from './components/StudioDrawer';
import type {
  EnvelopeMeta,
  IntroPhase,
  KeepsakeState,
  NotebookPage,
  PaperStyle,
  PlacedSticker,
} from './types/keepsake';
import { createId, processImageFile } from './utils/imageUtils';
import {
  exportKeepsakeJson,
  importKeepsakeJson,
  loadKeepsakeState,
  resetKeepsakeStorage,
  saveKeepsakeState,
} from './utils/storage';
import './App.css';

interface ToastState {
  message: string;
  isError?: boolean;
}

export function App() {
  const [keepsake, setKeepsakeState] = useState<KeepsakeState>(() =>
    loadKeepsakeState()
  );
  const [introPhase, setIntroPhase] = useState<IntroPhase>('sealed');
  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<boolean>(false);

  const [pagesDrawerOpen, setPagesDrawerOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<'photos' | 'stickers' | 'backup'>(
    'photos'
  );
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, isError = false) => {
    setToast({ message, isError });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const setKeepsake = useCallback(
    (updater: KeepsakeState | ((prev: KeepsakeState) => KeepsakeState)) => {
      setKeepsakeState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        const result = saveKeepsakeState(next);
        if (!result.ok && result.error) {
          showToast(result.error, true);
        }
        return next;
      });
    },
    [showToast]
  );

  const coverPage = keepsake.pages[0];

  const handlePhaseComplete = useCallback((nextPhase: IntroPhase) => {
    setIntroPhase(nextPhase);
    if (nextPhase === 'opened') {
      setActivePageIndex(0);
    }
  }, []);

  const handleSkipToBook = useCallback(() => {
    setIntroPhase('opened');
    setActivePageIndex(0);
  }, []);

  const handleTriggerOpen = () => {
    if (introPhase === 'sealed') {
      setIntroPhase('unsealing');
    }
  };

  const toggleSound = () => {
    setSoundOn((prev) => !prev);
  };

  const handleReplayIntro = () => {
    setSelectedStickerId(null);
    setPagesDrawerOpen(false);
    setStudioOpen(false);
    setIntroPhase('sealed');
  };

  const handleUpdatePage = useCallback(
    (pageId: string, patch: Partial<NotebookPage>) => {
      setKeepsake((prev) => ({
        ...prev,
        pages: prev.pages.map((p) => (p.id === pageId ? { ...p, ...patch } : p)),
      }));
    },
    [setKeepsake]
  );

  const handleUploadPhotoToPage = useCallback(
    async (pageId: string, file: File) => {
      try {
        const dataUrl = await processImageFile(file, {
          maxDimension: 2200,
          preserveTransparency: false,
          quality: 0.9,
        });
        setKeepsake((prev) => ({
          ...prev,
          pages: prev.pages.map((p) => {
            if (p.id !== pageId) return p;
            return {
              ...p,
              hasPhotoSlot: true,
              photo: {
                id: p.photo?.id ?? createId('photo'),
                dataUrl,
                caption:
                  p.photo?.caption ||
                  (p.id === 'page-first-photo'
                    ? 'Your very first photo to me ♥'
                    : 'Favorite moment'),
                dateLabel: p.photo?.dateLabel || '',
                frameStyle: p.photo?.frameStyle ?? 'polaroid',
                rotation: p.photo?.rotation ?? -1.5,
              },
            };
          }),
        }));
        showToast('Photo saved to keepsake!');
      } catch {
        showToast('Could not load that image file.', true);
      }
    },
    [setKeepsake, showToast]
  );

  const handleRemovePhotoFromPage = useCallback(
    (pageId: string) => {
      setKeepsake((prev) => ({
        ...prev,
        pages: prev.pages.map((p) => {
          if (p.id !== pageId) return p;
          if (!p.photo) return p;
          return {
            ...p,
            photo: {
              ...p.photo,
              dataUrl: '',
            },
          };
        }),
      }));
      showToast('Photo cleared from page.');
    },
    [setKeepsake, showToast]
  );

  const handleUpdateSticker = useCallback(
    (pageId: string, stickerInstanceId: string, patch: Partial<PlacedSticker>) => {
      setKeepsake((prev) => ({
        ...prev,
        pages: prev.pages.map((p) => {
          if (p.id !== pageId) return p;
          return {
            ...p,
            stickers: p.stickers.map((s) =>
              s.id === stickerInstanceId ? { ...s, ...patch } : s
            ),
          };
        }),
      }));
    },
    [setKeepsake]
  );

  const handleBringStickerForward = useCallback(
    (pageId: string, stickerInstanceId: string) => {
      setKeepsake((prev) => ({
        ...prev,
        pages: prev.pages.map((p) => {
          if (p.id !== pageId) return p;
          const maxZ = p.stickers.reduce((m, s) => Math.max(m, s.zIndex), 1);
          return {
            ...p,
            stickers: p.stickers.map((s) =>
              s.id === stickerInstanceId ? { ...s, zIndex: maxZ + 1 } : s
            ),
          };
        }),
      }));
    },
    [setKeepsake]
  );

  const handleDuplicateSticker = useCallback(
    (pageId: string, stickerInstanceId: string) => {
      const newId = createId('st');
      setKeepsake((prev) => ({
        ...prev,
        pages: prev.pages.map((p) => {
          if (p.id !== pageId) return p;
          const target = p.stickers.find((s) => s.id === stickerInstanceId);
          if (!target) return p;
          const maxZ = p.stickers.reduce((m, s) => Math.max(m, s.zIndex), 1);
          const clone: PlacedSticker = {
            ...target,
            id: newId,
            x: Math.min(92, target.x + 6),
            y: Math.min(92, target.y + 6),
            zIndex: maxZ + 1,
          };
          return { ...p, stickers: [...p.stickers, clone] };
        }),
      }));
      setSelectedStickerId(newId);
    },
    [setKeepsake]
  );

  const handleDeleteSticker = useCallback(
    (pageId: string, stickerInstanceId: string) => {
      setKeepsake((prev) => ({
        ...prev,
        pages: prev.pages.map((p) => {
          if (p.id !== pageId) return p;
          return {
            ...p,
            stickers: p.stickers.filter((s) => s.id !== stickerInstanceId),
          };
        }),
      }));
      setSelectedStickerId((curr) =>
        curr === stickerInstanceId ? null : curr
      );
    },
    [setKeepsake]
  );

  const handlePlaceSticker = useCallback(
    (stickerId: string, defaultWidth = 20) => {
      const targetPage = keepsake.pages[activePageIndex] ?? keepsake.pages[0];
      if (!targetPage) return;

      const newId = createId('st');
      const offset = (targetPage.stickers.length % 4) * 5;

      setKeepsake((prev) => ({
        ...prev,
        pages: prev.pages.map((p) => {
          if (p.id !== targetPage.id) return p;
          const maxZ = p.stickers.reduce((m, s) => Math.max(m, s.zIndex), 2);
          const newSticker: PlacedSticker = {
            id: newId,
            stickerId,
            x: 46 + offset,
            y: 44 + offset,
            width: defaultWidth,
            rotation: -6 + (targetPage.stickers.length % 5) * 3,
            zIndex: maxZ + 1,
          };
          return {
            ...p,
            stickers: [...p.stickers, newSticker],
          };
        }),
      }));
      setSelectedStickerId(newId);
      setStudioOpen(false);
      showToast(`Sticker placed on ${targetPage.title}`);
    },
    [activePageIndex, keepsake.pages, setKeepsake, showToast]
  );

  const handleUploadCustomSticker = useCallback(
    async (file: File) => {
      try {
        const dataUrl = await processImageFile(file, {
          maxDimension: 420,
          preserveTransparency: true,
          quality: 0.9,
        });
        const cleanName = file.name.replace(/\.[^.]+$/, '') || 'Custom Sticker';
        const newAsset = {
          id: createId('cst'),
          name: cleanName,
          dataUrl,
          createdAt: Date.now(),
        };
        setKeepsake((prev) => ({
          ...prev,
          customStickers: [newAsset, ...prev.customStickers],
        }));
        showToast(`Uploaded sticker "${cleanName}"`);
      } catch {
        showToast('Could not upload that sticker file.', true);
      }
    },
    [setKeepsake, showToast]
  );

  const handleDeleteCustomSticker = useCallback((stickerAssetId: string) => {
    setKeepsake((prev) => ({
      ...prev,
      customStickers: prev.customStickers.filter((s) => s.id !== stickerAssetId),
      pages: prev.pages.map((p) => ({
        ...p,
        stickers: p.stickers.filter((st) => st.stickerId !== stickerAssetId),
      })),
    }));
  }, [setKeepsake]);

  const handleAddPage = useCallback(
    (paperStyle: PaperStyle = 'cream', hasPhotoSlot = true) => {
      const nextNum = Math.max(1, keepsake.pages.length - 1);
      const newPage: NotebookPage = {
        id: createId('page'),
        kind: hasPhotoSlot ? 'photo' : 'scrapbook',
        title: `Page ${nextNum} · New Memory`,
        subtitle: 'A new chapter together',
        paperStyle,
        note: '',
        dateStamp: 'Today',
        hasPhotoSlot,
        photo: null,
        stickers: [],
      };
      const newIndex = keepsake.pages.length;
      setKeepsake((prev) => ({
        ...prev,
        pages: [...prev.pages, newPage],
      }));
      setActivePageIndex(newIndex);
      setPagesDrawerOpen(false);
      showToast('Added a new scrapbook page.');
    },
    [keepsake.pages.length, setKeepsake, showToast]
  );

  const handleMovePage = useCallback(
    (index: number, direction: 'up' | 'down') => {
      setKeepsake((prev) => {
        const nextPages = [...prev.pages];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 1 || targetIndex >= nextPages.length) return prev;
        const [moved] = nextPages.splice(index, 1);
        nextPages.splice(targetIndex, 0, moved);
        return { ...prev, pages: nextPages };
      });
    },
    [setKeepsake]
  );

  const handleDeletePage = useCallback(
    (pageId: string) => {
      setKeepsake((prev) => {
        const filtered = prev.pages.filter((p) => p.id !== pageId);
        return { ...prev, pages: filtered };
      });
      setActivePageIndex((curr) => Math.max(0, curr - 1));
      showToast('Page removed.');
    },
    [setKeepsake, showToast]
  );

  const handleUpdateEnvelopeMeta = useCallback((patch: Partial<EnvelopeMeta>) => {
    setKeepsake((prev) => ({
      ...prev,
      envelopeMeta: { ...prev.envelopeMeta, ...patch },
    }));
  }, [setKeepsake]);

  const handleImportBackup = useCallback(
    async (file: File) => {
      try {
        const imported = await importKeepsakeJson(file);
        setKeepsake(imported);
        setActivePageIndex(0);
        setStudioOpen(false);
        showToast('Keepsake backup restored!');
      } catch {
        showToast('That file is not a valid keepsake backup.', true);
      }
    },
    [setKeepsake, showToast]
  );

  const handleConfirmReset = () => {
    const fresh = resetKeepsakeStorage();
    setKeepsake(fresh);
    setActivePageIndex(0);
    setSelectedStickerId(null);
    setConfirmResetOpen(false);
    setStudioOpen(false);
    showToast('Notebook reset to starter keepsake.');
  };

  return (
    <div className="app-shell">
      <SongPlayer
        videoId="8xg3vE8Ie_E"
        playing={soundOn}
        onTogglePlaying={toggleSound}
      />
      <div className="app-paper-backdrop" aria-hidden="true" />
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* Envelope Intro Stage */}
      <EnvelopeIntro
        phase={introPhase}
        coverTitle={coverPage?.title ?? 'Our Little Keepsake'}
        coverSubtitle={coverPage?.subtitle}
        envelopeMeta={keepsake.envelopeMeta}
        soundOn={soundOn}
        musicActive={soundOn}
        onToggleSound={toggleSound}
        onTriggerOpen={handleTriggerOpen}
        onPhaseComplete={handlePhaseComplete}
        onSkipIntro={handleSkipToBook}
      />

      {/* Notebook Experience */}
      {introPhase === 'opened' && (
        <>
          <DeskAtmosphere />
          <header className="top-toolbar">
            <div className="toolbar-group">
              <button
                type="button"
                className="toolbar-pill"
                onClick={() => setPagesDrawerOpen(true)}
              >
                <BookOpen size={15} />
                <span>Pages</span>
                <span className="toolbar-pill-badge">{keepsake.pages.length}</span>
              </button>

              <button
                type="button"
                className="toolbar-pill"
                onClick={handleReplayIntro}
                title="Replay envelope opening animation"
              >
                <RotateCcw size={14} />
                <span className="hide-sm">Replay Intro</span>
              </button>

              <button
                type="button"
                className="toolbar-pill"
                onClick={toggleSound}
                title={soundOn ? 'Mute chimes & paper sounds' : 'Enable chimes & paper sounds'}
                aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
              >
                {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>
            </div>

            <div className="toolbar-brand">
              <Heart size={15} />
              <span>{coverPage?.title ?? 'Our Little Keepsake'}</span>
            </div>

            <div className="toolbar-group">
              {!viewMode && (
                <>
                  <button
                    type="button"
                    className="toolbar-pill"
                    onClick={() => {
                      setStudioTab('photos');
                      setStudioOpen(true);
                    }}
                  >
                    <ImagePlus size={15} />
                    <span className="hide-sm">Photos</span>
                  </button>

                  <button
                    type="button"
                    className="toolbar-pill"
                    onClick={() => {
                      setStudioTab('stickers');
                      setStudioOpen(true);
                    }}
                  >
                    <Sticker size={15} />
                    <span className="hide-sm">Stickers</span>
                  </button>

                  <button
                    type="button"
                    className="toolbar-pill"
                    onClick={() => {
                      setStudioTab('backup');
                      setStudioOpen(true);
                    }}
                    title="Envelope settings & JSON backup"
                  >
                    <MailOpen size={15} />
                  </button>
                </>
              )}

              <button
                type="button"
                className={`toolbar-pill ${
                  viewMode ? 'is-view-active' : 'is-accent'
                }`}
                onClick={() => {
                  setSelectedStickerId(null);
                  setStudioOpen(false);
                  setViewMode((v) => !v);
                }}
                title={
                  viewMode
                    ? 'Switch back to Edit Mode'
                    : 'Hide editing controls to share cleanly'
                }
              >
                {viewMode ? <Pencil size={14} /> : <Eye size={14} />}
                <span>{viewMode ? 'Edit Mode' : 'View Mode'}</span>
              </button>
            </div>
          </header>

          <main className="notebook-workspace">
            <Flipbook
              pages={keepsake.pages}
              activePageIndex={activePageIndex}
              customStickers={keepsake.customStickers}
              selectedStickerId={selectedStickerId}
              viewMode={viewMode}
              onActivePageChange={setActivePageIndex}
              onSelectSticker={setSelectedStickerId}
              onUpdatePage={handleUpdatePage}
              onUploadPhotoToPage={handleUploadPhotoToPage}
              onRemovePhotoFromPage={handleRemovePhotoFromPage}
              onUpdateSticker={handleUpdateSticker}
              onBringStickerForward={handleBringStickerForward}
              onDuplicateSticker={handleDuplicateSticker}
              onDeleteSticker={handleDeleteSticker}
              onOpenStickersDrawer={() => {
                setStudioTab('stickers');
                setStudioOpen(true);
              }}
              onAddPage={() => handleAddPage('cream', true)}
            />
            <footer className="keepsake-scroll-signature">
              <span>From Aman Sharma ♥</span>
            </footer>
          </main>
        </>
      )}

      {/* Pages List Drawer */}
      <PagesDrawer
        open={pagesDrawerOpen}
        pages={keepsake.pages}
        activePageIndex={activePageIndex}
        viewMode={viewMode}
        onClose={() => setPagesDrawerOpen(false)}
        onSelectPage={(idx) => {
          setSelectedStickerId(null);
          setActivePageIndex(idx);
        }}
        onAddPage={handleAddPage}
        onMovePage={handleMovePage}
        onDeletePage={handleDeletePage}
      />

      {/* Upload & Sticker Studio Drawer */}
      {!viewMode && (
        <StudioDrawer
          open={studioOpen}
          activeTab={studioTab}
          onTabChange={setStudioTab}
          pages={keepsake.pages}
          activePageIndex={activePageIndex}
          customStickers={keepsake.customStickers}
          envelopeMeta={keepsake.envelopeMeta}
          onClose={() => setStudioOpen(false)}
          onJumpToPage={(idx) => {
            setSelectedStickerId(null);
            setActivePageIndex(idx);
            setStudioOpen(false);
          }}
          onUploadPhotoToPage={handleUploadPhotoToPage}
          onUpdatePage={handleUpdatePage}
          onRemovePhotoFromPage={handleRemovePhotoFromPage}
          onPlaceSticker={handlePlaceSticker}
          onUploadCustomSticker={handleUploadCustomSticker}
          onDeleteCustomSticker={handleDeleteCustomSticker}
          onUpdateEnvelopeMeta={handleUpdateEnvelopeMeta}
          onExportBackup={() => {
            exportKeepsakeJson(keepsake);
            showToast('Exported keepsake JSON backup.');
          }}
          onImportBackup={handleImportBackup}
          onResetDemo={() => setConfirmResetOpen(true)}
        />
      )}

      {/* Reset Demo Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setConfirmResetOpen(false)}
          role="presentation"
        >
          <div
            className="confirm-dialog"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-dialog-title"
          >
            <h3 id="reset-dialog-title">Reset Demo Notebook?</h3>
            <p>
              This will restore the starter keepsake pages and sample stickers,
              removing uploaded photos and custom edits in this browser.
            </p>
            <div className="confirm-actions">
              <button
                type="button"
                className="confirm-cancel"
                onClick={() => setConfirmResetOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="confirm-danger"
                onClick={handleConfirmReset}
              >
                Reset Notebook
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Banner */}
      {toast && (
        <div
          className={`toast-banner ${toast.isError ? 'is-error' : ''}`}
          role="status"
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
