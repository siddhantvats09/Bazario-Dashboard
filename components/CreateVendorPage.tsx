"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "./Navbar";

export default function CreateVendorPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
     <Navbar></Navbar>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/venderlist">
            <button className="p-2 hover:bg-gray-200 rounded-lg">
              <span className="material-symbols-outlined text-gray-700">arrow_back</span>
            </button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Create New Vendor</h1>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <form className="p-8 space-y-8">
            {/* Basic Info Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Basic Information
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                This information will be displayed publicly so be careful what you share.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Vendor Name*" placeholder="Enter vendor name" required />
                <Input label="Phone Number*" placeholder="Enter phone number" type="tel" required />
                <Input label="City*" placeholder="Enter city" required />
                <Input label="State*" placeholder="Enter state" required />

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Role
                  </label>
                  <input
                    disabled
                    value="Vendor"
                    className="w-full h-12 rounded-lg border border-gray-300 bg-gray-50 px-4 text-sm text-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* Credentials Section */}
            <div className="border-t border-gray-200 pt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Optional Account Credentials
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Provide an email and password to allow this vendor to log in.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Email (Optional)" placeholder="Enter email address" type="email" />

                <div className="relative">
                  <Input
                    label="Password (Optional)"
                    placeholder="Create a password"
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 bottom-4 text-gray-400 hover:text-gray-600"
                  >
                    <span className="material-symbols-outlined text-xl">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
              <Link href="/venderlist">
                <button type="button" className="px-5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </Link>
              <button type="submit" className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-600 transition-colors">
                Create Vendor
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <label className="flex flex-col">
      <span className="block text-sm font-semibold text-gray-900 mb-2">
        {label}
      </span>
      <input
        {...props}
        className="w-full h-12 rounded-lg border border-gray-300 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />
    </label>
  );
}
