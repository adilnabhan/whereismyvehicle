"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Wrench,
  MapPin,
  Calendar,
  Bell,
  User,
  Menu,
  X,
  Search,
} from "lucide-react";

const navLinks = [
  { href: "/", label: "Discover", icon: MapPin },
  { href: "/bookings", label: "Bookings", icon: Calendar },
  { href: "/notifications", label: "Alerts", icon: Bell, badge: 2 },
  { href: "/profile", label: "Profile", icon: User },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Don't show on workshop pages
  if (pathname.startsWith("/workshop")) return null;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-t-0 border-x-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/50 transition-shadow">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold">
                <span className="gradient-text">Workshop</span>
                <span className="text-slate-300">Near</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
                      ${
                        isActive
                          ? "bg-indigo-500/15 text-indigo-400 shadow-lg shadow-indigo-500/10"
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                    {link.badge && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center text-white animate-pulse">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Section */}
            <div className="hidden md:flex items-center gap-3">
              <button className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all">
                <Search className="w-5 h-5" />
              </button>
              <Link
                href="/workshop/login"
                className="btn-secondary text-xs py-2 px-4"
              >
                <Wrench className="w-3.5 h-3.5" />
                Workshop Login
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-700/50 animate-slide-down">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                      ${
                        isActive
                          ? "bg-indigo-500/15 text-indigo-400"
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      }`}
                  >
                    <Icon className="w-5 h-5" />
                    {link.label}
                    {link.badge && (
                      <span className="ml-auto w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center text-white">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
              <Link
                href="/workshop/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-cyan-400 hover:bg-cyan-500/10 transition-all"
              >
                <Wrench className="w-5 h-5" />
                Workshop Login
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}
