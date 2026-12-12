"use client";

import { FormEvent, useState } from "react";

type AuthMode = "login" | "register";

export default function Home() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      mode === "login"
        ? "Welcome back! Login details submitted."
        : "Account details submitted. Welcome!",
    );
  }

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode);
    setMessage("");
  }

  return (
    <main className="auth-page">
      <section className="brand-panel" aria-label="Brand introduction">
        <div className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="brand-copy">
          <p className="eyebrow">WELCOME TO</p>
          <h1>sniply</h1>
          <p>
            Create short links, share them everywhere, and track every click
            from one simple dashboard.
          </p>
        </div>

        <p className="testimonial">
          “Short links. Clear insights. Better campaigns.”
        </p>
      </section>

      <section className="form-panel">
        <div className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="Authentication">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              className={mode === "login" ? "active" : ""}
              onClick={() => changeMode("login")}
            >
              Log in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              className={mode === "register" ? "active" : ""}
              onClick={() => changeMode("register")}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-heading">
              <h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>
              <p>
                {mode === "login"
                  ? "Sign in to manage and track your short links."
                  : "Start creating branded, trackable short links."}
              </p>
            </div>

            {mode === "register" && (
              <label className="field">
                <span>Full name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Alex Morgan"
                  autoComplete="name"
                  required
                />
              </label>
            )}

            <label className="field">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label className="field">
              <span>Password</span>
              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="show-password"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            {mode === "login" ? (
              <div className="form-options">
                <label className="checkbox">
                  <input type="checkbox" name="remember" />
                  <span>Remember me</span>
                </label>
                <button type="button" className="text-button">
                  Forgot password?
                </button>
              </div>
            ) : (
              <label className="checkbox terms">
                <input type="checkbox" name="terms" required />
                <span>
                  I agree to the <a href="#">Terms</a> and{" "}
                  <a href="#">Privacy Policy</a>
                </span>
              </label>
            )}

            <button type="submit" className="submit-button">
              {mode === "login" ? "Log in" : "Create account"}
              <span aria-hidden="true">→</span>
            </button>

            {message && (
              <p className="form-message" role="status">
                {message}
              </p>
            )}
          </form>

          <div className="divider"><span>or continue with</span></div>

          <div className="social-buttons">
            <button type="button" aria-label="Continue with Google">
              <b>G</b>
              <span>Google</span>
            </button>
            <button type="button" aria-label="Continue with GitHub">
              <b className="github-icon">●</b>
              <span>GitHub</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}