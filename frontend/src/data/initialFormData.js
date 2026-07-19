export const initialFormData = {
  // Step 2 — Company Profile
  companyName: '',
  factoryLocation: '',
  yearsActive: 5,
  employeeCount: 45,
  toyGroups: ['Plastic', 'Educational'],

  // Step 3 — Business Goals
  goals: ['Profit', 'Quality'],

  // Step 4 — Factory Info
  factoryFootprint: 12000,
  warehouseSize: 3500,
  machineCount: 14,
  automationTier: 'Semi-Automated',
  warehouseUtilization: 78,

  // Step 5 — Production
  dailyTarget: 2400,
  monthlyTarget: 62000,
  downtimeHours: 9,
  latencyCause: 'Machine',

  // Step 6 — Inventory
  plasticKg: 1850,
  woodKg: 640,
  paintLiters: 210,
  packagingUnits: 9200,
  supplierLeadTime: 12,
  depletionAlarm: true,

  // Step 7 — Sales & Marketing
  monthlyRevenue: 3200000,
  topSellers: 'Remote Control Cars, Building Blocks',
  seasonalIndex: 'High (Diwali/Christmas)',
  onlinePct: 45,
  dealerPct: 40,
  exportPct: 15,

  // Step 8 — Finance
  monthlyOpex: 1850000,
  activeLoans: 4200000,
  capexLimit: 1000000,
  utilityCost: 240000,

  // Step 9 — Labor
  lineOperators: 38,
  supervisors: 6,
  attendanceRate: 91,
  avgOvertimeHours: 7,

  // Step 10 — Suppliers
  activeVendors: 11,
  deliveryDelayTrend: 'Increasing',
  priceHikeFrequency: 'Quarterly',
  backupVendorAvailability: 'Partial',

  // Step 11 — Quality
  defectRate: 4.2,
  returnRate: 2.1,
  failureMode: 'Paint peeling / Molding flash',
  qaProtocol: 'Manual spot-check',

  // Step 12 — Factors of Production Audit (1-10)
  landEfficiency: 6,
  laborSkill: 7,
  capitalTech: 5,
  entrepreneurship: 7,

  // Step 13 — Opportunity Cost Simulation (Lakhs, must total 10)
  allocation: {
    buyMachine: 4,
    hireWorkers: 2,
    marketing: 1.5,
    export: 1.5,
    expandFactory: 1,
  },

  // Step 14 — Active Problems
  problems: ['Material Shortages', 'Cash Flow'],
};

export const TOY_GROUPS = ['Plastic', 'Wooden', 'Educational', 'Electronic', 'Soft'];
export const GOALS = ['Profit', 'Cost Reduction', 'Quality', 'Market Expansion'];
export const AUTOMATION_TIERS = ['Manual', 'Semi-Automated', 'Fully Automated'];
export const LATENCY_CAUSES = ['Machine', 'Labor', 'Raw Material'];
export const SEASONAL_INDICES = ['Low', 'Moderate', 'High (Diwali/Christmas)'];
export const DELAY_TRENDS = ['Improving', 'Stable', 'Increasing'];
export const HIKE_FREQUENCIES = ['Rare', 'Quarterly', 'Monthly'];
export const BACKUP_AVAILABILITY = ['None', 'Partial', 'Full'];
export const QA_PROTOCOLS = ['None', 'Manual spot-check', 'Statistical sampling (AQL)', 'Automated vision inspection'];
export const PROBLEMS = ['Low Sales', 'Material Shortages', 'Employee Turnover', 'Cash Flow Constraints', 'High Defect Rates', 'Overstocking'];
