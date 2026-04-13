import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DownloadCloud, FileText, Calendar, Clock, CheckCircle } from 'lucide-react';
import { useFirestore } from '../hooks/useFirestore';
import { orderBy, updateDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useState } from 'react';
import { X, Printer } from 'lucide-react';

interface TicketData {
  id: string;
  ticketId: string;
  type: string;
  message: string;
  status: string;
  timestamp: any;
}

export const Reports = () => {
  const { data: tickets, loading } = useFirestore<TicketData>('tickets', [orderBy('timestamp', 'desc')]);
  const [closingTickets, setClosingTickets] = useState<Record<string, boolean>>({});
  const [generatingReport, setGeneratingReport] = useState<string | null>(null);
  const [previewReport, setPreviewReport] = useState<string | null>(null);

  const simulateDownload = (title: string) => {
     setGeneratingReport(title);
     // Simulate compilation time before showing preview
     setTimeout(() => {
        setGeneratingReport(null);
        setPreviewReport(title);
     }, 1000);
  };

  const executePDFPrint = () => {
      window.print();
  };

  const handleCloseTicket = async (ticketId: string) => {
     setClosingTickets(prev => ({...prev, [ticketId]: true}));
     try {
         await updateDoc(doc(db, 'tickets', ticketId), {
             status: 'Closed'
         });
     } catch (e) {
         console.error(e);
     }
     setClosingTickets(prev => ({...prev, [ticketId]: false}));
  };

  return (
    <div className="space-y-10 pb-12">
      {/* Structural Headers */}
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-3xl font-black tracking-tight text-slate-900">System Reports & Ops</h2>
        <p className="text-secondary mt-1 font-medium text-sm">Generate standardized PDF reports and track open maintenance tickets.</p>
      </div>

      {/* Legacy Reports Grid */}
      <div className="space-y-4">
         <h3 className="text-lg font-bold text-slate-800">Export Generation</h3>
         <div className="grid gap-6 md:grid-cols-3">
           {[
             { title: 'Monthly Consumption Profile', time: 'Last 30 Days' },
             { title: 'Waste Detection Event Log', time: 'Quarterly' },
             { title: 'Financial & Efficiency Audit', time: 'Annual' }
           ].map((report, i) => (
             <Card key={i} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group border-slate-200">
               <CardHeader>
                 <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                   <FileText size={20} />
                 </div>
                 <CardTitle className="text-base font-bold text-slate-800">{report.title}</CardTitle>
                 <CardDescription className="flex items-center mt-1 font-medium text-xs">
                   <Calendar size={12} className="mr-1" /> {report.time}
                 </CardDescription>
               </CardHeader>
               <CardContent>
                 <Button 
                    className="w-full font-bold shadow-sm" 
                    variant="outline"
                    onClick={() => simulateDownload(report.title)}
                    disabled={generatingReport === report.title}
                 >
                   {generatingReport === report.title ? (
                      <span className="flex items-center"><DownloadCloud size={16} className="mr-2 animate-bounce text-blue-500" /> Generating...</span>
                   ) : (
                      <span className="flex items-center"><DownloadCloud size={16} className="mr-2" /> Generate PDF</span>
                   )}
                 </Button>
               </CardContent>
             </Card>
           ))}
         </div>
      </div>

      {/* Live Ticket Engine */}
      <div className="space-y-4">
         <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Active Maintenance Queue</h3>
            <span className="text-xs font-black bg-blue-100 text-blue-700 px-3 py-1 rounded-full uppercase tracking-widest">
               {tickets.filter(t => t.status === 'Open').length} Open Cases
            </span>
         </div>
         
         <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
           <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
               <thead className="bg-slate-50 text-slate-600 border-b border-border">
                 <tr>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Hash ID</th>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Root Fault Analysis</th>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Issue Date</th>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Status</th>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs text-right">Actions</th>
                 </tr>
               </thead>
               <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-medium">
                        Synchronizing Ticket Queues...
                      </td>
                    </tr>
                  ) : tickets.length > 0 ? (
                    tickets.map((ticket) => (
                      <tr 
                         key={ticket.id} 
                         className={`border-b border-border/50 transition-colors ${
                            ticket.status === 'Closed' ? 'bg-slate-50 opacity-60' : 'hover:bg-slate-50'
                         }`}
                      >
                         <td className="px-6 py-4 font-black tracking-widest text-slate-800">
                            {ticket.ticketId}
                         </td>
                         <td className="px-6 py-4">
                            <p className="font-bold text-slate-800">{ticket.type}</p>
                            <p className="text-xs text-slate-500 font-medium mt-1 truncate max-w-[250px]">{ticket.message}</p>
                         </td>
                         <td className="px-6 py-4 font-semibold text-slate-600 flex items-center">
                            <Clock size={14} className="mr-2 text-slate-400" />
                            {ticket.timestamp?.toDate ? ticket.timestamp.toDate().toLocaleDateString() : 'Just now'}
                         </td>
                         <td className="px-6 py-4">
                            {ticket.status === 'Open' ? (
                               <span className="inline-flex items-center px-2 py-1 bg-red-100/50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-md border border-red-200">
                                 Active Request
                               </span>
                            ) : (
                               <span className="inline-flex items-center px-2 py-1 bg-slate-200/50 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-md border border-slate-300">
                                 Closed
                               </span>
                            )}
                         </td>
                         <td className="px-6 py-4 text-right">
                            <Button
                               size="sm"
                               variant="outline"
                               disabled={ticket.status === 'Closed' || closingTickets[ticket.id]}
                               onClick={() => handleCloseTicket(ticket.id)}
                               className={`font-bold text-xs ${
                                  ticket.status === 'Closed' 
                                     ? 'border-slate-200' 
                                     : 'text-blue-600 hover:bg-blue-50 border-blue-200'
                               }`}
                            >
                               {closingTickets[ticket.id] ? 'Updating...' : ticket.status === 'Closed' ? 'Archived' : 'Mark Resolved'}
                            </Button>
                         </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-16 text-center">
                        <CheckCircle size={40} className="mx-auto text-emerald-400 mb-3" />
                        <h4 className="text-lg font-black text-slate-800">Queue Clear</h4>
                        <p className="text-slate-500 mt-1 font-medium">No maintenance tickets have been generated in the system.</p>
                      </td>
                    </tr>
                  )}
               </tbody>
             </table>
           </div>
         </div>
      </div>
       {/* Native PDF Preview Modal */}
       {previewReport && (
         <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex justify-center items-center p-4 sm:p-8 animate-in fade-in duration-300 print:p-0 print:bg-white print:block">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden print:shadow-none print:max-h-none print:w-full">
               
               {/* Modal Header - Hidden when printing */}
               <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 print:hidden">
                  <h3 className="font-bold text-slate-800 text-lg">Report Preview Mode</h3>
                  <div className="flex items-center space-x-2">
                     <Button onClick={executePDFPrint} className="bg-blue-600 hover:bg-blue-700 font-bold shadow-sm">
                        <Printer size={16} className="mr-2" /> Save to PDF
                     </Button>
                     <Button variant="ghost" onClick={() => setPreviewReport(null)} className="text-slate-500 hover:text-slate-800 hover:bg-slate-200">
                        <X size={20} />
                     </Button>
                  </div>
               </div>

               {/* Standardized PDF Document View */}
               <div className="flex-1 overflow-y-auto bg-slate-100 p-8 print:col-span-full print:p-8 print:bg-white flex justify-center">
                  
                  {/* The actual A4 simulated page */}
                  <div className="bg-white p-12 shadow-md w-full max-w-[800px] border border-slate-200 aspect-[1/1.414] print:shadow-none print:border-none print:p-0">
                     
                     {/* PDF Header */}
                     <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6 mb-8">
                        <div>
                           <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">The Fluid Authority</h1>
                           <p className="text-slate-500 font-bold mt-1 text-sm tracking-widest uppercase">Smart Hostel Analytics Division</p>
                        </div>
                        <div className="text-right">
                           <p className="font-bold text-slate-800 text-xl">{previewReport}</p>
                           <p className="text-slate-500 font-medium text-sm mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                     </div>

                     {/* PDF Body Context */}
                     <div className="space-y-6">
                        <div>
                           <h2 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">Executive Summary</h2>
                           <p className="text-slate-600 text-sm leading-relaxed">
                              This document contains an automated extract generated from the Smart Hostel Water Management system telemetry database. The data enclosed represents the aggregate metrics associated with the <strong className="text-slate-900">{previewReport}</strong> parameters for the previous operational cycle.
                           </p>
                        </div>

                        {/* Recent Ticket Data Table */}
                        <div className="mt-8">
                           <h2 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">Recent Maintenance Telemetry</h2>
                           <table className="w-full text-sm text-left border border-slate-200">
                              <thead className="bg-slate-50 text-slate-700">
                                 <tr>
                                    <th className="px-4 py-3 border-b border-slate-200 font-bold uppercase text-xs">Hash ID</th>
                                    <th className="px-4 py-3 border-b border-slate-200 font-bold uppercase text-xs">Vector</th>
                                    <th className="px-4 py-3 border-b border-slate-200 font-bold uppercase text-xs">Status</th>
                                 </tr>
                              </thead>
                              <tbody>
                                 {tickets.slice(0, 8).map(ticket => (
                                    <tr key={ticket.id} className="border-b border-slate-100">
                                       <td className="px-4 py-2 font-mono text-slate-800">{ticket.ticketId}</td>
                                       <td className="px-4 py-2 truncate max-w-[200px] text-slate-600">{ticket.type}</td>
                                       <td className="px-4 py-2 font-bold text-slate-500 uppercase text-[10px]">{ticket.status}</td>
                                    </tr>
                                 ))}
                              </tbody>
                           </table>
                           {tickets.length === 0 && (
                              <div className="p-4 bg-slate-50 text-center text-sm font-medium text-slate-500 border border-slate-200 border-t-0">
                                 No recent tickets recorded in the active database.
                              </div>
                           )}
                        </div>

                        <div className="pt-16 mt-16 flex justify-between items-end">
                           <div className="text-center w-48">
                              <div className="border-b border-slate-400 mb-2"></div>
                              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">System Administrator</p>
                           </div>
                           <div className="text-right">
                              <p className="text-[10px] text-slate-400 font-mono">GEN-REF: {Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
                           </div>
                        </div>

                     </div>
                  </div>
               </div>
            </div>
         </div>
       )}
    </div>
  );
};
