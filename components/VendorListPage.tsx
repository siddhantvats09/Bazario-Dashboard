"use client";

import Link from "next/link";
import Navbar from "./Navbar";

const vendors = [
  {
    name: "Green Thumb Gardens",
    phone: "(555) 123-4567",
    email: "contact@greenthumb.com",
    status: "Active",
    location: "Springfield, IL",
  },
  {
    name: "Artisan Breads Co.",
    phone: "(555) 987-6543",
    email: "info@artisanbreads.co",
    status: "Active",
    location: "Oak Brook, IL",
  },
  {
    name: "The Cozy Corner",
    phone: "(555) 234-5678",
    email: "support@cozycorner.com",
    status: "Inactive",
    location: "Shelbyville, IL",
  },
  {
    name: "Urban Pottery",
    phone: "(555) 345-6789",
    email: "sales@urbanpottery.net",
    status: "Active",
    location: "Naperville, IL",
  },
  {
    name: "Fresh Harvest Farms",
    phone: "(555) 456-7890",
    email: "orders@freshharvest.farm",
    status: "Flagged",
    location: "Rockford, IL",
  },
  {
    name: "Sunrise Coffee Roasters",
    phone: "(555) 567-1234",
    email: "hello@sunriseroasters.com",
    status: "Active",
    location: "Chicago, IL",
  },
];

export default function VendorListPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <Navbar></Navbar>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <h1 className="text-4xl font-bold text-gray-900">Vendors</h1>
          <Link href="create-vender">
          <button className="flex cursor-pointer items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-semibold hover:bg-primary-600 transition-colors">
            <span className="material-symbols-outlined text-xl">add</span>
            Add Vendor
          </button>
          </Link>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          {/* Search & Filters */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">search</span>
                <input
                  placeholder="Search by name, phone, or email..."
                  className="w-full h-11 pl-11 pr-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <button className="h-11 px-4 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
                Status: All
                <span className="material-symbols-outlined text-lg">expand_more</span>
              </button>
              <button className="h-11 px-4 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
                More Filters
                <span className="material-symbols-outlined text-lg">tune</span>
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {vendors.map((vendor, idx) => (
                     
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{vendor.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{vendor.phone}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{vendor.email}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={vendor.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{vendor.location}</td>
                    <td className="px-6 py-4 text-right">
                      <Link href="shop-details">
                      <button className="p-1.5 hover:bg-gray-400 cursor-pointer rounded-lg transition-colors">
                        <span className="material-symbols-outlined text-gray-600 text-xl">click</span>
                      </button>
                      </Link>
                    </td>
                   
                  </tr>
                  
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center">
            <p className="text-sm text-gray-600">Showing 1 to 6 of 24 vendors</p>
            <div className="flex gap-1">
              <button className="w-9 h-9 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                <span className="material-symbols-outlined text-gray-600 text-xl">chevron_left</span>
              </button>
              <button className="w-9 h-9 rounded-lg bg-primary text-white font-medium text-sm">1</button>
              <button className="w-9 h-9 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50">2</button>
              <button className="w-9 h-9 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50">3</button>
              <button className="w-9 h-9 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50">4</button>
              <button className="w-9 h-9 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                <span className="material-symbols-outlined text-gray-600 text-xl">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: any = {
    Active: "bg-green-100 text-green-700 border-green-200",
    Inactive: "bg-gray-100 text-gray-700 border-gray-200",
    Flagged: "bg-yellow-100 text-yellow-700 border-yellow-200",
  };

  return (
    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${map[status]}`}>
      {status}
    </span>
  );
}
