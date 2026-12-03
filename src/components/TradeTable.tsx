import type { CSSProperties } from "react";
import type { Trade } from "../type";
import { formatCurrency, formatDateTime, getProfitLossColor } from "../lib/format";

type Props = {
  trades: Trade[];
};

export function TradeTable({ trades }: Props) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ backgroundColor: "#f4f4f4", borderBottom: "2px solid #ddd" }}>
          <th style={thStyle}>日時</th>
          <th style={thStyle}>銘柄</th>
          <th style={thStyle}>売買</th>
          <th style={thStyle}>数量</th>
          <th style={thStyle}>価格</th>
          <th style={thStyle}>売買代金</th>
          <th style={thStyle}>手数料</th>
          <th style={thStyle}>損益</th>
        </tr>
      </thead>
      <tbody>
        {trades.map((trade) => (
          <tr key={trade.id} style={{ borderBottom: "1px solid #eee" }}>
            <td style={tdStyle}>{formatDateTime(trade.executedAt)}</td>
            <td style={tdStyle}>
              <strong>{trade.symbol}</strong>
            </td>
            <td style={tdStyle}>
              <SideBadge side={trade.side} />
            </td>
            <td style={tdStyle}>{trade.quantity}</td>
            <td style={tdStyle}>
              <span style={{ ...amountBoxStyle, minWidth: "12ch" }}>{formatCurrency(trade.price)}</span>
            </td>
            <td style={tdStyle}>
              <span style={{ ...amountBoxStyle, minWidth: "11ch" }}>
                {formatCurrency(trade.quantity * trade.price)}
              </span>
            </td>
            <td style={tdStyle}>
              <span style={{ ...amountBoxStyle, minWidth: "6ch" }}>{formatCurrency(trade.fee)}</span>
            </td>
            <td style={tdStyle}>
              <span
                style={{
                  ...amountBoxStyle,
                  minWidth: "9ch",
                  color: getProfitLossColor(trade.profitLoss),
                  fontWeight: "bold",
                }}
              >
                {trade.side === "buy" ? "-" : formatCurrency(trade.profitLoss)}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** 売買区分のバッジ */
function SideBadge({ side }: { side: Trade["side"] }) {
  const isBuy = side === "buy";
  return (
    <span
      style={{
        padding: "2px 6px",
        borderRadius: "4px",
        backgroundColor: isBuy ? "#e3f2fd" : "#ffebee",
        color: isBuy ? "#0d47a1" : "#c62828",
        fontSize: "12px",
        fontWeight: "bold",
      }}
    >
      {isBuy ? "買い" : "売り"}
    </span>
  );
}

const thStyle: CSSProperties = { padding: "12px 8px", fontSize: "14px", color: "#666", textAlign: "center" };
const tdStyle: CSSProperties = { padding: "12px 8px", fontSize: "14px", fontVariantNumeric: "tabular-nums" };
const amountBoxStyle: CSSProperties = { display: "inline-block", textAlign: "right" };
