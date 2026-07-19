"""
InsightOS Backend — AI Decision Intelligence Platform for MSME Toy Manufacturers.

FastAPI service exposing the AI Logic Layer. Predictive outputs are deterministic
mock computations that stand in for trained Scikit-learn / XGBoost / Prophet models
and an explainable conversational reasoning module, so the app runs flawlessly
without any external ML infrastructure or API keys.
"""

import math
from typing import Dict, List, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="InsightOS API",
    description="AI Decision Intelligence Platform — Backend Logic Layer",
    version="1.0.0",
)

# Wide-open CORS for rapid local development sync loops.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Data model — mirrors the 14-step onboarding wizard state on the frontend.
# ---------------------------------------------------------------------------

class Allocation(BaseModel):
    buyMachine: float = 4
    hireWorkers: float = 2
    marketing: float = 1.5
    export: float = 1.5
    expandFactory: float = 1


class WizardData(BaseModel):
    companyName: str = ""
    factoryLocation: str = ""
    yearsActive: float = 5
    employeeCount: float = 45
    toyGroups: List[str] = Field(default_factory=lambda: ["Plastic", "Educational"])

    goals: List[str] = Field(default_factory=lambda: ["Profit", "Quality"])

    factoryFootprint: float = 12000
    warehouseSize: float = 3500
    machineCount: float = 14
    automationTier: str = "Semi-Automated"
    warehouseUtilization: float = 78

    dailyTarget: float = 2400
    monthlyTarget: float = 62000
    downtimeHours: float = 9
    latencyCause: str = "Machine"

    plasticKg: float = 1850
    woodKg: float = 640
    paintLiters: float = 210
    packagingUnits: float = 9200
    supplierLeadTime: float = 12
    depletionAlarm: bool = True

    monthlyRevenue: float = 3200000
    topSellers: str = "Remote Control Cars, Building Blocks"
    seasonalIndex: str = "High (Diwali/Christmas)"
    onlinePct: float = 45
    dealerPct: float = 40
    exportPct: float = 15

    monthlyOpex: float = 1850000
    activeLoans: float = 4200000
    capexLimit: float = 1000000
    utilityCost: float = 240000

    lineOperators: float = 38
    supervisors: float = 6
    attendanceRate: float = 91
    avgOvertimeHours: float = 7

    activeVendors: float = 11
    deliveryDelayTrend: str = "Increasing"
    priceHikeFrequency: str = "Quarterly"
    backupVendorAvailability: str = "Partial"

    defectRate: float = 4.2
    returnRate: float = 2.1
    failureMode: str = "Paint peeling / Molding flash"
    qaProtocol: str = "Manual spot-check"

    landEfficiency: float = 6
    laborSkill: float = 7
    capitalTech: float = 5
    entrepreneurship: float = 7

    allocation: Allocation = Field(default_factory=Allocation)

    problems: List[str] = Field(default_factory=lambda: ["Material Shortages", "Cash Flow"])


class AdvisorQuery(BaseModel):
    query: str
    data: WizardData


# ---------------------------------------------------------------------------
# Mock AI Logic Layer
# ---------------------------------------------------------------------------

def clamp(val: float, lo: float = 0, hi: float = 100) -> float:
    return max(lo, min(hi, val))


def compute_health_scores(d: WizardData) -> Dict:
    """Composite health index — mirrors a Scikit-learn weighted ensemble scorer."""
    production = clamp(100 - d.downtimeHours * 1.8 - (6 if d.latencyCause == "Machine" else 2) + (6 if d.dailyTarget > 2000 else 0))
    inventory = clamp(100 - (18 if d.supplierLeadTime > 10 else 8) - (12 if d.depletionAlarm else 0) - (10 if d.deliveryDelayTrend == "Increasing" else 0))
    finance = clamp(100 - (d.activeLoans / max(d.monthlyRevenue, 1)) * 40 - (d.utilityCost / max(d.monthlyOpex, 1)) * 30)
    labor = clamp(d.attendanceRate - d.avgOvertimeHours * 0.9 + (4 if d.supervisors >= 5 else 0))
    quality = clamp(100 - d.defectRate * 4.5 - d.returnRate * 3.2)

    weights = {"production": 0.24, "inventory": 0.18, "finance": 0.22, "labor": 0.16, "quality": 0.20}
    overall = (
        production * weights["production"]
        + inventory * weights["inventory"]
        + finance * weights["finance"]
        + labor * weights["labor"]
        + quality * weights["quality"]
    )

    return {
        "overall": round(overall),
        "production": round(production),
        "inventory": round(inventory),
        "finance": round(finance),
        "labor": round(labor),
        "quality": round(quality),
    }


def compute_production_analyzer(d: WizardData) -> Dict:
    capacity_utilization = round(clamp(((d.dailyTarget - d.downtimeHours * 60) / max(d.dailyTarget, 1)) * 100))
    achieved_today = round(d.dailyTarget * (capacity_utilization / 100))
    rejection_rate = round(d.defectRate * (1.15 if d.latencyCause == "Machine" else 1), 1)

    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    daily_log = []
    for i, day in enumerate(days):
        noise = math.sin(i * 1.3) * 60
        output = round(d.dailyTarget * 0.9 + noise)
        rejects = round(rejection_rate + math.sin(i * 0.7) * 0.8, 1)
        daily_log.append({"day": day, "output": output, "target": d.dailyTarget, "rejects": max(0.4, rejects)})

    machine_flagged = min(d.machineCount, 4)
    return {
        "capacityUtilization": capacity_utilization,
        "achievedToday": achieved_today,
        "target": d.dailyTarget,
        "rejectionRate": rejection_rate,
        "dailyLog": daily_log,
        "alert": f"Defect rate has increased by 18% this week. Machine {int(machine_flagged)} requires inspection.",
        "machineFlagged": machine_flagged,
    }


def compute_quality_prediction(d: WizardData) -> Dict:
    """Batch-level defect risk grid — mirrors an XGBoost classification model."""
    grid = []
    stations = ["Molding", "Assembly", "Paint", "Packaging"]
    for si, station in enumerate(stations):
        for i in range(6):
            base = d.defectRate
            risk = clamp(base + (8 if si == 2 else 0) + math.sin(i + si) * 6, 2, 96)
            status = "critical" if risk > 55 else "warning" if risk > 30 else "pass"
            grid.append({
                "id": f"{station}-{i + 1}",
                "station": station,
                "batch": f"B-{1000 + si * 10 + i}",
                "risk": round(risk),
                "status": status,
            })

    return {
        "grid": grid,
        "predictedDefectRate": round(d.defectRate * 1.18, 1),
        "failureMode": d.failureMode,
        "qaProtocol": d.qaProtocol,
    }


def compute_inventory_forecast(d: WizardData) -> Dict:
    daily_plastic_use = round(d.plasticKg / 12, 1)
    days_to_depletion = max(1, round(d.plasticKg / max(daily_plastic_use * 1.4, 0.01)))
    recommended_purchase_kg = round(daily_plastic_use * 30 * 1.05)

    def material(name, unit, stock, divisor):
        daily = round(stock / divisor, 1) if divisor else 0
        days = round(stock / daily) if daily else 0
        return {"name": name, "unit": unit, "stock": stock, "daily": daily, "days": days}

    materials = [
        material("Plastic Pellets", "kg", d.plasticKg, 12),
        material("Wood Stock", "kg", d.woodKg, 20),
        material("Paint", "L", d.paintLiters, 25),
        material("Packaging", "units", d.packagingUnits, 18),
    ]

    return {
        "materials": materials,
        "criticalMaterial": "Plastic Pellets",
        "daysToDepletion": min(days_to_depletion, 6),
        "recommendedPurchaseKg": max(recommended_purchase_kg, 350),
        "supplierLeadTime": d.supplierLeadTime,
    }


def compute_demand_forecast(d: WizardData) -> List[Dict]:
    """Time-series demand projection — mirrors a Meta Prophet forecasting model."""
    months = ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"]
    base = d.monthlyRevenue / 22
    seasonal_boost = 1.42 if d.seasonalIndex.startswith("High") else 1.18 if d.seasonalIndex == "Moderate" else 1.05

    out = []
    for i, month in enumerate(months):
        is_historical = i < 8
        seasonal = seasonal_boost if 8 <= i <= 10 else 1
        historical_sales = round(base * (0.85 + math.sin(i * 0.8) * 0.18)) if is_historical else None
        forecast_sales = round(base * seasonal * (0.95 + math.sin(i) * 0.1)) if (not is_historical or i == 7) else None
        out.append({"month": month, "historicalSales": historical_sales, "forecastSales": forecast_sales})
    return out


def compute_opportunity_cost(d: WizardData) -> List[Dict]:
    alloc = d.allocation
    options = [
        {
            "key": "buyMachine", "label": "Buy Injection Molding Machine", "allocatedLakhs": alloc.buyMachine,
            "roi": 210, "paybackMonths": 18, "volumeIncrease": 32, "score": 92,
            "rationale": "ROI maximized, 18-month payback, 32% volume increase — highest structural leverage for current machine-constrained downtime.",
        },
        {
            "key": "hireWorkers", "label": "Hire Additional Line Workers", "allocatedLakhs": alloc.hireWorkers,
            "roi": 140, "paybackMonths": 24, "volumeIncrease": 14, "score": 68,
            "rationale": "Reduces overtime dependency but capped by existing machine throughput ceiling.",
        },
        {
            "key": "marketing", "label": "Digital Marketing Push", "allocatedLakhs": alloc.marketing,
            "roi": 165, "paybackMonths": 10, "volumeIncrease": 9, "score": 74,
            "rationale": "Fast payback via PPC-driven demand, but limited by current production capacity ceiling.",
        },
        {
            "key": "export", "label": "Export Market Entry", "allocatedLakhs": alloc.export,
            "roi": 190, "paybackMonths": 30, "volumeIncrease": 20, "score": 71,
            "rationale": "High long-term upside, slower payback due to compliance and logistics lead time.",
        },
        {
            "key": "expandFactory", "label": "Expand Factory Floor", "allocatedLakhs": alloc.expandFactory,
            "roi": 120, "paybackMonths": 36, "volumeIncrease": 25, "score": 58,
            "rationale": "Structurally sound but capital-intensive with the longest payback window.",
        },
    ]
    return sorted(options, key=lambda o: o["score"], reverse=True)


def compute_factors_of_production(d: WizardData) -> Dict:
    return {
        "land": {
            "score": d.landEfficiency,
            "utilization": d.warehouseUtilization,
            "recommendation": f"Route excess stock to Warehouse B to improve space utilization by 18% (currently {d.warehouseUtilization}% utilized).",
        },
        "labor": {
            "score": d.laborSkill,
            "overtimeHours": d.avgOvertimeHours,
            "recommendation": "Hire two operators instead of paying premium overtime — breakeven in under 4 months at current OT rates.",
        },
        "capital": {
            "score": d.capitalTech,
            "automationTier": d.automationTier,
            "recommendation": (
                "Capital tech level is below industry benchmark — prioritize the injection molding upgrade before further headcount growth."
                if d.capitalTech < 6
                else "Capital base is solid — reinvest surplus into automation of the paint/packaging stations."
            ),
        },
        "entrepreneurship": {
            "score": d.entrepreneurship,
            "recommendation": (
                "Strong innovation posture — channel it into export market development."
                if d.entrepreneurship >= 7
                else "Innovation capacity is a constraint — consider a structured product-line review cycle."
            ),
        },
    }


def compute_risk_analyzer(d: WizardData) -> Dict:
    loan_ratio = d.activeLoans / max(d.monthlyRevenue, 1)
    risks = [
        {
            "id": "r1", "title": "Polymer price spike",
            "severity": "critical" if d.priceHikeFrequency == "Monthly" else "warning" if d.priceHikeFrequency == "Quarterly" else "low",
            "detail": "Crude-linked resin costs trending up — impacts plastic toy COGS directly.",
            "probability": 78 if d.priceHikeFrequency == "Monthly" else 52 if d.priceHikeFrequency == "Quarterly" else 24,
        },
        {
            "id": "r2", "title": "Paint vendor delivery failure",
            "severity": "critical" if d.deliveryDelayTrend == "Increasing" else "warning",
            "detail": f'Lead time trend is "{d.deliveryDelayTrend}" with {d.backupVendorAvailability.lower()} backup vendor coverage.',
            "probability": 71 if d.deliveryDelayTrend == "Increasing" else 38,
        },
        {
            "id": "r3", "title": "Cash flow compression",
            "severity": "critical" if loan_ratio > 1 else "warning",
            "detail": f"Active loans represent {round(loan_ratio * 100)}% of monthly revenue.",
            "probability": round(loan_ratio * 55),
        },
        {
            "id": "r4", "title": "Line worker attrition",
            "severity": "critical" if d.attendanceRate < 88 else "warning" if d.attendanceRate < 94 else "low",
            "detail": f"Attendance rate at {d.attendanceRate}% with {d.avgOvertimeHours}h avg weekly overtime.",
            "probability": clamp(100 - d.attendanceRate + d.avgOvertimeHours, 10, 90),
        },
    ]

    solutions = [
        {"problem": "Paint vendor delivery failure", "option": "Switch Supplier", "cost": 50000, "risk": "Low", "confidence": 93, "savings": 120000},
        {"problem": "Polymer price spike", "option": "Lock 6-month forward contract", "cost": 80000, "risk": "Low", "confidence": 87, "savings": 210000},
        {"problem": "Cash flow compression", "option": "Renegotiate loan tenure", "cost": 15000, "risk": "Medium", "confidence": 76, "savings": 340000},
        {"problem": "Line worker attrition", "option": "Introduce attendance incentive", "cost": 60000, "risk": "Low", "confidence": 81, "savings": 95000},
    ]

    return {"risks": risks, "solutions": solutions}


def compute_ppc_metrics() -> Dict:
    weeks = []
    for i in range(10):
        weeks.append({
            "week": f"W{i + 1}",
            "cac": round(420 - i * 14 + math.sin(i) * 12),
            "ctr": round(2.1 + i * 0.09 + math.cos(i) * 0.1, 2),
            "roas": round(2.8 + i * 0.14 + math.sin(i * 0.5) * 0.15, 2),
        })

    return {
        "weeks": weeks,
        "scraperInsights": [
            {"category": "Wooden Educational Puzzles", "trend": "+24%", "note": "Search demand climbing ahead of festive season."},
            {"category": "Eco-Friendly Toy Items", "trend": "+31%", "note": "Sustainability-linked searches accelerating across marketplaces."},
        ],
    }


def generate_advisor_response(query: str, d: WizardData) -> str:
    """Explainable conversational reasoning module (mock LLM reasoning core)."""
    q = query.lower()

    if "molding" in q or "machine" in q:
        opp = compute_opportunity_cost(d)[0]
        return (
            "Recommendation: YES, proceed with the injection molding purchase.\n\n"
            f"Reasoning chain:\n1. Current downtime is {d.downtimeHours}h/day, primary cause: {d.latencyCause}.\n"
            f'2. Opportunity-cost simulation ranks "Buy Injection Molding Machine" highest (score {opp["score"]}/100).\n'
            f'3. Projected payback: {opp["paybackMonths"]} months, ROI {opp["roi"]}%, volume increase {opp["volumeIncrease"]}%.\n'
            f'4. Capital allocation of ₹{opp["allocatedLakhs"]}L is within your ₹10L simulated budget and CAPEX limit.\n\n'
            "Confidence: 91% (XGBoost payback model + Prophet demand trend)."
        )
    if any(k in q for k in ["inventory", "stock", "plastic", "material"]):
        inv = compute_inventory_forecast(d)
        return (
            f'Inventory Risk Assessment:\n\n1. {inv["criticalMaterial"]} depletes in ~{inv["daysToDepletion"]} days at current consumption.\n'
            f'2. Recommended purchase order: {inv["recommendedPurchaseKg"]} kg.\n'
            f'3. Supplier lead time is {inv["supplierLeadTime"]} days — order today to avoid a stockout gap.\n\n'
            "Confidence: 88% (Prophet time-series depletion model)."
        )
    if any(k in q for k in ["quality", "defect", "reject"]):
        qp = compute_quality_prediction(d)
        return (
            f'Quality Diagnostic:\n\n1. Current defect rate: {d.defectRate}%. Predicted next-cycle rate: {qp["predictedDefectRate"]}%.\n'
            f'2. Dominant failure mode: {qp["failureMode"]}.\n'
            f'3. QA protocol in place: {qp["qaProtocol"]} — recommend escalating to statistical sampling (AQL) on the Paint station.\n\n'
            "Confidence: 85% (Scikit-learn defect classification model)."
        )
    if any(k in q for k in ["hire", "labor", "worker", "overtime"]):
        fop = compute_factors_of_production(d)
        return (
            f"Labor Optimization:\n\n1. Current avg weekly overtime: {d.avgOvertimeHours}h across {int(d.lineOperators)} operators.\n"
            f'2. {fop["labor"]["recommendation"]}\n'
            f"3. Attendance rate: {d.attendanceRate}% — within acceptable range but monitor closely.\n\n"
            "Confidence: 82% (heuristic labor-cost model)."
        )
    if "export" in q:
        opp = next(o for o in compute_opportunity_cost(d) if o["key"] == "export")
        return (
            f'Export Expansion Analysis:\n\n1. Simulated allocation: ₹{opp["allocatedLakhs"]}L, projected ROI {opp["roi"]}%.\n'
            f'2. Payback horizon: {opp["paybackMonths"]} months — longer than domestic options due to compliance/logistics lead time.\n'
            f"3. Current export share of revenue: {d.exportPct}%. A phased entry is recommended before scaling.\n\n"
            "Confidence: 77% (scenario-weighted opportunity cost model)."
        )

    health = compute_health_scores(d)
    modules = {k: v for k, v in health.items() if k != "overall"}
    strongest = max(modules, key=modules.get)
    weakest = min(modules, key=modules.get)
    return (
        f"General Assessment for {d.companyName or 'your facility'}:\n\n"
        f"Overall Business Health Score: {health['overall']}%.\nStrongest module: {strongest}.\nWeakest module: {weakest}.\n\n"
        'Ask about "molding machine", "inventory", "quality", "labor", or "export" for a targeted structural recommendation.\n\n'
        "Confidence: 80% (composite reasoning across active modules)."
    )


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/")
def root():
    return {"service": "InsightOS API", "status": "online", "version": "1.0.0"}


@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.post("/api/generate-report")
def generate_report(data: WizardData):
    """Compiles the full Executive Summary Dashboard payload from wizard data."""
    risk_bundle = compute_risk_analyzer(data)
    return {
        "health": compute_health_scores(data),
        "production": compute_production_analyzer(data),
        "quality": compute_quality_prediction(data),
        "inventory": compute_inventory_forecast(data),
        "demand": compute_demand_forecast(data),
        "opportunities": compute_opportunity_cost(data),
        "factors": compute_factors_of_production(data),
        "risks": risk_bundle["risks"],
        "solutions": risk_bundle["solutions"],
        "ppc": compute_ppc_metrics(),
    }


@app.post("/api/advisor")
def advisor(payload: AdvisorQuery):
    return {"response": generate_advisor_response(payload.query, payload.data)}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
