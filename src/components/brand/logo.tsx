import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  markOnly?: boolean;
};

function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#070B14] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_18px_45px_rgba(109,93,252,0.23)]",
        className
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,212,255,0.23),rgba(109,93,252,0.36),rgba(0,224,138,0.18))]" />
      <svg viewBox="0 0 48 48" className="relative size-7" fill="none">
        <path
          d="M12 15.5C12 12.46 14.46 10 17.5 10h16A4.5 4.5 0 0 1 38 14.5v2A4.5 4.5 0 0 1 33.5 21H24l14.2 11.78A4.1 4.1 0 0 1 35.58 40H15a5 5 0 0 1-5-5v-2.1a5 5 0 0 1 5-5h9.2L10.45 16.48A4.1 4.1 0 0 1 12 15.5Z"
          fill="url(#promptzeno-mark)"
        />
        <path
          d="M17 15h16.1v2.8H17l16.1 13.35A1.3 1.3 0 0 1 32.27 33H15v-2.8h16.45L15.22 16.73A1 1 0 0 1 15.86 15H17Z"
          fill="#07111D"
        />
        <path d="m13 9 1.65-3.85L16.3 9l3.85 1.65-3.85 1.65-1.65 3.85L13 12.3l-3.85-1.65L13 9Z" fill="#00D4FF" />
        <defs>
          <linearGradient id="promptzeno-mark" x1="9" x2="40" y1="9" y2="39" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00D4FF" />
            <stop offset="0.48" stopColor="#6D5DFC" />
            <stop offset="1" stopColor="#00E08A" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

export function Logo({ className, markOnly = false }: LogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3", className)} aria-label="Promptzeno home">
      <LogoMark />
      {!markOnly ? (
        <span className="text-[1.18rem] font-semibold tracking-normal text-white">
          Prompt<span className="text-cyan-200">zeno</span>
        </span>
      ) : null}
    </Link>
  );
}

export { LogoMark };
