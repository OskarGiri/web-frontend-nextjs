"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Eye,
  Pencil,
  RefreshCw,
  Shield,
  Trash2,
  Users,
  UserX,
} from "lucide-react";
import {
  AdminUser,
  deleteAdminUserAction,
  getAdminUserDetailAction,
  getAdminUsersAction,
  updateAdminUserAction,
} from "@/lib/actions/adminUserActions";
import {
  Avatar,
  Badge,
  Button,
  DashboardCard,
  Modal,
  SectionHeader,
} from "@/app/ui/components";

type EditFormState = {
  userId: string;
  username: string;
  email: string;
  fullName: string;
  dob: string;
  gender: string;
  lookingFor: string;
  role: "user" | "admin";
  status: "active" | "banned";
};

function formatDate(value: string): string {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString();
}

function toEditForm(user: AdminUser): EditFormState {
  return {
    userId: user.id,
    username: user.username || "",
    email: user.email || "",
    fullName: user.fullName || "",
    dob: user.dob || "",
    gender: user.gender || "",
    lookingFor: user.lookingFor || "",
    role: user.role,
    status: user.status,
  };
}

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewingUser, setViewingUser] = useState<AdminUser | null>(null);
  const [isLoadingUserDetails, setIsLoadingUserDetails] = useState(false);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState<EditFormState | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter((user) => user.status === "active").length;
    const banned = users.filter((user) => user.status === "banned").length;
    const admins = users.filter((user) => user.role === "admin").length;

    return { total, active, banned, admins };
  }, [users]);

  async function loadUsers(showRefreshSpinner = false) {
    if (showRefreshSpinner) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    setError(null);

    const result = await getAdminUsersAction();
    if (!result.success || !result.data) {
      setError(result.error || "Failed to load users");
    } else {
      setUsers(result.data);
    }

    setIsLoading(false);
    setIsRefreshing(false);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleViewUser(userId: string) {
    setViewModalOpen(true);
    setIsLoadingUserDetails(true);
    setViewingUser(null);

    const result = await getAdminUserDetailAction(userId);
    if (!result.success || !result.data) {
      setError(result.error || "Failed to load user details");
      setViewModalOpen(false);
    } else {
      setViewingUser(result.data);
    }

    setIsLoadingUserDetails(false);
  }

  async function handleOpenEdit(userId: string) {
    setEditModalOpen(true);
    setEditError(null);
    setIsLoadingUserDetails(true);
    setEditForm(null);

    const result = await getAdminUserDetailAction(userId);
    if (!result.success || !result.data) {
      setEditError(result.error || "Failed to load user details");
    } else {
      setEditForm(toEditForm(result.data));
    }

    setIsLoadingUserDetails(false);
  }

  async function handleSaveEdit() {
    if (!editForm) return;

    setIsSavingEdit(true);
    setEditError(null);

    const result = await updateAdminUserAction({
      userId: editForm.userId,
      username: editForm.username,
      email: editForm.email,
      fullName: editForm.fullName,
      dob: editForm.dob,
      gender: editForm.gender,
      lookingFor: editForm.lookingFor,
      role: editForm.role,
      status: editForm.status,
    });

    if (!result.success || !result.data) {
      setEditError(result.error || "Failed to update user");
      setIsSavingEdit(false);
      return;
    }

    setUsers((previous) =>
      previous.map((item) =>
        item.id === result.data?.id ? result.data : item,
      ),
    );

    setEditModalOpen(false);
    setEditForm(null);
    setIsSavingEdit(false);
  }

  function handleOpenDelete(user: AdminUser) {
    setDeleteTarget(user);
    setDeleteError(null);
    setDeleteModalOpen(true);
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;

    setIsDeleting(true);
    setDeleteError(null);

    const result = await deleteAdminUserAction(deleteTarget.id);
    if (!result.success) {
      setDeleteError(result.error || "Failed to delete user");
      setIsDeleting(false);
      return;
    }

    setUsers((previous) =>
      previous.filter((item) => item.id !== deleteTarget.id),
    );
    setDeleteModalOpen(false);
    setDeleteTarget(null);
    setIsDeleting(false);
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="w-full h-12 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
        <div className="w-full h-72 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Admin Dashboard"
        subtitle="Manage registered users, account roles, and moderation status"
        icon={<Shield className="h-6 w-6 text-pink-600" />}
        action={
          <Button
            variant="outline"
            size="sm"
            onClick={() => loadUsers(true)}
            disabled={isRefreshing}
            className="rounded-xl"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <DashboardCard variant="elevated" className="p-5">
          <p className="text-sm text-gray-600 mb-2">Total Users</p>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-gray-700" />
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          </div>
        </DashboardCard>

        <DashboardCard
          variant="elevated"
          className="p-5 border-l-4 border-green-500"
        >
          <p className="text-sm text-green-700 mb-2">Active</p>
          <p className="text-2xl font-bold text-green-700">{stats.active}</p>
        </DashboardCard>

        <DashboardCard
          variant="elevated"
          className="p-5 border-l-4 border-red-500"
        >
          <p className="text-sm text-red-700 mb-2">Banned</p>
          <div className="flex items-center gap-2">
            <UserX className="h-5 w-5 text-red-600" />
            <p className="text-2xl font-bold text-red-700">{stats.banned}</p>
          </div>
        </DashboardCard>

        <DashboardCard
          variant="elevated"
          className="p-5 border-l-4 border-blue-500"
        >
          <p className="text-sm text-blue-700 mb-2">Admins</p>
          <p className="text-2xl font-bold text-blue-700">{stats.admins}</p>
        </DashboardCard>
      </div>

      {error && (
        <DashboardCard
          variant="default"
          className="border-l-4 border-red-500 p-5"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <p className="font-semibold text-red-900">
                Unable to load admin data
              </p>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        </DashboardCard>
      )}

      <DashboardCard variant="elevated" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px]">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  User
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50/70 transition-colors"
                >
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={user.photos?.[0]}
                        name={user.fullName || user.username}
                        size="sm"
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {user.fullName || user.username}
                        </p>
                        <p className="text-xs text-gray-500">
                          @{user.username}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-700">
                    {user.email}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <Badge variant={user.role === "admin" ? "blue" : "default"}>
                      {user.role}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <Badge
                      variant={user.status === "active" ? "success" : "danger"}
                    >
                      {user.status}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600">
                    {formatDate(user.createdAt)}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleViewUser(user.id)}
                        title="View user"
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-600 hover:text-blue-700 hover:border-blue-200 hover:bg-blue-50 transition"
                      >
                        <Eye className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenEdit(user.id)}
                        title="Edit user"
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-600 hover:text-amber-700 hover:border-amber-200 hover:bg-amber-50 transition"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenDelete(user)}
                        title="Delete user"
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-600 hover:text-red-700 hover:border-red-200 hover:bg-red-50 transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {users.length === 0 && !error && (
        <DashboardCard variant="elevated" className="p-10 text-center">
          <p className="font-semibold text-gray-700">
            No registered users found.
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Once users sign up, they will appear in this table.
          </p>
        </DashboardCard>
      )}

      <Modal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        title="User Details"
        size="lg"
      >
        {isLoadingUserDetails ? (
          <p className="text-sm text-gray-600">Loading user details...</p>
        ) : viewingUser ? (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar
                src={viewingUser.photos?.[0]}
                name={viewingUser.fullName || viewingUser.username}
                size="md"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {viewingUser.fullName || viewingUser.username}
                </h3>
                <p className="text-sm text-gray-600">@{viewingUser.username}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Email
                </p>
                <p className="text-sm text-gray-800 mt-1">
                  {viewingUser.email || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Role
                </p>
                <p className="text-sm text-gray-800 mt-1">{viewingUser.role}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Status
                </p>
                <p className="text-sm text-gray-800 mt-1">
                  {viewingUser.status}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Created
                </p>
                <p className="text-sm text-gray-800 mt-1">
                  {formatDate(viewingUser.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Date of Birth
                </p>
                <p className="text-sm text-gray-800 mt-1">
                  {viewingUser.dob || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Gender
                </p>
                <p className="text-sm text-gray-800 mt-1">
                  {viewingUser.gender || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Looking For
                </p>
                <p className="text-sm text-gray-800 mt-1">
                  {viewingUser.lookingFor || "-"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Photos
                </p>
                <p className="text-sm text-gray-800 mt-1">
                  {viewingUser.photos.length}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-red-600">Unable to load user details.</p>
        )}
      </Modal>

      <Modal
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setEditError(null);
          setEditForm(null);
        }}
        title="Edit User"
        size="lg"
      >
        {isLoadingUserDetails ? (
          <p className="text-sm text-gray-600">Loading user details...</p>
        ) : editForm ? (
          <div className="space-y-4">
            {editError && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {editError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="edit-username"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Username
                </label>
                <input
                  id="edit-username"
                  value={editForm.username}
                  onChange={(event) =>
                    setEditForm((previous) =>
                      previous
                        ? { ...previous, username: event.target.value }
                        : previous,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  id="edit-email"
                  type="email"
                  value={editForm.email}
                  onChange={(event) =>
                    setEditForm((previous) =>
                      previous
                        ? { ...previous, email: event.target.value }
                        : previous,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-full-name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full name
                </label>
                <input
                  id="edit-full-name"
                  value={editForm.fullName}
                  onChange={(event) =>
                    setEditForm((previous) =>
                      previous
                        ? { ...previous, fullName: event.target.value }
                        : previous,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-dob"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Date of birth
                </label>
                <input
                  id="edit-dob"
                  value={editForm.dob}
                  onChange={(event) =>
                    setEditForm((previous) =>
                      previous
                        ? { ...previous, dob: event.target.value }
                        : previous,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-gender"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Gender
                </label>
                <input
                  id="edit-gender"
                  value={editForm.gender}
                  onChange={(event) =>
                    setEditForm((previous) =>
                      previous
                        ? { ...previous, gender: event.target.value }
                        : previous,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-looking-for"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Looking for
                </label>
                <input
                  id="edit-looking-for"
                  value={editForm.lookingFor}
                  onChange={(event) =>
                    setEditForm((previous) =>
                      previous
                        ? { ...previous, lookingFor: event.target.value }
                        : previous,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-role"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Role
                </label>
                <select
                  id="edit-role"
                  value={editForm.role}
                  onChange={(event) =>
                    setEditForm((previous) =>
                      previous
                        ? {
                            ...previous,
                            role: event.target.value as "user" | "admin",
                          }
                        : previous,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none"
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="edit-status"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Status
                </label>
                <select
                  id="edit-status"
                  value={editForm.status}
                  onChange={(event) =>
                    setEditForm((previous) =>
                      previous
                        ? {
                            ...previous,
                            status: event.target.value as "active" | "banned",
                          }
                        : previous,
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none"
                >
                  <option value="active">active</option>
                  <option value="banned">banned</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => setEditModalOpen(false)}
                disabled={isSavingEdit}
              >
                Cancel
              </Button>
              <Button onClick={handleSaveEdit} disabled={isSavingEdit}>
                {isSavingEdit ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-red-600">
            Unable to load editable user data.
          </p>
        )}
      </Modal>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setDeleteError(null);
          setDeleteTarget(null);
        }}
        title="Delete User"
      >
        <div className="space-y-4">
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-sm font-semibold text-red-900">
              This action cannot be undone.
            </p>
            <p className="text-sm text-red-700 mt-1">
              {deleteTarget
                ? `Delete ${deleteTarget.fullName || deleteTarget.username} and their related swipes, matches, and messages?`
                : "Delete this user account?"}
            </p>
          </div>

          {deleteError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {deleteError}
            </div>
          )}

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setDeleteModalOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isDeleting ? "Deleting..." : "Delete user"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
