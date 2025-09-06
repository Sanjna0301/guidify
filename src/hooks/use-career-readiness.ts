'use client';

import { useState, useEffect, useCallback } from 'react';

type Task = 'recommendationQuiz' | 'exploreCareerPath' | 'generateSchedule' | 'generateFlashcards';
const TASKS: Record<Task, number> = {
  recommendationQuiz: 50,
  exploreCareerPath: 25,
  generateSchedule: 25,
  generateFlashcards: 15,
};

type ReadinessState = {
  score: number;
  completedTasks: Task[];
};

const getInitialState = (): ReadinessState => {
  if (typeof window === 'undefined') {
    return { score: 0, completedTasks: [] };
  }

  try {
    const item = window.localStorage.getItem('careerReadiness');
    return item ? JSON.parse(item) : { score: 0, completedTasks: [] };
  } catch (error) {
    console.warn('Error reading localStorage key “careerReadiness”:', error);
    return { score: 0, completedTasks: [] };
  }
};

export const useCareerReadiness = () => {
  const [state, setState] = useState<ReadinessState>(getInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem('careerReadiness', JSON.stringify(state));
    } catch (error) {
      console.warn('Error setting localStorage key “careerReadiness”:', error);
    }
  }, [state]);

  // This effect synchronizes state across multiple tabs
  useEffect(() => {
    const syncState = () => {
      setState(getInitialState());
    };
    window.addEventListener('storage', syncState);
    return () => {
      window.removeEventListener('storage', syncState);
    };
  }, []);

  const completeTask = useCallback((taskName: Task) => {
    setState((prevState) => {
      if (prevState.completedTasks.includes(taskName)) {
        return prevState; // Task already completed
      }

      const newCompletedTasks = [...prevState.completedTasks, taskName];
      const newScore = Object.entries(TASKS)
        .filter(([key]) => newCompletedTasks.includes(key as Task))
        .reduce((total, [, value]) => total + value, 0);

      return {
        score: newScore,
        completedTasks: newCompletedTasks,
      };
    });
  }, []);

  return {
    score: state.score,
    completedTasks: Object.keys(TASKS).filter(task => state.completedTasks.includes(task as Task)).length,
    totalTasks: Object.keys(TASKS).length,
    completeTask,
    hasCompleted: (taskName: Task) => state.completedTasks.includes(taskName),
  };
};
