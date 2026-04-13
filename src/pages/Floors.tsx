import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Layers, Activity, Droplet, ArrowRight } from 'lucide-react';
import { useFirestore } from '../hooks/useFirestore';
import { where } from 'firebase/firestore';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
interface FloorData {
  id: string;
  number: number;
  usage: number;
  status: string;
  block: string;
}

export const Floors = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { data: allBlocks } = useFirestore<{name: string}>('blocks');
  const blocks = allBlocks.length > 0 ? allBlocks.map(b => b.name) : ['Block A (North Wing)', 'Block B (STEM Wing)', 'Block C (Freshman)'];
  
  const incomingBlock = location.state?.blockName || blocks[0];
  const [activeBlock, setActiveBlock] = useState(incomingBlock);

  // Sync internal state if routing payload changes
  useEffect(() => {
     if (location.state?.blockName) {
         setActiveBlock(location.state.blockName);
     }
  }, [location.state]);

  const { data: dbFloors, loading } = useFirestore<FloorData>('floors', [where('block', '==', activeBlock)]);

  // Synthetic Fallback Generator for IoT simulation
  // If the database query returns 0 floors, we actively generate 4 simulated floors.
  const baseUsage = activeBlock.includes('A') ? 12000 : activeBlock.includes('B') ? 4500 : 8000;
  
  const floors = dbFloors.length > 0 ? dbFloors : [
     { id: 'f1', number: 1, usage: baseUsage * 0.4, status: 'Normal' },
     { id: 'f2', number: 2, usage: baseUsage * 0.35, status: 'Normal' },
     { id: 'f3', number: 3, usage: baseUsage * 0.15, status: 'High Usage' },
     { id: 'f4', number: 4, usage: baseUsage * 0.1, status: 'Normal' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Floor Monitoring</h2>
          <p className="text-secondary mt-1 font-medium text-sm">Isolate tracking metrics sequentially by building leveling.</p>
        </div>
        <div className="flex space-x-2 bg-slate-100 p-1 rounded-lg">
          {blocks.map(b => (
            <button
              key={b}
              onClick={() => setActiveBlock(b)}
              className={`px-4 py-2 text-sm font-bold rounded-md transition-all duration-200 ${activeBlock === b ? 'bg-white shadow-md text-blue-600 border border-slate-200' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'}`}
            >
              {b.split(' ')[0] + ' ' + b.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-12 flex justify-center text-primary w-full">
            <Droplet className="animate-pulse mr-2" size={32} /> 
            <span className="text-xl font-medium mt-1">Isolating Sector Layout...</span>
        </div>
      ) : (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {floors.map((floor) => (
          <Card 
            key={floor.id} 
            className={`cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group ${floor.status === 'High Usage' ? 'border-orange-200 bg-orange-50/30 hover:border-orange-400' : 'hover:border-blue-200'}`}
            onClick={() => navigate('/rooms', { state: { blockName: activeBlock, floorNumber: floor.number }})}
          >
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg mr-3 transition-colors duration-300 ${floor.status === 'High Usage' ? 'bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white' : 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'}`}>
                   <Layers className="h-5 w-5" />
                </div>
                <CardTitle className="text-base font-bold text-slate-800">Floor {floor.number}</CardTitle>
              </div>
              <Button size="sm" variant="ghost" className={`hover:bg-white/50 px-2 ${floor.status === 'High Usage' ? 'text-orange-600' : 'text-blue-600'}`}>
                Rooms <ArrowRight size={14} className="ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="mt-2 flex items-center justify-between">
                <p className="text-3xl font-black text-slate-800">{(floor.usage || 0).toLocaleString()} L</p>
                {floor.status === 'High Usage' && (
                   <span className="flex items-center text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-100 px-2 py-1 rounded-md">
                      <Activity className="h-3 w-3 mr-1 animate-pulse" /> Alert
                   </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-2 font-medium">{floor.status === 'High Usage' ? 'Exceeding standard limits by 40%' : 'Operating within safe limits'}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      )}
    </div>
  );
};
