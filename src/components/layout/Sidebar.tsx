"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Home,
  Flame,
  MessageCircle,
  User,
  Settings,
  Shield,
  LogOut,
  X,
  Menu,
} from "lucide-react";
import {
  SidebarItem,
  SidebarNavItem,
} from "@/src/components/layout/SidebarItem";
import { logoutAction } from "@/src/actions/auth/logoutAction";
import LogoIcon from "@/app/(public)/logo/icon.png";

type DashboardRole = "admin" | "user";

const USER_NAV_ITEMS: SidebarNavItem[] = [
  { label: "Home", href: "/home", icon: Home },
  { label: "Feed", href: "/feed", icon: Flame },
  { label: "Chat", href: "/chat", icon: MessageCircle },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

const ADMIN_NAV_ITEMS: SidebarNavItem[] = [
  { label: "Admin", href: "/admin", icon: Shield },
];

interface SidebarProps {
  role?: DashboardRole;
}

export function Sidebar({ role = "user" }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const navItems = role === "admin" ? ADMIN_NAV_ITEMS : USER_NAV_ITEMS;

  const handleLogout = () => {
    startTransition(async () => {
      const result = await logoutAction();
      if (result.success) {
        router.push("/login");
        router.refresh();
      }
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed left-4 top-4 z-50 inline-flex items-center justify-center rounded-md border border-gray-200 bg-white p-2 text-gray-700 shadow-sm"
        aria-label="Open sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed md:relative left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-gray-200 bg-white p-5 transition-transform duration-300 md:translate-x-0 shadow-lg md:shadow-none ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo Area */}
        <div className="mb-8 flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-md">
              <Image
                src={LogoIcon}
                alt="Blink logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-xl font-bold bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent">
              Blink
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="md:hidden rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 transition-colors"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <SidebarItem
              key={item.href}
              item={item}
              onNavigate={() => setMobileOpen(false)}
            />
          ))}
        </nav>

        {/* Logout Button */}
        <div className="border-t border-gray-100 pt-4">
          <button
            type="button"
            onClick={handleLogout}
            disabled={isPending}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-all duration-200 disabled:opacity-60 group"
          >
            <LogOut className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>{isPending ? "Logging out..." : "Logout"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
