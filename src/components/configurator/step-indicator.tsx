"use client";

const STEPS = ["Модель", "Колёса", "Услуги", "Итог"];

export function StepIndicator({ step }: { step: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 sm:gap-0">
      {STEPS.map((label, i) => {
        const active = i === step;
        const done = i < step;
        return (
          <li key={label} className="flex items-center gap-2">
            {i > 0 && (
              <span
                className={`hidden h-px w-6 sm:block ${done || active ? "bg-amber-600/60" : "bg-white/10"}`}
              />
            )}
            <span
              className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium sm:text-sm ${
                active
                  ? "bg-amber-600 text-black"
                  : done
                    ? "bg-white/10 text-zinc-300"
                    : "bg-white/5 text-zinc-500"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                  active
                    ? "bg-black/20 text-black"
                    : done
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-white/5"
                }`}
              >
                {done ? "✓" : i + 1}
              </span>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
