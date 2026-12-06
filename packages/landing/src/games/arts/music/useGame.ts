import { useState, useSyncExternalStore } from 'react';

import { levels } from './constants';

const HIGH_SCORE_KEY = 'music-high-score';
const HIGH_SCORE_EVENT = 'music:high-score-change';

const readHighScore = (): number => {
  const raw = localStorage.getItem(HIGH_SCORE_KEY);
  const parsed = raw ? Number.parseInt(raw, 10) : 0;
  return Number.isNaN(parsed) ? 0 : parsed;
};

const subscribeHighScore = (onChange: () => void): (() => void) => {
  window.addEventListener('storage', onChange);
  window.addEventListener(HIGH_SCORE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(HIGH_SCORE_EVENT, onChange);
  };
};

const saveHighScore = (score: number): void => {
  localStorage.setItem(HIGH_SCORE_KEY, score.toString());
  window.dispatchEvent(new Event(HIGH_SCORE_EVENT));
};

export const useGame = (playTone: (id: string) => void) => {
  const [started, setStarted] = useState(false);
  const [target, setTarget] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const highScore = useSyncExternalStore(
    subscribeHighScore,
    readHighScore,
    () => 0
  );
  const [feedback, setFeedback] = useState<{
    correctId?: string;
    wrongId?: string;
  } | null>(null);
  const [level, setLevel] = useState(1);

  const nextRound = () => {
    const available = levels[level - 1];
    const random = available[Math.floor(Math.random() * available.length)];
    setTarget(random);
    playTone(random);
  };

  const startGame = () => {
    setScore(0);
    setStarted(true);
    nextRound();
  };

  const handleGuess = (id: string) => {
    if (!started || !target) return;

    if (id === target) {
      setFeedback({ correctId: id });
      const newScore = score + 1;
      setScore(newScore);
      if (newScore % 10 === 0 && level < levels.length) setLevel((l) => l + 1);
      setTimeout(() => {
        setFeedback(null);
        nextRound();
      }, 700);
    } else {
      setFeedback({ correctId: target, wrongId: id });
      setTimeout(() => {
        if (score > highScore) {
          saveHighScore(score);
        }
        setFeedback(null);
        setScore(0);
        setStarted(false);
        setTarget(null);
      }, 900);
    }
  };

  return {
    started,
    target,
    score,
    highScore,
    feedback,
    level,
    startGame,
    handleGuess,
  };
};
