export const PRIORITY_OPTIONS = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
} as const;

export type PriorityOptions =
  (typeof PRIORITY_OPTIONS)[keyof typeof PRIORITY_OPTIONS];
