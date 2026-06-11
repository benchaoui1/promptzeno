"use client";

import { ChangeEvent, DragEvent, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  FileText,
  ImagePlus,
  Layers3,
  Link2,
  Palette,
  Sparkles,
  Upload
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Account = {
  company?: string;
  createdAt: string;
  email: string;
  freeCredits?: number;
  name: string;
  trialLimit?: number;
};

type UploadedImage = {
  dimensions?: string;
  name: string;
  previewUrl: string;
  size: string;
  type: string;
};

type PromptResult = {
  caption: string;
  concept: string;
  prompt: string;
  source: "text" | "vision";
};

type InputMethod = "paste" | "upload" | "url";
type PromptMode = "design" | "general" | "structured";
type SourceMode = "image" | "text";

const accountKey = "promptzeno.account";
const sessionKey = "promptzeno.session";
const trialCredits = 7;

const styleOptions = ["Cinematic", "Product Shot", "Luxury Brand", "Social Media Ad"];
const sourceModes: Array<{
  description: string;
  icon: typeof ImagePlus;
  id: SourceMode;
  label: string;
}> = [
  {
    description: "Analyze a visual reference",
    icon: ImagePlus,
    id: "image",
    label: "Image to Prompt"
  },
  {
    description: "Rewrite a written idea",
    icon: FileText,
    id: "text",
    label: "Text to Prompt"
  }
];
const promptModes: Array<{
  description: string;
  icon: typeof Sparkles;
  id: PromptMode;
  label: string;
  signal: string;
}> = [
  {
    description: "A premium copy-ready production prompt.",
    icon: Sparkles,
    id: "general",
    label: "General Image Prompt",
    signal: "Balanced"
  },
  {
    description: "Subject, lighting, camera, style and negative prompt.",
    icon: Layers3,
    id: "structured",
    label: "Structured Prompt",
    signal: "Organized"
  },
  {
    description: "Layout, typography, palette and campaign direction.",
    icon: Palette,
    id: "design",
    label: "Graphic Design",
    signal: "Creative"
  }
];
const workflowSteps = [
  {
    description: "Start from an uploaded image or a written idea.",
    icon: Upload,
    label: "Add image or text",
    metric: "2 input paths",
    status: "Private input",
    step: "01"
  },
  {
    description: "Choose the prompt structure and creative direction.",
    icon: Sparkles,
    label: "Choose output model",
    metric: "4 AI models",
    status: "Creative tuned",
    step: "02"
  },
  {
    description: "Receive a copy-ready prompt, caption and concept.",
    icon: FileText,
    label: "Generate prompt",
    metric: "Prompt output",
    status: "Ready to copy",
    step: "03"
  }
];

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function normalizeAccount(account: Account) {
  const isLegacyTrial = account.trialLimit !== trialCredits;

  return {
    ...account,
    freeCredits: isLegacyTrial ? trialCredits : typeof account.freeCredits === "number" ? account.freeCredits : trialCredits,
    trialLimit: trialCredits
  };
}

function createTrialAccount() {
  return {
    company: "Promptzeno Trial",
    createdAt: new Date().toISOString(),
    email: "trial@promptzeno.local",
    freeCredits: trialCredits,
    name: "Trial Creator",
    trialLimit: trialCredits
  };
}

function notifyAccountUpdated() {
  window.dispatchEvent(new Event("promptzeno.account.updated"));
}

export function ImagePromptPlayground() {
  const [account, setAccount] = useState<Account | null>(null);
  const [sourceMode, setSourceMode] = useState<SourceMode>("image");
  const [inputMethod, setInputMethod] = useState<InputMethod>("upload");
  const [promptMode, setPromptMode] = useState<PromptMode>("general");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [visionFile, setVisionFile] = useState<File | null>(null);
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [selectedStyle, setSelectedStyle] = useState(styleOptions[0]);
  const [imageUrl, setImageUrl] = useState("");
  const [textBrief, setTextBrief] = useState("");
  const [prompt, setPrompt] = useState("");
  const [promptResult, setPromptResult] = useState<PromptResult | null>(null);
  const [status, setStatus] = useState<"analyzing" | "idle" | "ready" | "generated" | "error" | "setup">("idle");
  const [message, setMessage] = useState("");
  const [urlLoading, setUrlLoading] = useState(false);

  useEffect(() => {
    function loadAccount() {
      const rawAccount = window.localStorage.getItem(accountKey);
      if (!rawAccount) {
        setAccount(null);
        return;
      }

      const parsed = normalizeAccount(JSON.parse(rawAccount) as Account);
      window.localStorage.setItem(accountKey, JSON.stringify(parsed));
      setAccount(parsed);
    }

    loadAccount();
    window.addEventListener("promptzeno.account.updated", loadAccount);
    return () => window.removeEventListener("promptzeno.account.updated", loadAccount);
  }, []);

  useEffect(() => {
    return () => {
      if (uploadedImage?.previewUrl) URL.revokeObjectURL(uploadedImage.previewUrl);
    };
  }, [uploadedImage?.previewUrl]);

  const credits = account?.freeCredits ?? 0;
  const selectedPromptMode = promptModes.find((item) => item.id === promptMode) ?? promptModes[0];

  const analysisItems = useMemo(
    () =>
      sourceMode === "text"
        ? [
            ["Source", textBrief.trim() ? "Text brief loaded" : "Waiting for brief"],
            ["Length", textBrief.trim() ? `${textBrief.trim().split(/\s+/).length} words` : "Describe the idea"],
            ["Output", selectedPromptMode.label],
            ["Style", selectedStyle]
          ]
        : [
            ["Reference", uploadedImage ? "Uploaded image analyzed" : "Waiting for image"],
            ["Format", uploadedImage ? uploadedImage.type.replace("image/", "").toUpperCase() : "PNG, JPG, WebP"],
            ["Canvas", uploadedImage?.dimensions ?? "Detected after upload"],
            ["Output", selectedPromptMode.label]
          ],
    [selectedPromptMode.label, selectedStyle, sourceMode, textBrief, uploadedImage]
  );

  function saveAccount(nextAccount: Account) {
    const normalized = normalizeAccount(nextAccount);
    window.localStorage.setItem(accountKey, JSON.stringify(normalized));
    window.localStorage.setItem(
      sessionKey,
      JSON.stringify({
        email: normalized.email,
        signedInAt: new Date().toISOString()
      })
    );
    setAccount(normalized);
    notifyAccountUpdated();
    return normalized;
  }

  function convertImageForVision(file: File, previewUrl: string) {
    return new Promise<File>((resolve, reject) => {
      const image = new window.Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;

        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Canvas is not available."));
          return;
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Could not prepare the image for vision analysis."));
              return;
            }

            const baseName = file.name.replace(/\.[^/.]+$/, "") || "promptzeno-upload";
            resolve(new File([blob], `${baseName}.jpg`, { type: "image/jpeg" }));
          },
          "image/jpeg",
          0.92
        );
      };

      image.onerror = () => reject(new Error("Could not read this image in the browser."));
      image.src = previewUrl;
    });
  }

  async function processImageFile(file?: File) {
    setPrompt("");
    setPromptResult(null);
    setSourceMode("image");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadedFile(null);
      setVisionFile(null);
      setStatus("error");
      setMessage("Please upload a PNG, JPG, WebP or another image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadedFile(null);
      setVisionFile(null);
      setStatus("error");
      setMessage("Please upload an image under 10 MB for this browser demo.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setUploadedFile(file);
    const nextImage = {
      name: file.name,
      previewUrl,
      size: formatBytes(file.size),
      type: file.type || "image"
    };

    setUploadedImage(nextImage);
    setStatus("ready");
    setMessage("Image uploaded. Preparing it for Vision AI analysis...");

    const probe = new window.Image();
    probe.onload = () => {
      setUploadedImage((current) =>
        current?.previewUrl === previewUrl
          ? {
              ...current,
              dimensions: `${probe.naturalWidth} x ${probe.naturalHeight}px`
            }
          : current
      );
    };
    probe.src = previewUrl;

    try {
      const preparedFile = await convertImageForVision(file, previewUrl);
      setVisionFile(preparedFile);
      setMessage("Image uploaded and optimized for Vision AI. Generate a prompt when ready.");
    } catch {
      setVisionFile(null);
      setStatus("error");
      setMessage("The image uploaded, but this browser could not prepare it for AI analysis. Try PNG, JPG, or WebP.");
    }
  }

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    await processImageFile(event.target.files?.[0]);
  }

  async function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    await processImageFile(event.dataTransfer.files?.[0]);
  }

  useEffect(() => {
    function handleWindowPaste(event: ClipboardEvent) {
      if (sourceMode !== "image" || inputMethod !== "paste") return;

      const pastedImage = Array.from(event.clipboardData?.files ?? []).find((file) => file.type.startsWith("image/"));
      if (!pastedImage) return;

      event.preventDefault();
      void processImageFile(pastedImage);
    }

    window.addEventListener("paste", handleWindowPaste);
    return () => window.removeEventListener("paste", handleWindowPaste);
  }, [inputMethod, sourceMode]);

  async function handlePasteFromClipboard() {
    setSourceMode("image");
    setInputMethod("paste");

    if (!navigator.clipboard?.read) {
      setStatus("error");
      setMessage("Clipboard image reading is not available in this browser. Use Upload Image or press Command/Ctrl + V.");
      return;
    }

    try {
      const items = await navigator.clipboard.read();

      for (const item of items) {
        const imageType = item.types.find((type) => type.startsWith("image/"));
        if (!imageType) continue;

        const blob = await item.getType(imageType);
        const extension = imageType.split("/")[1] || "png";
        await processImageFile(new File([blob], `pasted-image.${extension}`, { type: imageType }));
        return;
      }

      setStatus("error");
      setMessage("No image was found in the clipboard. Copy an image first, then paste it here.");
    } catch {
      setStatus("error");
      setMessage("The browser blocked clipboard access. Press Command/Ctrl + V inside this page or use Upload Image.");
    }
  }

  async function handleImageUrlLoad() {
    const trimmedUrl = imageUrl.trim();
    setSourceMode("image");
    setInputMethod("url");

    if (!/^https?:\/\//i.test(trimmedUrl)) {
      setStatus("error");
      setMessage("Add a full public image URL beginning with https://.");
      return;
    }

    setUrlLoading(true);
    setMessage("Loading the image URL...");

    try {
      const response = await fetch(trimmedUrl);
      if (!response.ok) throw new Error("Image URL failed.");

      const blob = await response.blob();
      if (!blob.type.startsWith("image/")) throw new Error("URL is not an image.");

      const extension = blob.type.split("/")[1] || "jpg";
      await processImageFile(new File([blob], `image-url-reference.${extension}`, { type: blob.type }));
    } catch {
      setStatus("error");
      setMessage("Could not load that image URL. The link must be public and allow browser access.");
    } finally {
      setUrlLoading(false);
    }
  }

  function switchSourceMode(nextMode: SourceMode) {
    setSourceMode(nextMode);
    setPrompt("");
    setPromptResult(null);
    setStatus("idle");
    setMessage(nextMode === "image" ? "Choose an image input method, then generate a prompt." : "Write a source idea, then generate a production prompt.");
  }

  async function generatePrompt() {
    const isTextMode = sourceMode === "text";

    if (!isTextMode && (!uploadedImage || !uploadedFile)) {
      setStatus("error");
      setMessage("Upload an image first so Promptzeno can create a prompt direction.");
      return;
    }

    if (!isTextMode && !visionFile) {
      setStatus("error");
      setMessage("The image is still being prepared for Vision AI. Please wait a moment and try again.");
      return;
    }

    if (isTextMode && textBrief.trim().length < 12) {
      setStatus("error");
      setMessage("Write a little more context so Promptzeno can create a useful production prompt.");
      return;
    }

    const activeAccount = account ? normalizeAccount(account) : saveAccount(createTrialAccount());

    if ((activeAccount.freeCredits ?? 0) <= 0) {
      setStatus("error");
      setMessage("Your 7 free generations are used. Choose a paid plan to continue.");
      return;
    }

    setStatus("analyzing");
    setMessage(isTextMode ? "Structuring the brief into a premium prompt..." : "Analyzing the image and building a detailed prompt...");

    try {
      const formData = new FormData();
      if (isTextMode) {
        formData.append("text", textBrief.trim());
      } else if (visionFile) {
        formData.append("image", visionFile);
      }
      formData.append("style", selectedStyle);
      formData.append("mode", promptMode);

      const response = await fetch("/api/image-to-prompt", {
        body: formData,
        method: "POST"
      });

      const data = (await response.json()) as Partial<PromptResult> & { error?: string };

      if (!response.ok || !data.prompt || !data.caption || !data.concept || !data.source) {
        setStatus(response.status === 503 ? "setup" : "error");
        setPrompt("");
        setPromptResult(null);
        setMessage(data.error || "Could not generate a prompt from this image.");
        return;
      }

      saveAccount({
        ...activeAccount,
        freeCredits: (activeAccount.freeCredits ?? 0) - 1
      });
      setPrompt(data.prompt);
      setPromptResult({
        caption: data.caption,
        concept: data.concept,
        prompt: data.prompt,
        source: data.source
      });
      setStatus("generated");
      setMessage(`${isTextMode ? "Text prompt" : "Vision prompt"} generated. One free credit was used.`);
    } catch {
      setStatus("error");
      setMessage("Could not reach the prompt generation service. Please try again.");
    }
  }

  async function copyPrompt() {
    if (!prompt) return;

    try {
      await navigator.clipboard.writeText(prompt);
      setMessage("Prompt copied to clipboard.");
    } catch {
      setMessage("Prompt is ready. Select the text manually if clipboard access is blocked.");
    }
  }

  return (
    <section className="pb-18 pt-12 sm:pb-24 sm:pt-18" aria-labelledby="image-prompt-playground-title">
      <div className="container">
        <div className="mx-auto max-w-5xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Live AI prompt demo</p>
            <h2 id="image-prompt-playground-title" className="text-balance text-4xl font-semibold text-white sm:text-6xl">
              Upload an image and turn it into a structured creative prompt.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#B5C0D0]">
              This demo gives each browser trial 7 prompt generations. Upload a visual reference, choose a direction and
              generate a copy-ready production prompt, caption angle and creative brief.
            </p>
            <div className="relative mx-auto mt-8 max-w-5xl">
              <div className="absolute left-[12%] right-[12%] top-10 hidden h-px overflow-hidden bg-white/[0.08] sm:block" aria-hidden="true">
                <motion.span
                  className="block h-full w-1/2 bg-[linear-gradient(90deg,transparent,#00D4FF,#6D5DFC,transparent)]"
                  animate={{ x: ["-120%", "240%"] }}
                  transition={{ duration: 4.6, ease: "easeInOut", repeat: Infinity }}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {workflowSteps.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.step}
                      aria-label={`${item.step}. ${item.label}: ${item.description}`}
                      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -7, scale: 1.015 }}
                      className="group relative min-h-[230px] overflow-hidden rounded-lg border border-white/[0.11] bg-[linear-gradient(145deg,rgba(255,255,255,0.085),rgba(255,255,255,0.026)_62%,rgba(0,212,255,0.055))] p-5 text-left shadow-[0_24px_90px_rgba(0,0,0,0.28)] backdrop-blur"
                    >
                      <div className="absolute inset-[1px] rounded-[7px] border border-white/[0.035] bg-[linear-gradient(180deg,rgba(255,255,255,0.055),transparent_42%)]" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_16%,rgba(0,212,255,0.18),transparent_30%),radial-gradient(circle_at_84%_0%,rgba(109,93,252,0.18),transparent_34%)] opacity-80 transition duration-500 group-hover:opacity-100" />
                      <div className="absolute -right-10 top-8 h-24 w-24 rounded-full border border-cyan-200/10 bg-cyan-200/[0.03] blur-sm transition duration-500 group-hover:scale-125 group-hover:border-cyan-200/25" />
                      <motion.div
                        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(0,212,255,0.8),rgba(109,93,252,0.65),transparent)]"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ delay: index * 0.3, duration: 3.8, ease: "easeInOut", repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute bottom-0 left-0 h-px bg-[linear-gradient(90deg,#00D4FF,#6D5DFC,transparent)]"
                        initial={{ width: "20%" }}
                        animate={{ width: ["22%", "78%", "38%"] }}
                        transition={{ delay: index * 0.25, duration: 4.2, ease: "easeInOut", repeat: Infinity }}
                      />
                      <div className="relative">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex size-12 items-center justify-center rounded-2xl border border-cyan-200/20 bg-cyan-200/10 text-cyan-100 shadow-[0_0_36px_rgba(0,212,255,0.18)] transition duration-500 group-hover:border-cyan-100/45 group-hover:bg-cyan-100/16 group-hover:shadow-[0_0_48px_rgba(0,212,255,0.28)]">
                            <Icon className="size-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-3xl font-semibold text-white/14 transition group-hover:text-cyan-100/32">
                            {item.step}
                          </span>
                        </div>
                        <p className="mt-6 text-lg font-semibold text-white">{item.label}</p>
                        <p className="mt-2 text-sm leading-6 text-[#B5C0D0]">{item.description}</p>
                        <div className="mt-5 flex items-center justify-between gap-3 rounded-full border border-white/[0.08] bg-[#070B14]/58 px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                          <span className="text-xs font-semibold text-cyan-100">{item.metric}</span>
                          <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(0,224,138,0.7)]" />
                        </div>
                        <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/38">
                          <span className="h-px w-6 bg-cyan-200/30" aria-hidden="true" />
                          {item.status}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            <div className="mx-auto mt-6 max-w-3xl rounded-lg border border-cyan-200/18 bg-cyan-200/10 p-4 text-sm leading-6 text-cyan-50">
              {account
                ? `${account.name} has ${credits} of 7 free generations remaining.`
                : "No account needed for testing: generating your first prompt creates a 7-credit trial in this browser."}
            </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-8 max-w-6xl overflow-hidden rounded-lg border border-cyan-200/16 bg-[#040914]/96 p-2 shadow-[0_20px_80px_rgba(0,0,0,0.42),0_0_0_1px_rgba(255,255,255,0.03)]"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(109,93,252,0.18),transparent_32%),radial-gradient(circle_at_84%_0%,rgba(0,212,255,0.12),transparent_30%)]" />
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(0,212,255,0.95),rgba(109,93,252,0.85),transparent)]"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 4.8, ease: "easeInOut", repeat: Infinity }}
          />

          <div className="relative grid gap-2 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-white/[0.08] bg-[#070B14]/86 p-1.5">
              {sourceModes.map((mode) => {
                const Icon = mode.icon;
                const active = mode.id === "text" ? sourceMode === "text" : sourceMode === "image" && inputMethod !== "url";

                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      if (mode.id === "image") setInputMethod("upload");
                      switchSourceMode(mode.id);
                    }}
                    className={cn(
                      "group relative min-h-11 overflow-hidden rounded-md border px-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 sm:text-sm",
                      active ? "border-cyan-200/28 text-white" : "border-transparent text-white/52 hover:bg-white/[0.045] hover:text-white/84"
                    )}
                    aria-pressed={active}
                  >
                    {active ? (
                      <motion.span
                        layoutId="promptzeno-source-active"
                        className="absolute inset-0 rounded-md bg-[linear-gradient(135deg,rgba(109,93,252,0.3),rgba(0,212,255,0.11))] shadow-[inset_0_-2px_0_rgba(0,212,255,0.72),0_0_24px_rgba(0,212,255,0.12)]"
                      />
                    ) : null}
                    <span className="relative flex items-center justify-center gap-2">
                      <Icon className={cn("size-4 shrink-0", active ? "text-cyan-100" : "text-white/38")} aria-hidden="true" />
                      <span className="truncate">{mode.label}</span>
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setInputMethod("url");
                  setSourceMode("image");
                }}
                className={cn(
                  "group relative min-h-11 overflow-hidden rounded-md border px-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 sm:text-sm",
                  inputMethod === "url" && sourceMode === "image"
                    ? "border-cyan-200/28 text-white"
                    : "border-transparent text-white/52 hover:bg-white/[0.045] hover:text-white/84"
                )}
                aria-pressed={inputMethod === "url" && sourceMode === "image"}
              >
                {inputMethod === "url" && sourceMode === "image" ? (
                  <motion.span
                    layoutId="promptzeno-source-active"
                    className="absolute inset-0 rounded-md bg-[linear-gradient(135deg,rgba(109,93,252,0.3),rgba(0,212,255,0.11))] shadow-[inset_0_-2px_0_rgba(0,212,255,0.72),0_0_24px_rgba(0,212,255,0.12)]"
                  />
                ) : null}
                <span className="relative flex items-center justify-center gap-2">
                  <Link2 className={cn("size-4 shrink-0", inputMethod === "url" ? "text-cyan-100" : "text-white/38")} aria-hidden="true" />
                  <span className="truncate">Input Image URL</span>
                </span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-white/[0.08] bg-[#070B14]/86 p-1.5">
              {promptModes.map((mode) => {
                const Icon = mode.icon;
                const active = promptMode === mode.id;

                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPromptMode(mode.id)}
                    className={cn(
                      "group relative min-h-11 overflow-hidden rounded-md border px-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 sm:text-sm",
                      active ? "border-[#8F84FF]/80 text-white" : "border-transparent text-white/52 hover:bg-white/[0.045] hover:text-white/84"
                    )}
                    aria-pressed={active}
                  >
                    {active ? (
                      <motion.span
                        layoutId="promptzeno-output-active"
                        className="absolute inset-0 rounded-md bg-[linear-gradient(135deg,rgba(109,93,252,0.34),rgba(0,212,255,0.08))] shadow-[inset_0_0_0_1px_rgba(143,132,255,0.42),0_0_26px_rgba(109,93,252,0.18)]"
                      />
                    ) : null}
                    <span className="relative flex items-center justify-center gap-2">
                      <Icon className={cn("size-4 shrink-0", active ? "text-cyan-100" : "text-white/38")} aria-hidden="true" />
                      <span className="truncate">{mode.label}</span>
                      {active ? <CheckCircle2 className="hidden size-4 shrink-0 text-emerald-200 sm:block" aria-hidden="true" /> : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {inputMethod === "url" && sourceMode === "image" ? (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative mt-2 grid gap-2 rounded-lg border border-cyan-200/14 bg-[#07111F] p-2 md:grid-cols-[1fr_auto]"
            >
              <Input
                value={imageUrl}
                onChange={(event) => setImageUrl(event.target.value)}
                placeholder="https://example.com/image.jpg"
                aria-label="Image URL"
                className="h-10 rounded-lg !bg-[#050A12] !text-white placeholder:text-white/32"
              />
              <Button type="button" variant="secondary" size="sm" onClick={handleImageUrlLoad} disabled={urlLoading}>
                <Link2 aria-hidden="true" />
                {urlLoading ? "Loading..." : "Load"}
              </Button>
            </motion.div>
          ) : null}
        </motion.div>

        <div className="luminous-frame mt-3 overflow-hidden rounded-lg border border-white/[0.08] bg-[#0D1321]/82 p-4 shadow-glow">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="min-w-0 rounded-lg border border-white/[0.08] bg-[#070B14]/70 p-4">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {sourceMode === "image" ? "Before: uploaded image" : "Before: source brief"}
                    </p>
                    <p className="mt-1 text-xs text-white/46">
                      {sourceMode === "image"
                        ? uploadedImage
                          ? `${uploadedImage.size} · ${uploadedImage.type}`
                          : "PNG, JPG, WebP up to 10 MB"
                        : "Write the concept, product, audience or scene direction"}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/58">Private demo</span>
                </div>
                <input id="promptzeno-image-upload" className="sr-only" type="file" accept="image/*" onChange={handleUpload} />

                {sourceMode === "image" ? (
                  <label
                    htmlFor="promptzeno-image-upload"
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={handleDrop}
                    className={cn(
                      "group relative flex min-h-80 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-cyan-200/34 bg-[linear-gradient(145deg,rgba(109,93,252,0.16),rgba(0,212,255,0.08),rgba(0,224,138,0.06))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-cyan-100/80 hover:shadow-[0_0_0_1px_rgba(0,212,255,0.35),0_0_48px_rgba(0,212,255,0.2),inset_0_1px_0_rgba(255,255,255,0.08)] focus-within:border-cyan-100/80 focus-within:shadow-[0_0_0_1px_rgba(0,212,255,0.35),0_0_48px_rgba(0,212,255,0.2)]",
                      uploadedImage && "border-solid border-cyan-200/24"
                    )}
                  >
                    <span className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                      <span className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#00D4FF,#6D5DFC,transparent)]" />
                      <span className="absolute -left-16 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-cyan-200/12 blur-2xl" />
                      <span className="absolute -right-16 top-1/3 h-32 w-32 rounded-full bg-[#6D5DFC]/14 blur-2xl" />
                    </span>
                    {uploadedImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={uploadedImage.previewUrl}
                        alt={`Uploaded preview: ${uploadedImage.name}`}
                        className="absolute inset-0 h-full w-full object-contain p-3"
                      />
                    ) : (
                      <div className="p-8 text-center">
                        <div className="mx-auto flex size-14 items-center justify-center rounded-3xl border border-cyan-200/24 bg-cyan-200/10 text-cyan-100 transition duration-300 group-hover:scale-105 group-hover:border-cyan-100/60 group-hover:bg-cyan-100/16">
                          <ImagePlus className="size-7" aria-hidden="true" />
                        </div>
                        <p className="mt-5 text-sm font-semibold text-white">Click or drop image here</p>
                        <p className="mt-2 text-xs leading-6 text-white/54">The glowing border marks the private upload area.</p>
                      </div>
                    )}
                  </label>
                ) : (
                  <div className="relative min-h-72 overflow-hidden rounded-lg border border-cyan-200/28 bg-[linear-gradient(145deg,rgba(5,10,18,0.98),rgba(13,30,48,0.92),rgba(10,18,34,0.98))] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_0_36px_rgba(0,212,255,0.08)]">
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#00D4FF,#6D5DFC,transparent)]" />
                    <Textarea
                      value={textBrief}
                      onChange={(event) => setTextBrief(event.target.value)}
                      placeholder="Example: A cinematic launch image for a premium blue smart speaker on a dark studio background, aimed at a modern SaaS landing page."
                      aria-label="Text prompt source brief"
                      className="relative min-h-[220px] resize-none rounded-lg border-cyan-200/14 !bg-[#050A12] !text-[#F8FBFF] caret-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] placeholder:text-[#738195] focus-visible:ring-cyan-300/70"
                    />
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-white/50">
                      <span>{textBrief.trim() ? `${textBrief.trim().split(/\s+/).length} words ready` : "Add a source idea to transform"}</span>
                      <span className="rounded-full border border-cyan-200/18 bg-cyan-200/10 px-3 py-1 font-semibold text-cyan-100">
                        Text source
                      </span>
                    </div>
                  </div>
                )}
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  {sourceMode === "image" ? (
                    <Button asChild variant="secondary" size="sm" className="w-full sm:w-auto">
                      <label htmlFor="promptzeno-image-upload">
                        <Upload aria-hidden="true" />
                        {uploadedImage ? "Replace Image" : "Upload Image"}
                      </label>
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() =>
                        setTextBrief(
                          "A premium product launch visual for a cobalt blue creative workspace, dark navy studio background, cyan rim light, clean negative space, high-end editorial composition."
                        )
                      }
                    >
                      <FileText aria-hidden="true" />
                      Use Sample Brief
                    </Button>
                  )}
                  <Button
                    type="button"
                    onClick={generatePrompt}
                    disabled={status === "analyzing"}
                    variant="primary"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    <Sparkles aria-hidden="true" />
                    {status === "analyzing"
                      ? "Analyzing..."
                      : account
                        ? sourceMode === "text"
                          ? "Generate Text Prompt"
                          : "Generate Prompt"
                        : "Start Trial + Generate"}
                  </Button>
                </div>
              </div>

              <div className="min-w-0 rounded-lg border border-white/[0.08] bg-[#070B14]/70 p-4">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">After: generated prompt</p>
                    <p className="mt-1 text-xs text-white/46">
                      {sourceMode === "image"
                        ? "Structured for image generation and creative content"
                        : "Structured from written direction into a production prompt"}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold",
                      status === "generated"
                        ? "bg-emerald-300/12 text-emerald-200"
                        : status === "setup"
                          ? "bg-amber-300/12 text-amber-100"
                          : "bg-white/[0.06] text-white/58"
                    )}
                  >
                    {status === "analyzing" ? "Analyzing" : status === "generated" ? "Ready" : status === "setup" ? "Setup needed" : "Waiting"}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {analysisItems.map(([label, value]) => (
                    <div key={label} className="min-w-0 rounded-lg border border-white/[0.08] bg-white/[0.045] p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/38">{label}</p>
                      <p className="mt-1 break-words text-xs font-medium leading-5 text-white/72">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-2 2xl:grid-cols-4">
                  {styleOptions.map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setSelectedStyle(style)}
                      className={cn(
                        "rounded-full border px-3 py-2 text-xs font-semibold transition",
                        selectedStyle === style
                          ? "border-cyan-200/36 bg-cyan-200/14 text-cyan-100"
                          : "border-white/10 bg-white/[0.04] text-white/58 hover:text-white"
                      )}
                    >
                      {style}
                    </button>
                  ))}
                </div>

                <div className="mt-4 min-h-64 rounded-lg border border-white/[0.08] bg-black/20 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
                    <FileText className="size-4" aria-hidden="true" />
                    Copy-ready prompt output
                  </div>
                  {prompt ? (
                    <div className="space-y-4">
                      <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#DCE6F5]">{prompt}</p>
                      {promptResult ? (
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-lg border border-white/[0.08] bg-white/[0.045] p-3">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/38">Caption</p>
                            <p className="mt-2 text-xs leading-5 text-white/72">{promptResult.caption}</p>
                          </div>
                          <div className="rounded-lg border border-white/[0.08] bg-white/[0.045] p-3">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/38">Concept</p>
                            <p className="mt-2 text-xs leading-5 text-white/72">{promptResult.concept}</p>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : status === "setup" ? (
                    <div className="rounded-lg border border-amber-300/18 bg-amber-300/10 p-4">
                      <p className="text-sm font-semibold text-amber-100">AI generation is not connected yet.</p>
                      <p className="mt-3 text-sm leading-7 text-[#F4D7A1]">
                        Promptzeno needs an OpenAI API key before it can generate a true detailed prompt from customer
                        inputs.
                      </p>
                      <div className="mt-4 rounded-lg border border-white/[0.08] bg-black/20 p-3 font-mono text-xs leading-6 text-white/78">
                        OPENAI_API_KEY=your_real_openai_api_key_here
                        <br />
                        OPENAI_VISION_MODEL=gpt-4o-mini
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm leading-7 text-[#B5C0D0]">
                      Your copy-ready prompt will appear here after input. The result includes subject details,
                      composition, lighting, camera direction, visual style, quality cues and negative prompt guidance.
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div
                    className={cn(
                      "flex items-start gap-2 text-xs leading-5",
                      status === "error"
                        ? "text-red-100"
                        : status === "setup"
                          ? "text-amber-100"
                          : status === "generated"
                            ? "text-emerald-100"
                            : "text-white/52"
                    )}
                    role={status === "error" ? "alert" : "status"}
                  >
                    {status === "error" || status === "setup" ? (
                      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{message || (sourceMode === "text" ? "Write a source brief to start." : "Upload an image to start.")}</span>
                  </div>
                  <Button type="button" onClick={copyPrompt} disabled={!prompt} variant="secondary" size="sm">
                    <Copy aria-hidden="true" />
                    Copy Prompt
                  </Button>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
