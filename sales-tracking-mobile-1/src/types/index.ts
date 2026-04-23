// src/types/index.ts
export type Period = "Today" | "Week" | "Month";

export type Sale = {
  id: string;
  customer: string;
  product: string;
  amount: number;
  dateLabel: string;
};

export type SummaryStat = {
  label: string;
  value: string;
};