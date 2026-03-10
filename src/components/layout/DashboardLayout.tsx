import { ReactNode } from "react";
import { Sidebar } from "@/src/components/layout/Sidebar";
import { Header } from "@/src/components/layout/Header";

type DashboardRole = "admin" | "user";

interface DashboardLayoutProps {
  children: ReactNode;
  role?: DashboardRole;
}

export function DashboardLayout({
  children,
  role = "user",
}: DashboardLayoutProps) {
  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-gray-50 via-white to-pink-50 text-gray-900 overflow-hidden">
      {/* Background blobs - decorative gradient elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-b from-pink-200/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-gradient-to-t from-purple-200/20 to-transparent rounded-full blur-3xl" />
      </div>

      {/* LEFT SIDE: SIDEBAR - Always visible on desktop, drawer on mobile */}
      <div className="hidden md:flex md:flex-col flex-shrink-0 w-72 relative z-50">
        <Sidebar role={role} />
      </div>

      {/* Mobile sidebar toggle (hidden on desktop) */}
      <div className="md:hidden fixed inset-0 z-40">
        <Sidebar role={role} />
      </div>

      {/* RIGHT SIDE: MAIN CONTENT - Takes remaining space */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        {/* Header - sticky at top */}
        <div className="flex-shrink-0 sticky top-0 z-[120]">
          <Header />
        </div>

        {/* Content area - scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8 max-w-7xl mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
