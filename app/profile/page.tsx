"use client";

import Navbar from "@/components/Navbar";
import {
  User,
  Car,
  Calendar,
  Star,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
  Shield,
  Bell,
  Heart,
} from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const user = {
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91 98765 43210",
    joinedDate: "March 2026",
    vehicle: {
      make: "Honda",
      model: "City",
      year: 2022,
      plateNumber: "KA 01 AB 1234",
      color: "Crystal Black Pearl",
    },
  };

  const stats = [
    { label: "Bookings", value: "12", icon: Calendar, color: "text-indigo-400" },
    { label: "Reviews", value: "8", icon: Star, color: "text-amber-400" },
    { label: "Workshops", value: "5", icon: MapPin, color: "text-cyan-400" },
  ];

  const menuItems = [
    { label: "Saved Workshops", icon: Heart, href: "#", badge: "3" },
    { label: "Booking History", icon: Calendar, href: "/bookings" },
    { label: "Notification Settings", icon: Bell, href: "#" },
    { label: "Account Settings", icon: Settings, href: "#" },
    { label: "Privacy & Security", icon: Shield, href: "#" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="glass-card p-6 mb-6 text-center animate-fade-in">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-indigo-500/25">
            RS
          </div>
          <h1 className="text-2xl font-bold text-white">{user.name}</h1>
          <p className="text-slate-400 text-sm mt-1">{user.email}</p>
          <p className="text-slate-500 text-xs mt-1">Member since {user.joinedDate}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card-light p-4 text-center">
              <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
              <p className="text-xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Vehicle Details */}
        <div className="glass-card p-5 mb-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Car className="w-5 h-5 text-cyan-400" />
            My Vehicle
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500">Make & Model</p>
              <p className="text-sm font-medium text-white">
                {user.vehicle.make} {user.vehicle.model}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Year</p>
              <p className="text-sm font-medium text-white">{user.vehicle.year}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Plate Number</p>
              <p className="text-sm font-medium text-white">{user.vehicle.plateNumber}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Color</p>
              <p className="text-sm font-medium text-white">{user.vehicle.color}</p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="glass-card overflow-hidden mb-6">
          {menuItems.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center justify-between p-4 hover:bg-white/5 transition-colors ${
                i < menuItems.length - 1 ? "border-b border-slate-700/50" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-slate-400" />
                <span className="text-sm font-medium text-slate-300">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 text-xs font-medium">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </div>
            </Link>
          ))}
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors border border-red-500/20">
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
}
