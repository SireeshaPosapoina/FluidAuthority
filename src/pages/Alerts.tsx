import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { AlertCircle, Droplet, CheckCircle, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useFirestore } from '../hooks/useFirestore';
import { orderBy, updateDoc, doc, addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useState } from 'react';

interface AlertModel {
  id: string;
  type: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  message: string;
  time?: string;
  status: string;
  timestamp?: any;
}

export const Alerts = () => {
  const { data: alerts, loading } = useFirestore<AlertModel>('alerts', [orderBy('timestamp', 'desc')]);
  const [updatingAlerts, setUpdatingAlerts] = useState<Record<string, boolean>>({});
  const [ticketStates, setTicketStates] = useState<Record<string, string>>({});

  const handleAcknowledge = async (id: string, currentStatus: string) => {
     if (currentStatus === 'Resolved') return;
     
     setUpdatingAlerts(prev => ({...prev, [id]: true}));
     try {
        await updateDoc(doc(db, 'alerts', id), {
           status: 'Resolved'
        });
     } catch (err) {
        console.error("Failed to acknowledge alert:", err);
     }
     setUpdatingAlerts(prev => ({...prev, [id]: false}));
  };

  const handleCreateTicket = (id: string, type: string, message: string) => {
     setTicketStates(prev => ({...prev, [id]: 'generating'}));
     setTimeout(async () => {
        const ticketNum = Math.floor(Math.random() * 9000) + 1000;
        const hash = `TKT-${ticketNum}`;
        try {
            await addDoc(collection(db, 'tickets'), {
               ticketId: hash,
               alertId: id,
               type: type,
               message: message,
               status: 'Open',
               timestamp: serverTimestamp()
            });
        } catch (e) {
           console.error("Ticket Generation Failure:", e);
        }
        setTicketStates(prev => ({...prev, [id]: hash}));
     }, 1200);
  };
  
  if (loading) return (
     <div className="p-12 flex flex-col justify-center items-center text-primary w-full h-[400px]">
        <Droplet className="animate-pulse mb-4" size={48} />
        <span className="text-xl font-bold mt-1 text-slate-800">Synchronizing Global Threat Logs...</span>
     </div>
  );

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-3xl font-black tracking-tight text-slate-900">System Alerts</h2>
        <p className="text-secondary mt-1 font-medium text-sm">Real-time leak detections and consumption anomalies.</p>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card 
            key={alert.id} 
            className={`transition-all duration-500 border-l-4 ${
              alert.status === 'Resolved' 
                ? 'opacity-60 bg-slate-50 border-l-slate-300 cursor-default' 
                : alert.priority === 'Critical' || alert.priority === 'High' 
                   ? 'border-l-red-500 hover:shadow-lg hover:-translate-y-1' 
                   : alert.priority === 'Medium' || alert.priority === 'Low'
                      ? 'border-l-blue-500 hover:shadow-lg hover:-translate-y-1' 
                      : 'border-l-yellow-400 hover:shadow-lg hover:-translate-y-1'
            }`}
          >
            <CardHeader className="p-4 flex flex-row items-start justify-between space-y-0">
              <div className="flex items-center">
                {alert.status === 'Resolved' ? (
                   <CheckCircle className="h-5 w-5 mr-3 text-slate-400" />
                ) : (
                   <AlertCircle className={`h-5 w-5 mr-3 animate-pulse ${
                     alert.priority === 'Critical' || alert.priority === 'High' ? 'text-red-500' : 'text-blue-500'
                   }`} />
                )}
                <div>
                  <CardTitle className={`text-base font-bold ${alert.status === 'Resolved' ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                     {alert.type} Alert ({alert.priority})
                  </CardTitle>
                </div>
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-slate-100 rounded-full text-slate-600 flex items-center">
                <Clock size={12} className="mr-1" />
                {alert.timestamp?.toDate ? alert.timestamp.toDate().toLocaleTimeString() : alert.time || 'Just now'}
              </span>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <p className={`text-sm mb-4 font-medium ${alert.status === 'Resolved' ? 'text-slate-400' : 'text-slate-700'}`}>
                 {alert.message}
              </p>
              
              <div className="flex items-center space-x-3 pt-2">
                <Button 
                   size="sm" 
                   variant={alert.status === 'Resolved' ? "outline" : "default"}
                   disabled={alert.status === 'Resolved' || updatingAlerts[alert.id]}
                   onClick={() => handleAcknowledge(alert.id, alert.status)}
                   className={`font-bold transition-colors ${
                      alert.status === 'Resolved' 
                         ? 'border-slate-200 text-slate-400' 
                         : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                   }`}
                >
                  {updatingAlerts[alert.id] ? 'Pushing Data...' : alert.status === 'Resolved' ? 'Resolved' : 'Acknowledge Fault'}
                </Button>

                <Button 
                   size="sm" 
                   variant="outline" 
                   disabled={alert.status === 'Resolved' || ticketStates[alert.id] !== undefined}
                   onClick={() => handleCreateTicket(alert.id, alert.type, alert.message)}
                   className={`font-bold transition-all border-slate-200 ${
                      ticketStates[alert.id] && ticketStates[alert.id] !== 'generating'
                         ? 'bg-blue-50 text-blue-700 border-blue-200'
                         : 'text-slate-600 hover:bg-slate-50'
                   }`}
                >
                   {ticketStates[alert.id] === 'generating' 
                      ? 'Opening Case...' 
                      : ticketStates[alert.id] 
                         ? ticketStates[alert.id] 
                         : 'Create Ops Ticket'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {alerts.length === 0 && (
          <div className="p-16 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
            <CheckCircle size={48} className="mx-auto text-emerald-400 mb-4" />
            <h3 className="text-xl font-black text-slate-800">Clear Logs</h3>
            <p className="text-slate-500 font-medium mt-1">The system is operating securely. No persistent faults detected.</p>
          </div>
        )}
      </div>
    </div>
  );
};
