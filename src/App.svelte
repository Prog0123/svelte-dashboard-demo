<script>
  import {
    monthlySales,
    categories,
    categoryColors,
    categoryTotals,
    monthlyTotals,
    kpiSummary,
    formatYen,
  } from './lib/data.js';

  // 表示対象カテゴリの絞り込み（チェックボックスで切り替え）
  let selected = $state([...categories]);

  const filteredData = $derived(
    monthlySales.map((row) => {
      const out = { month: row.month };
      for (const c of categories) out[c] = selected.includes(c) ? row[c] : 0;
      return out;
    }),
  );

  const kpi = $derived(kpiSummary(filteredData));
  const byCategory = $derived(
    categoryTotals(filteredData).filter((d) => selected.includes(d.category)),
  );
  const byMonth = $derived(monthlyTotals(filteredData));
  const maxCategory = $derived(Math.max(...byCategory.map((d) => d.total), 1));
  const maxMonth = $derived(Math.max(...byMonth.map((d) => d.total), 1));

  function toggle(category) {
    selected = selected.includes(category)
      ? selected.filter((c) => c !== category)
      : [...selected, category];
  }
</script>

<main>
  <header>
    <h1>売上ダッシュボード</h1>
    <p class="note">Svelte 5 + Vite のデモ。データは架空のサンプルです。</p>
  </header>

  <section class="filters" aria-label="カテゴリ絞り込み">
    {#each categories as category}
      <label>
        <input
          type="checkbox"
          checked={selected.includes(category)}
          onchange={() => toggle(category)}
        />
        <span class="swatch" style="background: {categoryColors[category]}"></span>
        {category}
      </label>
    {/each}
  </section>

  <section class="kpis">
    <div class="card">
      <span class="label">期間合計</span>
      <strong>{formatYen(kpi.grandTotal)}</strong>
    </div>
    <div class="card">
      <span class="label">月平均</span>
      <strong>{formatYen(kpi.monthlyAverage)}</strong>
    </div>
    <div class="card">
      <span class="label">最高月</span>
      <strong>{kpi.bestMonth}</strong>
      <span class="sub">{formatYen(kpi.bestMonthTotal)}</span>
    </div>
    <div class="card">
      <span class="label">トップカテゴリ</span>
      <strong>{kpi.topCategory}</strong>
      <span class="sub">{formatYen(kpi.topCategoryTotal)}</span>
    </div>
  </section>

  <section class="panels">
    <div class="panel">
      <h2>カテゴリ別合計</h2>
      {#each byCategory as item}
        <div class="bar-row">
          <span class="bar-label">{item.category}</span>
          <div class="bar-track">
            <div
              class="bar"
              style="width: {(item.total / maxCategory) * 100}%; background: {categoryColors[item.category]}"
            ></div>
          </div>
          <span class="bar-value">{formatYen(item.total)}</span>
        </div>
      {/each}
      {#if byCategory.length === 0}<p class="empty">カテゴリを選択してください</p>{/if}
    </div>

    <div class="panel">
      <h2>月別推移</h2>
      <div class="columns">
        {#each byMonth as item}
          <div class="column">
            <span class="column-value">{Math.round(item.total / 10000)}万</span>
            <div class="column-bar" style="height: {(item.total / maxMonth) * 160}px"></div>
            <span class="column-label">{item.month.slice(5)}月</span>
          </div>
        {/each}
      </div>
    </div>
  </section>
</main>

<style>
  :global(body) {
    margin: 0;
    font-family: 'Hiragino Sans', 'Noto Sans JP', sans-serif;
    background: #f4f6f8;
    color: #1f2933;
  }
  main {
    max-width: 960px;
    margin: 0 auto;
    padding: 24px 16px 48px;
  }
  h1 {
    margin: 0 0 4px;
    font-size: 24px;
  }
  .note {
    margin: 0 0 20px;
    color: #627d98;
    font-size: 13px;
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 16px;
  }
  .filters label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    font-size: 14px;
  }
  .swatch {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    display: inline-block;
  }
  .kpis {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 12px;
    margin-bottom: 16px;
  }
  .card {
    background: #fff;
    border-radius: 10px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    box-shadow: 0 1px 3px rgb(0 0 0 / 8%);
  }
  .card .label {
    font-size: 12px;
    color: #627d98;
  }
  .card strong {
    font-size: 22px;
  }
  .card .sub {
    font-size: 13px;
    color: #486581;
  }
  .panels {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 12px;
  }
  .panel {
    background: #fff;
    border-radius: 10px;
    padding: 16px;
    box-shadow: 0 1px 3px rgb(0 0 0 / 8%);
  }
  .panel h2 {
    margin: 0 0 16px;
    font-size: 16px;
  }
  .bar-row {
    display: grid;
    grid-template-columns: 64px 1fr 96px;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
    font-size: 13px;
  }
  .bar-track {
    background: #e4e7eb;
    border-radius: 4px;
    height: 18px;
    overflow: hidden;
  }
  .bar {
    height: 100%;
    transition: width 0.3s ease;
  }
  .bar-value {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .columns {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    height: 220px;
  }
  .column {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    height: 100%;
  }
  .column-bar {
    width: 100%;
    max-width: 48px;
    background: #4c78a8;
    border-radius: 4px 4px 0 0;
    transition: height 0.3s ease;
  }
  .column-value,
  .column-label {
    font-size: 12px;
    color: #486581;
  }
  .empty {
    color: #829ab1;
    font-size: 13px;
  }
</style>
