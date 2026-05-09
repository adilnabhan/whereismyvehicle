"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { mockNotifications } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import {
  Bell,
  BellOff,
  CheckCheck,
  Car,
  Moon,
  Clock,
  CalendarCheck,
  XCircle,
  Star,
  MessageCircle,
} from "lucide-react";
import { Notification, NotificationType } from "@/lib/types";

const typeIcons: Record<NotificationType, React.ElementType> = {
  vehicle_ready: Car,
  night_hold: Moon,
  delay: Clock,
  booking_confirmed: CalendarCheck,
  booking_cancelled: XCircle,
  review: Star,
  custom: MessageCircle,
};

const typeColors: Record<NotificationType, string> = {
  vehicle_ready: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  night_hold: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  delay: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  booking_confirmed: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  booking_cancelled: "text-red-400 bg-red-500/10 border-red-500/20",
  review: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  custom: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
              <Bell className="w-8 h-8 text-indigo-400" />
              Notifications
            </h1>
            <p className="text-slate-400 mt-1">
              {unreadCount > 0
                ? `${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
                : "All caught up!"}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="btn-secondary text-xs py-2 px-4"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all read
            </button>
          )}
        </div>

        {/* Notification List */}
        <div className="space-y-3">
          {notifications.map((notification) => {
            const Icon = typeIcons[notification.type] || Bell;
            const colors = typeColors[notification.type] || typeColors.custom;
            return (
              <div
                key={notification.id}
                onClick={() => markRead(notification.id)}
                className={`glass-card-light p-4 flex items-start gap-4 cursor-pointer transition-all hover:border-indigo-500/20 ${
                  !notification.read ? "border-l-2 border-l-indigo-500" : "opacity-75"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${colors}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-200">
                      {notification.workshopName}
                    </p>
                    <span className="text-xs text-slate-500 flex-shrink-0">
                      {timeAgo(notification.sentAt)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                    {notification.message}
                  </p>
                </div>
                {!notification.read && (
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 flex-shrink-0 mt-2" />
                )}
              </div>
            );
          })}
        </div>

        {notifications.length === 0 && (
          <div className="text-center py-20">
            <BellOff className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-300 mb-2">No notifications</h3>
            <p className="text-slate-500">You&apos;re all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
}
