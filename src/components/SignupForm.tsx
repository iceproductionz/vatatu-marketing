"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export function SignupForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setIsError(true);
      setStatus("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setIsError(false);
    setStatus("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const payload = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setIsError(true);
        setStatus(payload.error || "Something went wrong. Please try again.");
        return;
      }

      setIsError(false);
      setStatus(payload.message || "Thanks. You are on the update list.");
      setEmail("");
    } catch {
      setIsError(true);
      setStatus("Could not submit right now. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="signup-block">
      <form className="signup-form" noValidate onSubmit={handleSubmit}>
        <label htmlFor="signup-email" className="sr-only">
          Email address
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          className="signup-input"
          placeholder="you@example.co.uk"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={submitting}
          required
        />
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Saving..." : "Join the list"}
        </button>
      </form>
      <p className="signup-note">
        Occasional product updates and limited trial invites for Kept. We only collect your email
        address. Read our <Link href="/privacy">privacy notice</Link>.
      </p>
      <p
        className={`signup-status${isError ? " is-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
    </div>
  );
}
