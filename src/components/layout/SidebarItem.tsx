"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon } from "lucide-react";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface SidebarItemProps {
  item: SidebarNavItem;
  onNavigate?: () => void;
}

export function SidebarItem({ item, onNavigate }: SidebarItemProps) {
  const pathname = usePathname();

  // Check if current path matches the item href
  const isActive =
    pathname === item.href ||
    // For nested routes like /chat/123, match /chat
    (item.href !== "/home" &&
      item.href !== "/" &&
      pathname.startsWith(item.href));

  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 group ${
        isActive
          ? "bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-md hover:shadow-lg"
          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      {/* Glow effect on active */}
      {isActive && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500 to-pink-600 opacity-0 blur group-hover:opacity-30 transition-opacity duration-300 -z-10" />
      )}

      <Icon
        className={`h-5 w-5 transition-all duration-200 ${isActive ? "group-hover:scale-110" : "group-hover:scale-105"}`}
      />
      <span>{item.label}</span>

      {/* Active indicator dot */}
      {isActive && (
        <div className="ml-auto h-2 w-2 rounded-full bg-white opacity-60 shadow-md" />
      )}
    </Link>
  );
}
