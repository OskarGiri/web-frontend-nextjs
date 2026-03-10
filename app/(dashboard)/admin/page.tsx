import { redirect } from "next/navigation";
import { serverFetch } from "@/lib/api/serverFetch";
import { API_ENDPOINTS } from "@/src/lib/endpoints";
import AdminDashboardClient from "./AdminDashboardClient";

export default async function AdminDashboardPage() {
  try {
    const me = await serverFetch<{ role?: string }>(API_ENDPOINTS.users.me, {
      method: "GET",
      includeAuth: true,
    });

    if (me?.role !== "admin") {
      redirect("/auth/admin-login");
    }
  } catch {
    redirect("/auth/admin-login");
  }

  return <AdminDashboardClient />;
}
