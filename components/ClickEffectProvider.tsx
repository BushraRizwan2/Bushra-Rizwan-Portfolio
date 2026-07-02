import React, { useState, useCallback, ReactNode } from 'react';
import ConfettiBurst from './ConfettiBurst';

interface Burst {
  id: number;
  x: number;
  y: number;
}

export const ClickEffectProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [bursts, setBursts] = useState<Burst[]>([]);

  const handleGlobalClick = useCallback((event: MouseEvent) => {
    // Check if the click target or its parent is a button or link
    const target = event.target as HTMLElement;
    if (target.closest('button, a')) {
      const newBurst: Burst = {
        id: Date.now() + Math.random(),
        x: event.clientX,
        y: event.clientY,
      };

      setBursts(currentBursts => [...currentBursts, newBurst]);

      // The animation duration is 700ms + max delay of 200ms
      setTimeout(() => {
        setBursts(currentBursts => currentBursts.filter(b => b.id !== newBurst.id));
      }, 1000);
    }
  }, []);

  React.useEffect(() => {
    document.addEventListener('click', handleGlobalClick);
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, [handleGlobalClick]);

  return (
    <>
      {children}
      {bursts.map(burst => (
        <ConfettiBurst key={burst.id} x={burst.x} y={burst.y} />
      ))}
    </>
  );
};
