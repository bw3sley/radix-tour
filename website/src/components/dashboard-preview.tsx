"use client";

import * as React from "react";
import { ORDER_CASES } from "../constants/order-cases";
import { animatePreview } from "../lib/animate-preview";
import { DemoDashboard } from "./demo-dashboard";

function readCase() {
  const value = new URLSearchParams(window.location.search).get("data");

  return value && Object.keys(ORDER_CASES).includes(value) ? value : "Demo data";
}

export function DashboardPreview({ tourOpen }: { tourOpen: boolean }) {
  const [selected, setSelected] = React.useState("Demo data");

  const bar = React.useRef<HTMLDivElement>(null);
  const [interactionCase, setInteractionCase] = React.useState<string>();
  const [marker, setMarker] = React.useState<{
    x: number;
    y: number;
    width: number;
    height: number;
    slide: boolean;
  }>();

  React.useLayoutEffect(() => {
    const animation = animatePreview(bar.current, 160, true);

    return () => animation?.cancel();
  }, []);

  React.useLayoutEffect(() => {
    const container = bar.current;
    const active = container?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');

    if (!container || !active || active.textContent !== selected) {
      return;
    }

    function measure(button: HTMLButtonElement, slide: boolean) {
      const { offsetLeft: x, offsetTop: y, offsetWidth: width, offsetHeight: height } = button;

      setMarker((previous) => {
        if (
          previous &&
          previous.x === x &&
          previous.y === y &&
          previous.width === width &&
          previous.height === height
        ) {
          return previous;
        }

        return { x, y, width, height, slide: slide && previous?.y === y };
      });
    }

    measure(active, !!interactionCase);
    const observer = new ResizeObserver(() => measure(active, false));
    observer.observe(container);
    for (const button of container.querySelectorAll("button")) {
      observer.observe(button);
    }

    return () => observer.disconnect();
  }, [selected, interactionCase]);

  React.useEffect(() => {
    setSelected(readCase());
  }, []);

  function selectCase(label: string) {
    if (label === selected) {
      return;
    }

    setInteractionCase(label);
    const url = new URL(window.location.href);
    url.searchParams.set("data", label);
    window.history.replaceState(window.history.state, "", url);
    setSelected(label);
  }

  return (
    <>
      <DemoDashboard
        interactionCase={interactionCase}
        tourOpen={tourOpen}
        orders={ORDER_CASES[selected]}
      />
      <div
        ref={bar}
        className="fixed bottom-16 sm:bottom-2 left-1/2 z-30 flex w-max max-w-full -translate-x-1/2 flex-wrap justify-center rounded-xl bg-secondary p-1 font-sans text-xs text-foreground shadow"
      >
        {marker && (
          <span
            aria-hidden
            className={
              "pointer-events-none absolute left-0 top-0 rounded-full bg-card " +
              (marker.slide ? "motion-safe:transition-transform duration-200 ease-snappy" : "")
            }
            style={{
              width: marker.width,
              height: marker.height,
              transform: `translate3d(${marker.x}px,${marker.y}px,0)`,
            }}
          />
        )}
        {Object.keys(ORDER_CASES).map((label) => (
          <button
            type="button"
            key={label}
            aria-pressed={label === selected}
            className={
              "relative cursor-pointer rounded-full px-2 py-1 not-aria-pressed:hover:bg-foreground/5 motion-safe:transition-transform duration-150 ease-snappy motion-safe:active:not-focus-visible:scale-97 " +
              (marker ? "" : "aria-pressed:bg-card")
            }
            onClick={() => selectCase(label)}
          >
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
