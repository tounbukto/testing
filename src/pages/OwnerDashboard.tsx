import React, { useState, useEffect } from "react";
import { Plus, LayoutDashboard, MapPin, Star, Users, Calendar, Activity, Trophy, Zap, Target, Wind, Dumbbell, Clock } from "lucide-react";
import { AuthenticationResponse, ClubSummaryDto, FieldDetailDto, SportType, SurfaceType, Review } from "../types";
import { format, isAfter, isToday } from "date-fns";
import { motion } from "motion/react";

const sportIcons: Record<SportType, any> = {
  FOOTBALL: Activity,
  TENNIS: Trophy,
  PADEL: Zap,
  BASKETBALL: Target,
  VOLLEYBALL: Wind,
  BADMINTON: Dumbbell
};

interface OwnerBooking {
  reservationId: string;
  price: number;
  status: string;
  fieldName: string;
  fieldId: string;
  startTime: string;
  endTime: string;
  firstName: string;
  lastName: string;
  email: string;
}

export function OwnerDashboard({ auth }: { auth: AuthenticationResponse }) {
  const [clubs, setClubs] = useState<ClubSummaryDto[]>([]);
  const [selectedClub, setSelectedClub] = useState<ClubSummaryDto | null>(null);
  const [fields, setFields] = useState<FieldDetailDto[]>([]);
  const [bookings, setBookings] = useState<OwnerBooking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [showAddField, setShowAddField] = useState(false);
  const [showAddClub, setShowAddClub] = useState(false);
  const [newFieldName, setNewFieldName] = useState("");
  const [newFieldSport, setNewFieldSport] = useState<SportType>("FOOTBALL");
  const [newFieldSurface, setNewFieldSurface] = useState<SurfaceType>("SYNTHETIC_GRASS");
  const [newFieldPrice, setNewFieldPrice] = useState(30);

  const [newClubName, setNewClubName] = useState("");
  const [newClubCity, setNewClubCity] = useState("");
  const [newClubAddress, setNewClubAddress] = useState("");
  const [newClubDescription, setNewClubDescription] = useState("");

  useEffect(() => {
    fetch("/api/clubs/me", {
      headers: { "Authorization": `Bearer ${auth.token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setClubs(data);
          if (data.length > 0) setSelectedClub(data[0]);
        } else {
          console.error("Failed to fetch clubs:", data);
          setClubs([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching clubs:", err);
        setClubs([]);
        setLoading(false);
      });
  }, [auth]);

  useEffect(() => {
    if (selectedClub) {
      fetch(`/api/clubs/${selectedClub.id}/fields`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setFields(data);
          } else {
            console.error("Failed to fetch fields:", data);
            setFields([]);
          }
        })
        .catch(err => {
          console.error("Error fetching fields:", err);
          setFields([]);
        });

      fetch(`/api/clubs/${selectedClub.id}/bookings`, {
        headers: { "Authorization": `Bearer ${auth.token}` }
      })
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setBookings(data);
          } else {
            console.error("Failed to fetch bookings:", data);
            setBookings([]);
          }
        })
        .catch(err => {
          console.error("Error fetching bookings:", err);
          setBookings([]);
        });

      fetch(`/api/reviews/CLUB/${selectedClub.id}`)
        .then((res) => res.json())
        .then((data) => {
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
  }, [selectedClub, auth.token]);

  const handleAddClub = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/clubs", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth.token}`
        },
        body: JSON.stringify({
          name: newClubName,
          city: newClubCity,
          address: newClubAddress,
          description: newClubDescription
        }),
      });
      if (res.ok) {
        const newClub = await res.json();
        setClubs([...clubs, newClub]);
        setSelectedClub(newClub);
        setShowAddClub(false);
        setNewClubName("");
        setNewClubCity("");
        setNewClubAddress("");
        setNewClubDescription("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddField = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClub) return;

    try {
      const res = await fetch(`/api/clubs/${selectedClub.id}/fields`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth.token}`
        },
        body: JSON.stringify({
          name: newFieldName,
          sportType: newFieldSport,
          surfaceType: newFieldSurface,
          pricePerHour: newFieldPrice
        }),
      });
      if (res.ok) {
        const newField = await res.json();
        setFields([...fields, newField]);
        setShowAddField(false);
        setNewFieldName("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-24 text-center">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Owner Dashboard</h1>
          <p className="text-slate-500 font-medium">Manage your clubs and court availability.</p>
        </div>
        
        <div className="flex gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            View Bookings
          </button>
          <button 
            onClick={() => setShowAddClub(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Club
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar - Club List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Your Clubs</h2>
          {clubs.map((club) => (
            <button
              key={club.id}
              onClick={() => setSelectedClub(club)}
              className={`w-full text-left p-6 rounded-3xl border-2 transition-all ${
                selectedClub?.id === club.id 
                  ? "bg-slate-900 border-slate-900 text-white shadow-xl" 
                  : "bg-white border-slate-100 hover:border-brand/30 text-slate-600"
              }`}
            >
              <h3 className="font-black tracking-tight mb-1">{club.name}</h3>
              <p className={`text-xs flex items-center gap-1 ${selectedClub?.id === club.id ? "text-white/60" : "text-slate-400"}`}>
                <MapPin className="w-3 h-3" />
                {club.city}
              </p>
            </button>
          ))}
        </div>

        {/* Main Content - Field Management */}
        <div className="lg:col-span-3 space-y-12">
          {selectedClub ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center text-brand mb-4">
                    <Activity className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Courts</p>
                  <p className="text-3xl font-black">{fields.length}</p>
                </div>
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Bookings Today</p>
                  <p className="text-3xl font-black">
                    {bookings.filter(b => isToday(new Date(b.startTime)) && b.status === "CONFIRMED").length}
                  </p>
                </div>
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-4">
                    <Star className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Avg. Rating</p>
                  <p className="text-3xl font-black">
                    {reviews.length > 0 
                      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) 
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black tracking-tight">Courts & Availability</h2>
                <button 
                  onClick={() => setShowAddField(true)}
                  className="btn-primary !px-4 !py-2 !text-sm flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Court
                </button>
              </div>

              <div className="space-y-6">
                {fields.map((field) => {
                  const Icon = sportIcons[field.sportType] || Activity;
                  const fieldBookings = bookings.filter(b => b.fieldId === field.id && b.status === "CONFIRMED");
                  const upcomingBookings = fieldBookings.filter(b => isAfter(new Date(b.startTime), new Date()));

                  return (
                    <div key={field.id} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm transition-all">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                            <Icon className="w-8 h-8" />
                          </div>
                          <div>
                            <h4 className="text-xl font-black tracking-tight mb-1">{field.name}</h4>
                            <div className="flex gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-slate-100 rounded text-slate-500">
                                {field.surfaceType}
                              </span>
                              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-brand/10 rounded text-brand">
                                {field.pricePerHour}€/h
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-2 rounded-xl ${
                            upcomingBookings.length > 0 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                          }`}>
                            {upcomingBookings.length > 0 ? `${upcomingBookings.length} Upcoming Bookings` : 'Free'}
                          </span>
                        </div>
                      </div>

                      {upcomingBookings.length > 0 && (
                        <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
                          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Upcoming Slots</h5>
                          {upcomingBookings.map(booking => (
                            <div key={booking.reservationId} className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand shadow-sm">
                                  <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                  <p className="font-bold text-slate-900 text-sm">
                                    {format(new Date(booking.startTime), "MMM d, yyyy")}
                                  </p>
                                  <p className="text-xs text-slate-500 font-medium">
                                    {format(new Date(booking.startTime), "HH:mm")} - {format(new Date(booking.endTime), "HH:mm")}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-slate-900 text-sm">{booking.firstName} {booking.lastName}</p>
                                <p className="text-xs text-slate-500">{booking.email}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="text-center py-24 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
              <h3 className="text-2xl font-black mb-4">No club selected</h3>
              <p className="text-slate-500">Select a club from the sidebar to manage its courts.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Field Modal */}
      {showAddField && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowAddField(false)}></div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-white w-full max-w-lg rounded-[40px] p-12 shadow-2xl"
          >
            <h2 className="text-3xl font-black tracking-tight mb-8">Add New Court</h2>
            <form onSubmit={handleAddField} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Court Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                  placeholder="Court #1"
                  value={newFieldName}
                  onChange={(e) => setNewFieldName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Sport</label>
                  <select 
                    className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all appearance-none"
                    value={newFieldSport}
                    onChange={(e) => setNewFieldSport(e.target.value as SportType)}
                  >
                    <option value="FOOTBALL">Football</option>
                    <option value="TENNIS">Tennis</option>
                    <option value="PADEL">Padel</option>
                    <option value="BASKETBALL">Basketball</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Surface</label>
                  <select 
                    className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all appearance-none"
                    value={newFieldSurface}
                    onChange={(e) => setNewFieldSurface(e.target.value as SurfaceType)}
                  >
                    <option value="SYNTHETIC_GRASS">Synthetic Grass</option>
                    <option value="NATURAL_GRASS">Natural Grass</option>
                    <option value="CLAY">Clay</option>
                    <option value="HARD_COURT">Hard Court</option>
                    <option value="INDOOR">Indoor</option>
                    <option value="SAND">Sand</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Price per Hour (€)</label>
                <input 
                  type="number" 
                  required
                  className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                  value={newFieldPrice}
                  onChange={(e) => setNewFieldPrice(Number(e.target.value))}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowAddField(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 btn-primary">
                  Add Court
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Add Club Modal */}
      {showAddClub && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowAddClub(false)}></div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-white w-full max-w-lg rounded-[40px] p-12 shadow-2xl"
          >
            <h2 className="text-3xl font-black tracking-tight mb-8">Register New Club</h2>
            <form onSubmit={handleAddClub} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Club Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                  placeholder="Elite Sports Center"
                  value={newClubName}
                  onChange={(e) => setNewClubName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">City</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                    placeholder="Madrid"
                    value={newClubCity}
                    onChange={(e) => setNewClubCity(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Address</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all"
                    placeholder="Calle Principal 123"
                    value={newClubAddress}
                    onChange={(e) => setNewClubAddress(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Description</label>
                <textarea 
                  required
                  className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all min-h-[100px]"
                  placeholder="Tell us about your club..."
                  value={newClubDescription}
                  onChange={(e) => setNewClubDescription(e.target.value)}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowAddClub(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 btn-primary">
                  Create Club
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
