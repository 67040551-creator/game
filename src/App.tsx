import {useCallback, useMemo, useState} from 'react';
import {
  ActivePlayView,
  BirthScreen,
  FuneralScreen,
  HistoryModal,
  SummaryScreen,
  TitleScreen,
  TopBar,
} from './components/GameScreens';
import {
  isAudioMuted,
  playBad,
  playBell,
  playBirth,
  playClick,
  playGood,
  playMilestone,
  setAudioMuted,
} from './game/audio';
import {
  applyOutcomeAndAdvance,
  calculateLifeSummary,
  generateCharacter,
  getNextEvent,
  getSceneForCharacter,
  loadPersistentMeta,
  savePersistentMeta,
} from './game/engine';
import {
  Character,
  EventChoice,
  FuneralOption,
  GameEvent,
  GamePhase,
  LifeSummary,
  PersistentMeta,
} from './game/types';

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('title');
  const [meta, setMeta] = useState<PersistentMeta>(() => loadPersistentMeta());
  const [character, setCharacter] = useState<Character | null>(null);
  const [activeEventPack, setActiveEventPack] = useState<{
    event: GameEvent;
    yearsStep: number;
  } | null>(null);
  const [summary, setSummary] = useState<LifeSummary | null>(null);
  const [lastFeedback, setLastFeedback] = useState<{
    title: string;
    detail: string;
    tone: string;
  } | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [muted, setMuted] = useState(() => isAudioMuted());

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      setAudioMuted(next);
      return next;
    });
  }, []);

  const startNewRoll = useCallback((karmaBoost = 0) => {
    playBirth();
    const nextChar = generateCharacter({karmaBoost});
    setCharacter(nextChar);
    setSummary(null);
    setLastFeedback(null);
    setActiveEventPack(null);
    setPhase('birth');
  }, []);

  const handleBeginLife = useCallback(() => {
    if (!character) return;
    playClick();
    setActiveEventPack(getNextEvent(character));
    setPhase('playing');
  }, [character]);

  const handleChoose = useCallback(
    (choice: EventChoice) => {
      if (!character || !activeEventPack) return;
      const outcome = choice.resolve(character);

      if (outcome.tone === 'crime' || outcome.tone === 'bad') {
        playBad();
      } else if (outcome.tone === 'milestone') {
        playMilestone();
      } else if (outcome.tone === 'good') {
        playGood();
      } else {
        playClick();
      }

      const updated = applyOutcomeAndAdvance(character, outcome, activeEventPack.yearsStep);
      setCharacter(updated);
      setLastFeedback({
        title: outcome.logTitle,
        detail: outcome.logDetail,
        tone: outcome.tone,
      });

      if (!updated.alive) {
        playBell();
        setActiveEventPack(null);
        setPhase('funeral');
      } else {
        setActiveEventPack(getNextEvent(updated));
      }
    },
    [character, activeEventPack]
  );

  const handleSelectFuneral = useCallback(
    (option: FuneralOption) => {
      if (!character) return;
      playBell();
      const finalSummary = calculateLifeSummary(character, option);
      setSummary(finalSummary);

      // Update localStorage persistent history & karma bank
      setMeta((prev) => {
        const nextMeta: PersistentMeta = {
          totalLives: prev.totalLives + 1,
          karmaBank: Math.max(-50, Math.min(200, prev.karmaBank + Math.round(finalSummary.netKarma * 0.45))),
          bestMoney: Math.max(prev.bestMoney, finalSummary.finalMoney),
          longestLife: Math.max(prev.longestLife, finalSummary.age),
          pastLives: [finalSummary, ...prev.pastLives].slice(0, 20),
        };
        savePersistentMeta(nextMeta);
        return nextMeta;
      });

      setPhase('summary');
    },
    [character]
  );

  const handleContinueAsChild = useCallback(() => {
    if (!character || character.children.length === 0) {
      startNewRoll(Math.max(0, meta.karmaBank));
      return;
    }
    playBirth();
    const heir = character.children[0];
    const nextChar = generateCharacter({fromParent: character, child: heir});
    setCharacter(nextChar);
    setSummary(null);
    setLastFeedback(null);
    setActiveEventPack(null);
    setPhase('birth');
  }, [character, meta.karmaBank, startNewRoll]);

  const handleResetToTitle = useCallback(() => {
    playClick();
    setPhase('title');
    setCharacter(null);
    setActiveEventPack(null);
    setSummary(null);
    setLastFeedback(null);
  }, []);

  const currentScene = useMemo(() => {
    if (!character) return 'hero';
    if (activeEventPack) return activeEventPack.event.scene;
    return getSceneForCharacter(character);
  }, [character, activeEventPack]);

  return (
    <div className="min-h-screen flex flex-col bg-[#1c1f2e] text-[#f4efe4]">
      <TopBar
        showReset={phase !== 'title'}
        muted={muted}
        hasHistory={meta.pastLives.length > 0}
        onToggleMute={handleToggleMute}
        onOpenHistory={() => setHistoryOpen(true)}
        onResetToTitle={handleResetToTitle}
      />

      <main className="flex-1 w-full">
        {phase === 'title' && (
          <TitleScreen
            meta={meta}
            onStartFresh={() => startNewRoll(0)}
            onStartRebirth={() => startNewRoll(Math.max(0, meta.karmaBank))}
            onOpenHistory={() => setHistoryOpen(true)}
          />
        )}

        {phase === 'birth' && character && (
          <BirthScreen
            character={character}
            onReroll={() => startNewRoll(character.karmaBoostUsed)}
            onBeginLife={handleBeginLife}
          />
        )}

        {phase === 'playing' && character && activeEventPack && (
          <ActivePlayView
            character={character}
            currentEvent={activeEventPack.event}
            scene={currentScene}
            lastFeedback={lastFeedback}
            onChoose={handleChoose}
          />
        )}

        {phase === 'funeral' && character && (
          <FuneralScreen
            character={character}
            onSelectFuneral={handleSelectFuneral}
          />
        )}

        {phase === 'summary' && summary && (
          <SummaryScreen
            summary={summary}
            onContinueAsChild={handleContinueAsChild}
            onReincarnate={() => startNewRoll(Math.max(0, meta.karmaBank))}
            onFreshStart={() => startNewRoll(0)}
            onOpenHistory={() => setHistoryOpen(true)}
          />
        )}
      </main>

      <footer className="py-5 px-4 text-center text-xs text-[#8f95ad]">
        1 ใน 65 ล้าน · ข้อมูลการเล่นและแต้มบุญสะสมถูกเก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น
      </footer>

      {historyOpen && (
        <HistoryModal meta={meta} onClose={() => setHistoryOpen(false)} />
      )}
    </div>
  );
}
