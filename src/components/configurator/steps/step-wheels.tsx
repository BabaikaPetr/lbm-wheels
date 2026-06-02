"use client";

import { Check } from "lucide-react";
import { formatRub } from "@/lib/format-price";
import { useConfigurator } from "../configurator-context";

export function StepWheels() {
  const { catalog, wheelId, setWheelId } = useConfigurator();

  if (!catalog?.wheels.length) {
    return <p className="text-sm text-zinc-500">В каталоге пока нет колёс.</p>;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {catalog.wheels.map((w) => {
        const selected = wheelId === w.id;
        return (
          <button
            key={w.id}
            type="button"
            onClick={() => setWheelId(w.id)}
            className={`group relative flex flex-col rounded-xl border p-4 text-left transition ${
              selected
                ? "border-orange-500/60 bg-orange-500/10 ring-1 ring-orange-500/30"
                : "border-white/10 bg-white/[0.02] hover:border-white/20"
            }`}
          >
            {selected && (
              <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-black">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            )}
            <span className="text-lg font-semibold text-white">{w.name}</span>
            <span className="mt-2 text-sm font-medium text-amber-500/90">
              {formatRub(w.price)}
            </span>
            {w.description && (
              <span className="mt-2 line-clamp-3 text-sm text-zinc-500">{w.description}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
