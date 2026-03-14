import { useState } from "react";
import { motion } from "motion/react";
import { Shield, CreditCard, Bell, Eye, EyeOff, Smartphone, Laptop, Trash2, Key } from "lucide-react";

export function Settings() {
  const [twoFactor, setTwoFactor] = useState(true);
  const [showCardNumber, setShowCardNumber] = useState(false);

  const activeSessions = [
    { id: 1, device: "iPhone 15 Pro", location: "Paris, France", lastActive: "Active now", icon: <Smartphone className="w-5 h-5" /> },
    { id: 2, device: "MacBook Pro M3", location: "Paris, France", lastActive: "2 hours ago", icon: <Laptop className="w-5 h-5" /> },
    { id: 3, device: "Chrome on Windows", location: "Lyon, France", lastActive: "3 days ago", icon: <Globe className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">Settings</h1>
          <p className="text-slate-500 font-medium">Manage your account security, billing, and system preferences.</p>
        </header>

        <div className="space-y-8">
          {/* Security Settings */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <Shield className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Account Security</h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-6 rounded-3xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-slate-400">
                    <Key className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Two-Factor Authentication</h4>
                    <p className="text-xs text-slate-500 font-medium">Add an extra layer of security to your account.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setTwoFactor(!twoFactor)}
                  className={`w-14 h-8 rounded-full transition-all relative ${twoFactor ? 'bg-brand' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${twoFactor ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Active Sessions</h4>
                {activeSessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500">
                        {session.icon}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{session.device}</p>
                        <p className="text-[10px] text-slate-500 font-medium">{session.location} • {session.lastActive}</p>
                      </div>
                    </div>
                    {session.id !== 1 && (
                      <button className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Billing Settings */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Billing & Payment</h2>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-slate-900 text-white relative overflow-hidden shadow-xl shadow-slate-200">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-12">
                    <div className="w-12 h-8 bg-white/20 rounded-md"></div>
                    <span className="text-xs font-bold tracking-widest opacity-60 uppercase">Primary Card</span>
                  </div>
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-xl font-mono tracking-[0.2em]">
                      {showCardNumber ? "4532 8812 9901 4456" : "•••• •••• •••• 4456"}
                    </span>
                    <button onClick={() => setShowCardNumber(!showCardNumber)} className="opacity-60 hover:opacity-100 transition-opacity">
                      {showCardNumber ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest mb-1">Card Holder</p>
                      <p className="font-bold">MUSTAPHA MANSSOUM</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest mb-1">Expires</p>
                      <p className="font-bold">12/28</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 btn-secondary">Manage Methods</button>
                <button className="flex-1 btn-primary">Add New Card</button>
              </div>
            </div>
          </section>

          {/* Danger Zone */}
          <section className="bg-rose-50 rounded-[32px] p-8 border border-rose-100">
            <h2 className="text-xl font-black text-rose-900 mb-2">Danger Zone</h2>
            <p className="text-sm text-rose-700 font-medium mb-6">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-rose-200">
              Delete Account
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

function Globe(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
