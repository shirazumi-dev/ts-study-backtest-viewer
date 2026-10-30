import type { Trade } from "../type";
import { formatDate } from "./format";

export const isTrade = (item: unknown): item is Trade => {
  if (item == null || typeof item !== "object") {
    return false;
  }

  const obj = item as Record<string, unknown>;

  return (
    typeof obj.id === "string" &&
    typeof obj.executedAt === "string" &&
    typeof obj.symbol === "string" &&
    (obj.side === "buy" || obj.side === "sell") &&
    typeof obj.quantity === "number" &&
    typeof obj.price === "number" &&
    typeof obj.fee === "number" &&
    typeof obj.profitLoss === "number"
  );
};

export type Summary = {
  totalProfitLoss: number;
  winCount: number;
  lossCount: number;
  closedCount: number;
  winRate: number; // %
};

const closedTrades = (trades: Trade[]) => trades.filter((trade) => trade.side === "sell");

export const summarize = (trades: Trade[]): Summary => {
  const closed = closedTrades(trades);
  const winCount = closed.filter((trade) => trade.profitLoss > 0).length;
  const lossCount = closed.filter((trade) => trade.profitLoss < 0).length;
  const totalProfitLoss = closed.reduce((sum, trade) => sum + trade.profitLoss, 0);
  const winRate = closed.length > 0 ? (winCount / closed.length) * 100 : 0;

  return { totalProfitLoss, winCount, lossCount, closedCount: closed.length, winRate };
};

export type ChartPoint = {
  date: string;
  cumulative: number;
};

/** 決済した取引だけを時系列に並べて、累積損益を出す */
export const toChartData = (trades: Trade[]): ChartPoint[] => {
  const sorted = closedTrades(trades).toSorted((a, b) => a.executedAt.localeCompare(b.executedAt));
  let cumulative = 0;

  return sorted.map((trade) => {
    cumulative += trade.profitLoss;
    return { date: formatDate(trade.executedAt), cumulative };
  });
};
