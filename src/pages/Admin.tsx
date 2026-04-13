import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Users, Building2, UserPlus, ShieldAlert, Terminal, Activity, Server, Power, AlertTriangle, Cpu } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, getDocs, updateDoc, doc, setDoc } from 'firebase/firestore';

export const Admin = () => {
  const [valvesActive, setValvesActive] = useState(true);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [targetUid, setTargetUid] = useState('');
  const simIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Cleanup simulator on unmount to prevent memory leaks and infinite read loops
  useEffect(() => {
     return () => {
        if (simIntervalRef.current) clearInterval(simIntervalRef.current);
     };
  }, []);

  const logSystem = (msg: string) => {
    setSimulationLogs(prev => [msg, ...prev].slice(0, 15));
  };

  const startSimulator = async () => {
    if (isSimulating) {
      if (simIntervalRef.current) clearInterval(simIntervalRef.current);
      setIsSimulating(false);
      logSystem("SYSTEM ALERTS: Master telemetry synthesizer offline.");
      return;
    }
    
    setIsSimulating(true);
    logSystem("INITIALIZING MASS DATA INJECTION PROTOCOL...");

    // Initial Backfill
    try {
      const blocksRef = collection(db, 'blocks');
      const blockDocs = await getDocs(blocksRef);
      const blocks = ["Block A (North Wing)", "Block B (STEM Wing)", "Block C (Freshman)"];
      
      // Seed foundation if empty
      for (let i = 0; i < blocks.length; i++) {
         const id = `block_${i+1}`;
         await setDoc(doc(db, 'blocks', id), {
            name: blocks[i],
            totalUsage: Math.floor(Math.random() * 50000) + 12000,
            efficiencyScore: Math.floor(Math.random() * 20) + 70,
            status: "Online"
         });
      }
      logSystem("SUCCESS: Primary Hostel Block foundation seeded.");

      // Set Recurring Live Streamer Interval
      logSystem("ACTIVE: Live hardware data streaming initialized...");
      simIntervalRef.current = setInterval(async () => {
         const randomTotal = Math.floor(Math.random() * 300) + 50;
         const randomEfficiencyShift = (Math.random() * 2 - 1).toFixed(2);
         const targetBlockId = `block_${Math.floor(Math.random() * 3) + 1}`;
         
         const bRef = doc(db, 'blocks', targetBlockId);
         const bSnap = await getDocs(collection(db, 'blocks'));
         let currentUsage = 0;
         let currentEff = 85;
         
         bSnap.forEach(d => {
           if(d.id === targetBlockId) {
              currentUsage = d.data().totalUsage;
              currentEff = d.data().efficiencyScore;
           }
         });

         await updateDoc(bRef, {
            totalUsage: currentUsage + randomTotal,
            efficiencyScore: currentEff + parseFloat(randomEfficiencyShift)
         });
         
         logSystem(`[DATA] Ingested ${randomTotal}L usage spike in ${targetBlockId.toUpperCase()}`);

         // 5% chance of spawning a major anomaly
         if (Math.random() > 0.95) {
            await addDoc(collection(db, 'alerts'), {
               message: "CRITICAL SENSOR DEVIATION DETECTED.",
               priority: "High",
               status: "Active",
               timestamp: serverTimestamp(),
               type: "Leak Protocol"
            });
            logSystem("[ALERT] Generated CRITICAL LEAK anomaly anomaly packet.");
         }
      }, 2500); // Trigger every 2.5 seconds

    } catch (error: Error | unknown) {
      logSystem(`[ERROR] Injection failed: ${(error as Error).message}`);
      setIsSimulating(false);
    }
  };

  const elevateUser = async (e: React.FormEvent) => {
     e.preventDefault();
     if (!targetUid.trim()) return;
     try {
       await updateDoc(doc(db, 'users', targetUid), { role: 'admin' });
       logSystem(`[AUTH] Elevated UID ${targetUid} to System Admin.`);
       setTargetUid('');
     } catch(e: Error | unknown) {
       logSystem(`[ERROR] Failed to elevate role: ${(e as Error).message}`);
     }
  };

  const revokeUser = async (uid: string) => {
     try {
       await updateDoc(doc(db, 'users', uid), { role: 'viewer' });
       logSystem(`[AUTH] Revoked admin access for UID ${uid}.`);
     } catch(e: Error | unknown) {
       logSystem(`[ERROR] Failed to revoke role: ${(e as Error).message}`);
     }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-red-500/20">
        <div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900 flex items-center drop-shadow-sm">
            <Server className="mr-3 text-red-500" size={32} /> 
            OVERRIDE CONSOLE
          </h2>
          <p className="text-red-600/80 font-mono text-sm mt-1 flex items-center">
            <Terminal size={14} className="mr-1" /> root@smart-hostel-system:~# Access Granted
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Network Status</p>
            <p className="text-green-500 font-mono font-bold flex items-center justify-end"><span className="h-2 w-2 bg-green-500 rounded-full animate-pulse mr-2"></span> SECURE</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Global Controls Card */}
        <Card className="border-red-500/30 bg-slate-950 text-white shadow-xl shadow-red-500/5">
          <CardHeader className="border-b border-white/10">
            <CardTitle className="flex items-center text-red-400 font-mono">
              <Power className="mr-2" size={20} /> GLOBAL COMMANDS
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="flex items-center justify-between p-4 bg-black/50 border border-white/5 rounded-lg">
              <div>
                <p className="font-bold text-sm tracking-wide">Main Water Supply</p>
                <p className="text-xs text-slate-400">Master building valves</p>
              </div>
              <button 
                onClick={() => setValvesActive(!valvesActive)}
                className={`px-4 py-2 rounded font-bold font-mono text-sm transition-all ${valvesActive ? 'bg-green-500/20 text-green-500 border border-green-500/50 hover:bg-green-500/30' : 'bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30'}`}
              >
                {valvesActive ? 'ACTIVE' : 'CUTOFF'}
              </button>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
              <div>
                <p className="font-bold text-sm text-orange-400 tracking-wide">IoT Telemetry Synthesizer</p>
                <p className="text-xs text-orange-400/70">Execute mass data injection</p>
              </div>
              <Button 
                onClick={startSimulator}
                size="sm" 
                variant="outline" 
                className={`text-white border-orange-500 ${isSimulating ? 'bg-red-600 hover:bg-red-700' : 'bg-orange-600 hover:bg-orange-700'}`}
              >
                {isSimulating ? 'HALT SYSTEM' : 'EXECUTE'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Database Monitor */}
        <Card className="lg:col-span-2 border-slate-800 bg-slate-900 overflow-hidden">
          <CardHeader className="bg-black/40 border-b border-white/5">
            <CardTitle className="flex items-center text-blue-400 font-mono text-sm">
              <Activity className="mr-2 animate-pulse" size={16} /> LIVE FIRESTORE STREAM
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="font-mono text-xs text-slate-400 bg-black/80 h-full min-h-[250px] p-4 overflow-y-auto space-y-2">
              <p><span className="text-green-400">admin@hostel.edu</span> successfully authenticated.</p>
              <p><span className="text-blue-400">INFO</span> Connection established to <span className="text-purple-400">wss://firestore.googleapis.com/...</span></p>
              {simulationLogs.length === 0 && <p className="text-slate-600">Waiting for realtime anomaly events...</p>}
              {simulationLogs.map((log, i) => (
                <p key={i} className={log.includes('ERROR') ? 'text-red-500 font-bold' : log.includes('ALERT') ? 'text-red-400' : log.includes('DATA') ? 'text-yellow-300' : 'text-slate-300'}>
                  {log}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Role Management */}
        <Card className="lg:col-span-3 border-border shadow-sm">
          <CardHeader className="bg-slate-50 border-b">
            <CardTitle className="flex items-center text-slate-800">
              <Users className="mr-2 text-blue-600" size={20} /> Clearance Authorizations
            </CardTitle>
            <CardDescription>Grant or revoke specific Firebase permissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <form className="flex space-x-2 max-w-md" onSubmit={elevateUser}>
              <Input 
                 placeholder="Input Firebase UID..." 
                 className="flex-1 font-mono text-sm" 
                 value={targetUid}
                 onChange={(e) => setTargetUid(e.target.value)}
              />
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Elevate Rank</Button>
            </form>
            <div className="mt-4 border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Identifier</th>
                    <th className="px-4 py-3">Permission Level</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-medium text-slate-900">naveenpavurala2005@...</td>
                    <td className="px-4 py-3"><span className="px-2 py-1 bg-red-100 text-red-700 rounded-md text-xs font-bold uppercase tracking-wide">Root Admin</span></td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="ghost" disabled className="text-slate-400">Protected</Button>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono">sam@hostel.edu</td>
                    <td className="px-4 py-3"><span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-bold uppercase tracking-wide">Manager</span></td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="outline" className="text-red-500 hover:bg-red-50 hover:text-red-600 border-red-200" onClick={() => revokeUser('sam_uid_123')}>Revoke</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
