import { useState } from 'react';
import { Mail, Lock, Droplet, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail, setPersistence, browserLocalPersistence, browserSessionPersistence } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  
  // Custom Error and Notice States
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    
    try {
      // Set persistence based on the Remember Me checkbox
      const persistenceType = rememberMe ? browserLocalPersistence : browserSessionPersistence;
      await setPersistence(auth, persistenceType);

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // If logging in via Admin portal, strictly verify role
      if (isAdminMode) {
        const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
        if (!userDoc.exists() || userDoc.data()?.role !== 'admin') {
           // Kick them out if they tried using the admin portal without admin privileges
           await auth.signOut();
           throw new Error("Unauthorized: Invalid Admin Credentials.");
        }
      }
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      const message = error.code === 'auth/invalid-credential' 
          ? 'Invalid email or password.' 
          : error.message || "Failed to authenticate.";
      setErrorMsg(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      
      if (isAdminMode) {
        const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
        if (!userDoc.exists() || userDoc.data()?.role !== 'admin') {
           await auth.signOut();
           throw new Error("Unauthorized: Invalid Admin Credentials.");
        }
      }
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || "Google Authentication failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async () => {
     if (!email.trim()) {
        setErrorMsg("Please enter your email above to reset your password.");
        return;
     }

     setIsLoading(true);
     setErrorMsg('');
     try {
        await sendPasswordResetEmail(auth, email);
        setSuccessMsg("Password reset email sent. Please check your inbox.");
     } catch (err: any) {
        console.error(err);
        setErrorMsg(err.message || "Failed to send reset email.");
     } finally {
        setIsLoading(false);
     }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <Card className="w-full max-w-md bg-white">
        <CardHeader className="space-y-3 text-center flex flex-col items-center">
          <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2">
            <Droplet size={24} />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-slate-800">
            {isAdminMode ? 'Admin Console' : 'Smart Hostel'}
          </CardTitle>
          <CardDescription>
            {isAdminMode ? 'Elevated Access Required' : 'Water Management System Login'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Inline Notifications */}
            {errorMsg && (
               <div className="bg-red-50 text-red-600 p-3 rounded-lg flex items-start text-sm border border-red-200">
                  <AlertCircle size={16} className="mr-2 mt-0.5 shrink-0" />
                  <span className="font-medium">{errorMsg}</span>
               </div>
            )}
            
            {successMsg && (
               <div className="bg-emerald-50 text-emerald-600 p-3 rounded-lg flex items-start text-sm border border-emerald-200">
                  <CheckCircle2 size={16} className="mr-2 mt-0.5 shrink-0" />
                  <span className="font-medium">{successMsg}</span>
               </div>
            )}

            <div className="space-y-1">
               <label htmlFor="email" className="sr-only">Email</label>
               <Input 
                  id="email"
                  type="email" 
                  placeholder="Email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={<Mail size={18} />} 
                  required
               />
            </div>
            
            <div className="space-y-1">
               <label htmlFor="password" className="sr-only">Password</label>
               <Input 
                  id="password"
                  type="password" 
                  placeholder="Password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={<Lock size={18} />} 
                  required
               />
            </div>
            
            <div className="flex items-center justify-between text-sm pt-1">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <input 
                   type="checkbox" 
                   checked={rememberMe}
                   onChange={() => setRememberMe(!rememberMe)}
                   className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" 
                />
                <span className="text-slate-600 group-hover:text-slate-800 transition-colors">Remember me</span>
              </label>
              <button 
                 type="button"
                 onClick={handleResetPassword}
                 className="text-primary hover:text-blue-700 hover:underline font-semibold transition-colors"
                 disabled={isLoading}
              >
                 Forgot password?
              </button>
            </div>

            <Button type="submit" className={`w-full font-bold mt-2 ${isAdminMode ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-md' : 'shadow-md'}`} disabled={isLoading}>
              {isLoading ? 'Authenticating...' : (isAdminMode ? 'Authorize' : 'Sign In')}
            </Button>
            
            <Button 
               type="button" 
               variant="outline" 
               className="w-full text-slate-700 font-semibold"
               onClick={() => {
                  setIsAdminMode(!isAdminMode);
                  setErrorMsg('');
               }}
            >
              {isAdminMode ? 'Return to Standard Login' : 'System Admin Login'}
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase font-bold tracking-wider">
                <span className="bg-white px-3 text-slate-400">Or continue with</span>
              </div>
            </div>

            <Button 
               type="button" 
               variant="outline" 
               className="w-full bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200 font-semibold shadow-sm"
               onClick={handleGoogleLogin}
               disabled={isLoading}
            >
              <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
              </svg>
              Sign In with Google
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
