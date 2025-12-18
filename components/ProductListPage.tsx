"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Link from "next/link";

const products = [
    { name: "Organic Tomatoes", shop: "Green Grocers", category: "Produce", price: "$5.99", stock: "150", status: "Active", rating: "4.8" },
    { name: "Sourdough Bread", shop: "Artisan Bakes", category: "Bakery", price: "$7.50", stock: "45", status: "Active", rating: "4.9" },
    { name: "Vintage T-Shirt", shop: "Retro Threads", category: "Apparel", price: "$25.00", stock: "0", status: "Inactive", rating: "4.5" },
    { name: "Handmade Pottery", shop: "Urban Pottery", category: "Home Decor", price: "$45.00", stock: "12", status: "Active", rating: "4.7" },
    { name: "Fresh Coffee Beans", shop: "Sunrise Roasters", category: "Beverages", price: "$18.99", stock: "89", status: "Active", rating: "4.9" },
    { name: "Organic Honey", shop: "Fresh Harvest Farms", category: "Produce", price: "$12.50", stock: "34", status: "Active", rating: "4.6" },
];

export default function ProductListPage() {
    const [search, setSearch] = useState("");

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Navigation */}
            <Navbar />

            {/* Main Content */}
            <div className="max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900">Products</h1>
                        <p className="text-gray-500 text-sm mt-1">Manage and organize all products</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors">
                            Bulk Actions
                        </button>
                        <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-semibold hover:bg-primary-600 transition-colors">
                            <span className="material-symbols-outlined text-xl">add</span>
                            Add Product
                        </button>
                    </div>
                </div>

                {/* Table Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                    {/* Search & Filters */}
                    <div className="p-6 border-b border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                            <div className="md:col-span-2 relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">search</span>
                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search by product name..."
                                    className="w-full h-11 pl-11 pr-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                            </div>
                            <FilterButton label="Category" />
                            <FilterButton label="Status" />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="px-6 py-3 text-left">
                                        <input type="checkbox" className="rounded border-gray-300" />
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Shop</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Rating</th>
                                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {products.map((product, idx) => (


                                    <ProductRow key={idx} {...product} />


                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center">
                        <p className="text-sm text-gray-600">Showing 1 to 6 of 24 products</p>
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

function FilterButton({ label }: any) {
    return (
        <button className="h-11 px-4 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 flex items-center justify-between gap-2">
            {label}
            <span className="material-symbols-outlined text-lg">expand_more</span>
        </button>
    );
}

function ProductRow({ name, shop, category, price, stock, status, rating }: any) {
    const isLowStock = parseInt(stock) === 0;

    return (
        <tr className="hover:bg-gray-50">

            <td className="px-6 py-4">
                <input type="checkbox" className="rounded border-gray-300" />
            </td>
            <td className="px-6 py-4 text-sm font-medium text-gray-900">{name}</td>
            <td className="px-6 py-4 text-sm text-gray-600">{shop}</td>
            <td className="px-6 py-4 text-sm text-gray-600">{category}</td>
            <td className="px-6 py-4 text-sm font-semibold text-gray-900">{price}</td>
            <td className="px-6 py-4 text-sm text-gray-600">
                <span className={isLowStock ? "text-red-600 font-medium" : ""}>
                    {stock}
                </span>
            </td>
            <td className="px-6 py-4">
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${status === "Active"
                        ? "bg-green-100 text-green-700 border-green-200"
                        : "bg-gray-100 text-gray-700 border-gray-200"
                    }`}>
                    {status}
                </span>
            </td>
            <td className="px-6 py-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-yellow-500 text-base">star</span>
                    {rating}
                </div>
            </td>
            <td className="px-6 py-4 text-right">
                <Link href='product-details'>
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <span className="material-symbols-outlined text-gray-600 text-xl">more_horiz</span>
                    </button>
                </Link>
            </td>
        </tr>
    );
}
