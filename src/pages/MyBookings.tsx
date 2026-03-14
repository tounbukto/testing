import { useState, useEffect } from "react";
import { Calendar, Clock, MapPin, ChevronRight, XCircle, CheckCircle2, Trophy, Zap, Activity, Target, Wind, Dumbbell } from "lucide-react";
import { ReservationResponse, AuthenticationResponse, SportType } from "../types";
import { format, isAfter } from "date-fns";
import { motion } from "motion/react";

const sportIcons: Record<SportType, any> = {
  FOOTBALL: Activity,
  TENNIS: Trophy,
  PADEL: Zap,
  BASKETBALL: Target,
  VOLLEYBALL: Wind,
  BADMINTON: Dumbbell
};

export function MyBookings({ auth }: { auth: AuthenticationResponse }) {
  const [bookings, setBookings] = useState<ReservationResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookings/me", {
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
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching bookings:", err);
        setBookings([]);
        setLoading(false);
      });
  }, [auth]);

  const cancelBooking = async (id: string) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    
    try {
      const res = await fetch(`/api/bookings/${id}/cancel`, {
        method: "PATCH",
        headers: { "Authorization": `Bearer ${auth.token}` }
      });
      if (res.ok) {
        setBookings(bookings.map(b => b.reservationId === id ? { ...b, status: "CANCELLED" } : b));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const upcoming = bookings.filter(b => b.status === "CONFIRMED" && isAfter(new Date(b.startTime!), new Date()));
  const past = bookings.filter(b => b.status === "CANCELLED" || !isAfter(new Date(b.startTime!), new Date()));

  if (loading) return <div className="p-24 text-center">Loading your bookings...</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black tracking-tight mb-12">My Bookings</h1>

      <div className="space-y-16">
        <section>
          <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-8">Upcoming</h2>
          {upcoming.length === 0 ? (
            <div className="bg-slate-50 rounded-[32px] p-12 text-center border-2 border-dashed border-slate-200">
              <p className="text-slate-500 font-medium">No upcoming bookings. Time to play!</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {upcoming.map((booking) => {
                const Icon = sportIcons[booking.sportType!] || Activity;
                return (
                  <motion.div 
                    key={booking.reservationId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8 group hover:shadow-xl transition-all"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-brand/10 rounded-2xl flex items-center justify-center text-brand">
                        <Icon className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black tracking-tight mb-1">{booking.clubName}</h3>
                        <p className="text-slate-500 font-medium flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {booking.fieldName}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-8">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-slate-400" />
                        <span className="font-bold">{format(new Date(booking.startTime!), "EEE, MMM d")}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-slate-400" />
                        <span className="font-bold">{format(new Date(booking.startTime!), "HH:mm")}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        <span className="font-bold text-emerald-500">{booking.price}€</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => cancelBooking(booking.reservationId!)}
                      className="text-slate-400 hover:text-red-500 transition-colors"
                      title="Cancel Booking"
                    >
                      <XCircle className="w-6 h-6" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-8">Past & Cancelled</h2>
          <div className="grid gap-4">
            {past.map((booking) => {
              const Icon = sportIcons[booking.sportType!] || Activity;
              return (
                <div 
                  key={booking.reservationId}
                  className="bg-slate-50 rounded-3xl p-6 border border-slate-100 flex items-center justify-between opacity-60"
                >
                  <div className="flex items-center gap-4">
                    <Icon className="w-5 h-5 text-slate-400" />
                    <div>
                      <h4 className="font-bold text-slate-700">{booking.clubName}</h4>
                      <p className="text-xs text-slate-400">{format(new Date(booking.startTime!), "MMM d, yyyy")}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    booking.status === "CANCELLED" ? "bg-red-100 text-red-600" : "bg-slate-200 text-slate-600"
                  }`}>
                    {booking.status}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
