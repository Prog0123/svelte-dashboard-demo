// デモ用のサンプル売上データ（架空）
// 実務ではAPIやCSV読み込みに差し替える想定のデータ層

export const monthlySales = [
  { month: '2026-01', 食品: 84200, 日用品: 61300, 家電: 52900, 衣類: 44100, 書籍: 33361 },
  { month: '2026-02', 食品: 79100, 日用品: 72400, 家電: 61800, 衣類: 50200, 書籍: 65484 },
  { month: '2026-03', 食品: 88500, 日用品: 68900, 家電: 57400, 衣類: 47600, 書籍: 53888 },
  { month: '2026-04', 食品: 81200, 日用品: 75100, 家電: 68300, 衣類: 52900, 書籍: 70099 },
  { month: '2026-05', 食品: 86400, 日用品: 69700, 家電: 59100, 衣類: 48300, 書籍: 64800 },
  { month: '2026-06', 食品: 65821, 日用品: 75544, 家電: 58155, 衣類: 37652, 書籍: 39750 },
];

export const categories = ['食品', '日用品', '家電', '衣類', '書籍'];

export const categoryColors = {
  食品: '#4C78A8',
  日用品: '#F58518',
  家電: '#54A24B',
  衣類: '#E45756',
  書籍: '#72B7B2',
};

/** カテゴリ別合計（降順） */
export function categoryTotals(data = monthlySales) {
  return categories
    .map((category) => ({
      category,
      total: data.reduce((sum, row) => sum + row[category], 0),
    }))
    .sort((a, b) => b.total - a.total);
}

/** 月別合計 */
export function monthlyTotals(data = monthlySales) {
  return data.map((row) => ({
    month: row.month,
    total: categories.reduce((sum, c) => sum + row[c], 0),
  }));
}

/** KPIサマリー */
export function kpiSummary(data = monthlySales) {
  const months = monthlyTotals(data);
  const grandTotal = months.reduce((sum, m) => sum + m.total, 0);
  const best = months.reduce((a, b) => (b.total > a.total ? b : a));
  const top = categoryTotals(data)[0];
  return {
    grandTotal,
    monthlyAverage: Math.round(grandTotal / months.length),
    bestMonth: best.month,
    bestMonthTotal: best.total,
    topCategory: top.category,
    topCategoryTotal: top.total,
  };
}

export const formatYen = (value) => `¥${value.toLocaleString('ja-JP')}`;
