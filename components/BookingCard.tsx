"use client";

import { Booking } from "@/lib/types";
import { getStatusColor, getStatusLabel, formatDate } from "@/lib/utils";
import {
  Clock,
  MapPin,
  Car,
  Calendar,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

interface BookingCardProps {
  booking: Booking;
}

export default function BookingCard({ booking }: BookingCardProps) {
  const statusIcon = () => {
    switch (booking.status) {
      case "in_progress":
        return "🔧";
      case "ready":
        return "✅";
      case "night_hold":
        return "🌙";
      case "delayed":
        return "⏳";
      case "confirmed":
        return "📋";
      case "completed":
        return "🎉";
      case "cancelled":
        return "❌";
      default:
        return "📌";
    }
  };

  return (
    <div className="glass-card p-5 animate-slide-up group hover:border-indigo-500/30 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{statusIcon()}</span>
          <div>
            <h3 className="text-base font-bold text-white">
              {booking.workshopName}
            </h3>
            <p className="text-sm text-slate-400">{booking.service}</p>
          </div>
        </div>
        <span
          className={`status-badge border ${getStatusColor(booking.status)}`}
        >
          {getStatusLabel(booking.status)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 text-slate-400">
          <Calendar className="w-4 h-4 text-indigo-400" />
          <span className="text-sm">{formatDate(booking.scheduledDate)}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <Clock className="w-4 h-4 text-cyan-400" />
          <span className="text-sm">{booking.scheduledTime}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <Car className="w-4 h-4 text-emerald-400" />
          <span className="text-sm truncate">{booking.vehicleInfo}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <MapPin className="w-4 h-4 text-amber-400" />
          <span className="text-sm">ETA: {booking.estimatedCompletion}</span>
        </div>
      </div>

      {booking.notes && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-slate-800/40 mb-4">
          <MessageSquare className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-slate-400">{booking.notes}</p>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
        {booking.status === "in_progress" || booking.status === "night_hold" ? (
          <Link
            href={`/tracking/${booking.id}`}
            className="btn-accent text-xs py-2 px-4"
          >
            <MapPin className="w-3.5 h-3.5" />
            Track Vehicle
          </Link>
        ) : (
          <span className="text-xs text-slate-500">
            Booked on {formatDate(booking.createdAt)}
          </span>
        )}
        <Link
          href={`/workshops/${booking.workshopId}`}
          className="flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          View Workshop
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
