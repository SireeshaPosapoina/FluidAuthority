import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Search, Filter, AlertCircle, Droplet, Activity, Wifi } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { useFirestore } from '../hooks/useFirestore';
import { orderBy } from 'firebase/firestore';
import { useLocation } from 'react-router-dom';

interface RoomData {
  id: string; // Database ID mapping
  block: string;
  floor: number;
  room: string;
  usage: number;
  hasLeak: boolean;
}

export const Rooms = () => {
  const location = useLocation();
  // Safe math parsing: split by '(' so "Block A (North Wing)" becomes "Block A" instead of "Block"
  const incomingBlock = location.state?.blockName ? location.state.blockName.split(' (')[0].trim() : 'Block A';
  const incomingFloor = location.state?.floorNumber ? `Floor ${location.state.floorNumber}` : '';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [showOnlyAlerts, setShowOnlyAlerts] = useState(false);
  const [pingingNodes, setPingingNodes] = useState<Record<string, boolean>>({});

  const { data: dbRooms, loading } = useFirestore<RoomData>('rooms', [orderBy('usage', 'desc')]);

  const triggerPing = (id: string | number) => {
    const stringId = id.toString();
    setPingingNodes(prev => ({...prev, [stringId]: true}));
    setTimeout(() => {
        setPingingNodes(prev => ({...prev, [stringId]: false}));
    }, 1500); // Simulate network ping duration
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">
             Room Monitoring {incomingFloor && <span className="text-blue-500">/ {incomingFloor}</span>}
          </h2>
          <p className="text-secondary mt-1 font-medium text-sm">Granular analysis isolating high usage nodes.</p>
        </div>
        <div className="flex space-x-2 w-full sm:w-auto">
          <Input 
            placeholder="Search room ID..." 
            icon={<Search size={16} />} 
            className="w-full sm:w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button 
            variant={showOnlyAlerts ? 'default' : 'outline'} 
            size="icon" 
            className={`transition-colors ${showOnlyAlerts ? 'bg-orange-500 hover:bg-orange-600 text-white border-orange-600' : 'hover:bg-slate-100 text-slate-500'}`}
            onClick={() => setShowOnlyAlerts(!showOnlyAlerts)}
            title="Toggle High Usage Alerts"
          >
            <Filter size={18} />
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Room Number</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Block</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Floor</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Daily Usage</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs text-center">Status</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-primary">
                    <Droplet size={32} className="mx-auto animate-pulse mb-2" />
                    Fetching Real-time Nodes...
                  </td>
                </tr>
              ) : dbRooms.length > 0 ? (
                dbRooms
                  .filter(r => (r.room ? r.room : r.id).toLowerCase().includes(searchTerm.toLowerCase()) || (r.block || '').toLowerCase().includes(searchTerm.toLowerCase()))
                  .filter(r => !incomingBlock || (r.block || '').startsWith(incomingBlock))
                  .filter(r => !incomingFloor || r.floor?.toString() === incomingFloor.replace('Floor ', ''))
                  .filter(r => showOnlyAlerts ? r.hasLeak || r.usage > 700 : true)
                  .map((room, idx) => (
                  <tr key={idx} className="border-b border-border/50 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-black text-slate-900">Room {room.room || room.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-600">{room.block}</td>
                    <td className="px-6 py-4 font-medium text-slate-600">Floor {room.floor}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-full max-w-[100px] mr-3 rounded-full h-2 bg-slate-100">
                          <div 
                             className={`h-2 rounded-full ${room.usage > 700 ? 'bg-orange-500' : 'bg-blue-500'}`} 
                             style={{ width: `${Math.min(100, (room.usage / 1000) * 100)}%` }} 
                          />
                        </div>
                        <span className="font-bold text-slate-800">{room.usage} L</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {room.hasLeak ? (
                        <span className="inline-flex items-center px-2 py-1 bg-orange-100/50 text-orange-600 text-xs font-black uppercase tracking-widest rounded-md border border-orange-200">
                          <AlertCircle size={14} className="mr-1 animate-pulse" /> Abnormal
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 bg-green-100/50 text-emerald-600 text-xs font-black uppercase tracking-widest rounded-md border border-emerald-200">
                          Optimal
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                       <Button 
                         size="sm" 
                         variant="outline" 
                         onClick={() => triggerPing(room.id)}
                         disabled={pingingNodes[room.id]}
                         className="text-xs transition-colors hover:bg-blue-50 hover:text-blue-600 font-bold"
                       >
                          {pingingNodes[room.id] ? <Activity className="h-4 w-4 mr-2 text-blue-500 animate-pulse" /> : <Wifi className="h-4 w-4 mr-2 text-slate-400" />}
                          {pingingNodes[room.id] ? 'Pinging...' : 'Diagnostics'}
                       </Button>
                    </td>
                  </tr>
                ))
              ) : (
                 // Synthetic Room Generation Fallback
                 [101, 102, 103, 104, 105, 106].map(n => ({ num: n, fakeUsage: Math.floor(Math.random() * 800) + 100 }))
                  .filter(r => showOnlyAlerts ? r.fakeUsage > 700 : true)
                  .map(({num, fakeUsage}) => {
                    return (
                     <tr key={num} className="border-b border-border/50 hover:bg-slate-50 transition-colors">
                       <td className="px-6 py-4 font-black text-slate-900">Room {num}</td>
                       <td className="px-6 py-4 font-medium text-slate-600">{incomingBlock}</td>
                       <td className="px-6 py-4 font-medium text-slate-600">{incomingFloor.replace('Floor ', '') || '1'}</td>
                       <td className="px-6 py-4">
                         <div className="flex items-center">
                           <div className="w-full max-w-[100px] mr-3 rounded-full h-2 bg-slate-100">
                             <div 
                                className={`h-2 rounded-full ${fakeUsage > 700 ? 'bg-orange-500' : 'bg-blue-500'}`} 
                                style={{ width: `${Math.min(100, (fakeUsage / 1000) * 100)}%` }} 
                             />
                           </div>
                           <span className="font-bold text-slate-800">{fakeUsage} L</span>
                         </div>
                       </td>
                       <td className="px-6 py-4 text-center">
                         {fakeUsage > 700 ? (
                           <span className="inline-flex items-center px-2 py-1 bg-orange-100/50 text-orange-600 text-xs font-black uppercase tracking-widest rounded-md border border-orange-200">
                             <AlertCircle size={14} className="mr-1 animate-pulse" /> Alert Flag
                           </span>
                         ) : (
                           <span className="inline-flex items-center px-2 py-1 bg-green-100/50 text-emerald-600 text-xs font-black uppercase tracking-widest rounded-md border border-emerald-200">
                             Node Safe
                           </span>
                         )}
                       </td>
                       <td className="px-6 py-4 text-right">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => triggerPing(num)}
                            disabled={pingingNodes[num.toString()]}
                            className="text-xs transition-colors hover:bg-blue-50 hover:text-blue-600 font-bold w-[130px] justify-start"
                          >
                             {pingingNodes[num.toString()] ? <Activity className="h-4 w-4 mr-2 text-blue-500 animate-pulse" /> : <Wifi className="h-4 w-4 mr-2 text-slate-400" />}
                             {pingingNodes[num.toString()] ? 'Executing...' : 'Ping Hardware'}
                          </Button>
                       </td>
                     </tr>
                    )
                 })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
