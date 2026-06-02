"use client";

import { Check } from "lucide-react";
import { useConfigurator } from "../configurator-context";

export function StepMotorcycle() {
  const { catalog, bikeId, setBikeId } = useConfigurator();

  if (!catalog?.motorcycles.length) {
    return (
      <p className="text-sm text-zinc-500">В каталоге пока нет моделей мотоциклов.</p>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {catalog.motorcycles.map((m) => {
        const selected = bikeId === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => setBikeId(m.id)}
            className={`group relative flex flex-col rounded-xl border p-4 text-left transition ${
              selected
                ? "border-amber-500/60 bg-amber-500/10 ring-1 ring-amber-500/30"
                : "border-white/10 bg-white/[0.02] hover:border-white/20"
            }`}
          >
            {selected && (
              <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-black">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            )}
            <span className="text-xs font-medium uppercase tracking-wide text-amber-500/80">
              {m.brand}
            </span>
            <span className="mt-1 text-lg font-semibold text-white">{m.name}</span>
            {m.description && (
              <span className="mt-2 line-clamp-2 text-sm text-zinc-500">{m.description}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
