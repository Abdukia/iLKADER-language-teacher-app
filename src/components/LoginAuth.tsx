import React, { useState } from 'react';
import { User, LogIn, Mail, Lock, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { auth, db, signInWithGoogleAndVerify } from '../lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface LoginAuthProps {
  onLoginSuccess: (email: string) => void;
  currentUser: string | null;
  onLogout: () => void;
}

export default function LoginAuth({ onLoginSuccess, currentUser, onLogout }: LoginAuthProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Ensures profile initialization in Firestore
  const initializeUserProfile = async (uid: string, userEmail: string, userDisplayName: string) => {
    try {
      const userRef = doc(db, 'users', uid);
      const userSnap = await getDoc(userRef);
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          email: userEmail,
          displayName: userDisplayName,
          avatarId: 'lion',
          nativeLanguage: 'Amharic',
          totalXP: 100,
          joinDate: new Date().toLocaleDateString(),
          updatedAt: new Date().toISOString()
        });
      }
    } catch (err) {
      console.error('Error auto-creating User Profile document in Firestore:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all details! (እባክዎን ሁሉንም ያሟሉ)');
      return;
    }
    if (isSignUp && !name) {
      setError('Please fill in your name! (እባክዎን ስምዎን ያስገቡ)');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      if (isSignUp) {
        // Create actual Firebase User Credential
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCred.user;
        
        await updateProfile(user, { displayName: name });
        await initializeUserProfile(user.uid, email, name);
        
        setSuccess('ስኬታማ ምዝገባ! Account created successfully!');
        onLoginSuccess(email);
      } else {
        // Authenticate existing Firebase user
        const userCred = await signInWithEmailAndPassword(auth, email, password);
        const user = userCred.user;
        
        await initializeUserProfile(user.uid, email, user.displayName || email.split('@')[0] || 'Learner');
        
        setSuccess('ስኬታማ መግቢያ! Welcoming you back!');
        onLoginSuccess(email);
      }

      setTimeout(() => {
        setIsOpen(false);
        setSuccess('');
        setEmail('');
        setPassword('');
        setName('');
      }, 1500);

    } catch (err: any) {
      console.error('Auth Error details:', err);
      let localizedError = err?.message || 'Authentication failed. Please verify credentials.';
      if (err?.code === 'auth/email-already-in-use') {
        localizedError = 'This email is already in use (ይህ ኢሜይል ቀድሞ ጥቅም ላይ ውሏል)';
      } else if (err?.code === 'auth/wrong-password') {
        localizedError = 'Incorrect password (የተሳሳተ የይለፍ ቃል)';
      } else if (err?.code === 'auth/user-not-found') {
        localizedError = 'No user found with this email (በዚህ ኢሜይል የተመዘገበ ተጠቃሚ የለም)';
      } else if (err?.code === 'auth/weak-password') {
        localizedError = 'Password is too weak. Should be at least 6 characters.';
      }
      setError(localizedError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const user = await signInWithGoogleAndVerify();
      if (user && user.email) {
        const uEmail = user.email;
        const uName = user.displayName || uEmail.split('@')[0] || 'Google Learner';
        
        await initializeUserProfile(user.uid, uEmail, uName);
        
        setSuccess('Google Login Successful! (በጎግል ገብተዋል)');
        onLoginSuccess(uEmail);
        
        setTimeout(() => {
          setIsOpen(false);
          setSuccess('');
        }, 1500);
      }
    } catch (err: any) {
      console.error('Google Sign In Error:', err);
      setError(err?.message || 'Google Auth flow was cancelled or blocked.');
    } finally {
      setIsLoading(false);
    }
  };

  if (currentUser) {
    return (
      <div className="flex items-center gap-3 bg-[#F0F7F4] border border-[#008855]/20 p-2.5 px-4 rounded-2xl">
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-[#008855] text-white flex items-center justify-center font-bold text-xs">
            {currentUser[0].toUpperCase()}
          </div>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
        </div>
        <div className="text-left hidden sm:block">
          <p className="text-[10px] text-gray-400 font-mono leading-none">ACTIVE USER</p>
          <p className="text-xs font-bold text-gray-800 max-w-[120px] truncate" title={currentUser}>
            {currentUser}
          </p>
        </div>
        <button
          onClick={onLogout}
          className="text-[10px] text-red-500 hover:text-red-700 font-bold font-ethiopic border border-red-200 hover:bg-red-50 py-1 px-2 rounded-lg transition"
        >
          ውጣ (Exit)
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-[#008855] hover:bg-[#00774a] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition active:scale-95 cursor-pointer animate-pulse"
      >
        <LogIn className="h-3.5 w-3.5" />
        <span className="font-display">ስልክ/ለመግባት (Login with Firebase)</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden border border-[#E6E4DF] shadow-2xl animate-fade-in">
            {/* Modal Traditional-tinted Header */}
            <div className="p-6 bg-linear-to-r from-emerald-950 via-teal-900 to-neutral-900 text-white relative">
              <div className="absolute top-0 right-0 w-2 h-full flex flex-col">
                <div className="bg-ethio-green h-1/3 w-full"></div>
                <div className="bg-ethio-gold h-1/3 w-full"></div>
                <div className="bg-ethio-red h-1/3 w-full"></div>
              </div>
              <h3 className="text-lg font-bold font-display text-white">
                {isSignUp ? 'የጀማሪ መለያ ክፈት (Sign Up)' : 'መግቢያ በር (Log In to iLKADER)'}
              </h3>
              <p className="text-xs text-white/70 font-ethiopic mt-1">
                የዕለት ተዕለት ውጤትዎን እና እድገትዎን ለመመዝገብ ይግቡ።
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-semibold leading-relaxed">
                  ⚠️ {error}
                </div>
              )}

              {success && (
                <div className="p-3 bg-green-50 text-emerald-800 border border-green-200 rounded-xl text-xs font-bold leading-relaxed flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 animate-bounce" />
                  <span>{success}</span>
                </div>
              )}

              {/* Google Fast Sign In */}
              <button
                onClick={handleGoogleLogin}
                type="button"
                className="w-full py-2.5 border border-[#E6E4DF] hover:bg-gray-50 rounded-2xl text-xs font-bold flex items-center justify-center gap-2.5 transition active:scale-98 cursor-pointer text-gray-700"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.61c-.29 1.5-.1.15-2.07 2.8l3.12 2.42c1.83-1.69 2.88-4.18 2.88-7.07z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-3.12-2.42c-.9.6-2.01.98-3.34.98-3.11 0-5.74-2.1-6.68-4.92L3.6 17.15c1.97 3.92 6.01 6.64 10.66 6.64z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.32 14.73A7.16 7.16 0 014.91 12c0-.96.16-1.9.41-2.73L2.09 6.78C1.12 8.73.56 10.91.56 13.25c0 2.34.56 4.52 1.53 6.47l3.23-2.49z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.96 1.19 15.24 0 12 0 7.34 0 3.3 2.72 1.33 6.64l3.72 2.89c.94-2.82 3.57-4.78 6.68-4.78z"
                  />
                </svg>
                <span>በGoogle ይግቡ (Sign In with Google)</span>
              </button>

              <div className="relative my-3 flex items-center justify-center">
                <span className="absolute inset-x-0 h-px bg-[#E6E4DF]"></span>
                <span className="relative bg-white px-3 text-[10px] text-gray-400 font-mono tracking-widest uppercase">
                  OR EMAIL
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {isSignUp && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-gray-400 font-semibold block uppercase">your name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-450" />
                      <input
                        type="text"
                        placeholder="Aster Kebede"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-gray-50 text-sm rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-[#008855]"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-gray-400 font-semibold block uppercase">your email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-450" />
                    <input
                      type="email"
                      placeholder="name@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-gray-50 text-sm rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-[#008855]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-gray-400 font-semibold block uppercase">password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-450" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-gray-50 text-sm rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-[#008855]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-[#008855] hover:bg-[#00774a] text-white rounded-2xl font-bold text-xs uppercase flex items-center justify-center gap-1.5 transition active:scale-[0.98] shadow-xs cursor-pointer"
                >
                  {isLoading ? (
                    <span>ስራ ላይ ነው... (Processing)</span>
                  ) : (
                    <>
                      <span>{isSignUp ? 'ይመዝገቡ (Complete Register)' : 'ግባ (Authenticate)'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50/80 border-t border-[#E6E4DF] text-center text-xs">
              {isSignUp ? (
                <p className="text-gray-600">
                  አስቀድመው መለያ አለዎት?{' '}
                  <button onClick={() => setIsSignUp(false)} className="text-[#008855] font-bold underline">
                    ግባ (Login Here)
                  </button>
                </p>
              ) : (
                <p className="text-gray-600">
                  አዲስ ተጠቃሚ ነዎት?{' '}
                  <button onClick={() => setIsSignUp(true)} className="text-[#008855] font-bold underline">
                    መለያ ክፈት (Create Free Account)
                  </button>
                </p>
              )}
              <button onClick={() => setIsOpen(false)} className="mt-3 text-[10px] text-gray-400 hover:text-gray-600 font-mono block mx-auto py-1">
                CLOSE WINDOW
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
