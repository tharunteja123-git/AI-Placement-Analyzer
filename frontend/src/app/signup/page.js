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
  UserRound,
} from "lucide-react";
import Link from "next/link";

const benefits = [
  "See how your resume matches a role",
  "Get clear, practical skill-gap guidance",
  "Prepare with role-specific interview questions",
];

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeKind, setNoticeKind] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (formData.get("password") !== formData.get("confirmPassword")) {
      setNoticeKind("error");
      setNotice("Your passwords don’t match. Please check and try again.");
      return;
    }

    setNoticeKind("info");
    setNotice(
      "Your details are ready, but account creation isn’t connected yet. Please check back soon.",
    );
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

      <div className="layout">
        <section className="story" aria-labelledby="story-title">
          <div className="storyGlow" aria-hidden />
          <div className="storyContent">
            <p className="eyebrow">
              <span className="eyebrowDot" />
              YOUR NEXT MOVE STARTS HERE
            </p>
            <h1 id="story-title">
              Make your
              <br />
              next move
              <br />
              <span>your best one.</span>
            </h1>
            <p className="storyDescription">
              Turn your experience into a clearer path to the role you want.
              Start with a sharper picture of where you stand.
            </p>

            <ul className="benefitList">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span className="checkIcon">
                    <Check size={14} strokeWidth={2.5} aria-hidden />
                  </span>
                  {benefit}
                </li>
              ))}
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

        <section className="formPanel" aria-labelledby="signup-title">
          <div className="formWrap">
            <div className="mobileEyebrow">
              <Sparkles size={15} aria-hidden />
              ROLE / READY
            </div>
            <p className="formKicker">A better next step begins here</p>
            <h2 id="signup-title">Create your account</h2>
            <p className="formIntro">
              Set up your space and get ready to make your next application count.
            </p>

            <form className="form" onSubmit={handleSubmit}>
              <label className="field">
                <span>Full name</span>
                <span className="inputWrap">
                  <UserRound size={17} aria-hidden />
                  <input
                    autoComplete="name"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </span>
              </label>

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
                    autoComplete="new-password"
                    minLength={8}
                    name="password"
                    placeholder="At least 8 characters"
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

              <label className="field">
                <span>Confirm password</span>
                <span className="inputWrap">
                  <LockKeyhole size={17} aria-hidden />
                  <input
                    autoComplete="new-password"
                    minLength={8}
                    name="confirmPassword"
                    placeholder="Enter your password again"
                    required
                    type={showPassword ? "text" : "password"}
                  />
                </span>
              </label>

              <button className="submitButton" type="submit">
                Create account
                <ArrowUpRight size={17} aria-hidden />
              </button>

              <p
                className="formNote"
                data-kind={noticeKind}
                role="status"
                aria-live="polite"
              >
                {notice}
              </p>
            </form>

            <p className="bottomNote">
              Already have an account? <Link href="/login">Sign in</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
