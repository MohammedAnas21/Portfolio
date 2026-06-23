import React, { useState } from "react";
import { 
  DollarSign, 
  Clock, 
  TrendingUp, 
  Activity, 
  Sliders, 
  CheckCircle, 
  Briefcase,
  HelpCircle,
  HelpCircle as QuestionIcon,
  Sparkles,
  ChevronRight
} from "lucide-react";

export default function BusinessImpactSimulator() {
  // Input parameters state variables
  const [hourlyWage, setHourlyWage] = useState<number>(75);
  const [processVolume, setProcessVolume] = useState<number>(450);
  const [manualHours, setManualHours] = useState<number>(6);
  const [targetAccuracy, setTargetAccuracy] = useState<number>(95);

  // Financial Modeling Math Formulas
  const totalManualHoursPerMonth = processVolume * manualHours;
  const manualOperationalCost = totalManualHoursPerMonth * hourlyWage;

  // Automated estimates: an automation handles tasks in 35 seconds (0.01 hours), with 5% requiring manual fallback (at targetAccuracy).
  const expectedUnautomatedRate = (100 - targetAccuracy) / 100;
  const automatedWorkflowComplexityHours = 0.01; // sub-minute runs
  
  const automatedTimeSpentHours = (processVolume * automatedWorkflowComplexityHours) + 
                                  (processVolume * expectedUnautomatedRate * manualHours);

  const automatedOperationalCost = (automatedTimeSpentHours * hourlyWage) + (processVolume * 0.15); // adding minor model token fees ($0.15 query threshold)
  
  const monthlySavings = Math.max(0, manualOperationalCost - automatedOperationalCost);
  const annualSavings = monthlySavings * 12;
  const timeSavedHours = Math.max(0, totalManualHoursPerMonth - automatedTimeSpentHours);
  const efficiencyIndex = ((totalManualHoursPerMonth - automatedTimeSpentHours) / totalManualHoursPerMonth) * 100;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <section id="impact-simulator" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-850 text-xs font-mono font-bold mb-4">
            <TrendingUp className="w-3.5 h-3.5 text-slate-800 animate-pulse" /> BOARDROOM FINANCIAL MODELER
          </div>
          <h2 className="text-3xl font-sans font-medium tracking-tight text-slate-900 sm:text-4xl">
            Business Impact & ROI Simulator
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl text-base font-sans">
            Adjust operational values below to gauge the exact financial and efficiency gains unlocked by deploying robust systems automations over manual consulting routines.
          </p>
        </div>

        {/* Modular Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (5 Cols): Slider Control Panels */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                CONTROL ADJUSTMENT DECK
              </span>
              <Sliders className="w-4 h-4 text-slate-400" />
            </div>

            {/* Slider 1: Hourly Employee Rate */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono font-bold">
                <label htmlFor="hourly-wage-input" className="text-slate-650 uppercase">Average Technical Hourly Wage</label>
                <span className="text-slate-900 font-extrabold text-sm">${hourlyWage}/hr</span>
              </div>
              <input
                id="hourly-wage-input"
                type="range"
                min="25"
                max="250"
                step="5"
                value={hourlyWage}
                onChange={(e) => setHourlyWage(Number(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              <div className="flex justify-between text-[9px] font-mono text-slate-400">
                <span>$25/hr</span>
                <span>$250/hr</span>
              </div>
            </div>

            {/* Slider 2: Monthly process volumes */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono font-bold">
                <label htmlFor="process-volume-input" className="text-slate-650 uppercase">Monthly Process Volume</label>
                <span className="text-slate-900 font-extrabold text-sm">{processVolume} runs/mo</span>
              </div>
              <input
                id="process-volume-input"
                type="range"
                min="50"
                max="2500"
                step="25"
                value={processVolume}
                onChange={(e) => setProcessVolume(Number(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              <div className="flex justify-between text-[9px] font-mono text-slate-400">
                <span>50 runs</span>
                <span>2,500 runs</span>
              </div>
            </div>

            {/* Slider 3: Hours spent per process manual */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono font-bold">
                <label htmlFor="manual-hours-input" className="text-slate-650 uppercase">Manual Hours per Process</label>
                <span className="text-slate-900 font-extrabold text-sm">{manualHours} hrs</span>
              </div>
              <input
                id="manual-hours-input"
                type="range"
                min="1"
                max="24"
                step="0.5"
                value={manualHours}
                onChange={(e) => setManualHours(Number(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              <div className="flex justify-between text-[9px] font-mono text-slate-400">
                <span>1 hr</span>
                <span>24 hrs</span>
              </div>
            </div>

            {/* Slider 4: System accuracy requirements */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono font-bold">
                <label htmlFor="target-accuracy-input" className="text-slate-650 uppercase">Target Ingestion Accuracy</label>
                <span className="text-emerald-700 font-extrabold text-sm">{targetAccuracy}%</span>
              </div>
              <input
                id="target-accuracy-input"
                type="range"
                min="80"
                max="99"
                step="1"
                value={targetAccuracy}
                onChange={(e) => setTargetAccuracy(Number(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              <div className="flex justify-between text-[9px] font-mono text-slate-400">
                <span>80% (Higher Failback)</span>
                <span>99% (SOTA Precision)</span>
              </div>
            </div>

          </div>

          {/* Right Column (7 Cols): Financial Dashboard metrics reporting */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md flex flex-col justify-between min-h-[450px]">
            
            <div className="space-y-6">
              
              {/* Financial Title */}
              <div className="border-b border-slate-200 pb-4">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Financial Projections Analysis
                </span>
                <h3 className="text-lg font-bold font-sans tracking-tight text-slate-900 flex items-center gap-1.5">
                  <DollarSign className="w-5 h-5 text-emerald-500 shrink-0" /> projected monthly outcomes
                </h3>
              </div>

              {/* Cost comparison cards layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden group">
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-1">Manual Operational Cost</span>
                  <div className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-slate-800">
                    {formatCurrency(manualOperationalCost)}
                  </div>
                  <p className="text-[10px] text-slate-500 font-sans italic mt-1">{totalManualHoursPerMonth.toLocaleString()} hrs of manual labor</p>
                </div>

                <div className="p-4 bg-emerald-50 border border-emerald-150 rounded-xl relative overflow-hidden group">
                  <div className="absolute right-3 top-3 bg-emerald-500/10 text-emerald-700 px-1.5 py-0.5 rounded font-mono text-[8px] font-bold">
                    -{efficiencyIndex.toFixed(0)}% LABOR
                  </div>
                  <span className="text-[9px] font-mono text-emerald-800 font-bold block uppercase tracking-wider mb-1">Automated Cost Profile</span>
                  <div className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-emerald-700">
                    {formatCurrency(automatedOperationalCost)}
                  </div>
                  <p className="text-[10px] text-[#065F46] font-sans italic mt-1">{automatedTimeSpentHours.toFixed(1)} calculated processing hrs</p>
                </div>
              </div>

              {/* Statistical Progress row layout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-b border-slate-150 py-5">
                <div>
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Hours Saved</span>
                  <p className="text-xl font-bold text-slate-850 font-sans tracking-tight flex items-center gap-1 leading-none">
                    <Clock className="w-4 h-4 text-slate-600 shrink-0" /> {timeSavedHours.toFixed(0)} hrs/mo
                  </p>
                </div>

                <div>
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Efficiency Gain</span>
                  <p className="text-xl font-bold text-slate-850 font-sans tracking-tight flex items-center gap-1 leading-none">
                    <Activity className="w-4 h-4 text-slate-600 shrink-0" /> +{efficiencyIndex.toFixed(1)}%
                  </p>
                </div>

                <div>
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Annual Savings Metric</span>
                  <p className="text-xl font-extrabold text-emerald-700 font-sans tracking-tight flex items-center gap-1 leading-none">
                    <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" /> {formatCurrency(annualSavings)}/yr
                  </p>
                </div>
              </div>

              {/* Progress visual indicator bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase font-bold">
                  <span>Manual Headcount cost density</span>
                  <span>Automated savings density</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
                  <div className="h-full bg-slate-900" style={{ width: `${(automatedOperationalCost/manualOperationalCost)*100}%` }} title="Automated Fraction" />
                  <div className="h-full bg-emerald-500" style={{ width: `${(monthlySavings/manualOperationalCost)*100}%` }} title="Savings Fraction" />
                </div>
              </div>

            </div>

            {/* Bottom confirmation details board */}
            <div className="border-t border-slate-200 pt-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-[10px] font-sans text-slate-500 leading-normal max-w-sm">
                *Projections assume a token cost of $0.15 per document, using specialized intent routers to optimize upstream API token allocation.
              </p>
              <div className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white font-mono text-[10px] font-bold tracking-tight shrink-0 shadow-sm">
                PROJECTION STRETCH: {efficiencyIndex > 90 ? "OPTIMIZED RUN" : "RECOMMENDED UPGRADE"}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
