"use client";

import Link from "next/link";
import { Star, MapPin, Clock, ChevronRight, Zap } from "lucide-react";
import { Workshop } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface WorkshopCardProps {
  workshop: Workshop;
  index?: number;
}

export default function WorkshopCard({ workshop, index = 0 }: WorkshopCardProps) {
  const cheapest = workshop.services.length
    ? Math.min(...workshop.services.map((s) => s.price))
    : 0;

  return (
    <Link href={`/workshops/${workshop.id}`}>
      <div
        className="workshop-card group cursor-pointer"
        style={{ animationDelay: `${index * 100}ms` }}
      >
        {/* Image Header */}
        <div className="relative h-44 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/40 via-purple-600/30 to-cyan-600/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <span
              className={`status-badge ${
                workshop.isOpen ? "status-open" : "status-closed"
              }`}
            >
              {workshop.isOpen ? "Open Now" : "Closed"}
            </span>
          </div>

          {/* Distance */}
          {workshop.distance && (
            <div className="absolute top-3 right-3 glass-card-light px-3 py-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs font-semibold text-white">
                {workshop.distance} km
              </span>
            </div>
          )}

          {/* Workshop Icon */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
            <Zap className="w-24 h-24 text-white" />
          </div>

          {/* Rating overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <div className="flex items-center gap-1 bg-amber-500/20 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-500/30">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-amber-300">
                {workshop.rating}
              </span>
            </div>
            <span className="text-xs text-slate-300">
              ({workshop.reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors mb-1">
            {workshop.name}
          </h3>
          <p className="text-sm text-slate-400 flex items-center gap-1 mb-3">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">{workshop.address}</span>
          </p>

          {/* Services Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {workshop.services.slice(0, 3).map((service) => (
              <span
                key={service.id}
                className="px-2.5 py-1 rounded-lg bg-slate-800/60 text-xs text-slate-300 border border-slate-700/50"
              >
                {service.name}
              </span>
            ))}
            {workshop.services.length > 3 && (
              <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-xs text-indigo-400 border border-indigo-500/20">
                +{workshop.services.length - 3} more
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs">
                {workshop.timings.monday.open} - {workshop.timings.monday.close}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-slate-500">from</span>
              <span className="text-sm font-bold text-emerald-400">
                {formatPrice(cheapest)}
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
