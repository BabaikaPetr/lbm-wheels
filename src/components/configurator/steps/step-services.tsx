"use client";

import { Check } from "lucide-react";
import { formatRub } from "@/lib/format-price";
import { serviceCategoryLabel } from "@/lib/service-categories";
import { useConfigurator } from "../configurator-context";

export function StepServices() {
  const { catalog, serviceIds, toggleService } = useConfigurator();

  if (!catalog?.services.length) {
    return <p className="text-sm text-zinc-500">Дополнительные услуги не заданы.</p>;
  }

  const byCategory = catalog.services.reduce<Record<string, typeof catalog.services>>(
    (acc, s) => {
      if (!acc[s.category]) acc[s.category] = [];
      acc[s.category].push(s);
      return acc;
    },
    {},
  );

  const order = Object.keys(byCategory).sort();

  return (
    <div className="space-y-8">
      {order.map((cat) => (
        <section key={cat}>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-400">
            {serviceCategoryLabel(cat)}
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {byCategory[cat].map((s) => {
              const on = serviceIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => toggleService(s.id)}
                  className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${
                    on
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      on
                        ? "border-emerald-500 bg-emerald-500 text-black"
                        : "border-white/20"
                    }`}
                  >
                    {on && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-white">{s.name}</span>
                    <span className="mt-0.5 block text-sm text-zinc-500">
                      {s.description}
                    </span>
                    <span className="mt-1 inline-block text-sm text-amber-500/90">
                      + {formatRub(s.price)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
