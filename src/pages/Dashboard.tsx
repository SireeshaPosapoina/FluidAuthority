import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Droplet, AlertTriangle, Layers, Building2, TrendingDown, Activity, DollarSign, ShieldAlert, Cpu, Clock, CheckCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useFirestore } from '../hooks/useFirestore';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';

const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];

interface DashboardBlockData {
  id: string;
  name: string;
  totalUsage: number;
  efficiencyScore: number;
}

interface DashboardAlertData {
  id: string;
  type: string;
  status: string;
  message: string;
  priority: string;
  timestamp: any;
}

export const Dashboard = () => {
  const { data: alerts } = useFirestore<DashboardAlertData>('alerts');
  const { data: blocks } = useFirestore<DashboardBlockData>('blocks');
  const { userData } = useAuth();
  const isAdmin = userData?.role === 'admin';
  const [isProcessing, setIsProcessing] = useState(false);

  const triggerOverride = async (type: string, message: string) => {
     setIsProcessing(true);
     try {
       await addDoc(collection(db, 'alerts'), {
          message: message,
          priority: type === 'Sweep' ? 'High' : 'Low',
          status: 'Active',
          timestamp: serverTimestamp(),
          type: type
       });
     } catch(e) {
       console.error(e);
     }
     setTimeout(() => setIsProcessing(false), 800);
  };

  // Math
  const totalUsage = blocks.reduce((acc, block) => acc + (block.totalUsage || 0), 0);
  const averageEfficiency = blocks.length > 0 
    ? blocks.reduce((acc, block) => acc + (block.efficiencyScore || 0), 0) / blocks.length 
    : 100;

  const activeAlerts = alerts.filter(a => a.status === 'Active' || a.status === 'Investigating');
  
  // Smoothly increment historic data based on current simulation aggregate
  const baseLine = totalUsage > 0 ? totalUsage : 50000;
  const demoChartData = [
    { name: 'Mon', usage: (baseLine * 0.12).toFixed(0) },
    { name: 'Tue', usage: (baseLine * 0.19).toFixed(0) },
    { name: 'Wed', usage: (baseLine * 0.25).toFixed(0) },
    { name: 'Thu', usage: (baseLine * 0.38).toFixed(0) },
    { name: 'Fri', usage: (baseLine * 0.45).toFixed(0) },
    { name: 'Sat', usage: (baseLine * 0.60).toFixed(0) },
    { name: 'Live', usage: baseLine.toFixed(0) }, 
  ];

  const pieChartData = blocks.length > 0 ? blocks.map(b => ({
    name: b.name.split(' (')[0],
    value: b.totalUsage || 0
  })) : [
    { name: 'Block A', value: 12000 },
    { name: 'Block B', value: 18000 },
    { name: 'Block C', value: 8000 },
  ];

  return (
    <div className="space-y-6">
      {/* Sleek Header row with embedded Admin Overrides */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Dashboard Overview</h2>
          <p className="text-slate-500 mt-1 font-medium text-sm">Real-time usage telemetry and anomaly metrics.</p>
        </div>
        
        {isAdmin && (
          <div className="mt-4 md:mt-0 flex items-center space-x-2">
            <Button 
              size="sm" 
              onClick={() => triggerOverride('System', 'Manual IoT array resynchronization complete.')}
              disabled={isProcessing}
              className="bg-blue-600 hover:bg-blue-700 text-xs shadow-md"
            >
              <Cpu size={14} className="mr-2" /> Force Resync
            </Button>
            <Button 
              size="sm" 
              onClick={() => triggerOverride('Sweep', 'Master Anomaly Sweep activated across 3 Blocks.')}
              disabled={isProcessing}
              className="bg-slate-900 hover:bg-slate-800 text-xs shadow-md"
            >
              <AlertTriangle size={14} className="mr-2 text-red-500" /> Master Sweep
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => triggerOverride('Purge', 'Deep pressure purge sequence overridden.')}
              disabled={isProcessing}
              className="border-red-200 hover:bg-red-50 text-red-600 text-xs font-semibold"
            >
              <ShieldAlert size={14} className="mr-2" /> Purge Cycle
            </Button>
          </div>
        )}
      </div>

      {/* Top Value Cards */}
      <div className={`grid gap-4 md:grid-cols-2 ${isAdmin ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase">Usage Today</CardTitle>
            <Building2 className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-slate-800">{totalUsage.toLocaleString()} L</div>
            <p className="text-xs text-blue-600 font-medium mt-1">+14.2% from yesterday</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase">Network Efficiency</CardTitle>
            <TrendingDown className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black ${averageEfficiency < 80 ? 'text-red-500' : 'text-emerald-500'}`}>
              {averageEfficiency.toFixed(1)}%
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">Live aggregate threshold</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
             <CardTitle className="text-xs font-bold text-slate-500 uppercase">System Status</CardTitle>
             <Activity className="h-4 w-4 text-blue-500" />
           </CardHeader>
           <CardContent>
             <div className="text-2xl font-black text-blue-600 flex items-center">
                <span className="h-2 w-2 mr-2 rounded-full bg-blue-500 animate-pulse"></span> DB LINK
             </div>
             <p className="text-xs text-slate-500 font-medium mt-1">{blocks.length} active nodes pumping</p>
           </CardContent>
         </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase">Active Anomalies</CardTitle>
            <AlertTriangle className={activeAlerts.length > 0 ? "h-4 w-4 text-red-500 animate-pulse" : "h-4 w-4 text-slate-300"} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black ${activeAlerts.length > 0 ? 'text-red-600' : 'text-slate-400'}`}>
              {activeAlerts.length === 0 ? "0 Flags" : `${activeAlerts.length} Critical`}
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">
              {activeAlerts.length === 0 ? 'Operating optimally' : 'Requires immediate attention'}
            </p>
          </CardContent>
        </Card>

        {isAdmin && (
          <Card className="bg-gradient-to-br from-red-50 to-white shadow-sm border-red-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-bold text-red-700 uppercase">Est. Financial Loss</CardTitle>
              <DollarSign className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-black text-red-600">₹{(totalUsage * 0.45).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</div>
              <p className="text-xs text-red-500/80 font-medium mt-1">Projected cumulative waste cost</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Main Charts Architecture */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        
        {/* Dynamic Smooth Area Chart */}
        <Card className="lg:col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-800">Weekly Usage Curve</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={demoChartData}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${(value/1000).toFixed(0)}kL`} />
                  <Tooltip wrapperClassName="rounded-xl shadow-xl border-none text-sm font-bold" />
                  <Area type="monotone" dataKey="usage" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        {/* Live Radical Alerts Center */}
        <Card className="lg:col-span-3 shadow-sm flex flex-col">
          <CardHeader className="pb-3 border-b">
             <CardTitle className="text-lg font-bold text-slate-800 flex items-center justify-between">
                <span>Recent Live Anomalies</span>
                <span className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded-full animate-pulse tracking-wide font-black">ACTIVE GRID</span>
             </CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-auto max-h-[300px] bg-slate-50/50">
             {activeAlerts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8">
                   <Droplet size={32} className="mb-2 opacity-50 block" />
                   <p className="text-sm font-medium">No live anomalies detected in the pipeline.</p>
                </div>
             ) : (
                <ul className="divide-y divide-slate-100">
                   {activeAlerts.slice(0, 5).map((alert) => (
                      <li key={alert.id} className="p-4 hover:bg-white transition-colors flex items-start">
                         <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 mr-3 mt-1 ${alert.type === 'System' || alert.type === 'Purge' ? 'bg-blue-100 text-blue-500' : 'bg-red-100 text-red-500'}`}>
                            {alert.type === 'System' || alert.type === 'Purge' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
                         </div>
                         <div className="flex-1">
                            <p className="text-sm font-bold text-slate-800">{alert.message}</p>
                            <div className="flex items-center mt-1 text-xs font-semibold text-slate-500">
                               <Clock size={12} className="mr-1" /> Just now
                               <span className="mx-2">•</span>
                               <span className={alert.type === 'System' || alert.type === 'Purge' ? "text-blue-500" : "text-red-500"}>{alert.type}</span>
                            </div>
                         </div>
                      </li>
                   ))}
                </ul>
             )}
          </CardContent>
        </Card>
      </div>

      {/* Distribution Bottom Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
         <Card className="lg:col-span-1 shadow-sm border-slate-200">
           <CardHeader className="pb-2">
             <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wide">Usage Distribution Matrix</CardTitle>
           </CardHeader>
           <CardContent className="flex justify-center items-center h-[280px]">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={pieChartData}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={90}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {pieChartData.map((_entry, index) => (
                     <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip formatter={(value: number) => `${value.toLocaleString()} L`} wrapperClassName="rounded-xl shadow-lg border-none text-xs font-bold" />
               </PieChart>
             </ResponsiveContainer>
           </CardContent>
         </Card>
      </div>
    </div>
  );
};
