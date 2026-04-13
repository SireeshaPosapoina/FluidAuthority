import { useState } from 'react';
import { useFirestore } from '../hooks/useFirestore';
import { 
  Settings2, ArrowDown, BarChart4, AlertTriangle, MoveRight, 
  Activity, History, AlertCircle, CheckCircle2, SlidersHorizontal 
} from 'lucide-react';

interface BlockUsageData {
  id: string;
  name: string;
  totalUsage: number;
  efficiencyScore: number;
}

export const PressureValves = () => {
  const { data: blocks } = useFirestore<BlockUsageData>('blocks');
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);
  const [simulatedPsi, setSimulatedPsi] = useState<number>(85);

  const lowEfficiencyBlock = blocks.length > 0 
      ? blocks.reduce((prev, current) => (prev.efficiencyScore < current.efficiencyScore) ? prev : current) 
      : { name: 'Block B (STEM Wing)', totalUsage: 22000, efficiencyScore: 71 };

  const toggleExpand = () => {
      setExpandedFeature(expandedFeature === 'pressure' ? null : 'pressure');
  };

  // Real-world calculations
  const burstRisk = Math.max(2, Math.min(98, Math.round(((simulatedPsi - 40) / 50) * 100))); 
  const dynamicSavings = Math.round(lowEfficiencyBlock.totalUsage * (Math.max(0, (85 - simulatedPsi) / 100)));

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-500">
      
      {/* Header section */}
      <div className="pb-6 border-b border-slate-200">
          <h2 className="text-4xl font-black tracking-tight text-slate-900 mb-2">Pressure Valve Optimization</h2>
          <p className="text-slate-500 font-medium text-lg">Comprehensive diagnostics and real-time simulator for mitigating high-pressure infrastructure risk.</p>
      </div>

      {/* Primary Directive Card */}
      <div className="relative group rounded-[2.5rem] overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/60 via-slate-900 to-black shadow-2xl border border-slate-800 hover:border-indigo-500/50 transition-all duration-500">
        {/* Dynamic Background Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] group-hover:bg-indigo-500/20 transition-all duration-700 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[100px] group-hover:bg-violet-500/20 transition-all duration-700 pointer-events-none"></div>

        <div className="relative p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row-reverse gap-12 items-center">
            {/* Right Content */}
            <div className="lg:w-1/2 space-y-6">
               <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-full border border-indigo-500/20 backdrop-blur-sm">
                  <Settings2 size={18} className="animate-[spin_4s_linear_infinite]" />
                  <span className="text-sm font-bold tracking-wide uppercase">AI Architectural Directive</span>
               </div>
               <h3 className="text-4xl lg:text-5xl font-black text-white leading-tight">
                  PRV Pipeline<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                     Installation Required
                  </span>
               </h3>
               <p className="text-lg text-slate-300 font-medium leading-relaxed">
                  Severe pressure imbalance detected on <span className="text-rose-400 font-bold">{lowEfficiencyBlock.name}</span>. A mainline PRV installation is critical to prevent immenent systemic failure.
               </p>
               
               {/* Interactive Button */}
               <button 
                 onClick={toggleExpand}
                 className="group/btn relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-indigo-950/50 backdrop-blur-md border border-indigo-500/30 rounded-2xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(99,102,241,0.3)] hover:border-indigo-400/60"
               >
                 <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-indigo-500/20"></span>
                 <span className="relative flex items-center">
                   Implementation Blueprint
                   <MoveRight className={`ml-3 transition-transform duration-300 group-hover/btn:translate-x-2 ${expandedFeature === 'pressure' ? 'rotate-90 text-indigo-400' : ''}`} />
                 </span>
               </button>
            </div>

            {/* Left Metrics Panel */}
            <div className="lg:w-1/2 w-full">
               <div className="relative bg-black/40 backdrop-blur-xl border border-indigo-500/20 rounded-3xl p-8 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
                  
                  <div className="relative space-y-8">
                     <div className="flex flex-col">
                        <span className="text-indigo-300 text-sm font-bold uppercase tracking-widest mb-2 flex items-center">
                           <BarChart4 size={16} className="mr-2 text-indigo-400" />
                           Estimated Monthly Saving
                        </span>
                        <div className="flex items-end">
                           <span className="text-5xl font-black text-emerald-400 flex items-center drop-shadow-md">
                             <ArrowDown size={36} className="mr-2 text-emerald-400/80 animate-bounce" />
                             {Math.round(lowEfficiencyBlock.totalUsage * 0.12).toLocaleString()}
                           </span>
                           <span className="text-xl text-indigo-300 font-bold ml-2 mb-1">Liters</span>
                        </div>
                     </div>
                     
                     <div className="h-px w-full bg-gradient-to-r from-indigo-500/50 via-indigo-900 to-transparent"></div>

                     <div className="flex flex-col">
                        <span className="text-indigo-300 text-sm font-bold uppercase tracking-widest mb-2">Deployment Capex Estimate</span>
                        <span className="text-3xl font-black text-white">₹ 31,200</span>
                     </div>
                  </div>
               </div>
            </div>
        </div>

        {/* Expandable Content for Blueprint */}
        <div className={`overflow-hidden transition-all duration-700 ease-in-out ${expandedFeature === 'pressure' ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
           <div className="px-8 md:px-12 lg:px-16 pb-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-indigo-500/20">
                 <div className="flex items-start space-x-4 bg-indigo-950/30 hover:bg-indigo-900/40 transition-colors rounded-2xl p-6 border border-indigo-500/20">
                     <div className="bg-indigo-500/20 p-3 rounded-xl shadow-inner"><BarChart4 className="text-indigo-400 h-6 w-6" /></div>
                     <div>
                       <h4 className="text-white font-bold mb-1">Pressure Delta Matrix</h4>
                       <p className="text-indigo-200 text-sm leading-relaxed">Reducing input variance from 85 PSI to securely regulated 45 PSI. Greatly minimizes mainline burst risk.</p>
                     </div>
                 </div>
                 <div className="flex items-start space-x-4 bg-indigo-950/30 hover:bg-indigo-900/40 transition-colors rounded-2xl p-6 border border-indigo-500/20">
                     <div className="bg-rose-500/20 p-3 rounded-xl shadow-inner"><AlertTriangle className="text-rose-400 h-6 w-6" /></div>
                     <div>
                       <h4 className="text-white font-bold mb-1">Critical Installation Path</h4>
                       <p className="text-indigo-200 text-sm leading-relaxed">Requires master water suppression sequence during install. Targeted Location: Main Riser Shaft on Floor 2.</p>
                     </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* DASHBOARD MODULES */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
         
         {/* LEFT: PRV Simulator */}
         <div className="xl:col-span-5 flex flex-col h-full bg-slate-900/80 rounded-[2.5rem] border border-slate-800 shadow-xl overflow-hidden backdrop-blur-md transition-all hover:border-indigo-500/30">
            <div className="p-8 md:p-10 flex-col flex h-full">
                <div className="flex items-center space-x-3 mb-8">
                   <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl shadow-inner">
                      <SlidersHorizontal size={24} />
                   </div>
                   <h3 className="text-2xl font-black text-white tracking-tight">PRV Interactive Simulator</h3>
                </div>

                <p className="text-slate-400 text-sm mb-10 font-medium">Virtually test placing a Pressure Regulating Valve on the mainline. Reduce the PSI to optimal levels to calculate cost-savings and mitigate burst risks instantly.</p>

                {/* Simulated Gauge readout */}
                <div className="flex flex-col items-center justify-center py-6 mb-8 relative">
                   {/* Decorative circle glow */}
                   <div className={`absolute w-48 h-48 rounded-full blur-3xl opacity-20 transition-colors duration-500 ${simulatedPsi > 65 ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
                   <div className="z-10 text-center">
                       <span className={`text-7xl font-black bg-clip-text text-transparent bg-gradient-to-b ${simulatedPsi > 65 ? 'from-rose-400 to-rose-600' : 'from-emerald-300 to-emerald-500'}`}>
                           {simulatedPsi}
                       </span>
                       <span className="text-slate-300 font-bold tracking-widest uppercase block mt-1">Simulated PSI</span>
                   </div>
                </div>

                {/* Complex styled range slider */}
                <div className="space-y-4 mb-10">
                   <div className="flex justify-between text-xs font-black uppercase text-slate-500 tracking-widest">
                     <span className="text-emerald-400">Low (20)</span>
                     <span className="text-indigo-400">Target (45)</span>
                     <span className="text-rose-500">Danger (100)</span>
                   </div>
                   <input 
                       type="range" 
                       min="20" 
                       max="100" 
                       value={simulatedPsi} 
                       onChange={(e) => setSimulatedPsi(Number(e.target.value))} 
                       className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer focus:outline-none accent-indigo-500 shadow-inner" 
                   />
                </div>

                {/* Outcome Metrics */}
                <div className="grid grid-cols-2 gap-4 mt-auto">
                   <div className="p-5 bg-black/40 rounded-2xl border border-white/5 flex flex-col justify-between">
                      <span className="text-slate-400 text-xs font-bold uppercase tracking-widest block mb-3">Structural Burst Risk</span>
                      <span className={`text-3xl font-black ${burstRisk > 50 ? 'text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)]' : 'text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.4)]'}`}>{burstRisk}%</span>
                   </div>
                   <div className="p-5 bg-black/40 rounded-2xl border border-white/5 flex flex-col justify-between">
                      <span className="text-slate-400 text-xs font-bold uppercase tracking-widest block mb-3 flex items-center">
                         Delta Savings
                      </span>
                      <span className="text-3xl font-black text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.4)]">
                        {simulatedPsi < 85 ? `+${dynamicSavings}` : '0'} <span className="text-lg text-indigo-400/50 uppercase ml-1 block mt-1">Liters</span>
                      </span>
                   </div>
                </div>
            </div>
         </div>

         {/* RIGHT: Telemetry & Logs */}
         <div className="xl:col-span-7 flex flex-col space-y-8">
             
             {/* Live Telemetry Matrix */}
             <div className="p-8 md:p-10 rounded-[2.5rem] bg-black border border-slate-800 shadow-xl overflow-hidden relative group">
                 {/* Decorative background grid */}
                 <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none"></div>

                 <div className="relative flex items-center justify-between mb-8">
                   <div className="flex items-center space-x-3">
                       <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl shadow-inner relative">
                          <Activity size={24} className="relative z-10" />
                          <div className="absolute inset-0 bg-blue-500 rounded-xl blur-lg opacity-20"></div>
                       </div>
                       <h3 className="text-2xl font-black text-white tracking-tight">Live Node Telemetry</h3>
                   </div>
                   <div className="flex items-center space-x-2 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-full">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                       <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Syncing data</span>
                   </div>
                </div>

                <div className="space-y-8 relative">
                   <div className="space-y-3">
                      <div className="flex justify-between items-end border-b border-white/5 pb-2">
                        <span className="text-slate-300 font-bold">Block A (North Wing)</span>
                        <span className="text-emerald-400 font-black">42 PSI</span>
                      </div>
                      <div className="h-4 bg-slate-800/80 rounded-full overflow-hidden shadow-inner">
                          <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 w-[42%] relative overflow-hidden">
                              <div className="absolute inset-0 bg-white/20 w-8 animate-[translate_2s_linear_infinite] blur-sm skew-x-12"></div>
                          </div>
                      </div>
                   </div>

                   <div className="space-y-3 p-4 bg-rose-500/5 rounded-2xl border border-rose-500/20 shadow-[inset_0_0_20px_rgba(244,63,94,0.05)]">
                      <div className="flex justify-between items-end border-b border-rose-500/20 pb-2">
                        <span className="text-rose-400 font-black flex items-center">
                          <AlertTriangle size={16} className="mr-2 animate-pulse" /> {lowEfficiencyBlock.name} - ANOMALY
                        </span>
                        <span className={`font-black ${simulatedPsi > 65 ? 'text-rose-500' : 'text-emerald-400'} transition-colors`}>{simulatedPsi} PSI (Simulated)</span>
                      </div>
                      <div className="h-4 bg-slate-800/80 rounded-full overflow-hidden shadow-inner relative">
                          <div 
                             className={`h-full transition-all duration-500 relative overflow-hidden ${simulatedPsi > 65 ? 'bg-gradient-to-r from-rose-600 to-rose-400' : 'bg-gradient-to-r from-emerald-600 to-emerald-400'}`} 
                             style={{ width: `${simulatedPsi}%` }}
                          >
                             <div className="absolute inset-0 bg-white/20 w-8 animate-[translate_3s_linear_infinite] blur-sm skew-x-12"></div>
                          </div>
                          {/* Danger zone marker */}
                          <div className="absolute right-[35%] top-0 bottom-0 w-px bg-rose-500/50 z-10 hidden sm:block"></div>
                      </div>
                      <div className="flex justify-between text-[10px] uppercase font-black tracking-widest text-slate-500 mt-1">
                          <span>0</span>
                          <span>Danger Threshold (65)</span>
                          <span>100</span>
                      </div>
                   </div>

                   <div className="space-y-3">
                      <div className="flex justify-between items-end border-b border-white/5 pb-2">
                        <span className="text-slate-300 font-bold">Block C (Freshman)</span>
                        <span className="text-emerald-400 font-black">46 PSI</span>
                      </div>
                      <div className="h-4 bg-slate-800/80 rounded-full overflow-hidden shadow-inner">
                          <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 w-[46%] relative overflow-hidden">
                             <div className="absolute inset-0 bg-white/20 w-8 animate-[translate_2.5s_linear_infinite] blur-sm skew-x-12"></div>
                          </div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Historical Incident Log */}
             <div className="p-8 md:p-10 rounded-[2.5rem] bg-slate-900 border border-slate-800 shadow-xl flex-1 backdrop-blur-xl transition-all hover:border-amber-500/30">
                 <div className="flex items-center justify-between mb-8">
                     <div className="flex items-center space-x-3">
                       <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl shadow-inner">
                          <History size={24} />
                       </div>
                       <h3 className="text-2xl font-black text-white tracking-tight">Incident Analytics Log</h3>
                     </div>
                     <button className="text-sm font-bold text-slate-400 hover:text-white transition-colors">View Full PDF Report &rarr;</button>
                 </div>

                <div className="space-y-4">
                   <div className="flex items-start space-x-4 p-5 bg-black/30 rounded-2xl border border-rose-500/20 hover:border-rose-500/40 transition-colors">
                     <div className="bg-rose-500/20 p-2 rounded-full mt-1"><AlertCircle className="text-rose-400 flex-shrink-0" size={18} /></div>
                     <div>
                        <h4 className="text-white font-bold text-lg mb-1">Micro-fracture detected in Riser Pipe 3</h4>
                        <p className="text-slate-400 text-sm font-medium">System logged severe spike to 92 PSI triggering automatic acoustic warning. Immediate PRV requirement.</p>
                        <span className="text-slate-500 text-xs font-bold uppercase tracking-widest block mt-3">Today, 04:30 AM • Block B Riser</span>
                     </div>
                   </div>

                   <div className="flex items-start space-x-4 p-5 bg-black/30 rounded-2xl border border-amber-500/20 hover:border-amber-500/40 transition-colors">
                     <div className="bg-amber-500/20 p-2 rounded-full mt-1"><AlertTriangle className="text-amber-400 flex-shrink-0" size={18} /></div>
                     <div>
                        <h4 className="text-white font-bold text-lg mb-1">Abnormal Valve Wear Reported</h4>
                        <p className="text-slate-400 text-sm font-medium">Secondary manifold inspection revealed premature degradation due to sustained 80+ PSI.</p>
                        <span className="text-slate-500 text-xs font-bold uppercase tracking-widest block mt-3">2 Days Ago • Lower Basement</span>
                     </div>
                   </div>

                   <div className="flex items-start space-x-4 p-5 bg-emerald-500/5 rounded-2xl border border-emerald-500/20">
                     <div className="bg-emerald-500/10 p-2 rounded-full mt-1"><CheckCircle2 className="text-emerald-500 flex-shrink-0" size={18} /></div>
                     <div>
                        <h4 className="text-white font-bold text-lg mb-1">System Normalization Event</h4>
                        <p className="text-slate-400 text-sm font-medium">Manual flush cleared standing debris. Pressure stabilized locally.</p>
                        <span className="text-slate-500 text-xs font-bold uppercase tracking-widest block mt-3">1 Week Ago • Block A</span>
                     </div>
                   </div>
                </div>
             </div>

         </div>
      </div>

    </div>
  );
};
