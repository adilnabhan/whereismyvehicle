"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import { mockBookings, mockWorkshops } from "@/lib/mock-data";
import {
  ChevronLeft,
  Car,
  Clock,
  MapPin,
  Phone,
  CheckCircle2,
  Loader2,
  Wrench,
} from "lucide-react";

const MapView = dynamic(() => import("@/components/MapView"), { ssr: false });

const trackingSteps = [
  { key: "received", label: "Vehicle Received", icon: "📥", time: "10:05 AM" },
  { key: "inspection", label: "Inspection Started", icon: "🔍", time: "10:20 AM" },
  { key: "in_service", label: "Service In Progress", icon: "🔧", time: "11:00 AM" },
  { key: "quality_check", label: "Quality Check", icon: "✅", time: "" },
  { key: "ready", label: "Ready for Pickup", icon: "🚗", time: "" },
];

export default function TrackingPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = use(params);
  const router = useRouter();
  const booking = mockBookings.find((b) => b.id === bookingId);
  const workshop = booking ? mockWorkshops.find((w) => w.id === booking.workshopId) : null;
  const [currentStep, setCurrentStep] = useState(2);

  // Simulate progress
  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentStep < trackingSteps.length - 1) {
        setCurrentStep((prev) => prev + 1);
      }
    }, 15000);
    return () => clearTimeout(timer);
  }, [currentStep]);

  if (!booking || !workshop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-white mb-2">Booking Not Found</h2>
          <button onClick={() => router.push("/bookings")} className="btn-primary mt-4">
            View Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Back */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Bookings
        </button>

        {/* Header Card */}
        <div className="glass-card p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                <Wrench className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">{workshop.name}</h2>
                <p className="text-sm text-slate-400">{booking.service}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-500/15 border border-indigo-500/30">
              <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
              <span className="text-sm font-medium text-indigo-400">Live</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-slate-400">
              <Car className="w-4 h-4 text-cyan-400" />
              <span className="text-sm">{booking.vehicleInfo}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Clock className="w-4 h-4 text-amber-400" />
              <span className="text-sm">ETA: {booking.estimatedCompletion}</span>
            </div>
          </div>
        </div>

        {/* Live Map */}
        <div className="glass-card p-4 mb-6">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-400" />
            Vehicle Location
          </h3>
          <div className="h-64 rounded-xl overflow-hidden">
            <MapView
              workshops={[workshop]}
              center={[workshop.lat, workshop.lng]}
              zoom={15}
              selectedId={workshop.id}
            />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Your vehicle is at {workshop.name}
            </p>
            <a
              href={`tel:${workshop.phone}`}
              className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300"
            >
              <Phone className="w-3.5 h-3.5" />
              Contact Workshop
            </a>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="glass-card p-5">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-400" />
            Service Progress
          </h3>

          <div className="space-y-0">
            {trackingSteps.map((step, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;
              const isPending = index > currentStep;

              return (
                <div key={step.key} className="flex gap-4">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                        isCompleted
                          ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                          : isCurrent
                          ? "bg-indigo-500/20 border-indigo-500 text-indigo-400 animate-glow"
                          : "bg-slate-800 border-slate-700 text-slate-600"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <span className="text-lg">{step.icon}</span>
                      )}
                    </div>
                    {index < trackingSteps.length - 1 && (
                      <div
                        className={`w-0.5 h-12 transition-all duration-500 ${
                          isCompleted ? "bg-emerald-500" : "bg-slate-700"
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-12">
                    <h4
                      className={`font-semibold ${
                        isPending ? "text-slate-600" : "text-white"
                      }`}
                    >
                      {step.label}
                      {isCurrent && (
                        <span className="ml-2 inline-flex items-center gap-1 text-xs text-indigo-400">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          In progress
                        </span>
                      )}
                    </h4>
                    {step.time && (
                      <p className="text-xs text-slate-500 mt-1">{step.time}</p>
                    )}
                    {isPending && (
                      <p className="text-xs text-slate-600 mt-1">Pending</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
