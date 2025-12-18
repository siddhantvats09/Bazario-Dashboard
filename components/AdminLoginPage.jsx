"use client";

import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error] = useState(true);

  return (
    <div className={clsx('min-h-screen', 'flex', 'flex-col', 'bg-background-light', 'text-gray-900')}>
      <main className={clsx('flex', 'flex-1', 'items-center', 'justify-center', 'p-4', 'md:p-8')}>
        <div className={clsx('w-full', 'max-w-4xl', 'grid', 'grid-cols-1', 'md:grid-cols-2', 'rounded-2xl', 'shadow-xl', 'overflow-hidden', 'bg-white')}>

          {/* Left Panel */}
          <div className={clsx('hidden', 'md:flex', 'flex-col', 'items-center', 'justify-center', 'p-12', 'bg-gradient-to-br', 'from-indigo-50', 'to-purple-50')}>
            <div className={clsx('flex', 'items-center', 'gap-3', 'mb-3')}>
              <span className={clsx('material-symbols-outlined', 'text-primary', 'text-5xl', 'font-light')}>
                storefront
              </span>
              <h2 className={clsx('text-3xl', 'font-bold', 'text-primary')} >
                LocalBazaar
              </h2>
            </div>
            <p className={clsx('text-base', 'text-center', 'text-gray-600', 'mt-2')}>
              Empowering Local Commerce.
            </p>
          </div>

          {/* Right Panel */}
          <div className={clsx('flex', 'flex-col', 'justify-center', 'p-8', 'sm:p-12')}>
            <h1 className={clsx('text-3xl', 'font-bold', 'text-gray-900')}>Admin Login</h1>
            <p className={clsx('text-gray-500', 'text-sm', 'mt-2')}>
              Sign in to manage your LocalBazaar platform.
            </p>

            <div className={clsx('mt-8', 'space-y-5')}>
              {error && (
                <div className={clsx('flex', 'items-start', 'gap-3', 'rounded-lg', 'bg-red-50', 'border', 'border-red-200', 'p-4')}>
                  <span className={clsx('material-symbols-outlined', 'text-red-500', 'text-xl')}>
                    error
                  </span>
                  <p className={clsx('text-sm', 'text-red-700')}>
                    Invalid phone number or password. Please try again.
                  </p>
                </div>
              )}

              <form className="space-y-5">
                {/* Phone */}
                <div>
                  <label className={clsx('block', 'text-sm', 'font-semibold', 'mb-2', 'text-gray-900')}>
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className={clsx('material-symbols-outlined', 'absolute', 'left-4', 'top-1/2', '-translate-y-1/2', 'text-gray-400', 'text-xl')}>
                      call
                    </span>
                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      className={clsx('w-full', 'h-12', 'pl-12', 'pr-4', 'rounded-lg', 'border', 'border-gray-300', 'bg-white', 'text-gray-900', 'placeholder:text-gray-400', 'focus:outline-none', 'focus:ring-2', 'focus:ring-primary', 'focus:border-transparent')}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className={clsx('block', 'text-sm', 'font-semibold', 'mb-2', 'text-gray-900')}>
                    Password
                  </label>
                  <div className="relative">
                    <span className={clsx('material-symbols-outlined', 'absolute', 'left-4', 'top-1/2', '-translate-y-1/2', 'text-gray-400', 'text-xl')}>
                      lock
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className={clsx('w-full', 'h-12', 'pl-12', 'pr-12', 'rounded-lg', 'border', 'border-gray-300', 'bg-white', 'text-gray-900', 'placeholder:text-gray-400', 'focus:outline-none', 'focus:ring-2', 'focus:ring-primary', 'focus:border-transparent')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className={clsx('absolute', 'right-4', 'top-1/2', '-translate-y-1/2', 'text-gray-400', 'hover:text-gray-600')}
                    >
                      <span className={clsx('material-symbols-outlined', 'text-xl')}>
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Remember */}
                <div className={clsx('flex', 'justify-between', 'items-center', 'pt-1')}>
                  <label className={clsx('flex', 'items-center', 'gap-2', 'cursor-pointer')}>
                    <input
                      type="checkbox"
                      className={clsx('h-4', 'w-4', 'rounded', 'border-gray-300', 'text-primary', 'focus:ring-primary')}
                    />
                    <span className={clsx('text-sm', 'text-gray-700')}>
                      Remember Session
                    </span>
                  </label>
                  <a
                    href="#"
                    className={clsx('text-sm', 'text-primary', 'hover:underline', 'font-medium')}
                  >
                    Forgot Password?
                  </a>
                </div>

                <Link href="/dashboard">
                  <button
                    type="submit"
                    className={clsx('w-full', 'bg-primary', 'text-white', 'py-3', 'rounded-lg', 'font-semibold', 'hover:bg-primary-600', 'transition-colors', 'shadow-sm')}
                  >
                    Log In
                  </button>
                </Link>
              </form>
            </div>
          </div>
        </div>
      </main>

      <footer className={clsx('py-6', 'text-center', 'text-sm', 'text-gray-500')}>
        © 2024 LocalBazaar. All Rights Reserved.
      </footer>
    </div>
  );
}