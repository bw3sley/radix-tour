"use client";

import { GitFork, Play } from "lucide-react";
import * as Tour from "radix-tour";
import * as React from "react";
import { HERO_STEPS } from "../constants/hero-steps";
import { usePlayground } from "../hooks/use-playground";
import { DashboardPreview } from "./dashboard-preview";
import { DemoDashboard } from "./demo-dashboard";
import { HeroCard } from "./hero-card";

const BUTTON =
  "inline-flex h-10 items-center gap-2 rounded-lg border pr-4 pl-3.5 text-sm font-medium";

const COMPACT_STEPS = HERO_STEPS.map((step) =>
  step.id === "nav" ? { ...step, side: "bottom" as const } : step,
);

export function HeroDemo() {
  const [open, setOpen] = React.useState(false);
  const [compact, setCompact] = React.useState(false);
  const { registerStart } = usePlayground();

  React.useEffect(() => {
    const media = window.matchMedia("(width < 48rem)");

    function updateLayout() {
      setCompact(media.matches);
    }

    updateLayout();
    media.addEventListener("change", updateLayout);

    return () => media.removeEventListener("change", updateLayout);
  }, []);

  React.useEffect(() => {
    registerStart(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setOpen(false);
      requestAnimationFrame(() => setOpen(true));
    });

    return () => registerStart(null);
  }, [registerStart]);

  return (
    <>
      <div className="mt-2.5 flex gap-2">
        <button
          type="button"
          className={`${BUTTON} group cursor-pointer border-primary bg-primary text-primary-foreground hover:bg-primary/90`}
          onClick={() => setOpen(true)}
        >
          <Play
            className="motion-safe:transition-transform duration-150 ease-snappy motion-safe:group-hover:translate-x-0.5"
            size={14}
            strokeWidth={2}
            aria-hidden
          />
          {open ? "Restart tour" : "Start tour"}
        </button>

        <a
          className={`${BUTTON} bg-card shadow-xs hover:border-ring`}
          href="https://github.com/bw3sley/radix-tour"
          target="_blank"
          rel="noreferrer"
        >
          <GitFork size={15} strokeWidth={1.75} aria-hidden />
          GitHub
        </a>
      </div>

      {process.env.NODE_ENV === "development" ? (
        <DashboardPreview tourOpen={open} />
      ) : (
        <DemoDashboard tourOpen={open} />
      )}

      <div
        className="h-4 font-mono text-xs text-subtle-foreground opacity-0 transition-opacity duration-300 data-visible:opacity-100"
        data-visible={open ? "" : undefined}
      >
        ← → to move · Esc to close
      </div>

      <Tour.Root steps={compact ? COMPACT_STEPS : HERO_STEPS} open={open} onOpenChange={setOpen}>
        <Tour.Spotlight padding={6} radius={9} className="z-40 text-foreground/45" />

        <HeroCard />
      </Tour.Root>
    </>
  );
}
