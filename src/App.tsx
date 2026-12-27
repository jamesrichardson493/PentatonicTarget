import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BarChart3, BookOpen, CheckCircle2, Guitar, Radio, Sparkles } from 'lucide-react';
import type {
  AutoRampConfig,
  DroneConfig,
  MetronomeSound,
  ProgressState,
  SingleLesson,
  SubdivisionMode,
} from './types/guitar';
import {
  ALL_LESSONS,
  getLessonById,
  getNextLesson,
  getPrevLesson,
  pickNextLesson,
} from './data/routines';
import { LeadPracticeAudioEngine } from './audio/LeadPracticeAudioEngine';
import { clampBpm } from './audio/metronomeMath';
import {
  loadProgress,
  recordLessonSession,
  saveProgress,
  toggleFavoriteLesson,
  toggleLessonCompleted,
  updateLessonPersonalBest,
} from './utils/storage';
import { PracticeStudio } from './components/PracticeStudio';
import { LessonLibrary } from './components/LessonLibrary';
import { DroneScaleLab } from './components/DroneScaleLab';
import { ParetoProgressView } from './components/ParetoProgressView';

type AppTab = 'studio' | 'library' | 'lab' | 'progress';

export function App() {
  const engineRef = useRef<LeadPracticeAudioEngine | null>(null);
  if (!engineRef.current) {
    engineRef.current = new LeadPracticeAudioEngine();
  }
  const engine = engineRef.current;

  const [tab, setTab] = useState<AppTab>('studio');
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [activeLessonId, setActiveLessonId] = useState<string>(() => pickNextLesson(loadProgress()).id);

  const activeLesson = useMemo(
    () => getLessonById(activeLessonId) ?? ALL_LESSONS[0],
    [activeLessonId]
  );
  const prevLesson = useMemo(() => getPrevLesson(activeLesson.id), [activeLesson.id]);
  const nextLesson = useMemo(() => getNextLesson(activeLesson.id), [activeLesson.id]);

  // Shared audio state
  const [bpm, setBpm] = useState<number>(activeLesson.targetBpm);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [sound, setSound] = useState<MetronomeSound>('woodblock');
  const [subdivision, setSubdivision] = useState<SubdivisionMode>('eighth');
  const [swingAmount, setSwingAmount] = useState<number>(activeLesson.swingDefault ?? 0);
  const [countInEnabled, setCountInEnabled] = useState<boolean>(true);
  const [enableGuitarRef, setEnableGuitarRef] = useState<boolean>(true);
  const [metronomeVolume, setMetronomeVolume] = useState<number>(0.72);
  const [guitarVolume, setGuitarVolume] = useState<number>(0.78);
  const [loopBarIndex, setLoopBarIndex] = useState<number | null>(null);
  const [autoRamp, setAutoRamp] = useState<AutoRampConfig>({
    enabled: false,
    bpmStep: 2,
    everyBars: 4,
  });

  // Drone state
  const [droneRunning, setDroneRunning] = useState<boolean>(false);
  const [droneConfig, setDroneConfig] = useState<DroneConfig>({
    key: activeLesson.key,
    timbre: 'power5',
    register: 'mid',
    warmthHz: 1150,
    volume: 0.48,
  });

  // Persist progress changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Engine callbacks & cleanup
  useEffect(() => {
    engine.setCallbacks({
      onAutoRampBpm: (nextBpm) => setBpm(nextBpm),
      onStop: () => setIsPlaying(false),
      onDroneChange: (isOn) => setDroneRunning(isOn),
    });
    return () => {
      engine.dispose();
    };
  }, [engine]);

  // Sync measures + subdivision when lesson or tab changes
  useEffect(() => {
    if (tab === 'lab') {
      engine.setMeasures([]);
    } else {
      engine.setMeasures(activeLesson.measures);
      const spb = activeLesson.measures[0]?.stepsPerBeat ?? 2;
      setSubdivision(spb === 3 ? 'triplet' : spb === 4 ? 'sixteenth' : 'eighth');
    }
    setLoopBarIndex(null);
    engine.setLoopBarIndex(null);
  }, [engine, activeLesson, tab]);

  useEffect(() => {
    engine.setBpm(bpm);
  }, [engine, bpm]);

  useEffect(() => {
    engine.setSound(sound);
  }, [engine, sound]);

  useEffect(() => {
    engine.setSubdivision(subdivision);
  }, [engine, subdivision]);

  useEffect(() => {
    engine.setSwingAmount(swingAmount);
  }, [engine, swingAmount]);

  useEffect(() => {
    engine.setCountInEnabled(countInEnabled);
  }, [engine, countInEnabled]);

  useEffect(() => {
    engine.setEnableGuitarRef(enableGuitarRef);
  }, [engine, enableGuitarRef]);

  useEffect(() => {
    engine.setMetronomeVolume(metronomeVolume);
  }, [engine, metronomeVolume]);

  useEffect(() => {
    engine.setGuitarVolume(guitarVolume);
  }, [engine, guitarVolume]);

  useEffect(() => {
    engine.setAutoRamp(autoRamp);
  }, [engine, autoRamp]);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      engine.stop();
      setIsPlaying(false);
    } else {
      engine.start();
      setIsPlaying(true);
    }
  }, [engine, isPlaying]);

  const handleToggleDrone = useCallback(() => {
    const running = engine.toggleDrone();
    setDroneRunning(running);
  }, [engine]);

  const handleDroneConfigChange = useCallback(
    (partial: Partial<DroneConfig>) => {
      setDroneConfig((prev) => {
        const next = { ...prev, ...partial };
        engine.setDroneConfig(partial);
        return next;
      });
    },
    [engine]
  );

  const handleSelectLesson = useCallback(
    (lesson: SingleLesson) => {
      engine.stop();
      setIsPlaying(false);
      setActiveLessonId(lesson.id);
      setBpm(lesson.targetBpm);
      setSwingAmount(lesson.swingDefault ?? 0);
      setLoopBarIndex(null);
      engine.setLoopBarIndex(null);
      handleDroneConfigChange({ key: lesson.key });
      setTab('studio');
    },
    [engine, handleDroneConfigChange]
  );

  const handleSelectLessonById = useCallback(
    (lessonId: string) => {
      const lesson = getLessonById(lessonId);
      if (lesson) handleSelectLesson(lesson);
    },
    [handleSelectLesson]
  );

  const handleLoopBarChange = useCallback(
    (idx: number | null) => {
      setLoopBarIndex(idx);
      engine.setLoopBarIndex(idx);
    },
    [engine]
  );

  const handleRestart = useCallback(() => {
    engine.restart();
  }, [engine]);

  const handleAuditionMidi = useCallback(
    (midi: number) => {
      engine.auditionMidi(midi, guitarVolume);
    },
    [engine, guitarVolume]
  );

  const handleToggleFavorite = useCallback((lessonId: string) => {
    setProgress((prev) => toggleFavoriteLesson(prev, lessonId));
  }, []);

  const handleToggleCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => toggleLessonCompleted(prev, lessonId));
  }, []);

  const handleSavePersonalBest = useCallback(
    (nextBpm: number) => {
      setProgress((prev) => updateLessonPersonalBest(prev, activeLesson.id, nextBpm));
    },
    [activeLesson.id]
  );

  const handleLogSession = useCallback(
    (params: { durationSec: number; maxBpm: number; markCompleted: boolean }) => {
      setProgress((prev) =>
        recordLessonSession(prev, {
          lessonId: activeLesson.id,
          durationSec: params.durationSec,
          maxBpm: params.maxBpm,
          markCompleted: params.markCompleted,
        })
      );
    },
    [activeLesson.id]
  );

  // Global keyboard shortcuts (C, ArrowLeft, ArrowRight live in PracticeStudio)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'd' || e.key === 'D') {
        handleToggleDrone();
      } else if (e.key === 'r' || e.key === 'R') {
        handleRestart();
      } else if (e.key === 'm' || e.key === 'M') {
        setSound((prev) => (prev === 'muted' ? 'woodblock' : 'muted'));
      } else if (e.key === 'g' || e.key === 'G') {
        setEnableGuitarRef((prev) => !prev);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setBpm((prev) => clampBpm(prev + 2));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setBpm((prev) => clampBpm(prev - 2));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleTogglePlay, handleToggleDrone, handleRestart]);

  const masteredCount = useMemo(
    () =>
      ALL_LESSONS.filter((l) => progress.completedLessonIds.includes(l.id)).length,
    [progress.completedLessonIds]
  );

  const NAV_ITEMS: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: 'studio', label: 'Practice Studio', icon: <Guitar className="h-4 w-4" /> },
    { id: 'library', label: `${ALL_LESSONS.length} Lessons`, icon: <BookOpen className="h-4 w-4" /> },
    { id: 'lab', label: 'Drone & Scale Lab', icon: <Radio className="h-4 w-4" /> },
    { id: 'progress', label: '80/20 & Progress', icon: <BarChart3 className="h-4 w-4" /> },
  ];

  const isStudio = tab === 'studio';

  return (
    <div
      className={`bg-[#0d1117] text-[#e6edf3] ${
        isStudio ? 'flex min-h-screen flex-col lg:h-screen lg:overflow-hidden' : 'min-h-screen'
      }`}
    >
      {/* Compact Sticky Top Header */}
      <header className="sticky top-0 z-30 shrink-0 border-b border-[#1f293a] bg-[#0d1117]/92 backdrop-blur-md">
        <div
          className={`mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-2 px-4 ${
            isStudio ? 'py-2' : 'py-3'
          }`}
        >
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-emerald-400 text-[#0d1117] shadow-[0_0_16px_rgba(245,158,11,0.3)]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-display text-base font-bold leading-none tracking-tight text-white">
                PentatonicTarget
              </h1>
              <p className="mt-0.5 font-mono text-[9.5px] text-slate-400">
                Chord-Tone Lead Studio · E · A · C · G · D
              </p>
            </div>
          </div>

          {/* Nav Pills */}
          <nav className="flex flex-wrap items-center gap-1 rounded-xl border border-[#222d3f] bg-[#131922] p-0.5">
            {NAV_ITEMS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-amber-500/25 to-emerald-500/20 text-white shadow-inner'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Compact Mastered + Drone Status Chips */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setTab('progress')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10.5px] font-bold text-emerald-200 transition hover:bg-emerald-500/20 tabular-nums"
              title="View mastery breakdown"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {masteredCount}/{ALL_LESSONS.length} Mastered
            </button>
            <button
              type="button"
              onClick={handleToggleDrone}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10.5px] font-bold transition ${
                droneRunning
                  ? 'border-sky-400/70 bg-sky-500/20 text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.25)]'
                  : 'border-[#253042] bg-[#131922] text-slate-400 hover:text-white'
              }`}
              title="Toggle Drone Player (D)"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  droneRunning ? 'bg-sky-400 animate-pulse' : 'bg-slate-600'
                }`}
              />
              Drone {droneConfig.key} {droneRunning ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`mx-auto w-full max-w-[1480px] px-3.5 ${
          isStudio ? 'flex min-h-0 flex-1 flex-col py-2.5 lg:overflow-hidden' : 'py-5'
        }`}
      >
        {tab === 'studio' && (
          <PracticeStudio
            lesson={activeLesson}
            totalLessonCount={ALL_LESSONS.length}
            prevLesson={prevLesson}
            nextLesson={nextLesson}
            engine={engine}
            bpm={bpm}
            isPlaying={isPlaying}
            sound={sound}
            subdivision={subdivision}
            swingAmount={swingAmount}
            countInEnabled={countInEnabled}
            autoRamp={autoRamp}
            enableGuitarRef={enableGuitarRef}
            metronomeVolume={metronomeVolume}
            guitarVolume={guitarVolume}
            loopBarIndex={loopBarIndex}
            droneConfig={droneConfig}
            droneRunning={droneRunning}
            isCompleted={progress.completedLessonIds.includes(activeLesson.id)}
            isFavorite={progress.favoriteLessonIds.includes(activeLesson.id)}
            personalBestBpm={progress.personalBests[activeLesson.id] ?? 0}
            onBack={() => setTab('library')}
            onSelectLesson={handleSelectLesson}
            onTogglePlay={handleTogglePlay}
            onBpmChange={setBpm}
            onSoundChange={setSound}
            onSubdivisionChange={setSubdivision}
            onSwingChange={setSwingAmount}
            onToggleCountIn={() => setCountInEnabled((p) => !p)}
            onAutoRampChange={setAutoRamp}
            onToggleGuitarRef={() => setEnableGuitarRef((p) => !p)}
            onMetronomeVolumeChange={setMetronomeVolume}
            onGuitarVolumeChange={setGuitarVolume}
            onLoopBarChange={handleLoopBarChange}
            onRestart={handleRestart}
            onToggleDrone={handleToggleDrone}
            onDroneConfigChange={handleDroneConfigChange}
            onToggleCompleted={() => handleToggleCompleted(activeLesson.id)}
            onToggleFavorite={() => handleToggleFavorite(activeLesson.id)}
            onSavePersonalBest={handleSavePersonalBest}
            onLogSession={handleLogSession}
            onAuditionMidi={handleAuditionMidi}
          />
        )}

        {tab === 'library' && (
          <LessonLibrary
            progress={progress}
            activeLessonId={activeLesson.id}
            onSelectLesson={handleSelectLesson}
            onToggleCompleted={handleToggleCompleted}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {tab === 'lab' && (
          <DroneScaleLab
            engine={engine}
            bpm={bpm}
            isPlaying={isPlaying}
            sound={sound}
            subdivision={subdivision}
            swingAmount={swingAmount}
            countInEnabled={countInEnabled}
            autoRamp={autoRamp}
            metronomeVolume={metronomeVolume}
            droneConfig={droneConfig}
            droneRunning={droneRunning}
            onTogglePlay={handleTogglePlay}
            onBpmChange={setBpm}
            onSoundChange={setSound}
            onSubdivisionChange={setSubdivision}
            onSwingChange={setSwingAmount}
            onToggleCountIn={() => setCountInEnabled((p) => !p)}
            onAutoRampChange={setAutoRamp}
            onMetronomeVolumeChange={setMetronomeVolume}
            onToggleDrone={handleToggleDrone}
            onDroneConfigChange={handleDroneConfigChange}
            onAuditionMidi={handleAuditionMidi}
          />
        )}

        {tab === 'progress' && (
          <ParetoProgressView
            progress={progress}
            onImportProgress={setProgress}
            onSelectLessonId={handleSelectLessonById}
          />
        )}
      </main>

      {/* Compact Keyboard Shortcut Footer (non-studio tabs only) */}
      {!isStudio && (
        <footer className="mx-auto max-w-[1480px] border-t border-[#1c2535] px-4 py-4 text-center font-mono text-[10px] text-slate-500">
          Shortcuts: <kbd className="rounded bg-[#1a2230] px-1.5 py-0.5 text-slate-300">Space</kbd> Play/Stop ·{' '}
          <kbd className="rounded bg-[#1a2230] px-1.5 py-0.5 text-slate-300">C</kbd> Mastered ·{' '}
          <kbd className="rounded bg-[#1a2230] px-1.5 py-0.5 text-slate-300">←/→</kbd> Prev/Next ·{' '}
          <kbd className="rounded bg-[#1a2230] px-1.5 py-0.5 text-slate-300">D</kbd> Drone ·{' '}
          <kbd className="rounded bg-[#1a2230] px-1.5 py-0.5 text-slate-300">R</kbd> Restart ·{' '}
          <kbd className="rounded bg-[#1a2230] px-1.5 py-0.5 text-slate-300">M</kbd> Mute Click ·{' '}
          <kbd className="rounded bg-[#1a2230] px-1.5 py-0.5 text-slate-300">G</kbd> Lead Ref ·{' '}
          <kbd className="rounded bg-[#1a2230] px-1.5 py-0.5 text-slate-300">↑/↓</kbd> ±2 BPM
        </footer>
      )}
    </div>
  );
}

export default App;
