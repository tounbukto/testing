import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Calendar as CalendarIcon, Trophy, Zap, Activity, Target, Wind, Dumbbell } from "lucide-react";
import { SportType } from "../types";
import { motion } from "motion/react";
import { format } from "date-fns";

const sports: { id: SportType; name: string; icon: any }[] = [
  { id: "FOOTBALL", name: "Football", icon: Activity },
  { id: "TENNIS", name: "Tennis", icon: Trophy },
  { id: "PADEL", name: "Padel", icon: Zap },
  { id: "BASKETBALL", name: "Basketball", icon: Target },
  { id: "VOLLEYBALL", name: "Volleyball", icon: Wind },
  { id: "BADMINTON", name: "Badminton", icon: Dumbbell },
];

export function Home() {
  const [selectedSport, setSelectedSport] = useState<SportType | null>(null);
  const [city, setCity] = useState("");
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const navigate = useNavigate();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (selectedSport) params.append("sport", selectedSport);
    if (city) params.append("city", city);
    const from = new Date(date);
    from.setHours(9, 0, 0, 0);
    const to = new Date(date);
    to.setHours(22, 0, 0, 0);
    params.append("from", from.toISOString());
    params.append("to", to.toISOString());
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/sports-hero/1920/1080?blur=10" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/80 to-slate-900"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto"
          >
            Join thousands of players and book the best sports fields in your city. <br /> No membership required.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-xl p-2 rounded-[32px] flex flex-col md:flex-row items-center gap-2 shadow-2xl border border-white/10"
          >
            <div className="flex-1 flex items-center gap-3 px-6 py-4 bg-white rounded-[24px] w-full">
              <MapPin className="w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Where are you playing?" 
                className="bg-transparent border-none outline-none w-full font-medium text-slate-900"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-6 py-4 bg-white rounded-[24px] w-full relative group cursor-pointer">
              <CalendarIcon className="w-5 h-5 text-slate-400" />
              <input 
                type="date" 
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <span className="font-medium text-slate-900">
                {date ? format(new Date(date), "MMM d, yyyy") : "Today"}
              </span>
            </div>
            <button 
              onClick={handleSearch}
              className="bg-brand hover:bg-brand-dark text-white font-bold px-10 py-4 rounded-[24px] transition-all active:scale-95 flex items-center justify-center gap-2 w-full md:w-auto"
            >
              <Search className="w-5 h-5" />
              Search
            </button>
          </motion.div>
        </div>
      </section>

      {/* Sports Categories */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-black tracking-tight mb-2">Popular Sports</h2>
            <p className="text-slate-500">Choose your favorite sport to start booking.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {sports.map((sport) => {
            const Icon = sport.icon;
            const isSelected = selectedSport === sport.id;
            return (
              <motion.button
                key={sport.id}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSport(isSelected ? null : sport.id)}
                className={`flex flex-col items-center gap-4 p-8 rounded-3xl transition-all border-2 ${
                  isSelected 
                    ? "bg-brand border-brand text-white shadow-lg shadow-brand/20" 
                    : "bg-white border-slate-100 hover:border-brand/30 text-slate-600"
                }`}
              >
                <div className={`p-4 rounded-2xl ${isSelected ? "bg-white/20" : "bg-slate-50"}`}>
                  <Icon className={`w-8 h-8 ${isSelected ? "text-white" : "text-brand"}`} />
                </div>
                <span className="font-display font-bold text-lg">{sport.name}</span>
              </motion.button>
            );
          })}
        </div>
      </section>


      {/* Features Section */}
      <section className="bg-slate-900 py-24 px-6 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-brand font-bold tracking-widest uppercase text-sm mb-4 block">How it works</span>
            <h2 className="text-5xl font-black tracking-tight mb-8">Booking a court has <br /> never been easier.</h2>
            
            <div className="space-y-8">
              {[
                { title: "Find a club", desc: "Search for clubs near you by sport and availability." },
                { title: "Choose a slot", desc: "Select the time that works best for you and your friends." },
                { title: "Book & Play", desc: "Pay securely online and receive your entry code instantly." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center font-display font-black text-xl shrink-0">
                    0{i + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                    <p className="text-slate-400">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-brand/10 rounded-[60px] rotate-6 absolute inset-0"></div>
            <img 
              src="https://picsum.photos/seed/app-preview/800/800" 
              alt="App Preview" 
              className="relative z-10 rounded-[40px] shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
