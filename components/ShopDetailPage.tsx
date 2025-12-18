"use client";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Link from "next/link";

export default function ShopDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-6 text-sm">
            <Link href="/dashboard" className="text-gray-500 hover:text-gray-700">Dashboard</Link>
            <span className="text-gray-400">/</span>
            <Link href="/venderlist" className="text-gray-500 hover:text-gray-700">Vendors</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">The Corner Store</span>
          </div>

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">The Corner Store</h1>
              <p className="text-gray-500 text-sm mt-1">Details and management options for this shop.</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors">
                Contact Owner
              </button>
              <button className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-600 transition-colors">
                Edit Shop Details
              </button>
            </div>
          </div>

          {/* Status Chips */}
          <div className="flex gap-3 flex-wrap mb-8">
            <Chip label="Verified" color="green" icon="verified" />
            <Chip label="Featured" color="blue" icon="star" />
            <Chip label="Active" color="green" />
            <Chip label="Gold Tier" color="yellow" />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Stats */}
              <div className="grid md:grid-cols-3 gap-4">
                <Stat title="Total Revenue" value="$74,832.50" />
                <Stat title="Total Orders" value="2,150" />
                <Stat title="Average Rating" value="4.8" icon="star" />
              </div>

              {/* Tabs */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="border-b border-gray-200 px-6 pt-6 pb-0 flex gap-6 text-sm overflow-x-auto">
                  <Tab active label="Images & Content" />
                  <Tab label="Delivery Settings" />
                  <Tab label="Orders" />
                  <Tab label="Activity Log" />
                </div>

                {/* Images */}
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <ImageCard src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmKc6uuE8hiQHLXPiI9t1pI6UV2lPDGPh5DkGiqGc_dKFiLl0A3EYb_vVBmlY7ATv-wKngCYWuzst5rfSdkKB9Z5yVW_P4Z8XWhodEilYqzXaLzsJ4CnkfnyNuISrR2yU0HcVlsHAJIGAJY8od0vb6agN3R_ntNOBCK2qCJ_5FSFMd2ZqDiWDDZSedI9xmRZAgGRM0Kp3lpizaUZmWpQ9dAO5sfO92gHG7f08hchU0P4b7gwU65Ezape_7d0dBHpWj66dR66721kPc" />
                    <ImageCard src="https://lh3.googleusercontent.com/aida-public/AB6AXuB23LSK5Kp1SPARyuezbWeWOPwfTapwEigtKQ0Zpk78ukOZ74xuFQ6e_7RWrukWCdGttUKuvPT1Ixbthd48kd5Rs7SQfFHLVWTjluSzb2QH81nGHvuJwev0qCxkFrApfvOuMlkDLv0HQ6tuqOZF70fugIm2fpFpTA_7vIhMFjHuG6E-sn4-rQq8jOLUZHORETWQdlUaOGO_D1iWJiJMwXESlUWKp0yW2JvcGMhqtHQDhosmz5_5XrRntdUW9sb_1xxISqM3d-DXbr5D" />
                    <ImageCard src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVxQk-G0_ON6j0RHKdFFIGQM85HvbTdMTuLvIFDCG7UD0xO2QcL_NQNF6iOfgrRLmK_7cPC5hlWnq3O1EsQMuuQLQ0cTWs4KSha5q4dHgYVnFpNiNCUGjlmREoZ4dDIDDa1D7zPQn_EPLF9WC42MbUMPx0m1_aXXCmowAPEwfQyEN_6tTBM09xOF3Lxjs91FjRyRgYsng5tMgLrW5s2XX-7uDHjwkY3BeOE6PvQ_w8gEoDVNjrFk8qO8I4QvVR0-BG8ypWSn42FAoF" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col gap-6">
              <QuickActions />
              <ShopInfo />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function Chip({ label, color = "gray", icon }: any) {
  const colorMap: any = {
    green: "bg-green-100 text-green-700 border-green-200",
    blue: "bg-blue-100 text-blue-700 border-blue-200",
    yellow: "bg-yellow-100 text-yellow-700 border-yellow-200",
    gray: "bg-gray-100 text-gray-700 border-gray-200",
  };
  
  return (
    <div className={`px-3 py-1.5 rounded-full flex items-center gap-2 border text-xs font-medium ${colorMap[color]}`}>
      {icon && <span className="material-symbols-outlined text-sm">{icon}</span>}
      {label}
    </div>
  );
}

function Stat({ title, value, icon }: any) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <p className="text-gray-500 text-sm mb-2">{title}</p>
      <div className="flex items-center gap-2">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        {icon && <span className="material-symbols-outlined text-yellow-500 text-2xl">{icon}</span>}
      </div>
    </div>
  );
}

function Tab({ label, active }: any) {
  return (
    <button className={`pb-3 border-b-2 whitespace-nowrap ${active ? "border-primary text-primary font-semibold" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
      {label}
    </button>
  );
}

function ImageCard({ src }: any) {
  return (
    <div className="group relative rounded-lg overflow-hidden border border-gray-200">
      <img src={src} alt="Shop" className="aspect-square w-full object-cover" />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity">
        <button className="h-10 w-10 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors">
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
        <button className="h-10 w-10 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition-colors">
          <span className="material-symbols-outlined text-xl">check</span>
        </button>
      </div>
    </div>
  );
}

function QuickActions() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="space-y-4">
        {['Activate Shop', 'Verify Shop', 'Feature Shop'].map((item) => (
          <div key={item} className="flex items-center justify-between">
            <span className="text-sm text-gray-700">{item}</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShopInfo() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Shop Info</h3>
      <div className="space-y-4">
        <InfoRow icon="person" label="Owner" value="Jane Smith" />
        <InfoRow icon="category" label="Category" value="Grocery" />
        <InfoRow icon="call" label="Phone" value="+1 (555) 123-4567" />
        <InfoRow icon="mail" label="Email" value="contact@thecorner.store" />
        <InfoRow icon="location_on" label="Address" value="456 Oak Avenue, Springfield" />
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: any) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <span className="material-symbols-outlined text-gray-400 text-xl">{icon}</span>
      <div className="flex-1">
        <p className="text-gray-500 text-xs mb-0.5">{label}</p>
        <p className="font-medium text-gray-900">{value}</p>
      </div>
    </div>
  );
}
