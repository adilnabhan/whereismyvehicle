"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import ReviewCard from "@/components/ReviewCard";
import { getWorkshopById, getReviewsByWorkshopId, mockServices } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import {
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronLeft,
  Calendar,
  Shield,
  Award,
  Wrench,
  CheckCircle2,
} from "lucide-react";

const MapView = dynamic(() => import("@/components/MapView"), { ssr: false });

export default function WorkshopDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const workshop = getWorkshopById(id);
  const reviews = getReviewsByWorkshopId(id);
  const [activeTab, setActiveTab] = useState<"services" | "reviews" | "info">("services");

  if (!workshop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔧</div>
          <h2 className="text-2xl font-bold text-white mb-2">Workshop Not Found</h2>
          <p className="text-slate-400 mb-6">The workshop you&apos;re looking for doesn&apos;t exist.</p>
          <button onClick={() => router.push("/")} className="btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const allReviews = reviews.length > 0 ? reviews : [];
  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Header */}
      <div className="relative">
        <div className="h-64 md:h-80 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-900/60 to-slate-900/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />

          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="absolute top-4 left-4 z-10 glass-card-light p-2.5 rounded-xl hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          {/* Workshop Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`status-badge ${workshop.isOpen ? "status-open" : "status-closed"}`}
                    >
                      {workshop.isOpen ? "Open Now" : "Closed"}
                    </span>
                    {workshop.rating >= 4.5 && (
                      <span className="status-badge bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                        <Award className="w-3 h-3" /> Top Rated
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
                    {workshop.name}
                  </h1>
                  <p className="text-slate-300 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    {workshop.address}
                  </p>
                </div>
                <div className="hidden md:flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2 bg-amber-500/20 backdrop-blur-md px-4 py-2 rounded-xl border border-amber-500/30">
                    <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                    <span className="text-2xl font-bold text-amber-300">{workshop.rating}</span>
                  </div>
                  <span className="text-sm text-slate-400">{workshop.reviewCount} reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-4 relative z-10 pb-20">
        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => router.push(`/book/${workshop.id}`)}
            className="btn-primary text-base py-3 px-8 flex-1 md:flex-none justify-center"
          >
            <Calendar className="w-5 h-5" />
            Book Now
          </button>
          <a href={`tel:${workshop.phone}`} className="btn-secondary py-3 px-6">
            <Phone className="w-4 h-4" />
            Call
          </a>
          <a href={`mailto:${workshop.email}`} className="btn-secondary py-3 px-6">
            <Mail className="w-4 h-4" />
            Email
          </a>
        </div>

        {/* Mobile Rating */}
        <div className="md:hidden glass-card p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <span className="text-xl font-bold text-amber-300">{workshop.rating}</span>
            <span className="text-sm text-slate-400">({workshop.reviewCount} reviews)</span>
          </div>
          {workshop.rating >= 4.5 && (
            <span className="status-badge bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
              <Award className="w-3 h-3" /> Top Rated
            </span>
          )}
        </div>

        {/* Description */}
        <div className="glass-card p-5 mb-6">
          <p className="text-slate-300 leading-relaxed">{workshop.description}</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-700/50 mb-6">
          {[
            { key: "services", label: "Services", icon: Wrench },
            { key: "reviews", label: "Reviews", icon: Star },
            { key: "info", label: "Info & Map", icon: MapPin },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-all ${
                activeTab === tab.key
                  ? "border-indigo-500 text-indigo-400"
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.key === "reviews" && (
                <span className="text-xs bg-slate-700/50 px-2 py-0.5 rounded-full">
                  {allReviews.length || workshop.reviewCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "services" && (
          <div className="space-y-3 animate-fade-in">
            {workshop.services.map((service) => (
              <div
                key={service.id}
                className="glass-card-light p-4 flex items-center justify-between hover:border-indigo-500/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                    <Wrench className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{service.name}</h4>
                    <p className="text-sm text-slate-400">{service.description}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {service.duration}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-700/50 text-slate-400">
                        {service.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-emerald-400">
                    {formatPrice(service.price)}
                  </p>
                  <button
                    onClick={() => router.push(`/book/${workshop.id}?service=${service.id}`)}
                    className="text-xs text-indigo-400 hover:text-indigo-300 mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Book this →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-4 animate-fade-in">
            {/* Rating Summary */}
            <div className="glass-card p-6 flex items-center gap-8">
              <div className="text-center">
                <div className="text-4xl font-extrabold text-amber-300">{workshop.rating}</div>
                <div className="flex gap-0.5 my-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(workshop.rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-600"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-500">{workshop.reviewCount} reviews</p>
              </div>
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = allReviews.filter((r) => r.stars === stars).length;
                  const pct = allReviews.length ? (count / allReviews.length) * 100 : stars === 5 ? 60 : stars === 4 ? 30 : 10;
                  return (
                    <div key={stars} className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 w-3">{stars}</span>
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <div className="flex-1 h-2 bg-slate-700/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 w-8">{pct.toFixed(0)}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {allReviews.length > 0 ? (
              allReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-500">No reviews yet. Be the first!</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "info" && (
          <div className="space-y-6 animate-fade-in">
            {/* Contact */}
            <div className="glass-card p-5">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-400" />
                Contact & Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <Phone className="w-4 h-4 text-cyan-400" />
                  <span>{workshop.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>{workshop.email}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>{workshop.address}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Verified Workshop</span>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="glass-card p-5">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" />
                Working Hours
              </h3>
              <div className="space-y-2">
                {days.map((day) => {
                  const timing = workshop.timings[day];
                  const isToday =
                    new Date()
                      .toLocaleDateString("en", { weekday: "long" })
                      .toLowerCase() === day;
                  return (
                    <div
                      key={day}
                      className={`flex items-center justify-between py-2 px-3 rounded-lg ${
                        isToday ? "bg-indigo-500/10 border border-indigo-500/20" : ""
                      }`}
                    >
                      <span
                        className={`text-sm capitalize font-medium ${
                          isToday ? "text-indigo-400" : "text-slate-300"
                        }`}
                      >
                        {day}
                        {isToday && (
                          <span className="ml-2 text-xs text-indigo-500">(Today)</span>
                        )}
                      </span>
                      {timing.isOpen ? (
                        <span className="text-sm text-slate-400">
                          {timing.open} — {timing.close}
                        </span>
                      ) : (
                        <span className="text-sm text-red-400">Closed</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Map */}
            <div className="glass-card p-5">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-400" />
                Location
              </h3>
              <div className="h-72 rounded-xl overflow-hidden">
                <MapView
                  workshops={[workshop]}
                  center={[workshop.lat, workshop.lng]}
                  zoom={15}
                  selectedId={workshop.id}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
