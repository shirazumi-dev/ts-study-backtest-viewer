export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(value);

export const formatDateTime = (isoString: string) =>
  new Date(isoString).toLocaleString("ja-JP", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });

export const formatDate = (isoString: string) =>
  new Date(isoString).toLocaleDateString("ja-JP", { month: "2-digit", day: "2-digit" });

export const getProfitLossColor = (value: number): string => {
  if (value > 0) return "#2e7d32";
  if (value < 0) return "#d32f2f";
  return "#333";
};
