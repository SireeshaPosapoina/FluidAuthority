import { useState } from 'react';
import { useFirestore } from '../hooks/useFirestore';
import { Droplet, ArrowRight, Cpu, Activity, ShieldCheck, Wrench, ArrowDown } from 'lucide-react';

interface BlockUsageData {
  id: string;
  name: string;
  totalUsage: number;
  efficiencyScore: number;
}

export const HardwareTaps = () => {
  const { data: blocks } = useFirestore<BlockUsageData>('blocks');
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

  const targetBlock = blocks.length > 0 
      ? blocks.reduce((prev, current) => (prev.totalUsage > current.totalUsage) ? prev : current) 
      : { name: 'Block A (North Wing)', totalUsage: 45000, efficiencyScore: 82 };

  const toggleExpand = () => {
      setExpandedFeature(expandedFeature === 'hardware' ? null : 'hardware');
  };

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-500">
        <h2 className="text-4xl font-black tracking-tight text-slate-900 mb-8">Hardware Taps Upgrade</h2>

        <div className="relative group rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 shadow-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-500">
          {/* Subtle Glow effects */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] group-hover:bg-cyan-400/30 transition-all duration-700"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] group-hover:bg-blue-500/30 transition-all duration-700"></div>

          <div className="relative p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row gap-12 items-center">
              {/* Left Content */}
              <div className="lg:w-1/2 space-y-6">
                 <div className="inline-flex items-center space-x-2 bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-full border border-cyan-500/20 backdrop-blur-sm">
                    <Droplet size={18} className="animate-pulse" />
                    <span className="text-sm font-bold tracking-wide uppercase">Hardware Strategy</span>
                 </div>
                 <h3 className="text-4xl lg:text-5xl font-black text-white leading-tight">
                    Low-Flow Taps<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                       Retrofit Program
                    </span>
                 </h3>
                 <p className="text-lg text-slate-300 font-medium leading-relaxed">
                    <span className="text-rose-400 font-bold">{targetBlock.name}</span> is outputting extremely high volumes. Modifying hardware end-points can mitigate output loss without compromising user experience.
                 </p>
                 
                 {/* Interactive Button */}
                 <button 
                   onClick={toggleExpand}
                   className="group/btn relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-slate-800/80 backdrop-blur-md border border-slate-600 rounded-2xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(34,211,238,0.3)] hover:border-cyan-400/50"
                 >
                   <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-cyan-500/20"></span>
                   <span className="relative flex items-center">
                     Hardware Recommendation Matrix
                     <ArrowRight className={`ml-3 transition-transform duration-300 group-hover/btn:translate-x-1 ${expandedFeature === 'hardware' ? 'rotate-90 text-cyan-400' : ''}`} />
                   </span>
                 </button>
              </div>

              {/* Right Metrics Panel */}
              <div className="lg:w-1/2 w-full">
                 <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="space-y-8">
                       <div className="flex flex-col">
                          <span className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2 flex items-center">
                             <Activity size={16} className="mr-2 text-cyan-500" />
                             Estimated Monthly Saving
                          </span>
                          <div className="flex items-end">
                             <span className="text-5xl font-black text-emerald-400 flex items-center">
                               <ArrowDown size={36} className="mr-2 text-emerald-400/80 animate-bounce" />
                               {Math.round(targetBlock.totalUsage * 0.25).toLocaleString()}
                             </span>
                             <span className="text-xl text-slate-400 font-bold ml-2 mb-1">Liters</span>
                          </div>
                       </div>
                       
                       <div className="h-px w-full bg-gradient-to-r from-slate-700 via-slate-600 to-transparent"></div>

                       <div className="flex flex-col">
                          <span className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Deployment Capex Estimate</span>
                          <span className="text-3xl font-black text-white bg-clip-text">₹ 14,500</span>
                       </div>
                    </div>
                 </div>
              </div>
          </div>

          {/* Expandable Content for Hardware */}
          <div className={`overflow-hidden transition-all duration-700 ease-in-out ${expandedFeature === 'hardware' ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
             <div className="px-8 md:px-12 lg:px-16 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-slate-700/50">
                   <div className="bg-slate-800/50 hover:bg-slate-800 transition-colors rounded-2xl p-6 border border-slate-700">
                       <Cpu className="text-cyan-400 mb-4 h-8 w-8" />
                       <h4 className="text-white font-bold mb-2">Recommended Model</h4>
                       <p className="text-slate-400 text-sm leading-relaxed">Model A1 Neoperl Aerators (x140 units) with 1.5 GPM restriction.</p>
                   </div>
                   <div className="bg-slate-800/50 hover:bg-slate-800 transition-colors rounded-2xl p-6 border border-slate-700">
                       <Wrench className="text-amber-400 mb-4 h-8 w-8" />
                       <h4 className="text-white font-bold mb-2">Installation Effort</h4>
                       <p className="text-slate-400 text-sm leading-relaxed">Estimated 41 man-hours across 3 days. Minimal operational disruption.</p>
                   </div>
                   <div className="bg-slate-800/50 hover:bg-slate-800 transition-colors rounded-2xl p-6 border border-slate-700">
                       <ShieldCheck className="text-emerald-400 mb-4 h-8 w-8" />
                       <h4 className="text-white font-bold mb-2">ROI Projection</h4>
                       <p className="text-slate-400 text-sm leading-relaxed">Return on investment expected within 4.2 months based on current utility tariffs.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
    </div>
  );
};
