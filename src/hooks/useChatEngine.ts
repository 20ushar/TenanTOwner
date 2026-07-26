import { useState, useEffect, useMemo } from 'react';
import { ChatEngine, ChatStep } from '../lib/chatEngine';

export function useChatEngine(steps: ChatStep[]) {
  const engine = useMemo(() => new ChatEngine(steps), [steps]);
  const [state, setState] = useState(engine.getState());

  useEffect(() => {
    engine.start();
    const unsubscribe = engine.subscribe(() => {
      setState(engine.getState());
    });
    return unsubscribe;
  }, [engine]);

  return {
    ...state,
    submitAnswer: (val: string) => engine.submitAnswer(val),
    reset: () => {
      engine.start();
      setState(engine.getState());
    }
  };
}
