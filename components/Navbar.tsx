"use client";

import Link from "next/link";
import clsx from "clsx";

export default function Navbar() {
  return (
    <nav className={clsx('bg-white', 'dark:bg-background-dark', 'border-b', 'border-gray-200', 'dark:border-gray-700', 'px-6', 'py-3')}>
      <div className={clsx('flex', 'items-center', 'justify-between')}>
        {/* Left Section */}
        <div className={clsx('flex', 'items-center', 'gap-8')}>
          {/* Logo */}
            <Link href="/dashboard">
          <div className={clsx('flex', 'items-center', 'gap-2')}>
              <div className={clsx('w-8', 'h-8', 'bg-primary', 'rounded', 'flex', 'items-center', 'justify-center')}>
                <span className={clsx('material-symbols-outlined', 'text-white', 'text-xl')}>
                  storefront
                </span>
              </div>
              <span className={clsx('font-bold', 'text-lg', 'text-gray-900', 'dark:text-white')}>
                LocalBazaar

                <span className={clsx('text-gray-400', 'font-normal', 'text-sm', 'ml-4')}>
                  Dashboard
                </span>

              </span>
          </div>
            </Link>

          {/* Nav Links */}
          <div className={clsx('hidden', 'md:flex', 'items-center', 'gap-6', 'text-sm')}>
            {/* <NavLink label="Orders" link="/orders" /> */}
            <NavLink label="Vendors" link="/venderlist" />
            <NavLink label="Customers" link="/customers" />
            <NavLink label="Settings" link="/settings" />
          </div>
        </div>

        {/* Right Section */}
        <div className={clsx('flex', 'items-center', 'gap-4')}>
          <IconButton icon="notifications" />
          <IconButton icon="help" />

          {/* Profile */}
          <div className={clsx('w-9', 'h-9', 'rounded-full', 'bg-gradient-to-br', 'from-yellow-400', 'to-orange-500', 'flex', 'items-center', 'justify-center')}>
            <span className={clsx('material-symbols-outlined', 'text-white', 'text-lg')}>
              person
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}

/* ---------- Sub Components ---------- */

function NavLink({
  label,
  active = false,
  link
}: {
  label: string;
  link: string;
  active?: boolean;
}) {
  return (
    <Link
      href={link}
      className={`${active
          ? "text-primary font-semibold"
          : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
        }`}
    >
      {label}
    </Link>
  );
}

function IconButton({ icon }: { icon: string }) {
  return (
    <button className={clsx('p-2', 'hover:bg-gray-100', 'dark:hover:bg-gray-800', 'rounded-lg')}>
      <span className={clsx('material-symbols-outlined', 'text-gray-600', 'dark:text-gray-300')}>
        {icon}
      </span>
    </button>
  );
}
