"use client";

import { useState } from "react";
import { Flag, CheckCircle, XCircle, Clock, Shield } from "lucide-react";
import { Button, DashboardCard, SectionHeader } from "@/app/ui/components";

interface Report {
  id: string;
  reportedUser: string;
  reportedBy: string;
  reason: string;
  status: "pending" | "reviewed" | "resolved" | "dismissed";
  createdAt: Date;
  description: string;
}

const MOCK_REPORTS: Report[] = [
  {
    id: "1",
    reportedUser: "john_doe",
    reportedBy: "jane_smith",
    reason: "Inappropriate content",
    status: "pending",
    createdAt: new Date(Date.now() - 2 * 3600000),
    description: "User uploaded inappropriate photos",
  },
  {
    id: "2",
    reportedUser: "alex_walker",
    reportedBy: "emily_brown",
    reason: "Harassment",
    status: "reviewed",
    createdAt: new Date(Date.now() - 24 * 3600000),
    description: "Multiple inappropriate messages",
  },
  {
    id: "3",
    reportedUser: "mike_wilson",
    reportedBy: "sarah_jones",
    reason: "Fake profile",
    status: "resolved",
    createdAt: new Date(Date.now() - 48 * 3600000),
    description: "Photos do not match user description",
  },
];

export default function ModerationPage() {
  const [reports, setReports] = useState<Report[]>(MOCK_REPORTS);
  const [filter, setFilter] = useState<
    "all" | "pending" | "reviewed" | "resolved"
  >("all");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case "reviewed":
        return <Clock className="h-4 w-4 text-blue-600" />;
      case "resolved":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "dismissed":
        return <XCircle className="h-4 w-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-50 border-yellow-200 text-yellow-800";
      case "reviewed":
        return "bg-blue-50 border-blue-200 text-blue-800";
      case "resolved":
        return "bg-green-50 border-green-200 text-green-800";
      case "dismissed":
        return "bg-gray-50 border-gray-200 text-gray-800";
      default:
        return "bg-gray-50 border-gray-200 text-gray-800";
    }
  };

  const filteredReports =
    filter === "all" ? reports : reports.filter((r) => r.status === filter);

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Moderation"
        subtitle="Manage user reports and maintain community standards"
        icon={<Shield className="h-6 w-6 text-pink-600" />}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <DashboardCard variant="elevated" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100" />
          <div className="relative z-10">
            <p className="text-sm font-medium text-gray-600 mb-3 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-gray-400" />
              Total Reports
            </p>
            <p className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              {reports.length}
            </p>
          </div>
        </DashboardCard>
        <DashboardCard
          variant="elevated"
          className="relative overflow-hidden border-l-4 border-yellow-500"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-yellow-100" />
          <div className="relative z-10">
            <p className="text-sm font-medium text-yellow-700 mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Pending
            </p>
            <p className="text-3xl font-bold text-yellow-600">
              {reports.filter((r) => r.status === "pending").length}
            </p>
          </div>
        </DashboardCard>
        <DashboardCard
          variant="elevated"
          className="relative overflow-hidden border-l-4 border-blue-500"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100" />
          <div className="relative z-10">
            <p className="text-sm font-medium text-blue-700 mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Reviewed
            </p>
            <p className="text-3xl font-bold text-blue-600">
              {reports.filter((r) => r.status === "reviewed").length}
            </p>
          </div>
        </DashboardCard>
        <DashboardCard
          variant="elevated"
          className="relative overflow-hidden border-l-4 border-green-500"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100" />
          <div className="relative z-10">
            <p className="text-sm font-medium text-green-700 mb-3 flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Resolved
            </p>
            <p className="text-3xl font-bold text-green-600">
              {reports.filter((r) => r.status === "resolved").length}
            </p>
          </div>
        </DashboardCard>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {["all", "pending", "reviewed", "resolved"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
              filter === f
                ? "bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-md hover:shadow-lg"
                : "bg-white border border-gray-300 text-gray-700 hover:border-pink-300 hover:text-gray-900"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Reports Table */}
      <DashboardCard variant="elevated" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Reported User
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Reported By
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Reason
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  className="hover:bg-gray-50/50 transition group"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center text-white font-bold text-xs shadow-md group-hover:shadow-lg transition">
                        {report.reportedUser.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-900">
                        {report.reportedUser}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {report.reportedBy}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-100 to-red-100 text-red-800 text-xs font-semibold border border-red-200">
                      <Flag className="h-3.5 w-3.5" />
                      {report.reason}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusColor(report.status)}`}
                    >
                      {getStatusIcon(report.status)}
                      {report.status.charAt(0).toUpperCase() +
                        report.status.slice(1)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex gap-2">
                      <button className="text-xs py-1.5 px-3 bg-gradient-to-r from-blue-100 to-blue-100 text-blue-700 rounded-lg hover:from-blue-200 hover:to-blue-200 transition font-medium border border-blue-200">
                        Review
                      </button>
                      <button className="text-xs py-1.5 px-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium border border-gray-300">
                        Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {filteredReports.length === 0 && (
        <DashboardCard variant="elevated" className="text-center py-12">
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center mb-4 shadow-lg">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-gray-600 font-semibold mb-2 text-lg">
              No reports found
            </p>
            <p className="text-sm text-gray-500">
              There are no {filter !== "all" ? filter : ""} reports to display
            </p>
          </div>
        </DashboardCard>
      )}
    </div>
  );
}

