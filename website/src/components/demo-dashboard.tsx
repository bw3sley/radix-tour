"use client";
import { Package, Plus, Search, Settings, ShoppingBag, Truck, Users } from "lucide-react";
import * as React from "react";
import { DEMO_ORDERS, STATUS_STYLES } from "../constants/demo-orders";
import { animatePreview } from "../lib/animate-preview";

const NAV_ITEM = "flex items-center gap-2 rounded-md px-1 md:px-2 py-1.5 text-muted-foreground";

interface DemoDashboardProps {
  orders?: typeof DEMO_ORDERS;
  tourOpen: boolean;
  interactionCase?: string;
}

export function DemoDashboard({
  orders = DEMO_ORDERS,
  tourOpen,
  interactionCase,
}: DemoDashboardProps) {
  const panel = React.useRef<HTMLDivElement>(null);
  const rows = React.useRef<HTMLTableSectionElement>(null);
  const emptyMessage = React.useRef<HTMLParagraphElement>(null);
  const entrance = React.useRef<Animation | undefined>(undefined);
  const empty = orders.length === 0;

  React.useLayoutEffect(() => {
    if (performance.getEntriesByName("first-contentful-paint").length) {
      return;
    }

    entrance.current = animatePreview(panel.current, 200, true);

    return () => entrance.current?.cancel();
  }, []);

  React.useLayoutEffect(() => {
    if (tourOpen) {
      entrance.current?.cancel();
    }
  }, [tourOpen]);

  React.useLayoutEffect(() => {
    if (!interactionCase && !empty) {
      return;
    }

    const animation = empty
      ? animatePreview(emptyMessage.current, 150)
      : animatePreview(rows.current, 160, false, 0.8);

    return () => animation?.cancel();
  }, [empty, interactionCase]);

  const counts = new Map(Object.keys(STATUS_STYLES).map((status) => [status, 0]));

  for (const { status } of orders) {
    counts.set(status, (counts.get(status) ?? 0) + 1);
  }

  return (
    <div ref={panel} className="mt-11 w-full pb-1">
      <div className="relative flex h-108 flex-col md:flex-row overflow-hidden rounded-xl border bg-card text-left text-sm shadow-xl">
        <aside className="shrink-0 border-b bg-muted px-2 py-2 md:flex md:w-46 md:flex-col md:gap-5 md:border-r md:border-b-0 md:px-3 md:py-4">
          <div className="hidden items-center gap-2 px-1.5 md:flex font-semibold">
            <div className="size-5 rounded-md bg-accent" />
            <div>Crumb &amp; Co.</div>
          </div>

          <nav id="demo-nav" className="flex justify-between gap-0.5 md:flex-col">
            <div className={`${NAV_ITEM} bg-card font-medium text-foreground ring-1 ring-border`}>
              <ShoppingBag size={15} strokeWidth={1.75} aria-hidden />
              <span className="sr-only md:not-sr-only">Orders</span>
            </div>
            <div className={NAV_ITEM}>
              <Package size={15} strokeWidth={1.75} aria-hidden />
              <span className="sr-only md:not-sr-only">Products</span>
            </div>
            <div className={NAV_ITEM}>
              <Users size={15} strokeWidth={1.75} aria-hidden />
              <span className="sr-only md:not-sr-only">Customers</span>
            </div>
            <div className={NAV_ITEM}>
              <Truck size={15} strokeWidth={1.75} aria-hidden />
              <span className="sr-only md:not-sr-only">Deliveries</span>
            </div>
            <div className={NAV_ITEM}>
              <Settings size={15} strokeWidth={1.75} aria-hidden />
              <span className="sr-only md:not-sr-only">Settings</span>
            </div>
          </nav>

          <div className="mt-auto hidden items-center md:flex gap-2 px-1.5 text-muted-foreground">
            <div className="size-5 rounded-full bg-border" />
            Marta
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3 p-3 md:gap-4 md:px-5 md:py-4">
          <div className="flex items-center flex-wrap justify-between gap-2">
            <div
              id="demo-search"
              className="flex h-8 min-w-8 flex-1 md:max-w-64 items-center gap-2 rounded-lg border px-2.5 text-subtle-foreground"
            >
              <Search size={15} strokeWidth={1.75} aria-hidden />
              <span className="truncate">Search orders…</span>
            </div>

            <div
              id="demo-add"
              className="flex h-8 items-center gap-1.5 rounded-lg bg-primary px-2.5 sm:pr-3.5 font-medium text-primary-foreground"
            >
              <Plus size={15} strokeWidth={2} aria-hidden />
              <span className="max-sm:sr-only">New order</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="text-xl font-semibold tracking-tight">Orders</div>

            <div
              id="demo-tabs"
              className="flex max-w-full flex-wrap gap-1 self-start text-xs md:text-sm rounded-lg bg-secondary p-0.75 text-muted-foreground"
            >
              <div className="rounded-md bg-card px-2 py-1 font-medium text-foreground shadow-xs">
                All {orders.length.toLocaleString("en-US")}
              </div>
              {Array.from(counts, ([status, count]) => (
                <div key={status} className="px-2 py-1">
                  {status} {count.toLocaleString("en-US")}
                </div>
              ))}
            </div>
          </div>

          <div className="min-h-0 overflow-y-auto">
            {empty ? (
              <p ref={emptyMessage} className="py-10 text-center text-muted-foreground">
                No orders yet
              </p>
            ) : (
              <table className="block w-full md:table">
                <thead className="hidden bg-card text-xs text-subtle-foreground md:sticky md:top-0 md:table-header-group">
                  <tr className="border-b">
                    <th className="py-2 pr-3 font-normal">Order</th>
                    <th className="py-2 pr-3 font-normal">Customer</th>
                    <th className="py-2 pr-3 font-normal">Items</th>
                    <th className="py-2 font-normal">Status</th>
                  </tr>
                </thead>
                <tbody ref={rows} className="block md:table-row-group">
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-1 border-b py-2 md:table-row hover:bg-muted/50 transition-colors duration-150 ease-snappy motion-reduce:transition-none"
                    >
                      <td className="font-mono text-xs whitespace-nowrap text-muted-foreground md:py-2 md:pr-3">
                        {order.id}
                      </td>
                      <td className="order-1 w-full wrap-anywhere md:w-auto md:py-2 md:pr-3">
                        {order.name.trim() || "Guest"}
                      </td>
                      <td className="order-2 w-full wrap-anywhere text-muted-foreground md:w-auto md:py-2 md:pr-3">
                        {order.items}
                      </td>
                      <td className="md:py-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${STATUS_STYLES[order.status] ?? "bg-secondary text-muted-foreground"}`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
