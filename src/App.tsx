import React, { useEffect, useRef, useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { ROOMS } from './data/rooms';
import { AppScreen, GameProgress, INITIAL_PROGRESS } from './types/game';
import { TitleScreen } from './components/TitleScreen';
import { RoomView } from './components/RoomView';
import { FinalDoorView } from './components/FinalDoorView';
import { NotebookView } from './components/NotebookView';
import { VictoryScreen } from './components/VictoryScreen';
import { ResetModal } from './components/ResetModal';
import { ImageLightboxModal, LightboxImage } from './components/ImageLightboxModal';
import {
  playClick,
  startAdventureMusic,
  stopAdventureMusic,
  subscribeAdventureMusicState,
} from './utils/sound';

const STORAGE_KEY = 'roby_ziggurat_escape_v2';

function loadProgress(): GameProgress {
  if (typeof window === 'undefined') return INITIAL_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      solvedRoomIds: Array.isArray(parsed.solvedRoomIds) ? parsed.solvedRoomIds : [],
      completedStages: Array.isArray(parsed.completedStages) ? parsed.completedStages : [],
      unlockedDigits: parsed.unlockedDigits && typeof parsed.unlockedDigits === 'object'
        ? parsed.unlockedDigits
        : {},
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());
  const [screen, setScreen] = useState<AppScreen>('TITLE');
  const [activeRoomId, setActiveRoomId] = useState<number>(1);
  const [muted, setMuted] = useState<boolean>(false);
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const musicUserInteractedRef = useRef<boolean>(false);
  const [showResetModal, setShowResetModal] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  // Sync playback state and start looping soundtrack automatically (or on first interaction if blocked)
  useEffect(() => {
    const unsubscribe = subscribeAdventureMusicState(setMusicPlaying);
    let active = true;

    const unlockOnGesture = (event: Event) => {
      if (!active || musicUserInteractedRef.current) return;
      const target = event.target;
      if (target instanceof Element && target.closest('[data-music-toggle]')) {
        return;
      }
      void startAdventureMusic().then((started) => {
        if (started) {
          removeGestureListeners();
        }
      });
    };

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };

    void startAdventureMusic().then((started) => {
      if (!active || started || musicUserInteractedRef.current) return;
      window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
      window.addEventListener('keydown', unlockOnGesture);
    });

    return () => {
      active = false;
      removeGestureListeners();
      unsubscribe();
      stopAdventureMusic();
    };
  }, []);

  const handleToggleMusic = () => {
    musicUserInteractedRef.current = true;
    if (musicPlaying) {
      stopAdventureMusic();
    } else {
      void startAdventureMusic();
    }
  };

  const handleToggleSfx = () => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) {
        // Play a soft chime so user immediately hears effects are active
        playClick(false);
      }
      return next;
    });
  };

  // Persist progress in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Track active play elapsed time quietly in background (never blocks UI)
  useEffect(() => {
    if (screen === 'TITLE' || screen === 'VICTORY' || progress.doorUnlocked) {
      return;
    }
    const timer = window.setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen, progress.doorUnlocked]);

  const ensureStarted = () => {
    setProgress((prev) =>
      prev.startedAt ? prev : { ...prev, startedAt: Date.now() }
    );
  };

  const handleOpenRoom = (roomId: number) => {
    ensureStarted();
    setActiveRoomId(roomId);
    setScreen('ROOM');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStart = () => {
    ensureStarted();
    const firstUnsolved = ROOMS.find((r) => !progress.solvedRoomIds.includes(r.id));
    if (progress.doorUnlocked) {
      setScreen('VICTORY');
    } else if (firstUnsolved) {
      setActiveRoomId(firstUnsolved.id);
      setScreen('ROOM');
    } else {
      setScreen('DOOR');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStageComplete = (roomId: number, stageIndex: number) => {
    const key = `${roomId}-${stageIndex}`;
    setProgress((prev) => {
      if (prev.completedStages.includes(key)) return prev;
      return {
        ...prev,
        completedStages: [...prev.completedStages, key],
      };
    });
  };

  const handleDigitSolved = (roomId: number, digit: number) => {
    setProgress((prev) => ({
      ...prev,
      solvedRoomIds: prev.solvedRoomIds.includes(roomId)
        ? prev.solvedRoomIds
        : [...prev.solvedRoomIds, roomId],
      unlockedDigits: {
        ...prev.unlockedDigits,
        [roomId]: digit,
      },
    }));
  };

  const handlePlayerNameChange = (name: string) => {
    setProgress((prev) => ({ ...prev, playerName: name }));
  };

  const handleCorrectAnswer = () => {
    setProgress((prev) => ({ ...prev, correctAnswers: prev.correctAnswers + 1 }));
  };

  const handleMistake = () => {
    setProgress((prev) => ({ ...prev, mistakes: prev.mistakes + 1 }));
  };

  const handleHintUsed = () => {
    setProgress((prev) => ({ ...prev, hintsUsed: prev.hintsUsed + 1 }));
  };

  const handleDoorAttemptFail = () => {
    setProgress((prev) => ({
      ...prev,
      doorAttempts: prev.doorAttempts + 1,
      mistakes: prev.mistakes + 1,
    }));
  };

  const handleDoorUnlocked = () => {
    setProgress((prev) => ({ ...prev, doorUnlocked: true }));
    setScreen('VICTORY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetConfirm = () => {
    playClick(muted);
    setProgress(INITIAL_PROGRESS);
    setActiveRoomId(1);
    setScreen('TITLE');
    setShowResetModal(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeRoom = ROOMS.find((r) => r.id === activeRoomId) ?? ROOMS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f3ea] text-[#1c2430]">
      {/* Clean 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#f7f3ea]/95 backdrop-blur border-b border-[#d8ceb8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text brand wordmark */}
          <button
            type="button"
            onClick={() => {
              playClick(muted);
              setScreen('TITLE');
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0e2847] whitespace-nowrap shrink-0 hover:text-[#163d69] transition-colors"
          >
            Lo Ziggurat di Roby
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#525b66]"
            aria-label="Navigazione principale"
          >
            <button
              type="button"
              onClick={() => {
                playClick(muted);
                setScreen('TITLE');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0e2847] ${
                screen === 'TITLE' ? 'text-[#0e2847] underline underline-offset-8 decoration-[#b88218] decoration-2' : ''
              }`}
            >
              Inizio
            </button>
            <button
              type="button"
              onClick={() => handleOpenRoom(activeRoomId)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0e2847] ${
                screen === 'ROOM' ? 'text-[#0e2847] underline underline-offset-8 decoration-[#b88218] decoration-2' : ''
              }`}
            >
              Stanze
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(muted);
                setScreen('NOTEBOOK');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0e2847] ${
                screen === 'NOTEBOOK' ? 'text-[#0e2847] underline underline-offset-8 decoration-[#b88218] decoration-2' : ''
              }`}
            >
              Taccuino
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(muted);
                setScreen(progress.doorUnlocked ? 'VICTORY' : 'DOOR');
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0e2847] ${
                screen === 'DOOR' || screen === 'VICTORY'
                  ? 'text-[#0e2847] underline underline-offset-8 decoration-[#b88218] decoration-2'
                  : ''
              }`}
            >
              Porta finale
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            {screen === 'TITLE' ? (
              <button
                type="button"
                onClick={() => {
                  playClick(muted);
                  handleStart();
                }}
                className="px-4 py-2 rounded-lg bg-[#163d69] text-white text-xs sm:text-sm font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0"
              >
                Gioca
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playClick(muted);
                  setShowResetModal(true);
                }}
                className="px-4 py-2 rounded-lg border border-[#d8ceb8] bg-white text-[#1c2430] text-xs sm:text-sm font-semibold hover:border-[#a6261d] hover:text-[#a6261d] transition-colors whitespace-nowrap shrink-0"
              >
                Ricomincia
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Non-sticky Compact Audio & Progress Toolbar (keeps top bar strictly 3 zones) */}
      <div className="bg-[#ede6d6]/70 border-b border-[#d8ceb8] no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-music-toggle
              onClick={handleToggleMusic}
              aria-pressed={musicPlaying}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163d69] ${
                musicPlaying
                  ? 'bg-[#163d69] border-[#163d69] text-white hover:bg-[#0e2847]'
                  : 'bg-white border-[#d8ceb8] text-[#1c2430] hover:border-[#b88218]'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              <span>{musicPlaying ? 'Musica: attiva' : 'Attiva musica'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSfx}
              aria-pressed={!muted}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163d69] ${
                !muted
                  ? 'bg-white border-[#12613b]/45 text-[#12613b] hover:border-[#12613b]'
                  : 'bg-white border-[#d8ceb8] text-[#525b66] hover:border-[#163d69]'
              }`}
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{muted ? 'Suoni: spenti' : 'Suoni: attivi'}</span>
            </button>
          </div>

          <span className="font-mono text-[#525b66] tabular-nums whitespace-nowrap">
            Cifre trovate: <strong className="text-[#0e2847]">{progress.solvedRoomIds.length} / {ROOMS.length}</strong>
          </span>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {screen === 'TITLE' && (
          <TitleScreen
            rooms={ROOMS}
            progress={progress}
            muted={muted}
            onPlayerNameChange={handlePlayerNameChange}
            onStart={handleStart}
            onSelectRoom={handleOpenRoom}
            onGoToDoor={() => setScreen('DOOR')}
            onZoomImage={setLightboxImage}
          />
        )}

        {screen === 'ROOM' && (
          <RoomView
            room={activeRoom}
            allRooms={ROOMS}
            progress={progress}
            muted={muted}
            onSelectRoom={handleOpenRoom}
            onGoToDoor={() => setScreen(progress.doorUnlocked ? 'VICTORY' : 'DOOR')}
            onStageComplete={handleStageComplete}
            onDigitSolved={handleDigitSolved}
            onCorrectAnswer={handleCorrectAnswer}
            onMistake={handleMistake}
            onHintUsed={handleHintUsed}
            onZoomImage={setLightboxImage}
          />
        )}

        {screen === 'DOOR' && (
          <FinalDoorView
            rooms={ROOMS}
            progress={progress}
            muted={muted}
            onSelectRoom={handleOpenRoom}
            onOpenNotebook={() => setScreen('NOTEBOOK')}
            onDoorAttemptFail={handleDoorAttemptFail}
            onDoorUnlocked={handleDoorUnlocked}
          />
        )}

        {screen === 'NOTEBOOK' && (
          <NotebookView
            rooms={ROOMS}
            progress={progress}
            muted={muted}
            onSelectRoom={handleOpenRoom}
            onGoToDoor={() => setScreen(progress.doorUnlocked ? 'VICTORY' : 'DOOR')}
          />
        )}

        {screen === 'VICTORY' && (
          <VictoryScreen
            rooms={ROOMS}
            progress={progress}
            muted={muted}
            onPlayerNameChange={handlePlayerNameChange}
            onPlayAgain={() => setShowResetModal(true)}
            onReviewNotebook={() => setScreen('NOTEBOOK')}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#d8ceb8] bg-[#f7f3ea] mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#525b66]">
          <span>Lo Ziggurat di Roby · Percorso di storia per la classe quarta</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                playClick(muted);
                setScreen('NOTEBOOK');
              }}
              className="hover:text-[#0e2847] transition-colors whitespace-nowrap"
            >
              Taccuino
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(muted);
                setScreen(progress.doorUnlocked ? 'VICTORY' : 'DOOR');
              }}
              className="hover:text-[#0e2847] transition-colors whitespace-nowrap"
            >
              Porta finale
            </button>
          </div>
        </div>
      </footer>

      <ResetModal
        open={showResetModal}
        onCancel={() => setShowResetModal(false)}
        onConfirm={handleResetConfirm}
      />

      <ImageLightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
