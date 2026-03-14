import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import { AuthenticationResponse } from "../types";

export function Login({ setAuth }: { setAuth: (auth: AuthenticationResponse) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setAuth(data);
        navigate("/");
      } else {
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email) {
      setError("Please enter your email address first.");
      return;
    }
    
    try {
      const res = await fetch("/api/auth/reset-password-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      if (res.ok) {
        setResetEmailSent(true);
        setCountdown(30);
      } else {
        const data = await res.json();
        setError(data.error || "Failed to send reset email");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
  };

  if (isForgotPassword) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="max-w-md w-full glass-card p-12 rounded-[40px] shadow-2xl border-2 border-white/50">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-black tracking-tight mb-4">Reset Password</h1>
            <p className="text-slate-500 font-medium">Enter your email to receive a reset link</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold mb-8 text-center">
              {error}
            </div>
          )}

          {resetEmailSent && !error && (
            <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl text-sm font-bold mb-8 text-center">
              If an account exists, a reset email was sent.
            </div>
          )}

          <form onSubmit={handleForgotPassword} className="space-y-6">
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
                  disabled={countdown > 0}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={countdown > 0}
              className="btn-primary w-full py-5 text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {countdown > 0 ? `Did not receive email? (${countdown}s)` : resetEmailSent ? "Did not receive email?" : "Send Reset Link"}
            </button>
          </form>

          <p className="text-center mt-12 text-slate-500 font-medium">
            Remember your password?{" "}
            <button 
              onClick={() => { setIsForgotPassword(false); setError(""); setResetEmailSent(false); }} 
              className="text-brand font-bold hover:underline"
            >
              Login here
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full glass-card p-12 rounded-[40px] shadow-2xl border-2 border-white/50">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black tracking-tight mb-4">Welcome back</h1>
          <p className="text-slate-500 font-medium">Login to manage your bookings</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold mb-8 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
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
            <div className="flex justify-between items-center ml-4 mr-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
              <button 
                type="button"
                onClick={() => { setIsForgotPassword(true); setError(""); }}
                className="text-xs font-bold text-brand hover:underline"
              >
                Forgot password?
              </button>
            </div>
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

          <button type="submit" className="btn-primary w-full py-5 text-lg flex items-center justify-center gap-3">
            <LogIn className="w-5 h-5" />
            Login
          </button>
        </form>

        <p className="text-center mt-12 text-slate-500 font-medium">
          Don't have an account?{" "}
          <Link to="/register" className="text-brand font-bold hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
}
