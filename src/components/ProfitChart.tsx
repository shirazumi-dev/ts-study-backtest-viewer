import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCurrency } from "../lib/format";
import type { ChartPoint } from "../lib/trades";

type Props = {
  data: ChartPoint[];
};

export function ProfitChart({ data }: Props) {
  return (
    <section style={{ marginBottom: "40px", padding: "16px", border: "1px solid #eee", borderRadius: "8px" }}>
      <h4 style={{ margin: "0 0 16px" }}>累積損益の推移</h4>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis tickFormatter={(value: number) => formatCurrency(value)} />
          <Tooltip formatter={(value) => (typeof value === "number" ? formatCurrency(value) : "-")} />
          <Line type="monotone" dataKey="cumulative" name="累積損益" stroke="#2196f3" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
}
