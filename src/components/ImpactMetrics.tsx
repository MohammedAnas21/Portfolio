import { useState, useEffect } from "react";
import { TrendingUp, Sparkles, CheckCircle } from "lucide-react";
import { IMPACT_METRICS } from "../data/portfolioData";

interface CounterProps {
  value: number;
  duration?: number;
}

function AnimatedCounter({ value, duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;
    
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Check if it's a floating point number or integer
      if (value % 1 === 0) {
        setCount(Math.floor(progress * value));
      } else {
        setCount(parseFloat((progress * value).toFixed(1)));
      }

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };
    animationFrameId = window.requestAnimationFrame(step);
    
    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [value, duration]);

  // Handle format display
  return <span>{count}</span>;
}

export default function ImpactMetrics() {
  return (
    <section className="py-20 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-12 text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-wider text-emerald-400 font-bold uppercase mb-3">
            <TrendingUp className="w-4 h-4 text-emerald-400" /> WHAT MEASURABLE VALUE CAN THIS ENGINEER CREATE?
          </div>
          <h2 className="text-2xl font-sans font-medium tracking-tight text-white">
            Proven Performance & Return on Alignment
          </h2>
          <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans">
            Realized system telemetry metrics, deployment successes, model training dimensions, and transaction metrics generated for strategic clients.
          </p>
        </div>

        {/* Big Bento Matrix of counters */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={idx}
              className="p-6 bg-slate-950 border border-slate-800 rounded-lg flex flex-col justify-between hover:border-slate-700 transition-all cursor-default"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-2">
                  TELEMETRY MATRIX {idx + 1}
                </span>
                <h4 className="text-sm font-sans font-bold text-slate-300 leading-tight">
                  {metric.label}
                </h4>
              </div>

              <div className="my-5">
                <div className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-widest flex items-baseline">
                  <AnimatedCounter value={metric.value} />
                  <span className="text-slate-400 text-2xl font-medium ml-0.5">
                    {metric.suffix}
                  </span>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-400 font-sans border-t border-slate-800/80 pt-3">
                {metric.description}
              </p>
            </div>
          ))}
        </div>

        {/* Verification Footer Label */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border border-slate-800 rounded bg-slate-950/40 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" /> Verification: Telemetry audits extracted dynamically from production metrics registers.
          </span>
          <span className="text-slate-500 text-[10px]">
            TIMETOOLS VERSION: 2026.06
          </span>
        </div>

      </div>
    </section>
  );
}
