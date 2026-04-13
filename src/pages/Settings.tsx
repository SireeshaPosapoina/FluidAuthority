import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { User, Bell, Shield, Key, Loader2, Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';

export const Settings = () => {
  const { currentUser, userData } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'notifications' | 'apikeys'>('profile');

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1200);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Account Settings</h2>
        <p className="text-secondary mt-1 font-medium text-sm">Manage your preferences and system parameters.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Navigation Sidebar inside Settings */}
        <div className="space-y-2">
          <Button 
             variant={activeTab === 'profile' ? 'secondary' : 'ghost'} 
             className={`w-full justify-start font-bold ${activeTab === 'profile' ? 'bg-slate-200 dark:bg-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}
             onClick={() => setActiveTab('profile')}
          >
            <User size={18} className="mr-3" /> Profile
          </Button>
          <Button 
             variant={activeTab === 'security' ? 'secondary' : 'ghost'} 
             className={`w-full justify-start font-bold ${activeTab === 'security' ? 'bg-slate-200 dark:bg-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}
             onClick={() => setActiveTab('security')}
          >
            <Shield size={18} className="mr-3" /> Security
          </Button>
          <Button 
             variant={activeTab === 'notifications' ? 'secondary' : 'ghost'} 
             className={`w-full justify-start font-bold ${activeTab === 'notifications' ? 'bg-slate-200 dark:bg-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}
             onClick={() => setActiveTab('notifications')}
          >
            <Bell size={18} className="mr-3" /> Notifications
          </Button>
          {userData?.role === 'admin' && (
             <Button 
                variant={activeTab === 'apikeys' ? 'secondary' : 'ghost'} 
                className={`w-full justify-start font-bold ${activeTab === 'apikeys' ? 'bg-red-100 text-red-700 dark:bg-red-900/30' : 'text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20'}`}
                onClick={() => setActiveTab('apikeys')}
             >
               <Key size={18} className="mr-3" /> API Keys
             </Button>
          )}
        </div>

        {/* Settings Form */}
        <div className="md:col-span-2 space-y-6">
          {activeTab === 'profile' && (
            <>
              <Card className="border-border shadow-sm dark:bg-slate-900 dark:border-slate-800">
                <CardHeader className="border-b border-border dark:border-slate-800 pb-4">
                  <CardTitle className="text-lg font-bold text-slate-800 dark:text-white">Profile Information</CardTitle>
                  <CardDescription>Update your account details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                    <Input value={currentUser?.email || ''} disabled className="bg-slate-50 dark:bg-slate-800" />
                    <p className="text-xs text-slate-500">Your email is tied to the central domain and cannot be changed.</p>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Display Name</label>
                    <Input defaultValue={userData?.name || "Operations Manager"} className="dark:bg-slate-800" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Role Clearance</label>
                    <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-sm font-mono font-bold text-slate-600 dark:text-slate-400 uppercase">
                       {userData?.role || 'Viewer'}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border shadow-sm dark:bg-slate-900 dark:border-slate-800">
                <CardHeader className="border-b border-border dark:border-slate-800 pb-4">
                  <CardTitle className="text-lg font-bold text-slate-800 dark:text-white">Theme Preferences</CardTitle>
                  <CardDescription>Customize the application appearance.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                       <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">System Theme Sync</h4>
                       <p className="text-xs text-slate-500 mt-1">Automatically match your operating system theme.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === 'security' && (
             <Card className="border-border shadow-sm dark:bg-slate-900 dark:border-slate-800">
                <CardHeader className="border-b border-border dark:border-slate-800 pb-4">
                  <CardTitle className="text-lg font-bold text-slate-800 dark:text-white">Security Settings</CardTitle>
                  <CardDescription>Manage your password and security questions.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Current Password</label>
                    <Input type="password" placeholder="••••••••" className="dark:bg-slate-800" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">New Password</label>
                    <Input type="password" placeholder="••••••••" className="dark:bg-slate-800" />
                  </div>
                  <Button variant="outline" className="mt-2">Update Password</Button>
                </CardContent>
             </Card>
          )}

          {activeTab === 'notifications' && (
             <Card className="border-border shadow-sm dark:bg-slate-900 dark:border-slate-800">
                <CardHeader className="border-b border-border dark:border-slate-800 pb-4">
                  <CardTitle className="text-lg font-bold text-slate-800 dark:text-white">Notification Preferences</CardTitle>
                  <CardDescription>Control how you receive alerts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                       <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">Email Alerts</h4>
                       <p className="text-xs text-slate-500 mt-1">Receive priority warnings directly to your inbox.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                       <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">SMS Notifications</h4>
                       <p className="text-xs text-slate-500 mt-1">Critical alerts sent via text messages.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </CardContent>
             </Card>
          )}

          {activeTab === 'apikeys' && (
             <Card className="border-red-500/20 shadow-sm dark:bg-slate-900/50">
                <CardHeader className="border-b border-red-500/10 pb-4">
                  <CardTitle className="text-lg font-bold text-slate-800 dark:text-white">API Keys Configuration</CardTitle>
                  <CardDescription>System integration keys for hardware sync.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">IoT Microcontroller Secret</label>
                    <div className="flex space-x-2">
                       <Input value="sk_test_51Nx8XbK..." disabled className="font-mono text-sm dark:bg-slate-800 text-slate-500" />
                       <Button variant="outline" className="shrink-0 bg-slate-50 text-slate-600">Copy</Button>
                    </div>
                    <p className="text-[10px] text-red-500 mt-1 font-bold">WARNING: DO NOT SHARE THIS KEY</p>
                  </div>
                </CardContent>
             </Card>
          )}

          <div className="flex justify-end pt-4">
             <Button 
                onClick={handleSave} 
                disabled={isSaving || saved}
                className={`px-8 font-bold shadow-md transition-colors ${saved ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'}`}
             >
                {isSaving ? <><Loader2 size={16} className="mr-2 animate-spin" /> Saving...</> : 
                 saved ? <><Check size={16} className="mr-2" /> Saved</> : 'Save Changes'}
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
