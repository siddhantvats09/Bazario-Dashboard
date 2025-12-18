"use client";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Link from "next/link";

export default function ProductDetailsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 mb-6 text-sm">
              <Link href="/dashboard" className="text-gray-500 hover:text-gray-700">Dashboard</Link>
              <span className="text-gray-400">/</span>
              <Link href="/product-list" className="text-gray-500 hover:text-gray-700">Products</Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">Classic Leather Jacket</span>
            </div>

            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-4xl font-bold text-gray-900">Classic Leather Jacket</h1>
                  <span className="px-3 py-1.5 rounded-full text-xs font-medium border bg-green-100 text-green-700 border-green-200">Active</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Product ID: #CLJ-00124</p>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors">
                  Deactivate
                </button>
                <button className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-600 transition-colors">
                  Edit Product
                </button>
              </div>
            </div>

          {/* Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Image */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Image</h3>
                <div
                  className="w-full min-h-[320px] rounded-lg bg-cover bg-center border border-gray-200"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDl1-4d_G_OnDhgi4vEFv0ke_RXjWMEY47J73CZJRaf4KcmBFJ8LCCaOFAhCGsCYoEs8VqW2aJIt997xfVeQFg5HcYW2yNOaSseJZV19fodMZgHpV8W4n3tmJTMCiYif8FAQpmWM8WlrVVcMVbG7fa89dyo--GV6cVcXalkOw5fKzkSMHMtjp43N9uQCJ4CiyEu6iTBK1FUezPVifDsjwvLD94B9pikjh6YjpWi9-oHnocFxYhM60ofUT94xDhTd0dlb6cBivNkJnk4")',
                  }}
                />
              </div>

              {/* Details */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Crafted from genuine leather, this classic jacket delivers a premium look and lasting comfort.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Leather', 'Jacket', "Men's Fashion", 'Outerwear'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 text-sm rounded-lg bg-gray-100 text-gray-700 border border-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col gap-6">
              {/* Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Selling Price</span>
                    <span className="font-bold text-gray-900 text-lg">$199.99</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">MRP</span>
                    <span className="line-through text-gray-400">$249.99</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Stock</span>
                    <span className="font-bold text-gray-900">124 units</span>
                  </div>
                </div>
              </div>

              {/* Ratings */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Ratings</h3>
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-gray-900">4.8</span>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map(star => (
                        <span key={star} className="material-symbols-outlined text-yellow-500 text-xl">star</span>
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm">(245 reviews)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </main>
      </div>
    </div>
  );
}
