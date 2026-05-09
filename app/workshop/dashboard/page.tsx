"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Wrench,
  LayoutDashboard,
  ClipboardList,
  Settings,
  Bell,
  LogOut,
  TrendingUp,
  Users,
  Calendar,
  Star,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Moon,
  Send,
  ChevronRight,
  DollarSign,
  BarChart3,
} from "lucide-react";
import { getStatusColor, getStatusLabel, formatPrice } from "@/lib/utils";

type Tab = "dashboard" | "jobs" | "notifications" | "settings";

interface Job {
  id: string;
  customerName: string;
  vehicle: string;
  service: string;
  status: string;
  scheduledTime: string;
  amount: number;
}

const mockJobs: Job[] = [
  { id: "j1", customerName: "Rahul Sharma", vehicle: "Honda City 2022", service: "Full Service", status: "in_progress", scheduledTime: "10:00 AM", amount: 5999 },
  { id: "j2", customerName: "Priya Patel", vehicle: "Hyundai Creta 2023", service: "Oil Change", status: "confirmed", scheduledTime: "11:30 AM", amount: 1499 },
  { id: "j3", customerName: "Amit Kumar", vehicle: "Maruti Swift 2021", service: "Brake Pad Replacement", status: "pending", scheduledTime: "02:00 PM", amount: 3500 },
  { id: "j4", customerName: "Sneha Reddy", vehicle: "Toyota Innova 2020", service: "AC Repair", status: "in_progress", scheduledTime: "09:00 AM", amount: 2500 },
  { id: "j5", customerName: "Vikram Joshi", vehicle: "Tata Nexon 2023", service: "Wheel Alignment", status: "ready", scheduledTime: "08:30 AM", amount: 1200 },
  { id: "j6", customerName: "Meera Nair", vehicle: "Kia Seltos 2022", service: "Denting & Painting", status: "night_hold", scheduledTime: "Yesterday", amount: 8000 },
];

export default function WorkshopDashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [jobs, setJobs] = useState(mockJobs);
  const [notifyCustomer, setNotifyCustomer] = useState<string | null>(null);
  const [notifyMessage, setNotifyMessage] = useState("");

  const activeJobs = jobs.filter((j) => ["in_progress", "confirmed", "pending"].includes(j.status));
  const todayEarnings = jobs
    .filter((j) => ["completed", "ready", "in_progress"].includes(j.status))
    .reduce((sum, j) => sum + j.amount, 0);

  const updateJobStatus = (jobId: string, newStatus: string) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, status: newStatus } : j)));
  };

  const sendNotification = () => {
    if (notifyCustomer && notifyMessage) {
      alert(`Notification sent to customer: "${notifyMessage}"`);
      setNotifyCustomer(null);
      setNotifyMessage("");
    }
  };

  const sidebarItems = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "jobs", label: "Jobs", icon: ClipboardList, badge: activeJobs.length },
    { key: "notifications", label: "Send Alert", icon: Bell },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 glass-card rounded-none border-t-0 border-b-0 border-l-0 flex flex-col min-h-screen sticky top-0">
        <div className="p-5 border-b border-slate-700/50">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-white block leading-none">AutoFix Garage</span>
              <span className="text-xs text-slate-500">Workshop Portal</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key as Tab)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.key
                  ? "bg-indigo-500/15 text-indigo-400"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                {item.label}
              </div>
              {item.badge && (
                <span className="w-5 h-5 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-700/50">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-extrabold text-white">Dashboard</h1>
                <p className="text-slate-400 mt-1">
                  {new Date().toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Today's Jobs", value: jobs.length.toString(), icon: ClipboardList, color: "from-indigo-500 to-purple-500", textColor: "text-indigo-400" },
                { label: "Active Now", value: activeJobs.length.toString(), icon: Clock, color: "from-cyan-500 to-blue-500", textColor: "text-cyan-400" },
                { label: "Today's Revenue", value: formatPrice(todayEarnings), icon: DollarSign, color: "from-emerald-500 to-green-500", textColor: "text-emerald-400" },
                { label: "Avg Rating", value: "4.8", icon: Star, color: "from-amber-500 to-orange-500", textColor: "text-amber-400" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-slate-400">{stat.label}</span>
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center opacity-80`}>
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <p className={`text-2xl font-extrabold ${stat.textColor}`}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Quick Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Today's Jobs */}
              <div className="glass-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-indigo-400" />
                    Today&apos;s Jobs
                  </h3>
                  <button
                    onClick={() => setActiveTab("jobs")}
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    View all <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="space-y-3">
                  {jobs.slice(0, 4).map((job) => (
                    <div key={job.id} className="flex items-center justify-between py-2 border-b border-slate-700/30 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-sm">
                          {job.customerName.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{job.customerName}</p>
                          <p className="text-xs text-slate-500">{job.service}</p>
                        </div>
                      </div>
                      <span className={`status-badge border text-xs ${getStatusColor(job.status)}`}>
                        {getStatusLabel(job.status)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="glass-card p-5">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-indigo-400" />
                  Performance
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Completion Rate", value: 92, color: "bg-emerald-500" },
                    { label: "Customer Satisfaction", value: 96, color: "bg-amber-500" },
                    { label: "On-Time Delivery", value: 88, color: "bg-indigo-500" },
                    { label: "Repeat Customers", value: 74, color: "bg-cyan-500" },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-400">{metric.label}</span>
                        <span className="text-sm font-bold text-white">{metric.value}%</span>
                      </div>
                      <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${metric.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${metric.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === "jobs" && (
          <div className="animate-fade-in">
            <h1 className="text-2xl font-extrabold text-white mb-2">Job Management</h1>
            <p className="text-slate-400 mb-6">{jobs.length} total jobs today</p>

            <div className="space-y-3">
              {jobs.map((job) => (
                <div key={job.id} className="glass-card p-5 hover:border-indigo-500/20 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center font-bold text-sm text-indigo-300">
                        {job.customerName.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{job.customerName}</h4>
                        <p className="text-sm text-slate-400">
                          {job.vehicle} • {job.service}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`status-badge border ${getStatusColor(job.status)}`}>
                        {getStatusLabel(job.status)}
                      </span>
                      <p className="text-sm font-bold text-emerald-400 mt-2">{formatPrice(job.amount)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-700/50">
                    <span className="text-xs text-slate-500 mr-auto flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {job.scheduledTime}
                    </span>
                    {job.status === "pending" && (
                      <>
                        <button
                          onClick={() => updateJobStatus(job.id, "confirmed")}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-medium hover:bg-emerald-500/25 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Accept
                        </button>
                        <button
                          onClick={() => updateJobStatus(job.id, "cancelled")}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/15 text-red-400 text-xs font-medium hover:bg-red-500/25 transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </>
                    )}
                    {job.status === "confirmed" && (
                      <button
                        onClick={() => updateJobStatus(job.id, "in_progress")}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-500/15 text-indigo-400 text-xs font-medium hover:bg-indigo-500/25 transition-colors"
                      >
                        <Wrench className="w-3.5 h-3.5" /> Start Work
                      </button>
                    )}
                    {job.status === "in_progress" && (
                      <>
                        <button
                          onClick={() => updateJobStatus(job.id, "ready")}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-medium hover:bg-emerald-500/25 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Mark Ready
                        </button>
                        <button
                          onClick={() => updateJobStatus(job.id, "delayed")}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500/15 text-orange-400 text-xs font-medium hover:bg-orange-500/25 transition-colors"
                        >
                          <AlertTriangle className="w-3.5 h-3.5" /> Delay
                        </button>
                        <button
                          onClick={() => updateJobStatus(job.id, "night_hold")}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-500/15 text-purple-400 text-xs font-medium hover:bg-purple-500/25 transition-colors"
                        >
                          <Moon className="w-3.5 h-3.5" /> Night Hold
                        </button>
                      </>
                    )}
                    {job.status === "ready" && (
                      <button
                        onClick={() => updateJobStatus(job.id, "completed")}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-medium hover:bg-emerald-500/25 transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Complete
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setNotifyCustomer(job.customerName);
                        setActiveTab("notifications");
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-400 text-xs font-medium hover:bg-cyan-500/25 transition-colors"
                    >
                      <Bell className="w-3.5 h-3.5" /> Notify
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === "notifications" && (
          <div className="animate-fade-in max-w-xl">
            <h1 className="text-2xl font-extrabold text-white mb-2">Send Notification</h1>
            <p className="text-slate-400 mb-6">Send a custom alert to a customer</p>

            <div className="glass-card p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Select Customer
                  </label>
                  <select
                    value={notifyCustomer || ""}
                    onChange={(e) => setNotifyCustomer(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Choose a customer</option>
                    {jobs.map((j) => (
                      <option key={j.id} value={j.customerName}>
                        {j.customerName} — {j.vehicle}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Quick Templates
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "✅ Your vehicle is ready for pickup!",
                      "🌙 Your vehicle will be ready tomorrow morning.",
                      "⏳ Your repair is taking longer than expected.",
                      "📋 We found additional issues. Please call us.",
                    ].map((template) => (
                      <button
                        key={template}
                        onClick={() => setNotifyMessage(template)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50 border border-slate-700/50 transition-all"
                      >
                        {template}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    value={notifyMessage}
                    onChange={(e) => setNotifyMessage(e.target.value)}
                    placeholder="Type your notification message..."
                    rows={4}
                    className="input-field resize-none"
                  />
                </div>

                <button
                  onClick={sendNotification}
                  disabled={!notifyCustomer || !notifyMessage}
                  className="btn-primary w-full justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                  Send Notification
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="animate-fade-in max-w-xl">
            <h1 className="text-2xl font-extrabold text-white mb-2">Workshop Settings</h1>
            <p className="text-slate-400 mb-6">Manage your workshop profile</p>

            <div className="space-y-6">
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-indigo-400" />
                  Basic Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Workshop Name</label>
                    <input type="text" defaultValue="AutoFix Garage" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Phone</label>
                    <input type="tel" defaultValue="+91 98765 43210" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                    <input type="email" defaultValue="info@autofixgarage.com" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Address</label>
                    <textarea defaultValue="42, MG Road, Bengaluru, Karnataka 560001" className="input-field resize-none" rows={2} />
                  </div>
                  <button className="btn-primary">Save Changes</button>
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-indigo-400" />
                  Working Hours
                </h3>
                <div className="space-y-3">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                    <div key={day} className="flex items-center justify-between">
                      <span className="text-sm text-slate-300 w-24">{day}</span>
                      <div className="flex items-center gap-2">
                        <input type="time" defaultValue={day === "Sunday" ? "" : "08:00"} className="input-field py-1.5 text-sm w-28" />
                        <span className="text-slate-500">to</span>
                        <input type="time" defaultValue={day === "Sunday" ? "" : "20:00"} className="input-field py-1.5 text-sm w-28" />
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn-primary mt-4">Update Hours</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
