"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Shield, UserCheck, UserX } from "lucide-react";
import {
  createAdminUser,
  listAdminUsers,
  updateAdminUser,
  type AdminManagedUser,
  type AdminRoleDefinition,
} from "@/services/admin/user.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import type { UsersManagerClientProps } from "./UsersManagerClient.types";
import styles from "./UsersManagerClient.module.scss";

export function UsersManagerClient({
  currentUserId,
  currentRoleType,
}: UsersManagerClientProps) {
  const { showToast } = useToast();
  const [users, setUsers] = useState<AdminManagedUser[]>([]);
  const [roles, setRoles] = useState<AdminRoleDefinition[]>([]);
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<AdminManagedUser | null>(null);
  const [saving, setSaving] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [roleId, setRoleId] = useState<number>(0);

  const loadData = useCallback(async () => {
    setLoading(true);
    const res = await listAdminUsers();
    if (res.ok && res.data) {
      setUsers(res.data.users);
      setRoles(res.data.roles);
      if (res.data.roles.length > 0 && !roleId) {
        setRoleId(res.data.roles[0].id);
      }
    } else {
      showToast({
        variant: "error",
        title: "Failed to load users",
        description: res.error?.message,
      });
    }
    setLoading(false);
  }, [roleId, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleCreate = async () => {
    if (!username.trim() || !email.trim() || password.length < 8 || !roleId) {
      showToast({
        variant: "warning",
        title: "Validation required",
        description: "Username, valid email, role, and password (min 8 chars) are required.",
      });
      return;
    }

    setSaving(true);
    const res = await createAdminUser({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
      roleId,
    });
    setSaving(false);

    if (!res.ok) {
      showToast({ variant: "error", title: "Creation failed", description: res.error?.message });
      return;
    }

    showToast({ variant: "success", title: "Admin user created" });
    setCreateOpen(false);
    setUsername("");
    setEmail("");
    setPassword("");
    void loadData();
  };

  const toggleActive = async (target: AdminManagedUser) => {
    const res = await updateAdminUser(target.id, { blocked: !target.blocked });
    if (!res.ok) {
      showToast({ variant: "error", title: "Update failed", description: res.error?.message });
      return;
    }
    showToast({
      variant: "success",
      title: target.blocked ? "User activated" : "User deactivated",
    });
    void loadData();
  };

  const handleUpdateUser = async () => {
    if (!editTarget) return;
    setSaving(true);
    const res = await updateAdminUser(editTarget.id, {
      username,
      roleId,
      ...(password.length > 0 ? { password } : {}),
    });
    setSaving(false);

    if (!res.ok) {
      showToast({ variant: "error", title: "Update failed", description: res.error?.message });
      return;
    }

    showToast({ variant: "success", title: "User updated" });
    setEditTarget(null);
    setPassword("");
    void loadData();
  };

  const selectableRoles = roles.filter(
    (r) => currentRoleType === "super_admin" || r.type !== "super_admin"
  );

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="RBAC & Access Control"
        title="Admin Users & Role Permissions"
        description="Manage corporate admin accounts, activate or deactivate access, reset passwords securely, and review Strapi role permissions."
        actions={
          <button
            type="button"
            onClick={() => {
              setUsername("");
              setEmail("");
              setPassword("");
              setRoleId(selectableRoles[0]?.id || 0);
              setCreateOpen(true);
            }}
            className={styles.addBtn}
          >
            <Plus className="h-4 w-4" />
            <span>Create User</span>
          </button>
        }
      />

      {loading ? (
        <LoadingSkeleton variant="table" rows={4} />
      ) : (
        <>
          <div className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const isSelf = u.id === currentUserId;
                  const canEditTarget =
                    currentRoleType === "super_admin" || u.role?.type !== "super_admin";

                  return (
                    <tr key={u.id}>
                      <td>
                        <strong>{u.username}</strong>
                        <div className="text-xs text-[#5c6b64]">{u.email}</div>
                      </td>
                      <td>
                        <StatusBadge label={u.role?.name || "Unassigned"} tone="forest" />
                      </td>
                      <td>
                        <StatusBadge
                          label={u.blocked ? "Deactivated" : "Active"}
                          tone={u.blocked ? "danger" : "emerald"}
                        />
                      </td>
                      <td>{new Date(u.createdAt).toLocaleDateString("en-IN")}</td>
                      <td>
                        {canEditTarget ? (
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditTarget(u);
                                setUsername(u.username);
                                setPassword("");
                                setRoleId(u.role?.id || selectableRoles[0]?.id || 0);
                              }}
                              className={styles.btnSecondary}
                            >
                              Edit / Reset Password
                            </button>
                            {!isSelf ? (
                              <button
                                type="button"
                                onClick={() => void toggleActive(u)}
                                className={styles.btnSecondary}
                              >
                                {u.blocked ? (
                                  <>
                                    <UserCheck className="h-3.5 w-3.5" />
                                    <span>Activate</span>
                                  </>
                                ) : (
                                  <>
                                    <UserX className="h-3.5 w-3.5" />
                                    <span>Deactivate</span>
                                  </>
                                )}
                              </button>
                            ) : null}
                          </div>
                        ) : (
                          <span className="text-xs text-[#5c6b64]">Super Admin Protected</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <section>
            <h3 className="mb-3 font-display text-base font-bold text-[#0f1412]">
              Backend-Enforced Strapi Roles ({roles.length})
            </h3>
            <div className={styles.rolesGrid}>
              {roles.map((r) => (
                <div key={r.id} className={styles.roleCard}>
                  <div className="flex items-center justify-between">
                    <strong className="text-sm text-[#0c291e]">{r.name}</strong>
                    <Shield className="h-4 w-4 text-[#277957]" />
                  </div>
                  <p className="mt-1 mb-2 text-xs text-[#5c6b64]">{r.description}</p>
                  <StatusBadge label={`${r.permissionCount} Strapi Actions`} tone="gold" />
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {createOpen ? (
        <div className={styles.modalBackdrop} role="dialog" aria-modal="true">
          <div className={styles.modal}>
            <h3 className="m-0 font-display text-lg font-bold text-[#0f1412]">
              Create Admin User
            </h3>
            <input
              className={styles.input}
              placeholder="Username *"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="email"
              className={styles.input}
              placeholder="Corporate Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={styles.input}
              placeholder="Password (min 8 chars) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <select
              className={styles.input}
              value={roleId}
              onChange={(e) => setRoleId(Number(e.target.value))}
            >
              {selectableRoles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className={styles.btnSecondary}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleCreate()}
                className={styles.addBtn}
              >
                {saving ? "Creating..." : "Create Account"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {editTarget ? (
        <div className={styles.modalBackdrop} role="dialog" aria-modal="true">
          <div className={styles.modal}>
            <h3 className="m-0 font-display text-lg font-bold text-[#0f1412]">
              Edit {editTarget.email}
            </h3>
            <input
              className={styles.input}
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <select
              className={styles.input}
              value={roleId}
              onChange={(e) => setRoleId(Number(e.target.value))}
            >
              {selectableRoles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            <input
              type="password"
              className={styles.input}
              placeholder="New Password (leave blank to keep current)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditTarget(null)}
                className={styles.btnSecondary}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleUpdateUser()}
                className={styles.addBtn}
              >
                {saving ? "Updating..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
