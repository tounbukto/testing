import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, User, UserPlus } from "lucide-react";
import { AuthenticationResponse, UserRole } from "../types";

export function Register({ setAuth }: { setAuth: (auth: AuthenticationResponse) => void }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("PLAYER");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password, role }),
      });
      const data = await res.json();
      if (res.ok) {
        setAuth(data);
        navigate("/");
      } else {
        setError(data.error || "Registration failed");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full glass-card p-12 rounded-[40px] shadow-2xl border-2 border-white/50">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black tracking-tight mb-4">Create Account</h1>
          <p className="text-slate-500 font-medium">Join AnyCourt and start playing</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold mb-8 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">First Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Last Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                placeholder="Doe"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                required
                className="w-full bg-slate-50 border-none rounded-3xl py-4 pl-16 pr-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Password</label>
            <div className="relative">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="password" 
                required
                className="w-full bg-slate-50 border-none rounded-3xl py-4 pl-16 pr-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">I am a...</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setRole("PLAYER")}
                className={`flex-1 py-4 rounded-3xl font-bold transition-all border-2 ${
                  role === "PLAYER" ? "bg-brand border-brand text-white" : "bg-white border-slate-100 text-slate-500"
                }`}
              >
                Player
              </button>
              <button
                type="button"
                onClick={() => setRole("OWNER")}
                className={`flex-1 py-4 rounded-3xl font-bold transition-all border-2 ${
                  role === "OWNER" ? "bg-brand border-brand text-white" : "bg-white border-slate-100 text-slate-500"
                }`}
              >
                Club Owner
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-5 text-lg flex items-center justify-center gap-3">
            <UserPlus className="w-5 h-5" />
            Register
          </button>
        </form>

        <p className="text-center mt-12 text-slate-500 font-medium">
          Already have an account?{" "}
          <Link to="/login" className="text-brand font-bold hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
}
