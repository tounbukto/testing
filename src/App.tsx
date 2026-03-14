/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { SearchResults } from "./pages/SearchResults";
import { ClubDetails } from "./pages/ClubDetails";
import { MyBookings } from "./pages/MyBookings";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ResetPassword } from "./pages/ResetPassword";
import { OwnerDashboard } from "./pages/OwnerDashboard";
import { Profile } from "./pages/Profile";
import { Settings } from "./pages/Settings";
import { AuthenticationResponse } from "./types";

export default function App() {
  const [auth, setAuth] = useState<AuthenticationResponse | null>(() => {
    const saved = localStorage.getItem("auth");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (auth) {
      localStorage.setItem("auth", JSON.stringify(auth));
    } else {
      localStorage.removeItem("auth");
    }
  }, [auth]);

  const logout = () => setAuth(null);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar auth={auth} onLogout={logout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/club/:id" element={<ClubDetails auth={auth} />} />
            <Route path="/bookings" element={auth ? <MyBookings auth={auth} /> : <Navigate to="/login" />} />
            <Route path="/login" element={<Login setAuth={setAuth} />} />
            <Route path="/register" element={<Register setAuth={setAuth} />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/dashboard" element={auth?.user?.role === 'OWNER' ? <OwnerDashboard auth={auth} /> : <Navigate to="/" />} />
            <Route path="/profile" element={auth ? <Profile auth={auth} /> : <Navigate to="/login" />} />
            <Route path="/settings" element={auth ? <Settings /> : <Navigate to="/login" />} />
          </Routes>
        </main>
        <footer className="bg-slate-900 text-slate-400 py-12 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-display text-xl mb-4">AnyCourt</h3>
              <p className="text-sm">The easiest way to book your favorite sports fields.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Sports</h4>
              <ul className="space-y-2 text-sm">
                <li>Football</li>
                <li>Tennis</li>
                <li>Padel</li>
                <li>Basketball</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Download</h4>
              <div className="flex gap-4">
                <div className="w-24 h-8 bg-slate-800 rounded"></div>
                <div className="w-24 h-8 bg-slate-800 rounded"></div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
            © 2026 AnyCourt. All rights reserved.
          </div>
        </footer>
      </div>
    </Router>
  );
}


