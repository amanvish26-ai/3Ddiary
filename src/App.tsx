import { useCallback, useState } from 'react';
import {
  BookOpen,
  Heart,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DeskAtmosphere } from './components/DeskAtmosphere';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { Flipbook } from './components/Flipbook';
import { PagesDrawer } from './components/PagesDrawer';
import { SongPlayer } from './components/SongPlayer';
import type { IntroPhase, KeepsakeState } from './types/keepsake';
import { loadKeepsakeState } from './utils/storage';
import './App.css';

const noop = () => {};

export function App() {
  const [keepsake] = useState<KeepsakeState>(() => loadKeepsakeState());
  const [introPhase, setIntroPhase] = useState<IntroPhase>('sealed');
  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  const [pagesDrawerOpen, setPagesDrawerOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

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
    setPagesDrawerOpen(false);
    setIntroPhase('sealed');
  };

  return (
    <div className="app-shell">
      <SongPlayer videoId="8xg3vE8Ie_E" playing={soundOn} />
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

      {/* Read-Only Finished Keepsake Notebook */}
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
            </div>

            <div className="toolbar-brand">
              <Heart size={15} />
              <span>{coverPage?.title ?? 'Our Little Keepsake'}</span>
            </div>

            <div className="toolbar-group">
              <button
                type="button"
                className="toolbar-pill"
                onClick={toggleSound}
                title={soundOn ? 'Mute Love Story' : 'Play Love Story'}
                aria-label={soundOn ? 'Mute music' : 'Play music'}
              >
                {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span className="hide-sm">{soundOn ? 'Music On' : 'Music Off'}</span>
              </button>
            </div>
          </header>

          <main className="notebook-workspace">
            <Flipbook
              pages={keepsake.pages}
              activePageIndex={activePageIndex}
              customStickers={keepsake.customStickers}
              selectedStickerId={null}
              viewMode={true}
              onActivePageChange={setActivePageIndex}
              onSelectSticker={noop}
              onUpdatePage={noop}
              onUploadPhotoToPage={noop}
              onRemovePhotoFromPage={noop}
              onUpdateSticker={noop}
              onBringStickerForward={noop}
              onDuplicateSticker={noop}
              onDeleteSticker={noop}
              onOpenStickersDrawer={noop}
              onAddPage={noop}
            />
            <footer className="keepsake-scroll-signature">
              <span>From Aman Sharma ♥</span>
            </footer>
          </main>
        </>
      )}

      {/* Read-Only Pages Jump Drawer */}
      <PagesDrawer
        open={pagesDrawerOpen}
        pages={keepsake.pages}
        activePageIndex={activePageIndex}
        viewMode={true}
        onClose={() => setPagesDrawerOpen(false)}
        onSelectPage={setActivePageIndex}
        onAddPage={noop}
        onMovePage={noop}
        onDeletePage={noop}
      />
    </div>
  );
}

export default App;
