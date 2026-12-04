import type { Point } from "ui";

const indexed = (values: number[]): Point[] => values.map((v, t) => ({ t, v }));

export const DAILY_BUDGET = 1000000;
export const spend = indexed([1003950, 1000950, 792000, 648000]);
export const perClick = indexed([58.2, 57.6, 55.9, 57.1]);
export const perImpression = indexed([9.8, 5.4, 3.1, 2.6]);
export const newUsers = indexed([32400, 35800, 24900, 21700]);
export const userRate = indexed([25.8, 15.4, 10.6, 9.9]);
