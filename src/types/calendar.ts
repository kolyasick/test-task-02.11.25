export type Lang = "en" | "ru";
export type YearMonthDay = `${number}-${number}-${number}`;
export type Weeks = Record<Lang, string[]>;

export interface Months extends Weeks {}

export type Day = {
  date: Date;
  currentMonth: boolean;
  isToday: boolean;
};
