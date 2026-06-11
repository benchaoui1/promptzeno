import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { LoginForm } from "@/components/site/auth-forms";
import { Card } from "@/components/ui/card";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Login",
  description: "Login to Promptzeno to access your AI image-to-prompt workspace.",
  path: "/login"
});

export default function LoginPage() {
  return (
    <section className="py-14 sm:py-20" aria-labelledby="login-title">
      <div className="container">
        <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Card className="rounded-lg p-6 sm:p-8">
            <Logo />
            <h1 id="login-title" className="mt-10 text-3xl font-semibold text-white sm:text-4xl">
              Welcome back.
            </h1>
            <p className="mt-3 text-sm leading-7 text-[#B5C0D0]">
              Access your saved prompts, image analysis history, content tabs and project exports.
            </p>
            <LoginForm />
            <p className="mt-7 text-center text-sm text-white/56">
              New to Promptzeno?{" "}
              <Link className="font-semibold text-cyan-200 hover:text-white" href="/register">
                Create an account
              </Link>
            </p>
          </Card>
          <AuthVisual title="Prompt workspace" />
        </div>
      </div>
    </section>
  );
}

function AuthVisual({ title }: { title: string }) {
  return (
    <div className="premium-border hidden rounded-lg lg:block">
      <div className="mesh-panel overflow-hidden rounded-lg border border-white/[0.08] p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">{title}</p>
          <span className="rounded-full bg-emerald-300/12 px-3 py-1 text-xs font-semibold text-emerald-200">Secure</span>
        </div>
        <div className="mt-6 grid gap-4">
          {["Visual reference uploaded", "Prompt variants generated", "Content brief exported"].map((item, index) => (
            <div key={item} className="rounded-lg border border-white/[0.08] bg-[#070B14]/64 p-5">
              <div className="flex items-center gap-4">
                <span className="flex size-10 items-center justify-center rounded-2xl bg-white/[0.07] text-sm font-semibold text-cyan-100">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item}</p>
                  <p className="mt-1 text-xs text-white/46">Creative workflow checkpoint</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
