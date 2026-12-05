import { hasCrate, Puzzle } from "../core/mod.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const goals = puzzle.layout.goals;
  const filledGoals = goals.filter((goal) => hasCrate(puzzle, goal));
  const goalCount = puzzle.layout.goals.length;
  const filledGoalsCount = filledGoals.length;
  return <p>Goals filled: {filledGoalsCount} of {goalCount}</p>;
}
