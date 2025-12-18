"use client";

import Link from "next/link";

function SidebarLink({ icon, label, link, active = false }: {
  icon: string;
  label: string;
  link: string;
  active?: boolean;
}) {
  return (
    <Link
      href={link}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
        active
          ? "bg-indigo-50 text-primary font-medium"
          : "text-gray-700 hover:bg-gray-50"
      }`}
    >
      <span className="material-symbols-outlined text-xl">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-52 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col h-screen">
      <div className="flex flex-col justify-between flex-grow p-4">
        {/* Top Section */}
        <div className="flex flex-col gap-6">
          {/* Admin Info */}
          <div className="flex gap-3 items-center px-2 pt-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-xl">person</span>
            </div>
            <div>
              <h1 className="text-gray-900 font-semibold text-sm">Admin Name</h1>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-1">
            <SidebarLink icon="dashboard" link="/dashboard" label="Dashboard" active />
            <SidebarLink icon="shopping_cart" link="/orders" label="Orders" />
            <SidebarLink icon="storefront" link="/venderlist" label="Vendors" />
            <SidebarLink icon="inventory_2" link="/product-list" label="Products" />
            <SidebarLink icon="star" link="/reviews" label="Reviews" />
            <SidebarLink icon="settings" link="/settings" label="Settings" />
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-3">
          <Link href="/create-vender">
            <button className="w-full cursor-pointer py-2.5 rounded-lg bg-primary text-white font-semibold text-sm hover:bg-primary-600 transition-colors">
              + New Vendor
            </button>
          </Link>
          <SidebarLink icon="help" link="/support" label="Support" />
          <SidebarLink icon="logout" link="/logout" label="Logout" />
        </div>
      </div>
    </aside>
  );
}
