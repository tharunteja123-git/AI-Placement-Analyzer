"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Sign-in isn’t connected yet. Please check back soon.");
  }

  return (
    <main className="signup-page">
      <header className="header">
        <Link href="/" className="brand" aria-label="Role Ready home">
          <span className="brandMark">
            <Sparkles size={17} strokeWidth={2.2} aria-hidden />
          </span>
          <span>ROLE <span className="brandSlash">/</span> READY</span>
        </Link>
        <Link href="/" className="backLink">
          <ArrowLeft size={16} aria-hidden />
          Back to analyzer
        </Link>
      </header>

      <div className="layout login-layout">
        <section className="story" aria-labelledby="login-story-title">
          <div className="storyGlow" aria-hidden />
          <div className="storyContent">
            <p className="eyebrow">
              <span className="eyebrowDot" />
              YOUR NEXT MOVE STARTS HERE
            </p>
            <h1 id="login-story-title">
              Good to have
              <br />
              you <span>back.</span>
            </h1>
            <p className="storyDescription">
              Pick up where you left off and keep building a clearer path to the
              role you want.
            </p>

            <ul className="benefitList">
              <li>
                <span className="checkIcon">
                  <Check size={14} strokeWidth={2.5} aria-hidden />
                </span>
                Revisit your resume and role alignment
              </li>
              <li>
                <span className="checkIcon">
                  <Check size={14} strokeWidth={2.5} aria-hidden />
                </span>
                Focus on the skills that matter next
              </li>
              <li>
                <span className="checkIcon">
                  <Check size={14} strokeWidth={2.5} aria-hidden />
                </span>
                Keep your interview preparation moving
              </li>
            </ul>
          </div>

          <div className="storyFooter">
            <span className="footerRule" />
            <p>A little more clarity. A lot more confidence.</p>
          </div>
          <div className="storyIndex" aria-hidden>
            <span>01</span>
            <span className="indexLine" />
            <span>03</span>
          </div>
        </section>

        <section className="formPanel" aria-labelledby="login-title">
          <div className="formWrap">
            <div className="mobileEyebrow">
              <Sparkles size={15} aria-hidden />
              ROLE / READY
            </div>
            <p className="formKicker">Welcome back</p>
            <h2 id="login-title">Sign in to your account</h2>
            <p className="formIntro">
              Good things happen when you keep moving forward.
            </p>

            <form className="form login-form" onSubmit={handleSubmit}>
              <label className="field">
                <span>Email address</span>
                <span className="inputWrap">
                  <Mail size={17} aria-hidden />
                  <input
                    autoComplete="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </span>
              </label>

              <label className="field">
                <span>Password</span>
                <span className="inputWrap">
                  <LockKeyhole size={17} aria-hidden />
                  <input
                    autoComplete="current-password"
                    name="password"
                    placeholder="Enter your password"
                    required
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="visibilityButton"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? (
                      <EyeOff size={17} aria-hidden />
                    ) : (
                      <Eye size={17} aria-hidden />
                    )}
                  </button>
                </span>
              </label>

              <label className="rememberRow">
                <input name="remember" type="checkbox" />
                <span>Remember me</span>
              </label>

              <button className="submitButton" type="submit">
                Sign in
                <ArrowUpRight size={17} aria-hidden />
              </button>

              <p className="formNote" role="status" aria-live="polite">
                {notice}
              </p>
            </form>

            <p className="bottomNote">
              New to Role Ready? <Link href="/signup">Create an account</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
