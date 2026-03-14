import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { MapPin, Star, ChevronRight, Filter, SlidersHorizontal, Trophy, Zap, Activity, Target, Wind, Dumbbell } from "lucide-react";
import { FieldSummaryDto, SportType } from "../types";
import { motion } from "motion/react";

const sportIcons: Record<SportType, any> = {
  FOOTBALL: Activity,
  TENNIS: Trophy,
  PADEL: Zap,
  BASKETBALL: Target,
  VOLLEYBALL: Wind,
  BADMINTON: Dumbbell
};

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const [fields, setFields] = useState<FieldSummaryDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const sport = searchParams.get("sport");
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const clubId = searchParams.get("clubId");
    const city = searchParams.get("city");
    
    let url = "/api/bookings/search";
    const params = new URLSearchParams();
    if (sport) params.append("sport", sport);
    if (from) params.append("from", from);
    if (to) params.append("to", to);
    if (clubId) params.append("clubId", clubId);
    if (city) params.append("city", city);
    if (params.toString()) url += `?${params.toString()}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setFields(data);
        } else {
          console.error("Failed to fetch fields:", data);
          setFields([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching fields:", err);
        setFields([]);
        setLoading(false);
      });
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">
            Available Courts
            {searchParams.get("city") ? ` in ${searchParams.get("city")}` : " near you"}
          </h1>
          <p className="text-slate-500">{fields.length} courts found matching your search.</p>
        </div>
        
        <div className="flex gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            Sort
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-slate-100 rounded-3xl h-96 animate-pulse"></div>
          ))}
        </div>
      ) : fields.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <h3 className="text-2xl font-bold mb-4">No courts found</h3>
          <p className="text-slate-500 mb-8">Try adjusting your filters or search area.</p>
          <Link to="/" className="btn-primary inline-block">Go back home</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fields.map((field, i) => {
            const Icon = sportIcons[field.type] || Activity;
            return (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/club/${field.clubId || '1'}`} className="group">
                  <div className="bg-white rounded-[40px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all h-full flex flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 flex items-center justify-center">
                      <Icon className="w-24 h-24 text-slate-200" />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold shadow-sm">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        4.5
                      </div>
                    </div>
                    
                    <div className="p-8 flex-grow flex flex-col">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-brand/10 text-brand text-[10px] font-bold rounded uppercase tracking-widest">
                          {field.type}
                        </span>
                      </div>
                      <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-brand transition-colors">
                        {field.name}
                      </h3>
                      <p className="text-slate-500 text-sm mb-6 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {field.clubName}
                      </p>
                      
                      <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                        <div className="text-lg font-black text-slate-900">
                          {field.price}€<span className="text-xs text-slate-400 font-medium">/hour</span>
                        </div>
                        <div className="flex items-center gap-1 text-brand font-bold">
                          Book now
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

