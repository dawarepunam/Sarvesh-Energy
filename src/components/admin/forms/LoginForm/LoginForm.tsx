"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { loginAdmin } from "@/services/admin/auth.service";
import { useToast } from "@/hooks/admin";
import type { LoginFormProps } from "./LoginForm.types";
import styles from "./LoginForm.module.scss";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function resolveSafeRedirect(nextPath?: string): string {
  if (!nextPath) return "/admin/dashboard";
  if (nextPath.startsWith("/admin/") && !nextPath.startsWith("//")) {
    return nextPath;
  }
  return "/admin/dashboard";
}

export function LoginForm({ nextPath, sessionExpired }: LoginFormProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const trimmedEmail = email.trim().toLowerCase();
    const errors: { email?: string; password?: string } = {};

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Enter a valid corporate email address.";
    }
    if (!password || password.length < 6) {
      errors.password = "Enter your password (minimum 6 characters).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const result = await loginAdmin({
        email: trimmedEmail,
        password,
      });

      if (!result.ok || !result.data?.user) {
        if (result.error?.fieldErrors) {
          setFieldErrors(result.error.fieldErrors);
        }
        setFormError(
          result.error?.message || "Invalid email or password. Please try again."
        );
        return;
      }

      showToast({
        variant: "success",
        title: "Signed in",
        description: `Welcome back, ${result.data.user.username}.`,
      });

      router.replace(resolveSafeRedirect(nextPath));
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Enterprise Access</p>
        <h2 className={styles.title}>Corporate Admin Sign In</h2>
        <p className={styles.subtitle}>
          Authenticate with your assigned Sarvesh Energy administrative credentials.
        </p>
      </div>

      {sessionExpired && !formError ? (
        <div role="status" className={styles.bannerWarn}>
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Your admin session expired or requires re-authentication.</span>
        </div>
      ) : null}

      {formError ? (
        <div role="alert" className={styles.bannerError}>
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{formError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <div className={styles.fieldGroup}>
          <label htmlFor="admin-email" className={styles.label}>
            Corporate Email
          </label>
          <div className={styles.inputWrap}>
            <Mail className={`${styles.inputIcon} h-4 w-4`} aria-hidden="true" />
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={submitting}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@sarveshenergy.in"
              className={styles.input}
            />
          </div>
          {fieldErrors.email ? (
            <p className={styles.fieldError}>{fieldErrors.email}</p>
          ) : null}
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="admin-password" className={styles.label}>
            Password
          </label>
          <div className={styles.inputWrap}>
            <Lock className={`${styles.inputIcon} h-4 w-4`} aria-hidden="true" />
            <input
              id="admin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              disabled={submitting}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className={styles.inputPassword}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={submitting}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className={styles.togglePasswordBtn}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {fieldErrors.password ? (
            <p className={styles.fieldError}>{fieldErrors.password}</p>
          ) : null}
        </div>

        <button type="submit" disabled={submitting} className={styles.submitBtn}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Verifying Credentials...</span>
            </>
          ) : (
            <span>Sign In to Admin Portal</span>
          )}
        </button>
      </form>

      <div className={styles.securityNote}>
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#277957]" />
        <span>
          Protected by HttpOnly session cookies and Strapi server-side RBAC.
        </span>
      </div>
    </div>
  );
}
