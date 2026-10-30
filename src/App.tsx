import tradesData from "./data/trades.json";
import { ProfitChart } from "./components/ProfitChart";
import { SummaryCard } from "./components/SummaryCard";
import { TradeTable } from "./components/TradeTable";
import { isTrade, summarize, toChartData } from "./lib/trades";

const trades = tradesData.filter(isTrade);
const summary = summarize(trades);
const chartData = toChartData(trades);

function App() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h2>取引履歴一覧</h2>
      <SummaryCard summary={summary} />
      <ProfitChart data={chartData} />
      <TradeTable trades={trades} />
    </div>
  );
}

export default App;
