// InsightOS Mock AI Logic Layer
// Deterministic heuristic computations standing in for Scikit-learn / XGBoost / Prophet
// model outputs. All functions are pure and take the wizard formData as input.

const clamp = (val, min = 0, max = 100) => Math.max(min, Math.min(max, val));
const round = (val, d = 0) => Number(val.toFixed(d));

export function computeHealthScores(data) {
  const production = clamp(
    100 - data.downtimeHours * 1.8 - (data.latencyCause === 'Machine' ? 6 : 2) +
    (data.dailyTarget > 2000 ? 6 : 0)
  );
  const inventory = clamp(
    100 - (data.supplierLeadTime > 10 ? 18 : 8) - (data.depletionAlarm ? 12 : 0) -
    (data.deliveryDelayTrend === 'Increasing' ? 10 : 0)
  );
  const finance = clamp(
    100 - (data.activeLoans / (data.monthlyRevenue || 1)) * 40 -
    (data.utilityCost / (data.monthlyOpex || 1)) * 30
  );
  const labor = clamp(
    data.attendanceRate - data.avgOvertimeHours * 0.9 + (data.supervisors >= 5 ? 4 : 0)
  );
  const quality = clamp(100 - data.defectRate * 4.5 - data.returnRate * 3.2);

  const weights = { production: 0.24, inventory: 0.18, finance: 0.22, labor: 0.16, quality: 0.2 };
  const overall = round(
    production * weights.production +
      inventory * weights.inventory +
      finance * weights.finance +
      labor * weights.labor +
      quality * weights.quality
  );

  return {
    overall,
    production: round(production),
    inventory: round(inventory),
    finance: round(finance),
    labor: round(labor),
    quality: round(quality),
  };
}

export function computeProductionAnalyzer(data) {
  const capacityUtilization = clamp(
    round(((data.dailyTarget - data.downtimeHours * 60) / data.dailyTarget) * 100)
  );
  const achievedToday = Math.round(data.dailyTarget * (capacityUtilization / 100));
  const rejectionRate = round(data.defectRate * (data.latencyCause === 'Machine' ? 1.15 : 1), 1);

  const dailyLog = Array.from({ length: 7 }).map((_, i) => {
    const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i];
    const noise = Math.sin(i * 1.3) * 60;
    const output = Math.round(data.dailyTarget * 0.9 + noise);
    const rejects = round(rejectionRate + Math.sin(i * 0.7) * 0.8, 1);
    return { day, output, target: data.dailyTarget, rejects: Math.max(0.4, rejects) };
  });

  return {
    capacityUtilization,
    achievedToday,
    target: data.dailyTarget,
    rejectionRate,
    dailyLog,
    alert: `Defect rate has increased by 18% this week. Machine ${Math.min(data.machineCount, 4)} requires inspection.`,
    machineFlagged: Math.min(data.machineCount, 4),
  };
}

export function computeQualityPrediction(data) {
  const grid = [];
  const stations = ['Molding', 'Assembly', 'Paint', 'Packaging'];
  stations.forEach((station, si) => {
    for (let i = 0; i < 6; i++) {
      const base = data.defectRate / 100;
      const risk = clamp((base * 100) + (si === 2 ? 8 : 0) + Math.sin(i + si) * 6, 2, 96);
      grid.push({
        id: `${station}-${i + 1}`,
        station,
        batch: `B-${1000 + si * 10 + i}`,
        risk: round(risk),
        status: risk > 55 ? 'critical' : risk > 30 ? 'warning' : 'pass',
      });
    }
  });

  return {
    grid,
    predictedDefectRate: round(data.defectRate * 1.18, 1),
    failureMode: data.failureMode,
    qaProtocol: data.qaProtocol,
  };
}

export function computeInventoryForecast(data) {
  const dailyPlasticUse = round(data.plasticKg / 12, 1);
  const daysToDepletion = Math.max(1, Math.round(data.plasticKg / (dailyPlasticUse * 1.4)));
  const recommendedPurchaseKg = Math.round(dailyPlasticUse * 30 * 1.05);

  const materials = [
    { name: 'Plastic Pellets', unit: 'kg', stock: data.plasticKg, daily: dailyPlasticUse, days: daysToDepletion },
    { name: 'Wood Stock', unit: 'kg', stock: data.woodKg, daily: round(data.woodKg / 20, 1), days: Math.round(data.woodKg / (data.woodKg / 20 || 1)) },
    { name: 'Paint', unit: 'L', stock: data.paintLiters, daily: round(data.paintLiters / 25, 1), days: Math.round(data.paintLiters / (data.paintLiters / 25 || 1)) },
    { name: 'Packaging', unit: 'units', stock: data.packagingUnits, daily: round(data.packagingUnits / 18, 1), days: Math.round(data.packagingUnits / (data.packagingUnits / 18 || 1)) },
  ];

  return {
    materials,
    criticalMaterial: 'Plastic Pellets',
    daysToDepletion: Math.min(daysToDepletion, 6),
    recommendedPurchaseKg: Math.max(recommendedPurchaseKg, 350),
    supplierLeadTime: data.supplierLeadTime,
  };
}

export function computeDemandForecast(data) {
  const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
  const base = data.monthlyRevenue / 22;
  const seasonalBoost = data.seasonalIndex.startsWith('High') ? 1.42 : data.seasonalIndex === 'Moderate' ? 1.18 : 1.05;

  return months.map((month, i) => {
    const isHistorical = i < 8;
    const seasonal = i >= 8 && i <= 10 ? seasonalBoost : 1;
    const historicalSales = isHistorical ? Math.round(base * (0.85 + Math.sin(i * 0.8) * 0.18)) : null;
    const forecastSales = !isHistorical || i === 7 ? Math.round(base * seasonal * (0.95 + Math.sin(i) * 0.1)) : null;
    return { month, historicalSales, forecastSales };
  });
}

export function computeOpportunityCost(data) {
  const alloc = data.allocation;
  const options = [
    {
      key: 'buyMachine',
      label: 'Buy Injection Molding Machine',
      allocatedLakhs: alloc.buyMachine,
      roi: 210,
      paybackMonths: 18,
      volumeIncrease: 32,
      score: 92,
      rationale: 'ROI maximized, 18-month payback, 32% volume increase — highest structural leverage for current machine-constrained downtime.',
    },
    {
      key: 'hireWorkers',
      label: 'Hire Additional Line Workers',
      allocatedLakhs: alloc.hireWorkers,
      roi: 140,
      paybackMonths: 24,
      volumeIncrease: 14,
      score: 68,
      rationale: 'Reduces overtime dependency but capped by existing machine throughput ceiling.',
    },
    {
      key: 'marketing',
      label: 'Digital Marketing Push',
      allocatedLakhs: alloc.marketing,
      roi: 165,
      paybackMonths: 10,
      volumeIncrease: 9,
      score: 74,
      rationale: 'Fast payback via PPC-driven demand, but limited by current production capacity ceiling.',
    },
    {
      key: 'export',
      label: 'Export Market Entry',
      allocatedLakhs: alloc.export,
      roi: 190,
      paybackMonths: 30,
      volumeIncrease: 20,
      score: 71,
      rationale: 'High long-term upside, slower payback due to compliance and logistics lead time.',
    },
    {
      key: 'expandFactory',
      label: 'Expand Factory Floor',
      allocatedLakhs: alloc.expandFactory,
      roi: 120,
      paybackMonths: 36,
      volumeIncrease: 25,
      score: 58,
      rationale: 'Structurally sound but capital-intensive with the longest payback window.',
    },
  ];

  return options.sort((a, b) => b.score - a.score);
}

export function computeFactorsOfProduction(data) {
  return {
    land: {
      score: data.landEfficiency,
      utilization: data.warehouseUtilization,
      recommendation: `Route excess stock to Warehouse B to improve space utilization by 18% (currently ${data.warehouseUtilization}% utilized).`,
    },
    labor: {
      score: data.laborSkill,
      overtimeHours: data.avgOvertimeHours,
      recommendation: 'Hire two operators instead of paying premium overtime — breakeven in under 4 months at current OT rates.',
    },
    capital: {
      score: data.capitalTech,
      automationTier: data.automationTier,
      recommendation: data.capitalTech < 6
        ? 'Capital tech level is below industry benchmark — prioritize the injection molding upgrade before further headcount growth.'
        : 'Capital base is solid — reinvest surplus into automation of the paint/packaging stations.',
    },
    entrepreneurship: {
      score: data.entrepreneurship,
      recommendation: data.entrepreneurship >= 7
        ? 'Strong innovation posture — channel it into export market development.'
        : 'Innovation capacity is a constraint — consider a structured product-line review cycle.',
    },
  };
}

export function computeRiskAnalyzer(data) {
  const risks = [
    {
      id: 'r1',
      title: 'Polymer price spike',
      severity: data.priceHikeFrequency === 'Monthly' ? 'critical' : data.priceHikeFrequency === 'Quarterly' ? 'warning' : 'low',
      detail: 'Crude-linked resin costs trending up — impacts plastic toy COGS directly.',
      probability: data.priceHikeFrequency === 'Monthly' ? 78 : data.priceHikeFrequency === 'Quarterly' ? 52 : 24,
    },
    {
      id: 'r2',
      title: 'Paint vendor delivery failure',
      severity: data.deliveryDelayTrend === 'Increasing' ? 'critical' : 'warning',
      detail: `Lead time trend is "${data.deliveryDelayTrend}" with ${data.backupVendorAvailability.toLowerCase()} backup vendor coverage.`,
      probability: data.deliveryDelayTrend === 'Increasing' ? 71 : 38,
    },
    {
      id: 'r3',
      title: 'Cash flow compression',
      severity: (data.activeLoans / (data.monthlyRevenue || 1)) > 1 ? 'critical' : 'warning',
      detail: `Active loans represent ${round((data.activeLoans / (data.monthlyRevenue || 1)) * 100)}% of monthly revenue.`,
      probability: round((data.activeLoans / (data.monthlyRevenue || 1)) * 55),
    },
    {
      id: 'r4',
      title: 'Line worker attrition',
      severity: data.attendanceRate < 88 ? 'critical' : data.attendanceRate < 94 ? 'warning' : 'low',
      detail: `Attendance rate at ${data.attendanceRate}% with ${data.avgOvertimeHours}h avg weekly overtime.`,
      probability: clamp(100 - data.attendanceRate + data.avgOvertimeHours, 10, 90),
    },
  ];

  const solutions = [
    {
      problem: 'Paint vendor delivery failure',
      option: 'Switch Supplier',
      cost: 50000,
      risk: 'Low',
      confidence: 93,
      savings: 120000,
    },
    {
      problem: 'Polymer price spike',
      option: 'Lock 6-month forward contract',
      cost: 80000,
      risk: 'Low',
      confidence: 87,
      savings: 210000,
    },
    {
      problem: 'Cash flow compression',
      option: 'Renegotiate loan tenure',
      cost: 15000,
      risk: 'Medium',
      confidence: 76,
      savings: 340000,
    },
    {
      problem: 'Line worker attrition',
      option: 'Introduce attendance incentive',
      cost: 60000,
      risk: 'Low',
      confidence: 81,
      savings: 95000,
    },
  ];

  return { risks, solutions };
}

export function computePPCMetrics() {
  const weeks = Array.from({ length: 10 }).map((_, i) => ({
    week: `W${i + 1}`,
    cac: round(420 - i * 14 + Math.sin(i) * 12),
    ctr: round(2.1 + i * 0.09 + Math.cos(i) * 0.1, 2),
    roas: round(2.8 + i * 0.14 + Math.sin(i * 0.5) * 0.15, 2),
  }));

  return {
    weeks,
    scraperInsights: [
      { category: 'Wooden Educational Puzzles', trend: '+24%', note: 'Search demand climbing ahead of festive season.' },
      { category: 'Eco-Friendly Toy Items', trend: '+31%', note: 'Sustainability-linked searches accelerating across marketplaces.' },
    ],
  };
}

const ADVISOR_SCRIPTS = [
  {
    match: /molding|machine/i,
    response: (data) => {
      const opp = computeOpportunityCost(data)[0];
      return `Recommendation: YES, proceed with the injection molding purchase.\n\nReasoning chain:\n1. Current downtime is ${data.downtimeHours}h/day, primary cause: ${data.latencyCause}.\n2. Opportunity-cost simulation ranks "Buy Injection Molding Machine" highest (score ${opp.score}/100).\n3. Projected payback: ${opp.paybackMonths} months, ROI ${opp.roi}%, volume increase ${opp.volumeIncrease}%.\n4. Capital allocation of ₹${opp.allocatedLakhs}L is within your ₹10L simulated budget and CAPEX limit.\n\nConfidence: 91% (XGBoost payback model + Prophet demand trend).`;
    },
  },
  {
    match: /inventory|stock|plastic|material/i,
    response: (data) => {
      const inv = computeInventoryForecast(data);
      return `Inventory Risk Assessment:\n\n1. ${inv.criticalMaterial} depletes in ~${inv.daysToDepletion} days at current consumption.\n2. Recommended purchase order: ${inv.recommendedPurchaseKg} kg.\n3. Supplier lead time is ${inv.supplierLeadTime} days — order today to avoid a stockout gap.\n\nConfidence: 88% (Prophet time-series depletion model).`;
    },
  },
  {
    match: /quality|defect|reject/i,
    response: (data) => {
      const q = computeQualityPrediction(data);
      return `Quality Diagnostic:\n\n1. Current defect rate: ${data.defectRate}%. Predicted next-cycle rate: ${q.predictedDefectRate}%.\n2. Dominant failure mode: ${q.failureMode}.\n3. QA protocol in place: ${q.qaProtocol} — recommend escalating to statistical sampling (AQL) on the Paint station.\n\nConfidence: 85% (Scikit-learn defect classification model).`;
    },
  },
  {
    match: /hire|labor|worker|overtime/i,
    response: (data) => {
      const fop = computeFactorsOfProduction(data);
      return `Labor Optimization:\n\n1. Current avg weekly overtime: ${data.avgOvertimeHours}h across ${data.lineOperators} operators.\n2. ${fop.labor.recommendation}\n3. Attendance rate: ${data.attendanceRate}% — within acceptable range but monitor closely.\n\nConfidence: 82% (heuristic labor-cost model).`;
    },
  },
  {
    match: /export/i,
    response: (data) => {
      const opp = computeOpportunityCost(data).find((o) => o.key === 'export');
      return `Export Expansion Analysis:\n\n1. Simulated allocation: ₹${opp.allocatedLakhs}L, projected ROI ${opp.roi}%.\n2. Payback horizon: ${opp.paybackMonths} months — longer than domestic options due to compliance/logistics lead time.\n3. Current export share of revenue: ${data.exportPct}%. A phased entry is recommended before scaling.\n\nConfidence: 77% (scenario-weighted opportunity cost model).`;
    },
  },
];

export function generateAdvisorResponse(query, data) {
  const matched = ADVISOR_SCRIPTS.find((s) => s.match.test(query));
  if (matched) return matched.response(data);

  const health = computeHealthScores(data);
  return `General Assessment for ${data.companyName || 'your facility'}:\n\nOverall Business Health Score: ${health.overall}%.\nStrongest module: ${Object.entries(health)
    .filter(([k]) => k !== 'overall')
    .sort((a, b) => b[1] - a[1])[0][0]}.\nWeakest module: ${Object.entries(health)
    .filter(([k]) => k !== 'overall')
    .sort((a, b) => a[1] - b[1])[0][0]}.\n\nAsk about "molding machine", "inventory", "quality", "labor", or "export" for a targeted structural recommendation.\n\nConfidence: 80% (composite reasoning across active modules).`;
}

export const ADVISOR_SUGGESTIONS = [
  'Should I buy another molding machine?',
  'How much plastic should I order this week?',
  'Why is my defect rate rising?',
  'Should I hire more workers or pay overtime?',
  'Is export expansion worth it right now?',
];
