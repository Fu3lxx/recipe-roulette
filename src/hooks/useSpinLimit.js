import { useState, useEffect } from 'react';

const STORAGE_KEY = 'recipe-roulette-spins';
const MAX_SPINS_PER_DAY = 3;

function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

function getStoredSpins() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    if (parsed.date !== getTodayKey()) return null;
    return parsed.count;
  } catch {
    return null;
  }
}

function setStoredSpins(count) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    date: getTodayKey(),
    count
  }));
}

export function useSpinLimit() {
  const [spinsLeft, setSpinsLeft] = useState(() => {
    const stored = getStoredSpins();
    return stored !== null ? MAX_SPINS_PER_DAY - stored : MAX_SPINS_PER_DAY;
  });

  const useSpin = () => {
    if (spinsLeft <= 0) return false;
    const newCount = MAX_SPINS_PER_DAY - spinsLeft + 1;
    setStoredSpins(newCount);
    setSpinsLeft(prev => prev - 1);
    return true;
  };

  const resetSpins = () => {
    setSpinsLeft(MAX_SPINS_PER_DAY);
    setStoredSpins(0);
  };

  // Check for day change
  useEffect(() => {
    const stored = getStoredSpins();
    if (stored === null) {
      setSpinsLeft(MAX_SPINS_PER_DAY);
    }
  }, []);

  return { spinsLeft, useSpin, resetSpins, maxSpins: MAX_SPINS_PER_DAY };
}
