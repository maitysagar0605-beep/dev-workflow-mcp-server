import type { DsaProblemRecord, DsaProgressSummary } from '../types/workflow.js';

const DSA_SPRINT_SHEET: readonly DsaProblemRecord[] = [
  {
    lcNumber: 1,
    title: 'Two Sum',
    pattern: 'Arrays & Hashing',
    difficulty: 'Easy',
    solved: true,
    timeComplexity: 'O(n)',
  },
  {
    lcNumber: 3,
    title: 'Longest Substring Without Repeating Characters',
    pattern: 'Sliding Window',
    difficulty: 'Medium',
    solved: true,
    timeComplexity: 'O(n)',
  },
  {
    lcNumber: 15,
    title: '3Sum',
    pattern: 'Two Pointers',
    difficulty: 'Medium',
    solved: true,
    timeComplexity: 'O(n^2)',
  },
  {
    lcNumber: 42,
    title: 'Trapping Rain Water',
    pattern: 'Two Pointers',
    difficulty: 'Hard',
    solved: false,
    timeComplexity: 'O(n)',
  },
  {
    lcNumber: 76,
    title: 'Minimum Window Substring',
    pattern: 'Sliding Window',
    difficulty: 'Hard',
    solved: false,
    timeComplexity: 'O(n)',
  },
  {
    lcNumber: 121,
    title: 'Best Time to Buy and Sell Stock',
    pattern: 'Sliding Window',
    difficulty: 'Easy',
    solved: true,
    timeComplexity: 'O(n)',
  },
  {
    lcNumber: 200,
    title: 'Number of Islands',
    pattern: 'Graphs',
    difficulty: 'Medium',
    solved: false,
    timeComplexity: 'O(m * n)',
  },
  {
    lcNumber: 322,
    title: 'Coin Change',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    solved: false,
    timeComplexity: 'O(amount * n)',
  },
];

export function getDsaProgress(
  pattern?: string,
  onlyUnsolved: boolean = false
): DsaProgressSummary {
  const normalizedPattern = pattern?.trim().toLowerCase();

  const matchingProblems = DSA_SPRINT_SHEET.filter((problem) => {
    const matchesPattern =
      !normalizedPattern ||
      problem.pattern.toLowerCase().includes(normalizedPattern);
    const matchesSolvedFilter = !onlyUnsolved || !problem.solved;
    return matchesPattern && matchesSolvedFilter;
  });

  const solvedCount = matchingProblems.filter((p) => p.solved).length;
  const unsolvedCount = matchingProblems.filter((p) => !p.solved).length;
  const totalTracked = matchingProblems.length;
  const completionPercentage =
    totalTracked === 0 ? 0 : Math.round((solvedCount / totalTracked) * 100);

  const recommendedNext = matchingProblems
    .filter((p) => !p.solved)
    .slice(0, 5);

  return {
    totalTracked,
    solvedCount,
    unsolvedCount,
    completionPercentage,
    recommendedNext,
  };
}