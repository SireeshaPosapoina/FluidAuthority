import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Building2, ArrowRight, Droplet } from 'lucide-react';
import { Progress } from '../components/ui/Progress';
import { Button } from '../components/ui/Button';
import { useFirestore } from '../hooks/useFirestore';
import { orderBy } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

interface BlockModel {
  id: string;
  name: string;
  totalUsage: number;
  status: string;
  efficiencyScore: number;
}

export const Blocks = () => {
  const { data: blocks, loading } = useFirestore<BlockModel>('blocks', [orderBy('name', 'asc')]);
  const navigate = useNavigate();
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Blocks Monitoring</h2>
        <p className="text-secondary mt-1">Real-time status overview of all hostel building blocks.</p>
      </div>

      {loading ? (
        <div className="p-12 flex justify-center text-primary w-full col-span-2">
            <Droplet className="animate-pulse mr-2" size={32} /> 
            <span className="text-xl font-medium mt-1">Aggregating Global Blocks...</span>
        </div>
      ) : (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {blocks.map((block) => {
          const efficiency = block.efficiencyScore || 85; 
          const currentStatus = block.status || (efficiency < 75 ? 'High Usage' : 'Normal');

          return (
          <Card 
            key={block.id} 
            className="cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 group"
            onClick={() => navigate('/floors', { state: { blockName: block.name } })}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Building2 size={24} />
                </div>
                <div>
                  <CardTitle className="text-lg">{block.name}</CardTitle>
                  <p className="text-sm text-secondary font-medium">Status: <span className={currentStatus === 'High Usage' ? 'text-orange-500' : 'text-green-500'}>{currentStatus}</span></p>
                </div>
              </div>
              <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                View Floors <ArrowRight size={16} className="ml-2" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="mt-4 grid grid-cols-2 gap-4 border-b border-border pb-4">
                <div>
                  <p className="text-sm text-secondary mb-1">Total Water Usage</p>
                  <div className="flex items-end space-x-2">
                    <span className="text-3xl font-bold">{(block.totalUsage || 0).toLocaleString()} L</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-secondary mb-1">Efficiency Score</p>
                  <span className={`text-3xl font-bold ${efficiency < 75 ? 'text-orange-500' : 'text-green-500'}`}>
                    {efficiency}%
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-700">Waste Detection Threshold</span>
                  <span className="text-secondary">{efficiency}% Optimal</span>
                </div>
                <Progress value={efficiency} className="h-2 bg-slate-100" indicatorClassName={efficiency < 75 ? 'bg-orange-500' : 'bg-green-500'} />
              </div>
            </CardContent>
          </Card>
        )})}
      </div>
      )}
    </div>
  );
};
