import { describe, expect, it } from "vitest";
import { isTrade, summarize, toChartData } from "./trades";
import tradesData from "../data/trades.json";
import type { Trade } from "../type";

describe("isTrade", () => {
  const validTrade = {
    id: "t1",
    executedAt: "2026-10-01T09:00:00+09:00",
    symbol: "BTC/JPY",
    side: "buy",
    quantity: 1,
    price: 100,
    fee: 1,
    profitLoss: 0,
  };

  it("正しい取引なら true", () => {
    expect(isTrade(validTrade)).toBe(true);
  });

  it("sideが'buy'なら true", () => {
    expect(isTrade({ ...validTrade, side: "buy" })).toBe(true);
  });

  it("sideが'Buy'なら false", () => {
    expect(isTrade({ ...validTrade, side: "Buy" })).toBe(false);
  });

  it("sideが'sell'なら true", () => {
    expect(isTrade({ ...validTrade, side: "sell" })).toBe(true);
  });

  it("sideが'Sell'なら false", () => {
    expect(isTrade({ ...validTrade, side: "Sell" })).toBe(false);
  });

  it("項目が不足しているなら false", () => {
    expect(isTrade({ ...validTrade, fee: undefined })).toBe(false);
  });

  it("nullなら false", () => {
    expect(isTrade(null)).toBe(false);
  });
});

describe("summarize", () => {
  const validTrades = tradesData.filter(isTrade);

  const buyOnlyTrades: Trade[] = [
    {
      id: "t1",
      executedAt: "2026-10-01T09:00:00+09:00",
      symbol: "BTC/JPY",
      side: "buy",
      quantity: 1,
      price: 100,
      fee: 1,
      profitLoss: 0,
    },
  ];

  it("trades.jsonを入れたら 合計 +76,026円・7勝3敗・決済10回", () => {
    expect(summarize(validTrades)).toEqual({
      totalProfitLoss: 76026,
      winCount: 7,
      lossCount: 3,
      closedCount: 10,
      winRate: 70,
    });
  });

  it("空の配列なら すべて0", () => {
    expect(summarize([])).toEqual({
      totalProfitLoss: 0,
      winCount: 0,
      lossCount: 0,
      closedCount: 0,
      winRate: 0,
    });
  });

  it("買いだけなら 勝率0", () => {
    expect(summarize(buyOnlyTrades)).toMatchObject({ winRate: 0, closedCount: 0 });
  });
});

describe("toChartData", () => {
  const validTrades = tradesData.filter(isTrade);

  it("点が10個、最後の cumulative が 76026", () => {
    const points = toChartData(validTrades);
    expect(points).toHaveLength(10);
    expect(points.at(-1)?.cumulative).toBe(76026);
  });
});
