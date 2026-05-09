"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import BookingCard from "@/components/BookingCard";
import { mockBookings } from "@/lib/mock-data";
import { Calendar, Filter } from "lucide-react";

type TabFilter = "all" | "active" | "completed";

export default function BookingsPage() {
  const [tab, setTab] = useState<TabFilter>("all");

  const filtered = mockBookings.filter((b) => {
    if (tab === "active")
      return ["pending", "confirmed", "in_progress", "delayed", "night_hold"].includes(b.status);
    if (tab === "completed") return ["completed", "cancelled"].includes(b.status);
    return true;
  });

  const activeCount = mockBookings.filter((b) =>
    ["pending", "confirmed", "in_progress", "delayed", "night_hold"].includes(b.status)
  ).length;

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
              <Calendar className="w-8 h-8 text-indigo-400" />
              My Bookings
            </h1>
            <p className="text-slate-400 mt-1">
              {activeCount} active booking{activeCount !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(["all", "active", "completed"] as TabFilter[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                tab === t
                  ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30"
                  : "text-slate-500 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              {t.charAt(0).toUpperCase() + t.slice(1)}
              {t === "active" && activeCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center">
                  {activeCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Booking List */}
        <div className="space-y-4">
          {filtered.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-bold text-slate-300 mb-2">No bookings found</h3>
            <p className="text-slate-500">
              {tab === "active"
                ? "You don't have any active bookings"
                : tab === "completed"
                ? "You haven't completed any bookings yet"
                : "Start by booking a workshop!"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
