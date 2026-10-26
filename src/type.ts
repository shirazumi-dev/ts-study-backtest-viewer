/** 売買区分 */
export type TradeSide = 'buy' | 'sell';

/** 1 回の取引 */
export type Trade = {
    id: string;
    executedAt: string;    // ISO 形式の日時 例: "2026-10-26T09:00:00+09:00"
    symbol: string;        // 例: "BTC/JPY"
    side: TradeSide;
    quantity: number;
    price: number;
    fee: number;
    profitLoss: number;    // 確定した損益（手数料を引いたあと）
}