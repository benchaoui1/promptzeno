"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  Layers3,
  Link2,
  LockKeyhole,
  Palette,
  Play,
  Save,
  Sparkles,
  Upload,
  WandSparkles
} from "lucide-react";
import { useState } from "react";

import { LogoMark } from "@/components/brand/logo";
import { Reveal } from "@/components/marketing/reveal";
import { SectionHeading } from "@/components/marketing/section-heading";
import { ImagePromptPlayground } from "@/components/site/image-prompt-playground";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  audienceLogos,
  complianceItems,
  faqs,
  featureCards,
  pricingPlans,
  siteConfig,
  styleTags,
  testimonials,
  trustPillars,
  useCases,
  workflowSteps
} from "@/lib/site";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const floating = [
    { label: "Image or Text Input", icon: Upload, detail: "visuals, ideas or URLs" },
    { label: "Output Model", icon: Layers3, detail: "prompt style selected" },
    { label: "Prompt Generated", icon: Sparkles, detail: "copy-ready direction" },
    { label: "Ready to Export", icon: Check, detail: "caption, concept, brief" }
  ];

  return (
    <section className="relative overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-[760px] bg-[radial-gradient(ellipse_at_top,rgba(109,93,252,0.22),transparent_52%),linear-gradient(180deg,rgba(0,212,255,0.07),transparent_64%)]" />
      <div className="hero-light-lines" aria-hidden="true" />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3.5 py-2 text-xs font-medium text-cyan-100 shadow-glow backdrop-blur">
            <Sparkles className="size-4 shrink-0 text-cyan-200" aria-hidden="true" />
            <span>AI image and text-to-prompt workflows for creative teams</span>
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-normal text-white sm:text-5xl lg:text-6xl">
            Turn images, ideas and links into production-ready AI prompts.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#B5C0D0] sm:text-lg">
            Promptzeno helps creators, designers and marketing teams transform visual references or short written ideas
            into high-quality prompts, captions, concepts and digital content using AI.
          </p>
          <div className="mt-7 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg" variant="primary">
              <Link href="/image-to-prompt">
                Try Live Tool - 7 Credits
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/dashboard-preview">
                <Play aria-hidden="true" />
                View Demo
              </Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {trustPillars.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/68"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="relative mx-auto mt-8 max-w-6xl" aria-label="Promptzeno animated dashboard mockup">
          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="premium-border luminous-frame rounded-lg"
          >
            <DashboardMockup mode="hero" />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {floating.map((item, index) => {
              const Icon = item.icon;
              const positions = [
                "left-[-18px] top-[32%]",
                "right-[-18px] top-[35%]",
                "left-[7%] bottom-[-22px]",
                "right-[8%] bottom-[-24px]"
              ];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.52 + index * 0.12, duration: 0.5, ease: "easeOut" }}
                  className={cn(
                    "absolute w-48 rounded-3xl border border-white/10 bg-[#0D1321]/88 p-4 shadow-glow backdrop-blur-xl",
                    positions[index]
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-2xl bg-white/[0.07] text-cyan-200">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="text-xs text-white/52">{item.detail}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustedSection() {
  return (
    <section className="py-8 sm:py-12" aria-labelledby="trusted-title">
      <div className="container">
        <Reveal>
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-5 py-7 backdrop-blur">
            <h2 id="trusted-title" className="text-center text-sm font-medium text-white/60">
              Built for creators, designers, marketers and AI teams.
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {audienceLogos.map((logo) => (
                <div
                  key={logo}
                  className="flex h-16 items-center justify-center rounded-2xl border border-white/[0.07] bg-[#0D1321]/70 px-4 text-center text-sm font-semibold text-white/52"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FeatureGrid() {
  return (
    <section className="py-18 sm:py-24" aria-labelledby="features-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Core platform"
            title="A complete creative prompt engine built around visual and written context."
            description="Promptzeno combines image understanding, text rewriting, prompt structure, content generation and workspace organization in one polished SaaS workflow."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.04, duration: 0.55, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className="group min-h-[255px] rounded-lg border border-white/[0.08] bg-white/[0.04] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.18)] backdrop-blur transition-colors hover:border-cyan-200/24 hover:bg-white/[0.06]"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-[#0D1321] text-cyan-200 transition group-hover:shadow-[0_0_34px_rgba(0,212,255,0.24)]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#B5C0D0]">{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section className="py-18 sm:py-24" aria-labelledby="workflow-title">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="AI workflow"
              title="From raw reference to production-ready creative direction."
              description="The workflow is designed to make AI prompting feel less like trial and error and more like a structured creative system for images, links and written ideas."
              align="left"
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild variant="primary">
                <Link href="/image-to-prompt">
                  Try the Live Tool
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/features">View Features</Link>
              </Button>
            </div>
          </Reveal>
          <div className="relative">
            <div className="absolute left-8 top-10 hidden h-[calc(100%-5rem)] w-px bg-gradient-to-b from-cyan-200/0 via-cyan-200/45 to-cyan-200/0 md:block" />
            <div className="grid gap-4">
              {workflowSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.article
                    key={step.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: index * 0.12, duration: 0.55, ease: "easeOut" }}
                    className="relative rounded-lg border border-white/[0.08] bg-[#0D1321]/76 p-5 shadow-glow backdrop-blur"
                  >
                    <div className="flex gap-4">
                      <div className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-200/20 bg-cyan-200/10 text-cyan-100">
                        <Icon className="size-6" aria-hidden="true" />
                        <span className="absolute -right-2 -top-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#070B14]">
                          {step.step}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-[#B5C0D0]">{step.description}</p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ShowcaseSection() {
  const prompts = [
    {
      deliverable: "Prompt + caption",
      prompt: "Photorealistic blue macaw portrait, cobalt feathers, dark navy studio background, cyan rim light, crisp eye detail.",
      use: "Wildlife portrait"
    },
    {
      deliverable: "Prompt + brief",
      prompt: "Editorial bird photography, elegant side profile, layered feather texture, soft violet fill, premium negative space.",
      use: "Editorial visual"
    },
    {
      deliverable: "Ad concept",
      prompt: "Cinematic tropical bird close-up, electric blue palette, realistic beak texture, refined studio polish for campaign use.",
      use: "Campaign creative"
    }
  ];

  return (
    <section className="py-18 sm:py-24" aria-labelledby="showcase-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Prompt-to-visual direction"
            title="Generate better visual prompts without guessing the right creative language."
            description="Promptzeno does not generate images on this site. It creates premium prompt and content systems that help users direct visual AI tools with clarity."
          />
        </Reveal>
        <div className="mt-12 space-y-5">
          <Card className="overflow-hidden rounded-lg">
            <div className="grid min-h-[520px] gap-0 lg:grid-cols-[360px_minmax(0,1fr)]">
              <div className="border-b border-white/[0.08] p-6 lg:border-b-0 lg:border-r">
                <p className="text-sm font-semibold text-white">Prompt examples</p>
                <div className="mt-5 space-y-4">
                  {prompts.map((prompt, index) => (
                    <motion.div
                      key={prompt.use}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.5 }}
                      whileHover={{ y: -4 }}
                      className="group rounded-lg border border-white/[0.08] bg-[#070B14]/70 p-4 transition hover:border-cyan-200/24 hover:bg-cyan-200/[0.045]"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">{prompt.use}</span>
                        <Copy className="size-4 text-white/38" aria-hidden="true" />
                      </div>
                      <p className="text-sm leading-7 text-[#B5C0D0]">{prompt.prompt}</p>
                      <div className="mt-4 inline-flex rounded-full border border-white/[0.08] bg-white/[0.045] px-3 py-1 text-[11px] font-semibold text-white/54">
                        {prompt.deliverable}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="mesh-panel min-w-0 p-5">
                <div className="flex h-full flex-col justify-center gap-5">
                  <div className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1fr)_72px_minmax(0,1fr)]">
                    <div className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-[#070B14]/88 p-4 shadow-[0_22px_80px_rgba(0,0,0,0.28)]">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/76">
                          Before
                        </span>
                        <span className="text-xs text-white/42">Raw visual reference</span>
                      </div>
                      <div className="relative h-[500px] overflow-hidden rounded-lg border border-cyan-200/18 bg-[radial-gradient(circle_at_50%_20%,rgba(0,212,255,0.16),transparent_38%),linear-gradient(180deg,#07101f,#030711)] sm:h-[540px] xl:h-[560px]">
                        <Image
                          src="/promptzeno-blue-macaw-reference.png"
                          alt="Realistic blue macaw reference image used to create an AI prompt"
                          fill
                          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                          className="object-contain object-top p-1 sm:p-2"
                          priority={false}
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,20,0.02),rgba(7,11,20,0.18)_62%,rgba(7,11,20,0.32))]" />
                        <motion.div
                          className="pointer-events-none absolute inset-x-5 h-10 rounded-full bg-[linear-gradient(180deg,transparent,rgba(109,93,252,0.22),rgba(0,212,255,0.42),rgba(255,255,255,0.88),rgba(0,224,138,0.26),transparent)] opacity-90 blur-[0.5px] mix-blend-screen"
                          animate={{
                            opacity: [0.5, 1, 0.5],
                            top: ["0.65rem", "calc(100% - 3.25rem)", "0.65rem"]
                          }}
                          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <span className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-[linear-gradient(90deg,transparent,rgba(109,93,252,0.95),rgba(0,212,255,1),rgba(0,224,138,0.9),transparent)] shadow-[0_0_20px_rgba(0,212,255,0.95),0_0_36px_rgba(109,93,252,0.42)]" />
                        </motion.div>
                        <div className="absolute right-4 top-4 rounded-full border border-emerald-300/24 bg-emerald-300/12 px-3 py-1 text-[11px] font-semibold text-emerald-100 backdrop-blur">
                          Bird detected
                        </div>
                        <div className="absolute left-4 top-20 rounded-full border border-cyan-200/24 bg-cyan-200/12 px-3 py-1 text-[11px] font-semibold text-cyan-100 backdrop-blur">
                          Cobalt feathers
                        </div>
                      </div>
                      <div className="mt-2 rounded-lg border border-white/[0.1] bg-[#070B14]/72 px-3 py-2 shadow-[0_18px_50px_rgba(0,0,0,0.16)] backdrop-blur">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                          <p className="shrink-0 text-xs font-semibold text-white">Input image facts</p>
                          <span className="hidden h-1 w-1 shrink-0 rounded-full bg-cyan-200/60 sm:block" />
                          <p className="text-xs leading-5 text-white/62">
                            Blue macaw profile, layered feather texture, dark studio background and cyan rim light.
                          </p>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.12 }}
                      className="flex items-center justify-center"
                    >
                      <div className="relative flex size-16 rotate-90 items-center justify-center rounded-full border border-cyan-200/24 bg-cyan-200/10 text-cyan-100 shadow-[0_0_44px_rgba(0,212,255,0.2)] xl:rotate-0">
                        <motion.span
                          className="absolute inset-0 rounded-full border border-cyan-200/30"
                          animate={{ scale: [1, 1.28, 1], opacity: [0.8, 0, 0.8] }}
                          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                          aria-hidden="true"
                        />
                        <ArrowRight className="relative size-5" aria-hidden="true" />
                      </div>
                    </motion.div>

                    <div className="relative overflow-hidden rounded-lg border border-cyan-200/28 bg-[linear-gradient(145deg,rgba(109,93,252,0.22),rgba(0,212,255,0.12),rgba(7,11,20,0.9))] p-4 shadow-[0_22px_70px_rgba(0,212,255,0.12)]">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-cyan-200/20 bg-cyan-200/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-100">
                          After
                        </span>
                        <span className="rounded-full bg-emerald-300/12 px-3 py-1 text-xs font-semibold text-emerald-200">Prompt ready</span>
                      </div>
                      <div className="rounded-lg border border-white/[0.1] bg-[#070B14]/78 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
                          <WandSparkles className="size-4" aria-hidden="true" />
                          Generated production prompt
                        </div>
                        <p className="mt-4 break-words text-sm leading-7 text-white/82">
                          Photorealistic blue macaw portrait, cobalt feather detail, elegant side profile, glossy black
                          beak, warm eye ring accent, dark navy studio backdrop, cyan rim light, soft violet fill,
                          shallow depth of field, premium editorial wildlife composition.
                        </p>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        {[
                          ["Caption", "Cobalt feather portrait"],
                          ["Style", "Editorial wildlife"],
                          ["Mood", "Calm cinematic blue"],
                          ["Export", "Prompt + style brief"]
                        ].map(([label, value]) => (
                          <div key={label} className="rounded-lg border border-white/[0.08] bg-white/[0.055] p-3">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/42">{label}</p>
                            <p className="mt-1 text-xs font-medium text-white/78">{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      ["01", "Visual intelligence", "Subject, material, palette and lighting are converted into creative signals.", "Image signals"],
                      ["02", "Prompt architecture", "The raw reference becomes a structured production prompt with camera, mood and styling.", "Prompt engine"],
                      ["03", "Content package", "Caption, concept, brief and tags are grouped for export or team review.", "Ready assets"]
                    ].map(([step, title, description, label], index) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08, duration: 0.5 }}
                        whileHover={{ y: -5 }}
                        className="group relative min-h-44 overflow-hidden rounded-lg border border-white/[0.08] bg-[linear-gradient(145deg,rgba(255,255,255,0.06),rgba(255,255,255,0.018))] p-5 transition hover:border-cyan-200/24"
                      >
                        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(0,212,255,0.66),rgba(109,93,252,0.42),transparent)] opacity-70 transition group-hover:opacity-100" />
                        <div className="absolute -right-12 -top-12 size-28 rounded-full bg-cyan-200/10 blur-2xl transition group-hover:scale-125" />
                        <div className="relative flex items-start justify-between gap-4">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/70">{label}</p>
                            <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
                          </div>
                          <span className="font-mono text-3xl font-semibold text-white/14">{step}</span>
                        </div>
                        <p className="relative mt-3 text-sm leading-6 text-white/54">{description}</p>
                        <div className="relative mt-5 h-2 rounded-full bg-white/[0.06]">
                          <motion.span
                            className="block h-full rounded-full bg-[linear-gradient(90deg,#6D5DFC,#00D4FF)]"
                            initial={{ width: "20%" }}
                            whileInView={{ width: `${56 + index * 16}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75, delay: 0.12 + index * 0.08 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="rounded-lg p-6">
              <CardHeader className="p-0">
                <CardTitle>AI visual style tags</CardTitle>
                <CardDescription>
                  Quickly guide outputs toward the commercial style language your project needs.
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-6 flex flex-wrap gap-2 p-0">
                {styleTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-2 text-xs font-semibold text-white/76"
                  >
                    {tag}
                  </span>
                ))}
              </CardContent>
            </Card>
            <Card className="rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-cyan-200/10 text-cyan-200">
                  <LockKeyhole className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Clear, compliant positioning</h3>
                  <p className="mt-2 text-sm leading-7 text-[#B5C0D0]">
                    The product focuses on creative workflow value and avoids fake income promises, fake urgency and
                    misleading automation claims.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DashboardPreviewSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={cn("py-18 sm:py-24", compact && "py-10 sm:py-14")} aria-labelledby="dashboard-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Workspace preview"
            title="A real SaaS interface for prompt generation, review, saving and export."
            description="The dashboard preview shows how Promptzeno brings upload, prompt output, style control, generated content and project history into one focused workspace."
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <DashboardMockup />
        </Reveal>
      </div>
    </section>
  );
}

export function UseCasesSection() {
  return (
    <section className="py-18 sm:py-24" aria-labelledby="use-cases-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Use cases"
            title="Built for the teams turning visual ideas into market-ready content."
            description="Promptzeno helps different creative roles move from image references to useful outputs without losing context."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.04, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="rounded-lg border border-white/[0.08] bg-[#0D1321]/72 p-5"
              >
                <Icon className="size-6 text-cyan-200" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#B5C0D0]">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const pricingVisuals = [
    {
      label: "Creator entry",
      meter: "32%",
      accent: "from-cyan-300/70 via-[#6D5DFC]/70 to-cyan-300/20",
      glow: "group-hover:shadow-[0_0_70px_rgba(0,212,255,0.16)]"
    },
    {
      label: "Best value",
      meter: "58%",
      accent: "from-[#6D5DFC] via-[#00D4FF] to-[#00E08A]",
      glow: "shadow-[0_0_0_1px_rgba(0,212,255,0.24),0_34px_110px_rgba(109,93,252,0.22)] group-hover:shadow-[0_0_0_1px_rgba(0,212,255,0.38),0_42px_130px_rgba(0,212,255,0.18)]"
    },
    {
      label: "Team scale",
      meter: "78%",
      accent: "from-emerald-300/80 via-cyan-300/75 to-[#6D5DFC]/45",
      glow: "group-hover:shadow-[0_0_70px_rgba(0,224,138,0.14)]"
    },
    {
      label: "Custom ops",
      meter: "100%",
      accent: "from-white/70 via-cyan-200/80 to-[#6D5DFC]/70",
      glow: "group-hover:shadow-[0_0_70px_rgba(255,255,255,0.12)]"
    }
  ];

  return (
    <section className="relative overflow-hidden py-18 sm:py-24" aria-labelledby="pricing-title">
      <div
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 h-[760px] bg-[radial-gradient(ellipse_at_top,rgba(109,93,252,0.16),transparent_55%),radial-gradient(circle_at_18%_46%,rgba(0,212,255,0.1),transparent_34%),radial-gradient(circle_at_82%_52%,rgba(0,224,138,0.07),transparent_30%)]"
        aria-hidden="true"
      />
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans with visible terms before checkout."
            description="New accounts include 7 free prompt generations with no card required. Choose monthly or yearly billing when you are ready to continue."
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-8">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-lg border border-white/[0.08] bg-[#0D1321]/70 p-3 shadow-[0_24px_90px_rgba(0,0,0,0.22)] backdrop-blur md:flex-row md:justify-between">
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              {["7 free generations", "No card for trial", "Cancel anytime"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-200/14 bg-cyan-200/[0.06] px-3 py-1.5 text-xs font-semibold text-cyan-100"
                >
                  {item}
                </span>
              ))}
            </div>
            <div
              className="relative grid w-full max-w-xs grid-cols-2 rounded-full border border-white/10 bg-[#070B14]/86 p-1"
              role="tablist"
              aria-label="Billing frequency"
            >
              {(["monthly", "yearly"] as const).map((option) => {
                const active = billing === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-pressed={active}
                    onClick={() => setBilling(option)}
                    className={cn(
                      "relative z-10 rounded-full px-4 py-2 text-sm font-semibold capitalize transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70",
                      active ? "text-[#070B14]" : "text-white/58 hover:text-white"
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="pricing-billing-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_0_30px_rgba(0,212,255,0.16)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pricingPlans.map((plan, index) => {
            const isEnterprise = plan.monthly === null;
            const price = billing === "monthly" ? plan.monthly : plan.yearly;
            const visual = pricingVisuals[index];
            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.24 }}
                transition={{ delay: index * 0.07, duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -9, scale: plan.featured ? 1.015 : 1.01 }}
                className={cn(
                  "group relative flex min-h-[590px] min-w-0 flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B111D]/82 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur transition duration-300",
                  visual.glow,
                  plan.featured && "border-cyan-200/34 bg-[linear-gradient(180deg,rgba(109,93,252,0.22),rgba(13,19,33,0.86)_42%,rgba(0,212,255,0.07))]"
                )}
              >
                <div className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", visual.accent)} />
                <div className="absolute right-4 top-4 size-24 rounded-full bg-cyan-200/10 blur-3xl transition duration-500 group-hover:scale-125" aria-hidden="true" />
                <div className="absolute inset-x-6 top-1 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)] opacity-0 transition duration-300 group-hover:opacity-100" />
                {plan.featured ? (
                  <motion.span
                    className="absolute right-5 top-5 rounded-full bg-[linear-gradient(90deg,#00D4FF,#00E08A)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#070B14] shadow-[0_0_28px_rgba(0,212,255,0.3)]"
                    animate={{ boxShadow: ["0 0 18px rgba(0,212,255,0.18)", "0 0 34px rgba(0,224,138,0.28)", "0 0 18px rgba(0,212,255,0.18)"] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    Popular
                  </motion.span>
                ) : null}

                <div className="relative min-w-0">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.045] text-cyan-100 transition duration-300 group-hover:border-cyan-200/26 group-hover:bg-cyan-200/10">
                    {plan.featured ? <Sparkles className="size-5" aria-hidden="true" /> : <LockKeyhole className="size-5" aria-hidden="true" />}
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/62">{visual.label}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{plan.name}</h3>
                  <p className="mt-3 min-h-16 text-sm leading-7 text-[#B5C0D0]">{plan.description}</p>
                </div>

                <div className="relative mt-6 min-w-0 rounded-lg border border-white/[0.08] bg-white/[0.045] p-4">
                  {isEnterprise ? (
                    <p className="break-words text-4xl font-semibold text-white">Custom</p>
                  ) : (
                    <p className="flex min-w-0 flex-wrap items-end gap-x-2 gap-y-1">
                      <motion.span
                        key={`${plan.name}-${billing}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="text-4xl font-semibold text-white sm:text-5xl lg:text-4xl 2xl:text-5xl"
                      >
                        ${price}
                      </motion.span>
                      <span className="pb-2 text-sm text-white/52">/{billing === "monthly" ? "month" : "year"}</span>
                    </p>
                  )}
                  {!isEnterprise && billing === "yearly" ? (
                    <p className="mt-2 text-xs font-medium text-emerald-200">Two months included in yearly billing.</p>
                  ) : null}
                  <div className="mt-4 h-2 rounded-full bg-white/[0.07]">
                    <motion.div
                      className={cn("h-full rounded-full bg-gradient-to-r", visual.accent)}
                      initial={{ width: "18%" }}
                      whileInView={{ width: visual.meter }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.12 + index * 0.08 }}
                    />
                  </div>
                </div>

                <ul className="relative mt-6 min-w-0 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-6 text-white/76">
                      <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border border-emerald-300/18 bg-emerald-300/[0.08]">
                        <Check className="size-3.5 text-emerald-300" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto min-w-0 pt-7">
                  <Button asChild variant={plan.featured ? "primary" : "secondary"} className="w-full justify-center">
                    <Link href={isEnterprise ? "/contact" : "/register"}>
                      {plan.cta}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <div className="mt-4 rounded-lg border border-white/[0.06] bg-[#070B14]/62 px-3 py-2">
                    <p className="text-xs leading-6 text-white/48">
                      Cancel anytime. First purchase refund requests may be submitted within 7 days, subject to usage
                      and policy review. No hidden fees.
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <div className="grid gap-3 rounded-lg border border-white/[0.08] bg-white/[0.035] p-4 text-sm text-white/60 backdrop-blur md:grid-cols-3">
            {[
              "Payment details handled by payment providers.",
              "Plan limits and billing frequency are visible before checkout.",
              "Refund policy and cancellation terms are linked in the footer."
            ].map((item) => (
              <div key={item} className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-18 sm:py-24" aria-labelledby="testimonials-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Customer voice"
            title="Designed for practical creative workflows."
            description="General feedback from creators and operators who value clearer prompt direction and organized AI content work."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name} className="rounded-lg p-6">
              <p className="text-base leading-8 text-white/78">“{item.quote}”</p>
              <div className="mt-8 flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(0,212,255,0.28),rgba(109,93,252,0.3))] text-sm font-semibold text-white">
                  {item.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-white/48">{item.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? faqs.slice(0, limit) : faqs;
  const [open, setOpen] = useState(0);

  return (
    <section className="py-18 sm:py-24" aria-labelledby="faq-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Straight answers before signup."
            description="Billing, privacy, refunds and commercial usage are explained clearly so customers know what they are buying."
          />
        </Reveal>
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {items.map((item, index) => {
            const isOpen = open === index;
            const contentId = `faq-answer-${index}`;
            return (
              <div key={item.question} className="rounded-lg border border-white/[0.08] bg-white/[0.045]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-white"
                >
                  <span>{item.question}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="size-5 text-cyan-200" aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={contentId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-7 text-[#B5C0D0]">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ComplianceSection() {
  return (
    <section className="py-18 sm:py-24" aria-labelledby="compliance-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Trust and compliance"
            title="Built to look review-ready for customers, payment providers and partners."
            description="Promptzeno presents a clear business model, visible policies, accurate legal ownership, contact information and responsible AI positioning."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-4">
          {complianceItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="rounded-lg p-5">
                <Icon className="size-6 text-emerald-300" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#B5C0D0]">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="final-cta-title">
      <div className="container">
        <Reveal>
          <div className="premium-border mesh-panel overflow-hidden rounded-lg px-6 py-12 text-center sm:px-10 sm:py-16">
            <div className="mx-auto flex size-14 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.065]">
              <LogoMark className="size-12 rounded-3xl" />
            </div>
            <h2 id="final-cta-title" className="mx-auto mt-7 max-w-3xl text-balance text-3xl font-semibold text-white sm:text-5xl">
              Start turning images and ideas into creative AI prompts today.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#B5C0D0]">
              Build a repeatable prompt workflow for images, ideas, content, design campaigns and digital production.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="primary">
                <Link href="/image-to-prompt">
                  Try Live Tool - 7 Credits
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/pricing">Compare Plans</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ToolDemoSection() {
  return <ImagePromptPlayground />;
}

export function DashboardMockup({ mode = "default" }: { mode?: "default" | "hero" }) {
  const compact = mode === "hero";
  return (
    <div
      className={cn(
        "luminous-frame overflow-hidden rounded-lg border border-white/[0.08] bg-[#0D1321]/82 shadow-glow backdrop-blur",
        compact ? "min-h-0" : "min-h-[680px]"
      )}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-[#ff6b6b]" />
          <span className="size-3 rounded-full bg-[#ffd166]" />
          <span className="size-3 rounded-full bg-[#00E08A]" />
        </div>
        <div className="hidden rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-1.5 text-xs text-white/48 sm:block">
          app.promptzeno.com/workspace/image-to-prompt
        </div>
        <div className="flex items-center gap-2 text-white/54">
          <Save className="size-4" aria-hidden="true" />
          <Download className="size-4" aria-hidden="true" />
        </div>
      </div>
      <div className="grid lg:grid-cols-[240px_1fr]">
        <aside className="hidden border-r border-white/[0.08] bg-[#070B14]/64 p-5 lg:block">
          <div className="flex items-center gap-3">
            <LogoMark className="size-9 rounded-2xl" />
            <div>
              <p className="text-sm font-semibold text-white">Promptzeno</p>
              <p className="text-xs text-white/42">Creative workspace</p>
            </div>
          </div>
          <div className="mt-8 space-y-2">
            {["Image to Prompt", "Prompt Library", "Content Tabs", "Team Projects"].map((item, index) => (
              <div
                key={item}
                className={cn(
                  "rounded-2xl px-3 py-3 text-sm text-white/58",
                  index === 0 && "border border-cyan-200/20 bg-cyan-200/10 text-cyan-100"
                )}
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-white/[0.08] bg-white/[0.045] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/42">Usage</p>
            <div className="mt-4 h-2 rounded-full bg-white/[0.07]">
              <div className="h-full w-[62%] rounded-full bg-[linear-gradient(90deg,#6D5DFC,#00D4FF)]" />
            </div>
            <p className="mt-3 text-xs text-white/52">279 generations left</p>
          </div>
        </aside>
        <main className={cn("p-4 sm:p-6", compact ? "p-3 sm:p-5 lg:p-7" : "lg:p-8")}>
          {compact ? (
            <div className="mb-5 rounded-lg border border-cyan-200/14 bg-[#050A12]/88 p-2 shadow-[0_18px_70px_rgba(0,0,0,0.28)]">
              <div className="grid gap-2 xl:grid-cols-[0.9fr_1.1fr]">
                <div className="grid gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.025] p-1.5 sm:grid-cols-3">
                  {[
                    { label: "Image to Prompt", Icon: Upload, active: true },
                    { label: "Text to Prompt", Icon: FileText, active: false },
                    { label: "Input Image URL", Icon: Link2, active: false }
                  ].map(({ label, Icon, active }) => (
                    <Link
                      key={label}
                      href="/image-to-prompt"
                      aria-label={`Open ${label} workspace`}
                      className={cn(
                        "group flex min-h-14 items-center justify-center gap-2 rounded-md border px-2.5 text-xs font-semibold leading-tight transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60",
                        active
                          ? "border-cyan-200/34 bg-[linear-gradient(135deg,rgba(109,93,252,0.22),rgba(0,212,255,0.12))] text-white shadow-[0_0_26px_rgba(0,212,255,0.12)]"
                          : "border-white/[0.07] bg-[#070B14]/72 text-white/58 hover:border-cyan-200/24 hover:text-cyan-100"
                      )}
                    >
                      <Icon className="size-3.5 shrink-0 text-cyan-100/82" aria-hidden="true" />
                      <span className="text-center">{label}</span>
                    </Link>
                  ))}
                </div>
                <div className="grid gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.025] p-1.5 sm:grid-cols-3">
                  {[
                    { label: "General Image Prompt", Icon: Sparkles, active: true },
                    { label: "Structured Prompt", Icon: Layers3, active: false },
                    { label: "Graphic Design", Icon: Palette, active: false }
                  ].map(({ label, Icon, active }) => (
                    <Link
                      key={label}
                      href="/image-to-prompt"
                      aria-label={`Open ${label} workspace`}
                      className={cn(
                        "flex min-h-14 items-center justify-center gap-2 rounded-md border px-2.5 text-xs font-semibold leading-tight transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D7CFF]/60",
                        active
                          ? "border-[#8D7CFF]/70 bg-[#111331] text-white shadow-[0_0_28px_rgba(109,93,252,0.18)]"
                          : "border-white/[0.07] bg-[#070B14]/72 text-white/58 hover:border-[#8D7CFF]/34 hover:text-white"
                      )}
                    >
                      <Icon className="size-3.5 shrink-0 text-cyan-100/82" aria-hidden="true" />
                      <span className="text-center">{label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          <div className={cn("grid gap-5 xl:grid-cols-[0.95fr_1.05fr]", compact && "gap-3 sm:gap-5")}>
            <div className={cn("rounded-lg border border-white/[0.08] bg-[#070B14]/62 p-5", compact && "p-4 sm:p-5")}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">{compact ? "Input area" : "Upload area"}</p>
                  <p className="mt-1 text-xs text-white/42">
                    {compact ? "Upload an image or write a source idea" : "Analyze composition and creative context"}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-300/12 px-3 py-1 text-xs font-semibold text-emerald-200">
                  Private
                </span>
              </div>
              <Link
                href="/image-to-prompt"
                className={cn(
                  "group relative mt-5 flex items-center justify-center overflow-hidden rounded-lg border border-dashed border-cyan-200/34 bg-[linear-gradient(145deg,rgba(109,93,252,0.16),rgba(0,212,255,0.08),rgba(0,224,138,0.06))] transition duration-300 hover:-translate-y-0.5 hover:border-cyan-100/80 hover:shadow-[0_0_0_1px_rgba(0,212,255,0.35),0_0_48px_rgba(0,212,255,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70",
                  compact ? "min-h-44 sm:min-h-64" : "min-h-72"
                )}
                aria-label="Open the live image upload tool"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#00D4FF,#6D5DFC,transparent)] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="pointer-events-none absolute -left-16 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-cyan-200/12 blur-2xl opacity-0 transition group-hover:opacity-100" />
                <span className="pointer-events-none absolute -right-16 top-1/3 h-32 w-32 rounded-full bg-[#6D5DFC]/14 blur-2xl opacity-0 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 top-0 h-20 animate-scan bg-gradient-to-b from-cyan-200/0 via-cyan-200/14 to-cyan-200/0" />
                <div className="text-center">
                  <div
                    className={cn(
                      "mx-auto flex items-center justify-center rounded-3xl border border-cyan-200/24 bg-cyan-200/10 text-cyan-100 transition duration-300 group-hover:scale-105 group-hover:border-cyan-100/60 group-hover:bg-cyan-100/16",
                      compact ? "size-12 sm:size-16" : "size-16"
                    )}
                  >
                    <Upload className={cn("size-8", compact && "size-6 sm:size-8")} aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-sm font-semibold text-white">Click or drop image here</p>
                  <p className="mt-2 max-w-xs text-xs leading-6 text-white/54">
                    Open the live upload tool and add your own visual reference.
                  </p>
                  <span className="mt-4 inline-flex rounded-full border border-cyan-200/18 bg-cyan-200/10 px-3 py-1.5 text-[11px] font-semibold text-cyan-100">
                    Open live upload
                  </span>
                </div>
              </Link>
              <div className={cn("mt-5 grid grid-cols-3 gap-3", compact && "hidden sm:grid")}>
                {(compact ? ["Upload", "Prompt", "Export"] : ["Subject", "Mood", "Palette"]).map((item) => (
                  <div key={item} className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3">
                    <p className="text-xs text-white/42">{item}</p>
                    <p className="mt-2 truncate text-sm font-semibold text-white">
                      {compact
                        ? item === "Upload"
                          ? "Image"
                          : item === "Prompt"
                            ? "Structured"
                            : "Copy"
                        : item === "Subject"
                          ? "Blue macaw"
                          : item === "Mood"
                            ? "Cinematic"
                            : "Cyan blue"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className={cn("rounded-lg border border-white/[0.08] bg-[#070B14]/62 p-5", compact && "p-4 sm:p-5")}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">Prompt output</p>
                  <p className="mt-1 text-xs text-white/42">
                    {compact ? "Generated from image or text input" : "Generated from image analysis"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm">
                    <Copy aria-hidden="true" />
                    Copy
                  </Button>
                  <Button variant="primary" size="sm">
                    <Save aria-hidden="true" />
                    Save
                  </Button>
                </div>
              </div>
              <div className="mt-5 rounded-lg border border-white/[0.08] bg-white/[0.045] p-5">
                <div className="mb-4 flex flex-wrap gap-2">
                  {["Prompt", "Caption", "Concept", "Ad Copy"].map((tab, index) => (
                    <span
                      key={tab}
                      className={cn(
                        "rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium",
                        index === 0 ? "bg-white text-[#070B14]" : "text-white/58"
                      )}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
                <p
                  className={cn(
                    "text-sm leading-7 text-[#DCE6F5]",
                    compact && "max-h-36 overflow-hidden text-xs leading-6 sm:max-h-none sm:text-sm sm:leading-7"
                  )}
                >
                  {compact
                    ? "After a customer chooses image, URL or text input, Promptzeno shows a structured prompt with subject details, visual style, lighting, composition, negative prompt guidance, caption angle and export-ready creative brief."
                    : "Photorealistic blue macaw portrait, cobalt feather detail, elegant side profile, glossy black beak, warm eye ring accent, dark navy studio backdrop, cyan rim light, soft violet fill and premium editorial wildlife composition."}
                </p>
              </div>
              <div className={cn("mt-5", compact && "hidden sm:block")}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/42">Style selector</p>
                <div className="flex flex-wrap gap-2">
                  {styleTags.slice(0, 6).map((tag, index) => (
                    <span
                      key={tag}
                      className={cn(
                        "rounded-full border border-white/10 px-3 py-2 text-xs font-semibold",
                        index === 1 || index === 6 ? "bg-cyan-200/12 text-cyan-100" : "bg-white/[0.04] text-white/58"
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {!compact ? (
          <div className="mt-5 space-y-5">
            <div className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-[linear-gradient(145deg,rgba(255,255,255,0.055),rgba(255,255,255,0.018)_58%,rgba(0,212,255,0.04))] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.24)]">
              <div className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-cyan-200/10 blur-3xl" aria-hidden="true" />
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(0,212,255,0.7),rgba(109,93,252,0.5),transparent)]" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/72">Content system</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">One upload, four usable outputs.</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-white/50">
                    Promptzeno turns the visual reference into structured creative assets instead of one flat paragraph.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-300/14 bg-emerald-300/[0.06] px-3 py-2 text-xs font-semibold text-emerald-100">
                  <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(0,224,138,0.62)]" />
                  Output ready
                </div>
              </div>
              <div className="relative mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
                <div className="rounded-lg border border-cyan-200/14 bg-[#070B14]/70 p-4">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {["Prompt", "Caption", "Concept", "Brief"].map((item, index) => (
                      <span
                        key={item}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-[11px] font-semibold",
                          index === 0
                            ? "border-cyan-200/32 bg-cyan-200/12 text-cyan-50"
                            : "border-white/[0.08] bg-white/[0.04] text-white/48"
                        )}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    {[
                      ["Subject", "blue macaw side profile with layered cobalt feathers"],
                      ["Lighting", "cyan rim light with soft violet studio fill"],
                      ["Style", "premium editorial wildlife portrait, crisp eye detail"],
                      ["Negative", "avoid blur, extra birds, cage, watermark or cartoon texture"]
                    ].map(([label, value], index) => (
                      <div
                        key={label}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.035] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-100/62">{label}</p>
                          <span className="font-mono text-xs text-white/20">0{index + 1}</span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-[#DCE6F5]">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-lg border border-white/[0.06] bg-[linear-gradient(145deg,rgba(109,93,252,0.11),rgba(0,212,255,0.055),rgba(255,255,255,0.026))] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100/68">
                      Copy-ready production prompt
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#DCE6F5]">
                      Premium wildlife portrait with a vivid blue macaw, sharp feather texture, glossy beak detail,
                      dark navy studio background, cyan rim light, soft violet fill and clean editorial negative space.
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                  {[
                    ["Caption", "Glow-led launch copy", "Ready"],
                    ["Concept", "Cinematic blue bird feature", "Ready"],
                    ["Brief", "Wildlife portrait style notes", "Review"]
                  ].map(([title, body, state], index) => (
                    <motion.div
                      key={title}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.07, duration: 0.45 }}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-white">{title}</p>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-100/70">{state}</span>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-white/48">{body}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-[linear-gradient(145deg,rgba(255,255,255,0.05),rgba(255,255,255,0.016))] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.22)]">
              <div className="absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_at_bottom,rgba(0,212,255,0.08),transparent_70%)]" aria-hidden="true" />
              <div className="relative mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/72">Saved prompt library</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Save the prompt and reuse it later.</h3>
                  <p className="mt-2 text-sm leading-6 text-white/48">
                    After generating a prompt, customers can keep the original image, final prompt, caption and export notes in one clear library item.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-cyan-200/16 bg-cyan-200/[0.06] px-3 py-1.5 text-xs font-semibold text-cyan-100">
                  Library
                </span>
              </div>
              <div className="relative grid gap-4 xl:grid-cols-[minmax(260px,0.42fr)_minmax(0,1fr)]">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="relative min-h-64 overflow-hidden rounded-lg border border-cyan-200/14 bg-[#070B14]/62"
                >
                  <Image
                    src="/promptzeno-blue-macaw-reference.png"
                    alt="Saved blue macaw source image"
                    fill
                    sizes="(min-width: 1280px) 340px, 100vw"
                    className="object-contain p-4"
                  />
                  <div className="absolute inset-x-3 bottom-3 rounded-lg border border-white/[0.08] bg-[#070B14]/72 p-3 backdrop-blur">
                    <p className="text-xs font-semibold text-white">Source image</p>
                    <p className="mt-1 text-xs text-white/48">blue-macaw-reference.png</p>
                  </div>
                </motion.div>
                <div className="grid gap-3">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="rounded-lg border border-white/[0.08] bg-[#070B14]/62 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-white">Blue macaw cinematic prompt</p>
                        <p className="mt-1 text-xs text-white/44">Saved from image-to-prompt generation</p>
                      </div>
                      <span className="rounded-full border border-emerald-300/18 bg-emerald-300/[0.08] px-3 py-1 text-xs font-semibold text-emerald-100">
                        Saved
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[#DCE6F5]">
                      Photorealistic blue macaw portrait, cobalt feather detail, elegant side profile, dark navy studio
                      backdrop, cyan rim light, soft violet fill and clean editorial negative space.
                    </p>
                  </motion.div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { Icon: Save, body: "Store prompt with source image", title: "Save" },
                      { Icon: Copy, body: "Copy prompt into a new project", title: "Reuse" },
                      { Icon: Download, body: "Download prompt, caption and brief", title: "Export" }
                    ].map(({ Icon, title, body }, index) => (
                      <motion.div
                        key={title}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.12 + index * 0.06 }}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-4"
                      >
                        <Icon className="size-4 text-cyan-100" aria-hidden="true" />
                        <p className="mt-3 text-sm font-semibold text-white">{title}</p>
                        <p className="mt-2 text-xs leading-5 text-white/48">{body}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  cta
}: {
  eyebrow: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section className="pb-10 pt-14 sm:pb-14 sm:pt-20">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">{eyebrow}</p>
            <h1 className="text-balance text-4xl font-semibold text-white sm:text-6xl">{title}</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#B5C0D0]">{description}</p>
            {cta ? (
              <Button asChild className="mt-8" variant="primary" size="lg">
                <Link href={cta.href}>
                  {cta.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LegalNote() {
  return (
    <div className="container pb-12">
      <div className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-5 text-sm leading-7 text-[#B5C0D0]">
        <p>
          Promptzeno is operated by {siteConfig.legalName}. Business activity: {siteConfig.activity}
        </p>
        <p className="mt-2">Business address: {siteConfig.address}</p>
        <p className="mt-2">Company phone: {siteConfig.supportPhone}</p>
      </div>
    </div>
  );
}
