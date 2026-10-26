import type { CSSProperties } from "react";
import type { Trade } from "./type";
import tradesData from "./data/trades.json";
import './App.css'

const trades = tradesData as Trade[];

const formatCurrency = (value: number) => 
  new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(value);

const formatDate = (isoString: string) =>
  new Date(isoString).toLocaleString("ja-JP", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

function App() {

  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h2>取引履歴一覧</h2>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
        <thead>
          <tr style={{ backgroundColor: "#f4f4f4", borderBottom: "2px solid #ddd", textAlign: "left" }}>
            <th style={thStyle}>日時</th>
            <th style={thStyle}>銘柄</th>
            <th style={thStyle}>売買</th>
            <th style={thStyle}>数量</th>
            <th style={thStyle}>価格</th>
            <th style={thStyle}>手数料</th>
            <th style={thStyle}>損益</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade) => {
            // 損益の色分け
            const isProfit = trade.profitLoss > 0;
            const isLoss = trade.profitLoss < 0;
            const profitLossColor = isProfit ? "#2e7d32" : isLoss ? "#d32f2f" : "#333";

            return (
              <tr key={trade.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={tdStyle}>{formatDate(trade.executedAt)}</td>
                <td style={tdStyle}><strong>{trade.symbol}</strong></td>
                <td style={tdStyle}>
                  <span style={{
                    padding: "2px 6px",
                    borderRadius: "4px",
                    backgroundColor: trade.side === "buy" ? "#e3f2fd" : "#ffebee",
                    color: trade.side === "buy" ? "#0d47a1" : "#c62828",
                    fontSize: "12px",
                    fontWeight: "bold"
                  }}>
                    {trade.side === "buy" ? "買い" : "売り"}
                  </span>
                </td>
                <td style={tdStyle}>{trade.quantity}</td>
                <td style={tdStyle}>{formatCurrency(trade.price)}</td>
                <td style={tdStyle}>{formatCurrency(trade.fee)}</td>
                <td style={{...tdStyle, color: profitLossColor, fontWeight: "bold" }}>
                  {trade.profitLoss === 0 ? "-" : formatCurrency(trade.profitLoss)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// 簡易スタイリング用オブジェクト
const thStyle: CSSProperties = { padding: "12px 8px", fontSize: "14px", color: "#666" };
const tdStyle: CSSProperties = { padding: "12px 8px", fontSize: "14px" }; 

export default App
