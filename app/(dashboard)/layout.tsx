import { ReactNode } from "react";
import { DashboardLayout } from "@/src/components/layout/DashboardLayout";
import { serverFetch } from "@/lib/api/serverFetch";
import { API_ENDPOINTS } from "@/src/lib/endpoints";

type DashboardRole = "admin" | "user";

export default async function DashboardGroupLayout({
  children,
}: {
  children: ReactNode;
}) {
  let role: DashboardRole = "user";

  try {
    const me = await serverFetch<{ role?: string }>(API_ENDPOINTS.users.me, {
      method: "GET",
      includeAuth: true,
    });

    if (me?.role === "admin") {
      role = "admin";
    }
  } catch {
    role = "user";
  }

  return <DashboardLayout role={role}>{children}</DashboardLayout>;
}
