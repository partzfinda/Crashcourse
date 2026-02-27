import { useState, useCallback, useEffect } from "react";
import {
  courseData,
  getDayItemsCount,
  getDayItemIds,
  getTotalItemsCount,
} from "@/data/course-data";

const STORAGE_KEY = "sparelink-cto-progress";
const ACTIVE_DAY_KEY = "sparelink-cto-active-day";
const UNLOCK_THRESHOLD = 0.8; // 80%

export interface CourseProgress {
  completedItems: Set<string>;
  unlockedDays: Set<number>;
  activeDay: number;
  totalItems: number;
  totalCompleted: number;
  overallProgress: number;
  getDayProgress: (dayIndex: number) => number;
  getDayCompletedCount: (dayIndex: number) => number;
  isDayUnlocked: (dayIndex: number) => boolean;
  toggleItem: (itemId: string) => void;
  isItemCompleted: (itemId: string) => boolean;
  setActiveDay: (day: number) => void;
  resetProgress: () => void;
  justUnlockedDay: number | null;
  clearJustUnlocked: () => void;
  justCompletedDay: number | null;
  clearJustCompleted: () => void;
}

function loadFromStorage(): { completedItems: string[]; unlockedDays: number[] } {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        completedItems: parsed.completedItems || [],
        unlockedDays: parsed.unlockedDays || [0],
      };
    }
  } catch {
    // ignore
  }
  return { completedItems: [], unlockedDays: [0] };
}

function loadActiveDay(): number {
  try {
    const stored = localStorage.getItem(ACTIVE_DAY_KEY);
    if (stored !== null) return parseInt(stored, 10);
  } catch {
    // ignore
  }
  return 0;
}

export function useCourseProgress(): CourseProgress {
  const [completedItems, setCompletedItems] = useState<Set<string>>(() => {
    const { completedItems } = loadFromStorage();
    return new Set(completedItems);
  });

  const [unlockedDays, setUnlockedDays] = useState<Set<number>>(() => {
    const { unlockedDays } = loadFromStorage();
    return new Set(unlockedDays);
  });

  const [activeDay, setActiveDayState] = useState<number>(loadActiveDay);
  const [justUnlockedDay, setJustUnlockedDay] = useState<number | null>(null);
  const [justCompletedDay, setJustCompletedDay] = useState<number | null>(null);

  const totalItems = getTotalItemsCount();
  const totalCompleted = completedItems.size;
  const overallProgress = totalItems > 0 ? (totalCompleted / totalItems) * 100 : 0;

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completedItems: Array.from(completedItems),
        unlockedDays: Array.from(unlockedDays),
      })
    );
  }, [completedItems, unlockedDays]);

  useEffect(() => {
    localStorage.setItem(ACTIVE_DAY_KEY, activeDay.toString());
  }, [activeDay]);

  const getDayProgress = useCallback(
    (dayIndex: number): number => {
      const dayItems = getDayItemIds(dayIndex);
      if (dayItems.length === 0) return 0;
      const completed = dayItems.filter((id) => completedItems.has(id)).length;
      return (completed / dayItems.length) * 100;
    },
    [completedItems]
  );

  const getDayCompletedCount = useCallback(
    (dayIndex: number): number => {
      const dayItems = getDayItemIds(dayIndex);
      return dayItems.filter((id) => completedItems.has(id)).length;
    },
    [completedItems]
  );

  const isDayUnlocked = useCallback(
    (dayIndex: number): boolean => {
      return unlockedDays.has(dayIndex);
    },
    [unlockedDays]
  );

  const isItemCompleted = useCallback(
    (itemId: string): boolean => {
      return completedItems.has(itemId);
    },
    [completedItems]
  );

  const toggleItem = useCallback(
    (itemId: string) => {
      setCompletedItems((prev) => {
        const next = new Set(prev);
        if (next.has(itemId)) {
          next.delete(itemId);
        } else {
          next.add(itemId);
        }

        // Check unlock conditions for each day
        setTimeout(() => {
          courseData.forEach((_, dayIndex) => {
            if (dayIndex === 0) return; // Day 1 always unlocked
            const prevDayIndex = dayIndex - 1;
            const prevDayItems = getDayItemIds(prevDayIndex);
            const prevCompleted = prevDayItems.filter((id) => next.has(id)).length;
            const prevProgress = prevDayItems.length > 0 ? prevCompleted / prevDayItems.length : 0;

            if (prevProgress >= UNLOCK_THRESHOLD) {
              setUnlockedDays((prevUnlocked) => {
                if (!prevUnlocked.has(dayIndex)) {
                  const nextUnlocked = new Set(prevUnlocked);
                  nextUnlocked.add(dayIndex);
                  setJustUnlockedDay(dayIndex);
                  return nextUnlocked;
                }
                return prevUnlocked;
              });
            }

            // Check if previous day is 100% complete
            if (prevProgress >= 1.0) {
              setJustCompletedDay(prevDayIndex);
            }
          });
        }, 0);

        return next;
      });
    },
    []
  );

  const setActiveDay = useCallback(
    (day: number) => {
      if (unlockedDays.has(day)) {
        setActiveDayState(day);
      }
    },
    [unlockedDays]
  );

  const resetProgress = useCallback(() => {
    setCompletedItems(new Set());
    setUnlockedDays(new Set([0]));
    setActiveDayState(0);
    setJustUnlockedDay(null);
    setJustCompletedDay(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(ACTIVE_DAY_KEY);
  }, []);

  const clearJustUnlocked = useCallback(() => {
    setJustUnlockedDay(null);
  }, []);

  const clearJustCompleted = useCallback(() => {
    setJustCompletedDay(null);
  }, []);

  return {
    completedItems,
    unlockedDays,
    activeDay,
    totalItems,
    totalCompleted,
    overallProgress,
    getDayProgress,
    getDayCompletedCount,
    isDayUnlocked,
    toggleItem,
    isItemCompleted,
    setActiveDay,
    resetProgress,
    justUnlockedDay,
    clearJustUnlocked,
    justCompletedDay,
    clearJustCompleted,
  };
}
