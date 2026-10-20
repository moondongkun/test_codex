const defaultRows = [
  { name: 'Monthly Recurring Revenue', current: 82, target: 100, growth: 4.2 },
  { name: 'Customer Retention', current: 88, target: 94, growth: 1.1 },
  { name: 'Lead-to-Close Rate', current: 24, target: 35, growth: 2.8 },
  { name: 'Feature Adoption', current: 41, target: 60, growth: 5.3 }
];

const kpiRows = document.getElementById('kpiRows');
const metrics = document.getElementById('metrics');
const insights = document.getElementById('insights');
let chart;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function rowTemplate(row = { name: '', current: '', target: '', growth: '' }) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td><input value="${escapeHtml(row.name)}" placeholder="KPI 이름" /></td>
    <td><input type="number" value="${row.current}" placeholder="0" /></td>
    <td><input type="number" value="${row.target}" placeholder="0" /></td>
    <td><input type="number" step="0.1" value="${row.growth}" placeholder="0" /></td>
  `;
  return tr;
}

function getData() {
  return [...kpiRows.querySelectorAll('tr')]
    .map((tr) => {
      const [name, current, target, growth] = [...tr.querySelectorAll('input')].map((x) => x.value.trim());
      return {
        name,
        current: Number(current),
        target: Number(target),
        growth: Number(growth)
      };
    })
    .filter((x) => x.name && Number.isFinite(x.current) && Number.isFinite(x.target) && x.target > 0 && Number.isFinite(x.growth));
}

function renderMetrics(data) {
  if (!data.length) {
    metrics.innerHTML = '<div class="muted">데이터가 없습니다.</div>';
    return;
  }
  const avgAchievement = data.reduce((acc, k) => acc + (k.current / k.target) * 100, 0) / data.length;
  const avgGrowth = data.reduce((acc, k) => acc + k.growth, 0) / data.length;
  const riskCount = data.filter((k) => (k.current / k.target) * 100 < 75).length;

  metrics.innerHTML = `
    <div class="metric"><div class="label">평균 달성률</div><div class="value">${avgAchievement.toFixed(1)}%</div></div>
    <div class="metric"><div class="label">평균 성장률</div><div class="value">${avgGrowth.toFixed(1)}%</div></div>
    <div class="metric"><div class="label">리스크 KPI</div><div class="value">${riskCount}개</div></div>
  `;
}

function renderChart(data) {
  const ctx = document.getElementById('kpiChart');
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map((d) => d.name),
      datasets: [
        { label: '현재값', data: data.map((d) => d.current), backgroundColor: '#5b8cff' },
        { label: '목표값', data: data.map((d) => d.target), backgroundColor: '#38d5b9' }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#dbe5ff' } } },
      scales: {
        x: { ticks: { color: '#dbe5ff' } },
        y: { ticks: { color: '#dbe5ff' } }
      }
    }
  });
}

function runAnalysis() {
  const data = getData();
  renderMetrics(data);
  renderChart(data);

  if (!data.length) {
    insights.innerHTML = '<div class="muted">분석할 데이터를 먼저 입력해주세요.</div>';
    return;
  }

  const sorted = [...data].sort((a, b) => (a.current / a.target) - (b.current / b.target));
  const topRisk = sorted[0];
  const topMomentum = [...data].sort((a, b) => b.growth - a.growth)[0];

  const forecast = data
    .map((k) => {
      const projected = k.current * (1 + k.growth / 100 * 3);
      const hit = projected >= k.target;
      return `${escapeHtml(k.name)}: 3개월 예측 ${projected.toFixed(1)} (${hit ? '목표 달성 가능' : '추가 액션 필요'})`;
    })
    .map((text) => `<div class="insight-item">${text}</div>`)
    .join('');

  insights.innerHTML = `
    <div class="insight-item"><strong>우선 관리 KPI:</strong> ${escapeHtml(topRisk.name)} (달성률 ${(topRisk.current / topRisk.target * 100).toFixed(1)}%)</div>
    <div class="insight-item"><strong>성장 모멘텀:</strong> ${escapeHtml(topMomentum.name)} (증감률 ${topMomentum.growth.toFixed(1)}%)</div>
    ${forecast}
  `;
}

function seed() {
  kpiRows.innerHTML = '';
  defaultRows.forEach((row) => kpiRows.appendChild(rowTemplate(row)));
  runAnalysis();
}

document.getElementById('addRow').addEventListener('click', () => {
  kpiRows.appendChild(rowTemplate());
});
document.getElementById('runAi').addEventListener('click', runAnalysis);
document.getElementById('seedData').addEventListener('click', seed);

seed();
