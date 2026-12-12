"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowIcon, EyeIcon, GoogleIcon, LockIcon } from "@/components/ui/Icons";

type MemberUnit = "1016" | "881";
type NoticeMode = null | "credentials" | "google";

export function MemberLoginForm() {
  const searchParams = useSearchParams();

  const [unit, setUnit] = useState<MemberUnit>("1016");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useState<NoticeMode>(null);

  useEffect(() => {
    const pre = searchParams.get("unit");
    if (pre === "1016" || pre === "881") {
      setUnit(pre);
    }
  }, [searchParams]);

  const clearError = (key: string) => {
    setErrors((prev) => (prev[key] ? { ...prev, [key]: false } : prev));
    if (notice) setNotice(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nextErrors: Record<string, boolean> = {
      email: !emailRegex.test(email.trim()),
      password: password.trim().length < 6,
    };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    // UI prototype ready to connect to an authentication endpoint before launch.
    setNotice("credentials");
  };

  const handleGoogleSignIn = () => {
    setErrors({});
    // UI prototype ready to connect to Google OAuth (e.g. NextAuth / Auth.js) before launch.
    setNotice("google");
  };

  const unitLabel = unit === "1016" ? "Commandery 1016" : "Laux 881";

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field full">
          <fieldset>
            <legend>Select your unit</legend>
            <div className="login-units">
              <div>
                <input
                  type="radio"
                  id="login-1016"
                  name="member_unit"
                  value="1016"
                  checked={unit === "1016"}
                  onChange={() => {
                    setUnit("1016");
                    setNotice(null);
                  }}
                />
                <label htmlFor="login-1016">
                  <img
                    className="unit-choice-emblem"
                    src="/images/logo.webp"
                    alt=""
                    width={32}
                    height={32}
                    decoding="async"
                  />
                  <span>
                    <strong>Commandery 1016</strong>
                    <small>Knights</small>
                  </span>
                </label>
              </div>

              <div>
                <input
                  type="radio"
                  id="login-881"
                  name="member_unit"
                  value="881"
                  checked={unit === "881"}
                  onChange={() => {
                    setUnit("881");
                    setNotice(null);
                  }}
                />
                <label htmlFor="login-881">
                  <img
                    className="unit-choice-emblem"
                    src="/images/laux-logo.webp"
                    alt=""
                    width={32}
                    height={32}
                    decoding="async"
                  />
                  <span>
                    <strong>Laux 881</strong>
                    <small>Ladies&rsquo; Auxiliary</small>
                  </span>
                </label>
              </div>
            </div>
          </fieldset>
        </div>

        <div className={`field full${errors.email ? " has-error" : ""}`}>
          <label htmlFor="login-email">
            Email address <span className="req">*</span>
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
            }}
            required
          />
          <p className="error">Please enter a valid email address.</p>
        </div>

        <div className={`field full${errors.password ? " has-error" : ""}`}>
          <label htmlFor="login-password">
            Password <span className="req">*</span>
          </label>
          <div className="password-wrap">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearError("password");
              }}
              required
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <EyeIcon off={showPassword} />
            </button>
          </div>
          <p className="error">Please enter a password of at least 6 characters.</p>
        </div>

        <div className="field full">
          <div className="login-meta">
            <label className="consent login-remember">
              <input
                type="checkbox"
                name="remember"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Keep me signed in on this device</span>
            </label>
            <Link className="login-help-link" href="/contact">
              Need help signing in?
            </Link>
          </div>
        </div>

        {notice && (
          <div className="field full">
            <div className="login-notice" role="status">
              <span className="login-notice-icon" aria-hidden="true">
                <LockIcon />
              </span>
              <div>
                <strong>
                  {notice === "google"
                    ? `Google sign-in for ${unitLabel} is not yet active.`
                    : `${unitLabel} portal sign-in is not yet active.`}
                </strong>
                <p>
                  {notice === "google"
                    ? "No account data was accessed. Google OAuth will be enabled once configured by your unit administrators."
                    : "No credentials were sent. Authorized member accounts will be enabled once portal authentication is configured by your unit administrators."}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="full">
          <button className="btn login-submit" type="submit">
            Sign in to {unitLabel} <ArrowIcon />
          </button>
        </div>
      </div>

      <div className="login-divider" aria-hidden="true">
        <span>or</span>
      </div>

      <button
        className="btn-oauth"
        type="button"
        onClick={handleGoogleSignIn}
      >
        <GoogleIcon />
        <span>Continue with Google</span>
      </button>

      <div className="login-foot">
        <span className="muted">Not yet a member?</span>{" "}
        <Link className="link-arrow" href={`/join?unit=${unit}`}>
          Express interest <ArrowIcon />
        </Link>
      </div>
    </form>
  );
}
