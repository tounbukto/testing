import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Star, ChevronLeft, Calendar, Clock, CreditCard, CheckCircle2, Trophy, Zap, Activity, Target, Wind, Dumbbell } from "lucide-react";
import { ClubSummaryDto, FieldDetailDto, SportType, AuthenticationResponse, Review } from "../types";
import { format, addDays, startOfToday, isSameDay } from "date-fns";
import { motion, AnimatePresence } from "motion/react";

const sportIcons: Record<SportType, any> = {
  FOOTBALL: Activity,
  TENNIS: Trophy,
  PADEL: Zap,
  BASKETBALL: Target,
  VOLLEYBALL: Wind,
  BADMINTON: Dumbbell
};

export function ClubDetails({ auth }: { auth: AuthenticationResponse | null }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [club, setClub] = useState<ClubSummaryDto | null>(null);
  const [fields, setFields] = useState<FieldDetailDto[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedDate, setSelectedDate] = useState(startOfToday());
  const [selectedSport, setSelectedSport] = useState<SportType | null>(null);
  const [selectedField, setSelectedField] = useState<FieldDetailDto | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    fetch(`/api/clubs/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setClub(data);
      });

    fetch(`/api/clubs/${id}/fields`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setFields(data);
          if (data.length > 0) {
            setSelectedSport(data[0].sportType);
          }
        } else {
          console.error("Failed to fetch fields:", data);
          setFields([]);
        }
      })
      .catch(err => {
        console.error("Error fetching fields:", err);
        setFields([]);
      });

    fetch(`/api/reviews/CLUB/${id}`)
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
  }, [id]);

  const handleBooking = async () => {
    if (!selectedField || !auth) {
      if (!auth) navigate("/login");
      return;
    }
    setIsBooking(true);
    try {
      const startTime = new Date(selectedDate);
      startTime.setHours(10, 0, 0, 0); // Simplified
      const endTime = new Date(selectedDate);
      endTime.setHours(11, 0, 0, 0);

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth.token}`
        },
        body: JSON.stringify({ 
          fieldId: selectedField.id, 
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
          paymentMethod: "CREDIT_CARD"
        }),
      });
      if (res.ok) {
        setBookingSuccess(true);
        setTimeout(() => navigate("/bookings"), 2000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsBooking(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return navigate("/login");
    setIsSubmittingReview(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth.token}`
        },
        body: JSON.stringify({ 
          targetId: id,
          targetType: "CLUB",
          rating: newReview.rating,
          comment: newReview.comment
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setReviews([ { ...data, firstName: auth.user?.firstName, lastName: "", created_at: new Date().toISOString() }, ...reviews]);
        setNewReview({ rating: 5, comment: "" });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (!club) return <div className="p-24 text-center">Loading club details...</div>;

  const dates = Array.from({ length: 7 }, (_, i) => addDays(startOfToday(), i));
  const filteredFields = fields.filter(f => f.sportType === selectedSport);
  const availableSports = Array.from(new Set(fields.map(f => f.sportType)));

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-brand mb-8 transition-colors font-semibold"
      >
        <ChevronLeft className="w-5 h-5" />
        Back to search
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="relative aspect-video rounded-[40px] overflow-hidden mb-8 shadow-2xl">
              <img 
                src={club.image || `https://picsum.photos/seed/${club.id}/800/600`} 
                alt={club.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center gap-2 text-lg font-bold shadow-lg">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                4.8 (124 reviews)
              </div>
            </div>
            
            <h1 className="text-5xl font-black tracking-tight mb-4">{club.name}</h1>
            <div className="flex items-center gap-2 text-slate-500 text-lg mb-8">
              <MapPin className="w-5 h-5" />
              {club.address}, {club.city}
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
              {(availableSports as SportType[]).map((sportType) => {
                const Icon = sportIcons[sportType] || Activity;
                const isSelected = selectedSport === sportType;
                return (
                  <button
                    key={sportType}
                    onClick={() => setSelectedSport(sportType)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-2xl border-2 transition-all whitespace-nowrap ${
                      isSelected 
                        ? "bg-brand border-brand text-white shadow-lg shadow-brand/20" 
                        : "bg-white border-slate-100 hover:border-brand/30 text-slate-600"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? "text-white" : "text-brand"}`} />
                    <span className="font-bold">{sportType}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-3xl font-black tracking-tight">Select a court</h2>
            
            <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
              {dates.map((date) => {
                const isSelected = isSameDay(date, selectedDate);
                return (
                  <button
                    key={date.toISOString()}
                    onClick={() => setSelectedDate(date)}
                    className={`flex flex-col items-center gap-1 min-w-[80px] p-4 rounded-2xl border-2 transition-all ${
                      isSelected 
                        ? "bg-slate-900 border-slate-900 text-white shadow-lg" 
                        : "bg-white border-slate-100 hover:border-slate-200 text-slate-600"
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-widest opacity-60">
                      {format(date, "EEE")}
                    </span>
                    <span className="text-xl font-black">{format(date, "d")}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredFields.length === 0 ? (
                <div className="col-span-full py-12 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 font-medium">
                  No courts available for this sport.
                </div>
              ) : (
                filteredFields.map((field) => {
                  const isSelected = selectedField?.id === field.id;
                  return (
                    <button
                      key={field.id}
                      onClick={() => setSelectedField(field)}
                      className={`flex items-center justify-between p-6 rounded-3xl border-2 transition-all ${
                        isSelected 
                          ? "bg-brand border-brand text-white shadow-lg shadow-brand/20" 
                          : "bg-white border-slate-100 hover:border-brand/30 text-slate-600"
                      }`}
                    >
                      <div className="flex flex-col items-start">
                        <span className="text-lg font-black">{field.name}</span>
                        <span className={`text-xs font-bold uppercase tracking-widest ${isSelected ? "text-white/60" : "text-slate-400"}`}>
                          {field.surface}
                        </span>
                      </div>
                      <span className="text-xl font-black">{field.price}€</span>
                    </button>
                  );
                })
              )}
            </div>
          </section>

          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black tracking-tight">Reviews</h2>
              <div className="flex items-center gap-2 text-xl font-bold">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                {reviews.length > 0 
                  ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
                  : "0.0"}
                <span className="text-slate-400 text-sm font-medium">({reviews.length} reviews)</span>
              </div>
            </div>

            <div className="space-y-6">
              {auth && (
                <form onSubmit={handleReviewSubmit} className="bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200 space-y-4">
                  <h4 className="font-bold text-slate-900">Leave a review</h4>
                  <div className="flex items-center gap-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
                        className="focus:outline-none"
                      >
                        <Star 
                          className={`w-6 h-6 ${i < newReview.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-300"}`} 
                        />
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="Share your experience..."
                    className="w-full bg-white border-none rounded-2xl py-4 px-6 font-medium focus:ring-2 focus:ring-brand transition-all min-h-[100px]"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="btn-primary !py-2 !px-6 !text-sm"
                  >
                    {isSubmittingReview ? "Submitting..." : "Post Review"}
                  </button>
                </form>
              )}

              {reviews.length === 0 ? (
                <div className="py-12 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 font-medium">
                  No reviews yet. Be the first to review!
                </div>
              ) : (
                reviews.map((review) => (
                  <div key={review.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center text-brand font-bold">
                          {review.firstName?.[0]}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{review.firstName} {review.lastName}</p>
                          <p className="text-xs text-slate-400 font-medium">{format(new Date(review.created_at), "MMMM d, yyyy")}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-32 glass-card p-8 rounded-[40px] shadow-2xl border-2 border-white/50">
            <h3 className="text-2xl font-black tracking-tight mb-8">Booking Summary</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-slate-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Date</p>
                  <p className="font-bold">{format(selectedDate, "MMMM d, yyyy")}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-slate-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Court</p>
                  <p className="font-bold">{selectedField ? selectedField.name : "Select a court"}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-slate-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Price</p>
                  <p className="font-bold">{selectedField ? `${selectedField.price}€` : "--"}</p>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {bookingSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 text-emerald-600 p-6 rounded-2xl flex flex-col items-center gap-3 text-center"
                >
                  <CheckCircle2 className="w-10 h-10" />
                  <p className="font-black text-lg">Booking Confirmed!</p>
                  <p className="text-sm font-medium">Redirecting to your bookings...</p>
                </motion.div>
              ) : (
                <button
                  disabled={!selectedField || isBooking}
                  onClick={handleBooking}
                  className="btn-primary w-full py-5 text-lg flex items-center justify-center gap-3"
                >
                  {isBooking ? "Processing..." : auth ? "Confirm Booking" : "Login to Book"}
                </button>
              )}
            </AnimatePresence>
            
            <p className="text-center text-slate-400 text-xs mt-6 font-medium">
              No hidden fees. Free cancellation up to 24h before.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

