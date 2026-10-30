import { formatCurrency, getProfitLossColor } from "../lib/format";
import type { Summary } from "../lib/trades";

type Props = {
  summary: Summary;
};

export function SummaryCard({ summary }: Props) {
  return (
    <section
      style={{
        display: "flex",
        gap: "24px",
        marginBottom: "24px",
        padding: "16px",
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
      }}
    >
      <div>
        <span style={labelStyle}>合計損益: </span>
        <strong style={{ ...valueStyle, color: getProfitLossColor(summary.totalProfitLoss) }}>
          {formatCurrency(summary.totalProfitLoss)}
        </strong>
      </div>
      <div>
        <span style={labelStyle}>勝率: </span>
        <strong style={valueStyle}>{summary.winRate.toFixed(1)}%</strong>
        <span style={{ fontSize: "12px", color: "#888" }}>
          （{summary.winCount}勝 {summary.lossCount}敗）
        </span>
      </div>
    </section>
  );
}

const labelStyle = { fontSize: "14px", color: "#666" };
const valueStyle = { fontSize: "18px" };
