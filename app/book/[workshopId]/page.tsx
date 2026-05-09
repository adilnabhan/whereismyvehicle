"use client";

import { use, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { getWorkshopById } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import {
  ChevronLeft,
  Calendar,
  Clock,
  Car,
  MessageSquare,
  CheckCircle,
  Wrench,
  Sparkles,
} from "lucide-react";

export default function BookingPage({
  params,
}: {
  params: Promise<{ workshopId: string }>;
}) {
  const { workshopId } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const preSelectedService = searchParams.get("service") || "";
  const workshop = getWorkshopById(workshopId);

  const [selectedService, setSelectedService] = useState(preSelectedService);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [vehicleInfo, setVehicleInfo] = useState("Honda City 2022 — KA 01 AB 1234");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!workshop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔧</div>
          <h2 className="text-2xl font-bold text-white mb-2">Workshop Not Found</h2>
          <button onClick={() => router.push("/")} className="btn-primary mt-4">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const selectedServiceObj = workshop.services.find((s) => s.id === selectedService);

  const timeSlots = [
    "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM",
    "04:00 PM", "05:00 PM", "06:00 PM",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="glass-card p-10 max-w-md text-center animate-scale-in">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
              <CheckCircle className="w-10 h-10 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h2>
            <p className="text-slate-400 mb-6">
              Your booking at <span className="text-indigo-400 font-semibold">{workshop.name}</span>{" "}
              has been confirmed. You&apos;ll receive a notification shortly.
            </p>
            <div className="glass-card-light p-4 mb-6 text-left space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Service</span>
                <span className="text-white font-medium">{selectedServiceObj?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Date</span>
                <span className="text-white font-medium">{date}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Time</span>
                <span className="text-white font-medium">{time}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Vehicle</span>
                <span className="text-white font-medium">{vehicleInfo}</span>
              </div>
              {selectedServiceObj && (
                <div className="flex justify-between text-sm pt-2 border-t border-slate-700/50">
                  <span className="text-slate-500">Amount</span>
                  <span className="text-emerald-400 font-bold">
                    {formatPrice(selectedServiceObj.price)}
                  </span>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={() => router.push("/bookings")} className="btn-primary flex-1 justify-center">
                View Bookings
              </button>
              <button onClick={() => router.push("/")} className="btn-secondary flex-1 justify-center">
                Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <div className="glass-card p-4 mb-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
            <Wrench className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">{workshop.name}</h2>
            <p className="text-sm text-slate-400">{workshop.address}</p>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-amber-400" />
          Book a Service
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Select Service
            </label>
            <div className="grid grid-cols-1 gap-2">
              {workshop.services.map((service) => (
                <label
                  key={service.id}
                  className={`glass-card-light p-4 cursor-pointer flex items-center justify-between transition-all ${
                    selectedService === service.id
                      ? "border-indigo-500/50 bg-indigo-500/10"
                      : "hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="service"
                      value={service.id}
                      checked={selectedService === service.id}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-4 h-4 text-indigo-500 bg-slate-700 border-slate-600 focus:ring-indigo-500"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-white">{service.name}</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-2">
                        <Clock className="w-3 h-3" /> {service.duration}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-emerald-400">
                    {formatPrice(service.price)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <Calendar className="w-4 h-4 inline mr-2 text-indigo-400" />
                Preferred Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                min={new Date().toISOString().split("T")[0]}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <Clock className="w-4 h-4 inline mr-2 text-indigo-400" />
                Preferred Time
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="input-field"
              >
                <option value="">Select time</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Vehicle Info */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <Car className="w-4 h-4 inline mr-2 text-indigo-400" />
              Vehicle Details
            </label>
            <input
              type="text"
              value={vehicleInfo}
              onChange={(e) => setVehicleInfo(e.target.value)}
              placeholder="e.g., Honda City 2022 — KA 01 AB 1234"
              required
              className="input-field"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <MessageSquare className="w-4 h-4 inline mr-2 text-indigo-400" />
              Additional Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any specific issues or requests..."
              rows={3}
              className="input-field resize-none"
            />
          </div>

          {/* Summary */}
          {selectedServiceObj && date && time && (
            <div className="glass-card p-5 animate-slide-up">
              <h3 className="text-sm font-semibold text-slate-300 mb-3">Booking Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Service</span>
                  <span className="text-white">{selectedServiceObj.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Duration</span>
                  <span className="text-white">{selectedServiceObj.duration}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Date & Time</span>
                  <span className="text-white">{date} at {time}</span>
                </div>
                <div className="flex justify-between text-sm pt-3 border-t border-slate-700/50">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-xl font-bold text-emerald-400">
                    {formatPrice(selectedServiceObj.price)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={!selectedService || !date || !time}
            className="btn-primary w-full justify-center py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <Calendar className="w-5 h-5" />
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
