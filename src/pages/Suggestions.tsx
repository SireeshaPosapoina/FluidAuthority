import { Link } from 'react-router-dom';
import { Lightbulb, Wrench, Settings2, ArrowRight } from 'lucide-react';

export const Suggestions = () => {
  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-slate-200">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900">Plumbing Redesign Pipeline</h2>
          <p className="text-slate-500 mt-2 font-medium text-lg">AI-driven actionable recommendations have been categorized into primary features.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Link to="/hardware-upgrade" className="group p-8 rounded-[2rem] bg-indigo-50 border-2 border-indigo-100 hover:border-indigo-400 hover:shadow-xl transition-all duration-300">
            <div className="bg-white/60 p-4 inline-block rounded-2xl mb-6 shadow-sm"><Wrench size={32} className="text-indigo-600" /></div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">Hardware Taps Upgrade</h3>
            <p className="text-slate-600 font-medium mb-8">View the optimized, AI-generated low-flow hardware pipeline.</p>
            <span className="inline-flex items-center text-indigo-600 font-bold group-hover:translate-x-2 transition-transform">
                Launch Feature <ArrowRight className="ml-2 h-5 w-5" />
            </span>
        </Link>
        <Link to="/pressure-valves" className="group p-8 rounded-[2rem] bg-slate-50 border-2 border-slate-200 hover:border-slate-800 hover:shadow-xl transition-all duration-300">
            <div className="bg-white/80 p-4 inline-block rounded-2xl mb-6 shadow-sm"><Settings2 size={32} className="text-slate-800" /></div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">Pressure Valve Optimization</h3>
            <p className="text-slate-600 font-medium mb-8">Review critical PRV installation protocols and delta matrices.</p>
            <span className="inline-flex items-center text-slate-800 font-bold group-hover:translate-x-2 transition-transform">
                Launch Feature <ArrowRight className="ml-2 h-5 w-5" />
            </span>
        </Link>
      </div>
    </div>
  );
};

