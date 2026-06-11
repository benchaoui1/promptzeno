"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, ShieldCheck, Sparkles, UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";

type Account = {
  company?: string;
  createdAt: string;
  email: string;
  freeCredits?: number;
  name: string;
  trialLimit?: number;
};

const trialCredits = 7;

export function AccountStatus() {
  const [account, setAccount] = useState<Account | null>(null);
  const [generated, setGenerated] = useState("");

  useEffect(() => {
    function loadAccount() {
      const rawAccount = window.localStorage.getItem("promptzeno.account");
      if (rawAccount) {
        const parsed = JSON.parse(rawAccount) as Account;
        const isLegacyTrial = parsed.trialLimit !== trialCredits;
        const accountWithCredits = {
          ...parsed,
          freeCredits: isLegacyTrial ? trialCredits : typeof parsed.freeCredits === "number" ? parsed.freeCredits : trialCredits,
          trialLimit: trialCredits
        };
        window.localStorage.setItem("promptzeno.account", JSON.stringify(accountWithCredits));
        setAccount(accountWithCredits);
      } else {
        setAccount(null);
      }
    }

    loadAccount();
    window.addEventListener("promptzeno.account.updated", loadAccount);
    return () => window.removeEventListener("promptzeno.account.updated", loadAccount);
  }, []);

  const credits = account?.freeCredits ?? 0;

  function createTrialAccount() {
    const trialAccount = {
      company: "Promptzeno Trial",
      createdAt: new Date().toISOString(),
      email: "trial@promptzeno.local",
      freeCredits: trialCredits,
      name: "Trial Creator",
      trialLimit: trialCredits
    };

    window.localStorage.setItem("promptzeno.account", JSON.stringify(trialAccount));
    window.localStorage.setItem(
      "promptzeno.session",
      JSON.stringify({
        email: trialAccount.email,
        signedInAt: new Date().toISOString()
      })
    );
    setGenerated("");
    setAccount(trialAccount);
    window.dispatchEvent(new Event("promptzeno.account.updated"));
  }

  function generateTrialPrompt() {
    if (!account || credits <= 0) return;

    const nextAccount = {
      ...account,
      freeCredits: credits - 1
    };

    window.localStorage.setItem("promptzeno.account", JSON.stringify(nextAccount));
    setAccount(nextAccount);
    window.dispatchEvent(new Event("promptzeno.account.updated"));
    setGenerated(
      "Generated prompt: cinematic product image, premium cyan-violet lighting, refined composition, clean negative space, commercial AI campaign direction."
    );
  }

  return (
    <section className="pb-6" aria-label="Account status and free credits">
      <div className="container">
        <div className="luminous-frame rounded-lg border border-white/[0.08] bg-white/[0.045] p-5 shadow-glow backdrop-blur">
          <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-300/12 text-emerald-200">
                {account ? <CheckCircle2 className="size-5" aria-hidden="true" /> : <ShieldCheck className="size-5" aria-hidden="true" />}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  {account ? `Workspace active for ${account.name}` : "Preview workspace mode"}
                </p>
                <p className="mt-1 text-sm leading-6 text-[#B5C0D0]">
                  {account
                    ? `${account.email}${account.company ? ` · ${account.company}` : ""} · ${credits} free generations remaining`
                    : "Create a browser workspace account to test the signup and login flow."}
                </p>
              </div>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-[#070B14]/62 p-4">
              {account ? (
                <>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">Free trial credits</p>
                      <p className="mt-1 text-xs text-white/52">{credits} of 7 prompt generations remaining</p>
                    </div>
                    <Button onClick={generateTrialPrompt} disabled={credits <= 0} variant={credits > 0 ? "primary" : "secondary"} size="sm">
                      <Sparkles aria-hidden="true" />
                      {credits > 0 ? "Generate Prompt" : "Upgrade Required"}
                    </Button>
                  </div>
                  <div className="mt-4 grid grid-cols-7 gap-2" aria-label={`${credits} free credits remaining`}>
                    {Array.from({ length: trialCredits }, (_, credit) => (
                      <span
                        key={credit}
                        className={`h-2 rounded-full ${credit < credits ? "bg-[linear-gradient(90deg,#6D5DFC,#00D4FF)]" : "bg-white/[0.08]"}`}
                      />
                    ))}
                  </div>
                  {generated ? <p className="mt-4 text-xs leading-6 text-cyan-50">{generated}</p> : null}
                  {credits <= 0 ? (
                    <p className="mt-4 text-xs leading-6 text-[#B5C0D0]">
                      Your free trial credits are used. Choose a paid plan to continue generating prompts.
                    </p>
                  ) : null}
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">Test the free trial immediately</p>
                    <p className="mt-1 text-sm leading-6 text-[#B5C0D0]">
                      Create a browser trial account with 7 free prompt generations. No card required.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button type="button" onClick={createTrialAccount} variant="primary" size="sm">
                      <UserPlus aria-hidden="true" />
                      Create 7-Credit Trial Account
                    </Button>
                    <Button asChild variant="secondary" size="sm">
                      <Link href="/register">Full Signup</Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
