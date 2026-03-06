import { useState, useEffect, useCallback, useRef } from 'react';
import type { WakeStatus } from '../data/wakeWindows';
import { calcStatus, getWakeWindow } from '../data/wakeWindows';

export interface BabyState {
  id: 'a' | 'b';
  name: string;
  emoji: string;
  ageWeeks: number;
  wakeTime: number | null; // timestamp ms
  isAsleep: boolean;
}

const STORAGE_KEY = 'nap-radar-state';

function loadState(): BabyState[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [
    { id: 'a', name: '아둥이', emoji: '🐣', ageWeeks: 0, wakeTime: null, isAsleep: true },
    { id: 'b', name: '바둥이', emoji: '🐥', ageWeeks: 0, wakeTime: null, isAsleep: true },
  ];
}

function saveState(babies: BabyState[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(babies));
}

export function useWakeTimer() {
  const [babies, setBabies] = useState<BabyState[]>(loadState);
  const [now, setNow] = useState(Date.now());
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 1초마다 시간 업데이트
  useEffect(() => {
    if (tickRef.current) clearInterval(tickRef.current);
    tickRef.current = setInterval(() => setNow(Date.now()), 1000);
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, []);

  // 상태 변경 시 저장
  useEffect(() => {
    saveState(babies);
  }, [babies]);

  const setWake = useCallback((id: 'a' | 'b') => {
    setBabies(prev => prev.map(b =>
      b.id === id ? { ...b, wakeTime: Date.now(), isAsleep: false } : b
    ));
    // 진동
    if (navigator.vibrate) navigator.vibrate(50);
  }, []);

  const setSleep = useCallback((id: 'a' | 'b') => {
    setBabies(prev => prev.map(b =>
      b.id === id ? { ...b, wakeTime: null, isAsleep: true } : b
    ));
    if (navigator.vibrate) navigator.vibrate([30, 30, 30]);
  }, []);

  const setAge = useCallback((id: 'a' | 'b', ageWeeks: number) => {
    setBabies(prev => prev.map(b => b.id === id ? { ...b, ageWeeks } : b));
  }, []);

  const resetWake = useCallback((id: 'a' | 'b') => {
    setBabies(prev => prev.map(b =>
      b.id === id ? { ...b, wakeTime: Date.now(), isAsleep: false } : b
    ));
    if (navigator.vibrate) navigator.vibrate(50);
  }, []);

  const getStatus = useCallback((baby: BabyState): WakeStatus | null => {
    if (baby.isAsleep || baby.wakeTime === null) return null;
    const elapsedMin = (now - baby.wakeTime) / 60000;
    const ww = getWakeWindow(baby.ageWeeks);
    return calcStatus(elapsedMin, ww);
  }, [now]);

  const getElapsedMin = useCallback((baby: BabyState): number => {
    if (!baby.wakeTime) return 0;
    return (now - baby.wakeTime) / 60000;
  }, [now]);

  const formatElapsed = useCallback((baby: BabyState): string => {
    if (baby.isAsleep || !baby.wakeTime) return '수면 중';
    const sec = Math.floor((now - baby.wakeTime) / 1000);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}분 ${s.toString().padStart(2, '0')}초`;
  }, [now]);

  return { babies, now, setWake, setSleep, setAge, resetWake, getStatus, getElapsedMin, formatElapsed };
}
