import React, { useMemo, useState } from 'react';
import { AlertOctagon, Clock, Trophy, Radar as RadarIcon } from 'lucide-react';
import { TopBar, SideNav } from './components/dashboard/DashboardNav';
import { ModuleCard, StatTile } from './components/dashboard/DashboardUI';
import HealthScoreModule from './components/dashboard/HealthScoreModule';
import ProductionQualityModule from './components/dashboard/ProductionQualityModule';
import InventoryDemandModule from './components/dashboard/InventoryDemandModule';
import OpportunityFactorsModule from './components/dashboard/OpportunityFactorsModule';
import RiskSolutionModule from './components/dashboard/RiskSolutionModule';
import MarketingModule from './components/dashboard/MarketingModule';
import AdvisorConsole from './components/dashboard/AdvisorConsole';
import {
  computeHealthScores,
  computeProductionAnalyzer,
  computeQualityPrediction,
  computeInventoryForecast,
  computeDemandForecast,
  computeOpportunityCost,
  computeFactorsOfProduction,
  computeRiskAnalyzer,
  computePPCMetrics,
} from './data/mockEngine';

export default function Dashboard({ formData, onRestart }) {
  const [tab, setTab] = useState('overview');

  const health = useMemo(() => computeHealthScores(formData), [formData]);
  const production = useMemo(() => computeProductionAnalyzer(formData), [formData]);
  const quality = useMemo(() => computeQualityPrediction(formData), [formData]);
  const inventory = useMemo(() => computeInventoryForecast(formData), [formData]);
  const demand = useMemo(() => computeDemandForecast(formData), [formData]);
  const opportunities = useMemo(() => computeOpportunityCost(formData), [formData]);
  const factors = useMemo(() => computeFactorsOfProduction(formData), [formData]);
  const { risks, solutions } = useMemo(() => computeRiskAnalyzer(formData), [formData]);
  const ppc = useMemo(() => computePPCMetrics(formData), [formData]);

  return (
    <div className="min-h-screen">
      <TopBar companyName={formData.companyName} overall={health.overall} onRestart={onRestart} />
      <div className="flex flex-col md:flex-row">
        <SideNav active={tab} onChange={setTab} />
        <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">
          {tab === 'overview' && (
            <div className="space-y-6">
              <HealthScoreModule health={health} />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <ModuleCard icon={AlertOctagon} tone="rose" title="Quality Signal" subtitle="Module 9 highlight">
                  <p className="font-mono-data text-xs leading-relaxed text-rose-200">{production.alert}</p>
                </ModuleCard>
                <ModuleCard icon={Clock} tone="amber" title="Inventory Signal" subtitle="Module 3 highlight">
                  <p className="font-mono-data text-xs leading-relaxed text-amber-200">
                    {inventory.criticalMaterial} depletes in {inventory.daysToDepletion} days — purchase {inventory.recommendedPurchaseKg} kg now.
                  </p>
                </ModuleCard>
                <ModuleCard icon={Trophy} tone="emerald" title="Top Opportunity" subtitle="Module 5 highlight">
                  <p className="font-mono-data text-xs leading-relaxed text-emerald-200">
                    {opportunities[0].label} — {opportunities[0].roi}% ROI, {opportunities[0].paybackMonths}mo payback.
                  </p>
                </ModuleCard>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatTile label="Active Vendors" value={formData.activeVendors} unit="vendors" />
                <StatTile label="Monthly Revenue" value={`₹${(formData.monthlyRevenue / 100000).toFixed(1)}L`} />
                <StatTile label="Highest Risk" value={[...risks].sort((a, b) => b.probability - a.probability)[0]?.title} small />
              </div>
              <ModuleCard icon={RadarIcon} tone="indigo" title="Active Problem Focus" subtitle="Carried over from Step 14 checklist">
                <div className="flex flex-wrap gap-2">
                  {formData.problems.length ? (
                    formData.problems.map((p) => (
                      <span key={p} className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
                        {p}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">No active problems flagged.</span>
                  )}
                </div>
              </ModuleCard>
            </div>
          )}

          {tab === 'operations' && <ProductionQualityModule production={production} quality={quality} />}
          {tab === 'supply' && <InventoryDemandModule inventory={inventory} demand={demand} />}
          {tab === 'strategy' && <OpportunityFactorsModule opportunities={opportunities} factors={factors} />}
          {tab === 'risk' && <RiskSolutionModule risks={risks} solutions={solutions} />}
          {tab === 'marketing' && <MarketingModule ppc={ppc} />}
          {tab === 'advisor' && <AdvisorConsole formData={formData} />}
        </main>
      </div>
    </div>
  );
}
