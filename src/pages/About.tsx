import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Network, Database, ShieldCheck, Activity, Users, FileText } from 'lucide-react';

const MermaidRender = ({ chart }: { chart: string }) => {
   try {
      const encodedCode = btoa(unescape(encodeURIComponent(JSON.stringify({ code: chart, mermaid: { theme: 'default' } }))));
      return <img src={`https://mermaid.ink/svg/${encodedCode}`} alt="Architecture Diagram" className="w-full max-w-2xl mx-auto rounded-xl" />;
   } catch (e) {
      return <div className="text-red-500 font-mono text-sm">Failed to render engine diagram.</div>;
   }
};

export const About = () => {
  return (
    <div className="space-y-10 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h2 className="text-4xl font-black tracking-tight text-slate-900">Platform Architecture</h2>
        <p className="text-slate-500 mt-2 font-medium text-lg">Comprehensive Technical Blueprint for The Fluid Authority SaaS Platform.</p>
      </div>

      {/* 1. High-Level Architecture */}
      <section className="space-y-4">
        <div className="flex items-center space-x-3 text-slate-800">
          <Network size={28} className="text-blue-600" />
          <h3 className="text-2xl font-black">1. High-Level Architecture</h3>
        </div>
        <p className="text-slate-600 font-medium leading-relaxed">
          The platform utilizes a modern Serverless Architecture. The frontend relies heavily on React abstractions to interface directly with Firebase backend-as-a-service (BaaS) protocols.
        </p>

        <div className="mt-6 flex justify-center bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-inner">
           <MermaidRender chart={`graph TD
    Client[Web Client] -->|HTTPS / WSS| CDN[Vercel App Network]
    
    subgraph Frontend [React Single Page Application]
        UI[Tailwind CSS Hooks]
        Route[React Router Navigation]
        Admin[Admin Override Console]
    end
    CDN --> Frontend
    
    subgraph Backend [Firebase Cloud Infrastructure]
        Auth[Firebase Authentication]
        DB[(Firestore NoSQL)]
    end
    Frontend <--> Backend
    
    subgraph IoT_Edge [Physical Telemetry]
        Sensors[Water Flow Sensors]
    end
    IoT_Edge -->|Push Streams| DB
    Admin -->|Valve Flags| IoT_Edge`} />
        </div>
      </section>

      {/* 2. Platform Block Diagram */}
      <section className="space-y-4 pt-6">
        <div className="flex items-center space-x-3 text-slate-800">
          <Database size={28} className="text-emerald-600" />
          <h3 className="text-2xl font-black">2. Logical Block Structure</h3>
        </div>
        <p className="text-slate-600 font-medium leading-relaxed">
          The application logically isolates operational boundaries to ensure secure analytical review.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
           <div className="bg-white border-2 border-slate-200 rounded-xl p-6 text-center shadow-sm">
             <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <Activity size={24} />
             </div>
             <h4 className="font-bold text-slate-900 text-lg mb-2">Core Dashboard</h4>
             <p className="text-sm text-slate-500 font-medium tracking-wide">Live Global Stats & Recharts Aggregations</p>
           </div>
           
           <div className="bg-white border-2 border-slate-200 rounded-xl p-6 text-center shadow-sm">
             <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <Network size={24} />
             </div>
             <h4 className="font-bold text-slate-900 text-lg mb-2">Monitoring Nodes</h4>
             <p className="text-sm text-slate-500 font-medium tracking-wide">Block → Floor → Room Isolated Telemetry</p>
           </div>
           
           <div className="bg-white border-2 border-slate-200 rounded-xl p-6 text-center shadow-sm">
             <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <FileText size={24} />
             </div>
             <h4 className="font-bold text-slate-900 text-lg mb-2">Analytics Engine</h4>
             <p className="text-sm text-slate-500 font-medium tracking-wide">PDF Native Generations & Ticket Tracking</p>
           </div>
        </div>

        <div className="mt-6 bg-slate-950 rounded-xl p-6 border border-slate-800 shadow-xl flex items-center justify-between">
           <div>
             <h4 className="font-black text-red-500 text-lg flex items-center mb-1">
               <ShieldCheck size={20} className="mr-2" /> Admin Override Console
             </h4>
             <p className="text-slate-400 text-sm font-mono tracking-wide">Requires <code>role: 'admin'</code> Firestore Permission</p>
           </div>
           <div className="bg-red-500/20 text-red-400 font-black text-xs px-3 py-1 rounded-full border border-red-500/30 uppercase tracking-widest">
             Isolated
           </div>
        </div>
      </section>

      {/* 3. Work Process Flow */}
      <section className="space-y-4 pt-6">
        <div className="flex items-center space-x-3 text-slate-800">
          <Activity size={28} className="text-purple-600" />
          <h3 className="text-2xl font-black">3. Process Flow (Data Lifecycle)</h3>
        </div>
        
        <div className="mt-6 flex justify-center bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-inner">
           <MermaidRender chart={`sequenceDiagram
    participant HW as IoT Water Sensors
    participant DB as Firestore Cloud
    participant Engine as Admin Synthesizer
    participant UI as React Client UI

    HW->>DB: 1. Push Usage Metrics (Litres/Hr)
    Engine->>DB: 1a. Mass Simulated Payload (Test Mode)
    
    note over DB,UI: WebSockets maintain live data sync
    
    DB-->>UI: 2. Broadcast Document Update Events
    UI->>UI: 3. Visualizations Re-compile
    UI->>UI: 4. UI logic filters High Thresholds (>700L)
    
    alt Overconsumption Local Event
        UI->>DB: 5. Generate CRITICAL System Log
    end`} />
        </div>
      </section>

      {/* 4. Component Deep-Dive */}
      <section className="space-y-4 pt-6">
        <div className="flex items-center space-x-3 text-slate-800">
          <Users size={28} className="text-orange-600" />
          <h3 className="text-2xl font-black">4. Structural Responsibilities</h3>
        </div>
        
        <div className="space-y-4">
           {/* Box 1 */}
           <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h4 className="font-bold text-slate-800 flex items-center text-lg mb-2">
                 <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span> Core Network <code>(firebase.ts)</code>
              </h4>
              <p className="text-sm font-medium text-slate-600">
                 The central nervous system. Connects the frontend to Google Cloud infrastructure via securely injected Environment Variables (<code>import.meta.env</code>).
              </p>
           </div>
           
           {/* Box 2 */}
           <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h4 className="font-bold text-slate-800 flex items-center text-lg mb-2">
                 <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span> Data Routing <code>(Floors.tsx → Rooms.tsx)</code>
              </h4>
              <p className="text-sm font-medium text-slate-600">
                 Forms a Parent-Child data bridge. Clicking "View Rooms" triggers React Router's <code>useNavigate()</code> to push incomingBlock and incomingFloor context directly down the tree to auto-filter target room metrics reliably.
              </p>
           </div>
           
           {/* Box 3 */}
           <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h4 className="font-bold text-slate-800 flex items-center text-lg mb-2">
                 <span className="w-2 h-2 rounded-full bg-purple-500 mr-2"></span> Maintenance Ticketing <code>(Alerts.tsx)</code>
              </h4>
              <p className="text-sm font-medium text-slate-600">
                 When a hardware alert is flagged, an operator can push "Create Ticket". The internal engine generates an encrypted tracking hash (<code>TKT-8291</code>) and spins up an isolated Database entry mapped directly back to the physical leak location.
              </p>
           </div>
        </div>
      </section>

      {/* 5. The Simple Story */}
      <section className="space-y-6 pt-10 border-t border-slate-200 mt-8">
        <div>
           <h3 className="text-3xl font-black text-slate-900 tracking-tight">5. The Simple Story: How It All Works</h3>
           <p className="text-slate-600 font-medium leading-relaxed mt-2 text-lg">
             Imagine running a massive hostel with hundreds of rooms. Water is constantly being used, and tiny leaks go unnoticed until the monthly bill arrives or a pipe bursts. <strong>The Fluid Authority</strong> is a smart management system designed to stop that from happening. Here is exactly what happens behind the scenes, explained simply:
           </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 font-black text-xl mb-4">1</div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">The Sensors Listen</h4>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                 In every block, floor, and room, physical hardware sensors are attached to the water pipes. They constantly measure exactly how many liters of water are flowing through. Every few seconds, they quietly send this small piece of information up to our cloud database.
              </p>
           </div>
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center text-purple-600 font-black text-xl mb-4">2</div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">The Brains Calculate</h4>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                 The Firebase Cloud is the "brain." It collects thousands of these water messages every hour. It does the math to figure out what is normal usage (like morning showers) and what is abnormal (like a toilet continuously running at 3:00 AM).
              </p>
           </div>
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center text-emerald-600 font-black text-xl mb-4">3</div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">The Dashboard Lights Up</h4>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                 You, the manager, open this website. Through invisible data streams (WebSockets), the website grabs the cloud's math and turns it into beautiful, colorful graphs. You can instantly see exactly how much water Block A used versus Block B, down to the exact floor.
              </p>
           </div>
           
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center text-red-600 font-black text-xl mb-4">4</div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Catastrophe Prevented</h4>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                 Suddenly, Room 102 spikes a massive water read. The system instantly flashes a red "Abnormal Use" alert on your screen. You click "Create Ticket," dispatching a plumber directly to Room 102. If it's a massive burst, the System Admin can even click a button to shut off an entire building's master valve remotely.
              </p>
           </div>
           
        </div>
      </section>

      {/* 6. Production Constraints */}
      <section className="space-y-4 pt-10 border-t border-slate-200 mt-12 pb-12">
        <h3 className="text-xl font-black text-slate-900">6. Security & Build Optimizations</h3>
        <ul className="list-disc ml-6 text-slate-600 font-medium space-y-2 text-sm">
           <li><strong>Zero-Trust Configuration:</strong> No hardcoded API keys. Application utilizes Vercel injected bindings.</li>
           <li><strong>Rigid Typings:</strong> Native Typescript <code>Interface</code> casting replaces legacy Javascript dynamic evaluations preventing memory heap dumps.</li>
           <li><strong>Intelligently Synchronous Arrays:</strong> Map reductions loop smoothly mapping to dynamically resizing Viewport orientations automatically through strict Tailwind tracking.</li>
        </ul>
      </section>
      
    </div>
  );
};
