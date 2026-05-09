"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import WorkshopCard from "@/components/WorkshopCard";
import { mockWorkshops } from "@/lib/mock-data";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  List,
  Map as MapIcon,
  Star,
  ArrowUpDown,
  X,
  Wrench,
  Shield,
  Clock,
  Zap,
} from "lucide-react";

const MapView = dynamic(() => import("@/components/MapView"), { ssr: false });

type SortOption = "distance" | "rating" | "reviews" | "name";
type ViewMode = "list" | "map";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [sortBy, setSortBy] = useState<SortOption>("distance");
  const [showFilters, setShowFilters] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [selectedService, setSelectedService] = useState("");

  const serviceCategories = useMemo(() => {
    const cats = new Set<string>();
    mockWorkshops.forEach((w) => w.services.forEach((s) => cats.add(s.name)));
    return Array.from(cats);
  }, []);

  const filteredWorkshops = useMemo(() => {
    let result = [...mockWorkshops];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.address.toLowerCase().includes(q) ||
          w.services.some((s) => s.name.toLowerCase().includes(q))
      );
    }

    if (filterOpen) {
      result = result.filter((w) => w.isOpen);
    }

    if (minRating > 0) {
      result = result.filter((w) => w.rating >= minRating);
    }

    if (selectedService) {
      result = result.filter((w) =>
        w.services.some((s) => s.name === selectedService)
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "distance":
          return (a.distance || 0) - (b.distance || 0);
        case "rating":
          return b.rating - a.rating;
        case "reviews":
          return b.reviewCount - a.reviewCount;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return result;
  }, [searchQuery, sortBy, filterOpen, minRating, selectedService]);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-6 pb-10">
        {/* Background Orbs */}
        <div
          className="floating-orb w-72 h-72 bg-indigo-600 top-0 -left-20"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="floating-orb w-96 h-96 bg-cyan-600 -top-10 right-0"
          style={{ animationDelay: "3s" }}
        />

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
              <span className="gradient-text">Find Workshops</span>
              <br />
              <span className="text-slate-200">Near You</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Discover trusted auto workshops, book instantly, and track your
              vehicle in real-time.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-6 animate-slide-up">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search workshops, services, or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-12 pr-12 py-4 text-base rounded-2xl"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-14 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all ${
                  showFilters
                    ? "bg-indigo-500/20 text-indigo-400"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center gap-6 mb-6 animate-slide-up text-sm">
            <div className="flex items-center gap-2 text-slate-400">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {mockWorkshops.filter((w) => w.isOpen).length} Open Now
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Wrench className="w-4 h-4 text-indigo-400" />
              <span>{mockWorkshops.length} Workshops</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Within 10 km</span>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="max-w-2xl mx-auto mb-6 glass-card p-5 animate-slide-down">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Open Now */}
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filterOpen}
                    onChange={(e) => setFilterOpen(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-700 border-slate-600 text-indigo-500 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                    Open Now Only
                  </span>
                </label>

                {/* Min Rating */}
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">
                    Min Rating
                  </label>
                  <select
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                    className="input-field py-2 text-sm"
                  >
                    <option value={0}>Any</option>
                    <option value={4}>4+ Stars</option>
                    <option value={4.5}>4.5+ Stars</option>
                  </select>
                </div>

                {/* Service Filter */}
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">
                    Service
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="input-field py-2 text-sm"
                  >
                    <option value="">All Services</option>
                    {serviceCategories.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* USP Strip */}
      <section className="border-y border-slate-700/50 bg-slate-900/40 py-4 mb-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8">
          {[
            { icon: Zap, text: "Instant Booking", color: "text-amber-400" },
            { icon: MapPin, text: "Live Tracking", color: "text-cyan-400" },
            { icon: Shield, text: "Verified Reviews", color: "text-emerald-400" },
            { icon: Clock, text: "Real-time Updates", color: "text-indigo-400" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-slate-400">
              <item.icon className={`w-4 h-4 ${item.color}`} />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">
              Nearby Workshops
            </h2>
            <p className="text-sm text-slate-500">
              {filteredWorkshops.length} workshop
              {filteredWorkshops.length !== 1 ? "s" : ""} found
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Sort */}
            <div className="flex items-center gap-1 mr-2">
              <ArrowUpDown className="w-4 h-4 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-sm text-slate-400 border-none focus:outline-none cursor-pointer"
              >
                <option value="distance">Distance</option>
                <option value="rating">Rating</option>
                <option value="reviews">Reviews</option>
                <option value="name">Name</option>
              </select>
            </div>

            {/* View Toggle */}
            <div className="flex rounded-xl overflow-hidden border border-slate-700">
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 transition-colors ${
                  viewMode === "list"
                    ? "bg-indigo-500/20 text-indigo-400"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`p-2 transition-colors ${
                  viewMode === "map"
                    ? "bg-indigo-500/20 text-indigo-400"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                <MapIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {viewMode === "map" ? (
          <div className="h-[600px] rounded-2xl overflow-hidden border border-slate-700/50">
            <MapView workshops={filteredWorkshops} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkshops.map((workshop, i) => (
              <WorkshopCard key={workshop.id} workshop={workshop} index={i} />
            ))}
          </div>
        )}

        {filteredWorkshops.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-slate-300 mb-2">
              No workshops found
            </h3>
            <p className="text-slate-500">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
