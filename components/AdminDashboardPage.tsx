"use client";

import Link from "next/link";
import Sidebar from "./Sidebar";

export default function AdminDashboardPage() {
  return (
    <div className="h-screen bg-background-light flex">
      {/* Sidebar */}
     <Sidebar></Sidebar>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back! Here's a summary of LocalBazaar's performance.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm hover:bg-gray-50">
            <span className="material-symbols-outlined text-lg">calendar_today</span>
            Last 30 Days
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <StatCard title="Total Users" value="12,450" change="+2.5%" positive />
          <StatCard title="Active Vendors" value="1,200" change="+1.2%" positive />
          <StatCard title="Live Shops" value="850" change="+0.8%" positive />
          <StatCard title="Catalog Items" value="25,600" change="+5.0%" positive />
          <StatCard title="Total Orders" value="5,430" change="+10.1%" positive />
          <StatCard title="Revenue" value="$89,400" change="+12.3%" positive />
          <StatCard title="Cancellation" value="2.5%" change="-0.5%" positive={false} />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Daily Orders & Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-900">Daily Orders & Revenue</h2>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-bold text-gray-900">$89.4K</span>
                <span className="text-sm text-gray-500">Last 30 Days</span>
                <span className="text-sm text-green-600 font-medium">+12.3%</span>
              </div>
            </div>
            <LineChart />
          </div>

          {/* Top Categories Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-900">Top Categories</h2>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-bold text-gray-900">Electronics</span>
              </div>
              <span className="text-sm text-gray-500">Last 30 Days</span>
              <span className="text-sm text-green-600 font-medium ml-2">+8.2%</span>
            </div>
            <BarChart />
          </div>
        </div>

        {/* Actionable Insights */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">Actionable Insights</h2>
      </main>
    </div>
  );
}

/* ---------------- Components ---------------- */

function SidebarLink({ icon, label, link, active }: { icon: string; label: string; link: string;  active?: boolean }) {
  return (
    <Link
      href={link}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
        active
          ? "bg-indigo-50 text-primary font-medium"
          : "hover:bg-gray-50 text-gray-700"
      }`}
    >
      <span className="material-symbols-outlined text-xl">{icon}</span>
      {label}
    </Link>
  );
}

function StatCard({ title, value, change, positive }: any) {
  return (
    <div className="rounded-xl border border-gray-200 p-4 bg-white shadow-sm">
      <p className="text-xs text-gray-600 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
      <p className={`text-xs font-medium ${positive ? "text-green-600" : "text-red-600"}`}>{change}</p>
    </div>
  );
}

function LineChart() {
  return (
    <div className="relative h-64">
      <svg viewBox="0 0 700 200" className="w-full h-full">
        {/* Grid lines */}
        <line x1="0" y1="50" x2="700" y2="50" stroke="#f0f0f0" strokeWidth="1" />
        <line x1="0" y1="100" x2="700" y2="100" stroke="#f0f0f0" strokeWidth="1" />
        <line x1="0" y1="150" x2="700" y2="150" stroke="#f0f0f0" strokeWidth="1" />
        
        {/* Area fill */}
        <path
          d="M 0 120 Q 50 80, 100 90 T 200 70 Q 250 60, 300 80 T 400 100 Q 450 120, 500 60 T 600 80 Q 650 100, 700 90 L 700 200 L 0 200 Z"
          fill="url(#gradient)"
          opacity="0.3"
        />
        
        {/* Line */}
        <path
          d="M 0 120 Q 50 80, 100 90 T 200 70 Q 250 60, 300 80 T 400 100 Q 450 120, 500 60 T 600 80 Q 650 100, 700 90"
          fill="none"
          stroke="#6366f1"
          strokeWidth="3"
          strokeLinecap="round"
        />
        
        {/* Gradient definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Week labels */}
      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>Week 1</span>
        <span>Week 2</span>
        <span>Week 3</span>
        <span>Week 4</span>
      </div>
    </div>
  );
}

function BarChart() {
  const categories = [
    { name: "Electronics", value: 85 },
    { name: "Apparel", value: 75 },
    { name: "Home", value: 95 },
    { name: "Groceries", value: 65 },
  ];
  
  return (
    <div className="space-y-4">
      {categories.map((cat, idx) => (
        <div key={idx} className="space-y-2">
          <div className="h-20 bg-indigo-100 rounded-lg relative overflow-hidden">
            <div 
              className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg transition-all"
              style={{ height: `${cat.value}%` }}
            />
          </div>
          <p className="text-xs text-center text-gray-600 font-medium">{cat.name}</p>
        </div>
      ))}
    </div>
  );
}
