import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, User, Calendar, LogOut, LayoutDashboard, Settings, ChevronDown } from "lucide-react";
import { AuthenticationResponse } from "../types";
import { motion, AnimatePresence } from "motion/react";

export function Navbar({ auth, onLogout }: { auth: AuthenticationResponse | null, onLogout: () => void }) {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    onLogout();
    setShowLogoutConfirm(false);
    setIsDropdownOpen(false);
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md px-6 py-4 border-b border-slate-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className="font-display text-2xl font-bold tracking-tight">AnyCourt</span>
        </Link>
        
        <div className="hidden md:flex items-center bg-slate-800 rounded-xl px-6 py-2 gap-8 text-white shadow-lg">
          <Link to="/" className="text-sm font-semibold hover:text-brand transition-colors">Find a Club</Link>
          <div className="w-px h-4 bg-white/20"></div>
          <Link to="/bookings" className="text-sm font-semibold hover:text-brand transition-colors flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            My Bookings
          </Link>
          {auth?.user?.role === 'OWNER' && (
            <>
              <div className="w-px h-4 bg-white/20"></div>
              <Link to="/dashboard" className="text-sm font-semibold hover:text-brand transition-colors flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          {auth ? (
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-3 p-1 pr-3 rounded-full bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold text-sm">
                  {auth.user?.firstName?.charAt(0)}
                </div>
                <div className="hidden sm:flex flex-col items-start">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-0.5">Welcome back,</span>
                  <span className="text-xs font-bold text-slate-700 leading-none">{auth.user?.firstName}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsDropdownOpen(false)}
                    ></div>
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-slate-50 mb-1">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-0.5">Signed in as</p>
                        <p className="text-sm font-bold text-slate-900 truncate">{auth.user?.email}</p>
                      </div>

                      <Link 
                        to="/profile" 
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-brand transition-colors"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        My Profile
                      </Link>
                      
                      <Link 
                        to="/settings" 
                        className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-brand transition-colors"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <Settings className="w-4 h-4" />
                        Settings
                      </Link>

                      <div className="h-px bg-slate-50 my-1"></div>

                      <button 
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setShowLogoutConfirm(true);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm font-bold text-rose-500 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-brand px-4 py-2">Login</Link>
              <Link to="/register" className="btn-primary !px-4 !py-2 !text-sm">Register</Link>
            </div>
          )}
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
              onClick={() => setShowLogoutConfirm(false)}
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-sm rounded-[32px] p-8 shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mx-auto mb-6">
                <LogOut className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-black tracking-tight mb-2">Confirm Logout</h2>
              <p className="text-slate-500 font-medium mb-8">Are you sure you want to sign out of your account?</p>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleLogout}
                  className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg shadow-rose-200"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
}


