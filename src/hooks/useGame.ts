import { useState, useCallback } from 'react';
import type { GameState, GameEvent, GameScreen, GameOverReason } from '@/types/game';
import {
  INITIAL_GAME_STATE,
  getGameOverReason,
  clampValue
} from '@/types/game';
import { useEvents } from './useEvents';

export function useGame() {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [gameOverReason, setGameOverReason] = useState<GameOverReason | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ stat: string; value: number } | null>(null);

  // Use Supabase events hook
  const { events } = useEvents();

  // Load event for current turn
  const loadEvent = useCallback((turn: number) => {
    if (events.length === 0) return;

    // Get event based on turn (cycle through events if turn > events count)
    const eventIndex = (turn - 1) % events.length;
    const event = events[eventIndex];
    setCurrentEvent(event);
  }, [events]);

  // Start new game
  const startGame = useCallback(() => {
    const newState = { ...INITIAL_GAME_STATE };
    setGameState(newState);
    setGameOverReason(null);
    setFeedback(null);
    setScreen('game');
    loadEvent(1);
  }, [loadEvent]);

  // Update UI feedback
  const showFeedback = useCallback((stat: string, value: number) => {
    setFeedback({ stat, value });
    setTimeout(() => setFeedback(null), 1000);
  }, []);

  // Select a choice
  const selectChoice = useCallback((choiceIndex: number) => {
    if (!currentEvent || isLoading) return;

    setIsLoading(true);
    const choice = currentEvent.choices[choiceIndex];
    const effects = choice.effects;

    // Apply effects to game state
    setGameState(prev => {
      const newState = {
        ...prev,
        economy: clampValue(prev.economy + effects.economy),
        qualityOfLife: clampValue(prev.qualityOfLife + effects.qualityOfLife),
        environment: clampValue(prev.environment + effects.environment),
        inequality: clampValue(prev.inequality + effects.inequality),
        stability: clampValue(prev.stability + effects.stability),
      };

      // Show feedback for each changed stat
      Object.entries(effects).forEach(([stat, value]) => {
        if (value !== 0) {
          showFeedback(stat, value);
        }
      });

      return newState;
    });

    // Delay before next event to show feedback
    setTimeout(() => {
      setGameState(prev => {
        const newTurn = prev.turn + 1;

        // Check game over conditions
        const nextState = { ...prev, turn: newTurn };
        const reason = getGameOverReason(nextState);

        if (reason) {
          setGameOverReason(reason);
          setScreen('gameover');
          setIsLoading(false);
          return nextState;
        }

        // Continue to next event
        loadEvent(newTurn);
        setIsLoading(false);
        return nextState;
      });
    }, 800);
  }, [currentEvent, isLoading, loadEvent, showFeedback]);

  // Go back to menu
  const goToMenu = useCallback(() => {
    setScreen('menu');
    setGameState(INITIAL_GAME_STATE);
    setCurrentEvent(null);
    setGameOverReason(null);
    setFeedback(null);
  }, []);

  // Get current year and month display
  const getDateDisplay = useCallback(() => {
    const year = Math.floor((gameState.turn - 1) / 12) + 1;
    const monthIndex = (gameState.turn - 1) % 12;
    const months = [
      'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
      'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    return `ปีที่ ${year} : เดือน${months[monthIndex]}`;
  }, [gameState.turn]);

  return {
    screen,
    gameState,
    currentEvent,
    gameOverReason,
    isLoading,
    feedback,
    startGame,
    selectChoice,
    goToMenu,
    getDateDisplay
  };
}
