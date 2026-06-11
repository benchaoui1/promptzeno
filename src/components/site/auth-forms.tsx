"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Building2, LockKeyhole, Mail, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Account = {
  company?: string;
  createdAt: string;
  email: string;
  freeCredits: number;
  name: string;
  passwordHash?: string;
  trialLimit: number;
};

const accountKey = "promptzeno.account";
const sessionKey = "promptzeno.session";
const trialCredits = 7;

function createPasswordSignature(password: string) {
  let hash = 2166136261;

  for (let index = 0; index < password.length; index += 1) {
    hash ^= password.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return `local-${(hash >>> 0).toString(16)}`;
}

function saveSession(account: Account) {
  window.localStorage.setItem(accountKey, JSON.stringify(account));
  window.localStorage.setItem(
    sessionKey,
    JSON.stringify({
      email: account.email,
      signedInAt: new Date().toISOString()
    })
  );
}

export function RegisterForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function createInstantTrial() {
    setError("");
    setLoading(true);

    const account = {
      company: "Promptzeno Trial",
      createdAt: new Date().toISOString(),
      email: "trial@promptzeno.local",
      freeCredits: trialCredits,
      name: "Trial Creator",
      passwordHash: createPasswordSignature("Promptzeno123"),
      trialLimit: trialCredits
    };

    saveSession(account);
    window.setTimeout(() => {
      window.location.href = "/dashboard-preview?trial=1";
    }, 260);
  }

  return (
    <form
      className="mt-8 grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");

        const form = new FormData(event.currentTarget);
        const name = String(form.get("name") || "").trim();
        const email = String(form.get("email") || "").trim().toLowerCase();
        const company = String(form.get("company") || "").trim();
        const password = String(form.get("password") || "");
        const termsAccepted = form.get("terms") === "on";

        if (!name || !email || !password || !termsAccepted) {
          setError("Please complete all required fields and accept the terms.");
          return;
        }

        if (password.length < 8) {
          setError("Password must be at least 8 characters.");
          return;
        }

        setLoading(true);
        try {
          const account = {
            company,
            createdAt: new Date().toISOString(),
            email,
            freeCredits: trialCredits,
            name,
            passwordHash: createPasswordSignature(password),
            trialLimit: trialCredits
          };

          saveSession(account);
          window.setTimeout(() => {
            window.location.href = "/dashboard-preview?welcome=1";
          }, 420);
        } catch {
          setLoading(false);
          setError("We could not create the account in this browser. Please try again.");
        }
      }}
    >
      <label className="grid gap-2 text-sm font-medium text-white/78">
        Full name
        <div className="relative">
          <UserRound className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/36" aria-hidden="true" />
          <Input className="pl-11" name="name" autoComplete="name" required placeholder="Your name" />
        </div>
      </label>
      <label className="grid gap-2 text-sm font-medium text-white/78">
        Work email
        <div className="relative">
          <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/36" aria-hidden="true" />
          <Input className="pl-11" type="email" name="email" autoComplete="email" required placeholder="you@example.com" />
        </div>
      </label>
      <label className="grid gap-2 text-sm font-medium text-white/78">
        Company or creator name
        <div className="relative">
          <Building2 className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/36" aria-hidden="true" />
          <Input className="pl-11" name="company" autoComplete="organization" placeholder="Studio, team or brand" />
        </div>
      </label>
      <label className="grid gap-2 text-sm font-medium text-white/78">
        Create password
        <div className="relative">
          <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/36" aria-hidden="true" />
          <Input
            className="pl-11"
            type="password"
            name="password"
            autoComplete="new-password"
            required
            minLength={8}
            placeholder="At least 8 characters"
          />
        </div>
      </label>
      <label className="flex items-start gap-3 text-sm leading-6 text-white/62">
        <input className="mt-1 size-4 shrink-0 accent-cyan-300" type="checkbox" name="terms" required />
        <span>
          I agree to the{" "}
          <Link className="font-semibold text-cyan-200 hover:text-white" href="/terms-of-service">
            Terms
          </Link>{" "}
          and{" "}
          <Link className="font-semibold text-cyan-200 hover:text-white" href="/privacy-policy">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {error ? (
        <p className="rounded-lg border border-red-300/20 bg-red-300/10 px-4 py-3 text-sm text-red-100" role="alert">
          {error}
        </p>
      ) : null}
      <p className="rounded-lg border border-cyan-200/18 bg-cyan-200/10 px-4 py-3 text-sm leading-6 text-cyan-50">
        New accounts include 7 free prompt generations. No card required for the trial.
      </p>
      <Button type="submit" variant="primary" className="mt-2 w-full" disabled={loading}>
        {loading ? "Creating workspace..." : "Create Account + 7 Free Credits"}
        <ArrowRight aria-hidden="true" />
      </Button>
      <Button type="button" variant="secondary" className="w-full" disabled={loading} onClick={createInstantTrial}>
        Create Trial Instantly
      </Button>
    </form>
  );
}

export function LoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="mt-8 grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");

        const form = new FormData(event.currentTarget);
        const email = String(form.get("email") || "").trim().toLowerCase();
        const password = String(form.get("password") || "");
        const rawAccount = window.localStorage.getItem(accountKey);
        const account = rawAccount ? (JSON.parse(rawAccount) as Account) : null;

        if (!email || !password) {
          setError("Please enter your email and password.");
          return;
        }

        if (!account || account.email !== email) {
          setError("No account was found for this browser. Create an account first.");
          return;
        }

        if (password.length < 8) {
          setError("Password must be at least 8 characters.");
          return;
        }

        setLoading(true);
        try {
          const passwordHash = createPasswordSignature(password);

          if (account.passwordHash && account.passwordHash !== passwordHash) {
            setLoading(false);
            setError("The password does not match this browser account.");
            return;
          }

          const accountWithPasswordHash = account.passwordHash ? account : { ...account, passwordHash };

          saveSession(accountWithPasswordHash);
          window.setTimeout(() => {
            window.location.href = "/dashboard-preview?signed-in=1";
          }, 320);
        } catch {
          setLoading(false);
          setError("We could not open the workspace in this browser. Please try again.");
        }
      }}
    >
      <label className="grid gap-2 text-sm font-medium text-white/78">
        Email
        <div className="relative">
          <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/36" aria-hidden="true" />
          <Input className="pl-11" type="email" name="email" autoComplete="email" required placeholder="you@example.com" />
        </div>
      </label>
      <label className="grid gap-2 text-sm font-medium text-white/78">
        Password
        <div className="relative">
          <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/36" aria-hidden="true" />
          <Input className="pl-11" type="password" name="password" autoComplete="current-password" required placeholder="Your password" />
        </div>
      </label>
      <div className="flex items-center justify-between gap-4 text-sm">
        <label className="flex items-center gap-2 text-white/62">
          <input className="size-4 accent-cyan-300" type="checkbox" name="remember" />
          Remember me
        </label>
        <a className="text-cyan-200 hover:text-white" href="mailto:support@promptzeno.com?subject=Promptzeno%20password%20help">
          Need help?
        </a>
      </div>
      {error ? (
        <p className="rounded-lg border border-red-300/20 bg-red-300/10 px-4 py-3 text-sm text-red-100" role="alert">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="primary" className="mt-2 w-full" disabled={loading}>
        {loading ? "Opening workspace..." : "Login"}
        <ArrowRight aria-hidden="true" />
      </Button>
    </form>
  );
}
