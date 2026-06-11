import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { RegisterForm } from "@/components/site/auth-forms";
import { Card } from "@/components/ui/card";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Register",
  description: "Create a Promptzeno account to start converting images into AI prompts and creative content.",
  path: "/register"
});

export default function RegisterPage() {
  return (
    <section className="py-14 sm:py-20" aria-labelledby="register-title">
      <div className="container">
        <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Card className="rounded-lg p-6 sm:p-8">
            <Logo />
            <h1 id="register-title" className="mt-10 text-3xl font-semibold text-white sm:text-4xl">
              Start creating prompts.
            </h1>
            <p className="mt-3 text-sm leading-7 text-[#B5C0D0]">
              Create a workspace for image-to-prompt generation, creative content and saved project output.
            </p>
            <RegisterForm />
            <p className="mt-7 text-center text-sm text-white/56">
              Already have an account?{" "}
              <Link className="font-semibold text-cyan-200 hover:text-white" href="/login">
                Login
              </Link>
            </p>
          </Card>
          <div className="premium-border hidden rounded-lg lg:block">
            <div className="mesh-panel overflow-hidden rounded-lg border border-white/[0.08] p-6">
              <p className="text-sm font-semibold text-white">What you can create</p>
              <div className="mt-6 grid gap-4">
                {["Image prompt packs", "Caption variants", "Campaign concepts", "Creative briefs"].map((item, index) => (
                  <div key={item} className="rounded-lg border border-white/[0.08] bg-[#070B14]/64 p-5">
                    <div className="mb-3 h-24 rounded-2xl bg-[linear-gradient(135deg,rgba(109,93,252,0.24),rgba(0,212,255,0.1),rgba(0,224,138,0.06))]" />
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">{item}</p>
                      <span className="text-xs text-white/42">0{index + 1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
