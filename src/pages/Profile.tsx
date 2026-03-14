import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { User, Mail, Lock, Camera, MapPin, Bell, Shield, Phone, Globe, Calendar, Star, Clock } from "lucide-react";
import { AuthenticationResponse, Review } from "../types";
import { format } from "date-fns";

export function Profile({ auth }: { auth: AuthenticationResponse | null }) {
  const [formData, setFormData] = useState({
    firstName: auth?.user?.firstName || "",
    lastName: "Manssoum",
    email: auth?.user?.email || "",
    phoneNumber: "+33 6 12 34 56 78",
    address: "123 Rue de la Paix, 75002 Paris, France",
    bio: "Sports enthusiast and frequent padel player. Always looking for a good match!",
    profilePicture: "https://picsum.photos/seed/user123/200/200",
    language: "English",
    timezone: "Europe/Paris (GMT+1)",
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: false
  });

  const [reviews, setReviews] = useState<Review[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (auth?.token) {
      // Fetch reviews received by this user
      // In this app, users can be reviewed by owners
      if (auth.user?.id) {
        fetch(`/api/reviews/USER/${auth.user.id}`)
          .then(res => res.json())
          .then(data => {
            if (Array.isArray(data)) {
              setReviews(data);
            } else {
              console.error("Failed to fetch reviews:", data);
              setReviews([]);
            }
          })
          .catch(err => {
            console.error("Error fetching reviews:", err);
            setReviews([]);
          });
      }
    }
  }, [auth]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      alert("Profile updated successfully! (Demo mode)");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">My Profile</h1>
            <p className="text-slate-500 font-medium">Manage your personal information and preferences.</p>
          </div>
          <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Member Since</p>
              <p className="text-sm font-bold text-slate-900">January 2024</p>
            </div>
            <div className="w-px h-8 bg-slate-100"></div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
              <p className="text-sm font-bold text-emerald-500 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Verified
              </p>
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Profile Picture Section */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <div className="relative group">
                <div className="w-32 h-32 rounded-[40px] overflow-hidden border-4 border-slate-50 shadow-inner">
                  <img 
                    src={formData.profilePicture} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <button 
                  type="button"
                  className="absolute -bottom-2 -right-2 w-10 h-10 bg-brand text-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <Camera className="w-5 h-5" />
                </button>
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold text-slate-900 mb-1">Profile Picture</h3>
                <p className="text-sm text-slate-500 mb-4 font-medium">JPG, GIF or PNG. Max size of 2MB.</p>
                <div className="flex gap-3 justify-center sm:justify-start">
                  <button type="button" className="btn-secondary !py-2 !px-4 !text-xs">Upload New</button>
                  <button type="button" className="text-xs font-bold text-rose-500 hover:text-rose-600 px-4">Remove</button>
                </div>
              </div>
            </div>
          </section>

          {/* Personal Information */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <User className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Personal Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">First Name</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Last Name</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="email" 
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="tel" 
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Bio</label>
                <textarea 
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all min-h-[100px]"
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                />
              </div>
            </div>
          </section>

          {/* Address */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Address</h2>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Full Address</label>
              <input 
                type="text" 
                className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>
          </section>

          {/* Social Links */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Social Links</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Instagram</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                  placeholder="@username"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Twitter / X</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                  placeholder="@username"
                />
              </div>
            </div>
          </section>

          {/* Preferences */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Preferences</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Language</label>
                <select 
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all appearance-none"
                  value={formData.language}
                  onChange={(e) => setFormData({...formData, language: e.target.value})}
                >
                  <option>English</option>
                  <option>French</option>
                  <option>Spanish</option>
                  <option>German</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Timezone</label>
                <select 
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all appearance-none"
                  value={formData.timezone}
                  onChange={(e) => setFormData({...formData, timezone: e.target.value})}
                >
                  <option>Europe/Paris (GMT+1)</option>
                  <option>Europe/London (GMT+0)</option>
                  <option>America/New_York (GMT-5)</option>
                </select>
              </div>
            </div>
          </section>

          {/* Communication Preferences */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <Bell className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Communication</h2>
            </div>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">Email Notifications</span>
                  <span className="text-xs text-slate-500 font-medium">Receive updates about your bookings via email.</span>
                </div>
                <input 
                  type="checkbox" 
                  className="w-6 h-6 rounded-lg text-brand focus:ring-brand border-slate-200"
                  checked={formData.emailNotifications}
                  onChange={(e) => setFormData({...formData, emailNotifications: e.target.checked})}
                />
              </label>
              <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">SMS Notifications</span>
                  <span className="text-xs text-slate-500 font-medium">Get instant text alerts for match reminders.</span>
                </div>
                <input 
                  type="checkbox" 
                  className="w-6 h-6 rounded-lg text-brand focus:ring-brand border-slate-200"
                  checked={formData.smsNotifications}
                  onChange={(e) => setFormData({...formData, smsNotifications: e.target.checked})}
                />
              </label>
              <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">Marketing Emails</span>
                  <span className="text-xs text-slate-500 font-medium">Receive news about promotions and new clubs.</span>
                </div>
                <input 
                  type="checkbox" 
                  className="w-6 h-6 rounded-lg text-brand focus:ring-brand border-slate-200"
                  checked={formData.marketingEmails}
                  onChange={(e) => setFormData({...formData, marketingEmails: e.target.checked})}
                />
              </label>
            </div>
          </section>

          {/* Password Section */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Security</h2>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Current Password</label>
                <input 
                  type="password" 
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                  placeholder="••••••••"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">New Password</label>
                  <input 
                    type="password" 
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Confirm New Password</label>
                  <input 
                    type="password" 
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Reviews Received */}
          <section className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                <Star className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">Reviews Received</h2>
            </div>
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <p className="text-slate-500 font-medium text-center py-8">No reviews received yet.</p>
              ) : (
                reviews.map((review) => (
                  <div key={review.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}`} 
                          />
                        ))}
                      </div>
                      <span className="text-xs text-slate-400 font-medium">
                        {format(new Date(review.created_at), "MMM d, yyyy")}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm font-medium italic">"{review.comment}"</p>
                  </div>
                ))
              )}
            </div>
          </section>

          <div className="flex justify-end gap-4 pt-4">
            <button type="button" className="btn-secondary">Discard Changes</button>
            <button 
              type="submit" 
              disabled={isSaving}
              className="btn-primary min-w-[200px]"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
