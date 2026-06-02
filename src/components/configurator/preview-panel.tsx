"use client";

import { Bike, CircleDot } from "lucide-react";
import type { MotorcycleModel, Wheel } from "@prisma/client";

type Props = {
  bike?: MotorcycleModel;
  wheel?: Wheel;
};

export function PreviewPanel({ bike, wheel }: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#12151c] to-[#0a0c10] p-4 shadow-xl sm:p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-orange-600/5 blur-3xl" />

      <p className="relative text-xs font-medium uppercase tracking-widest text-amber-500/90">
        Предпросмотр
      </p>
      <p className="relative mt-1 text-sm text-zinc-500">
        Визуализация комплекта: модель и стиль колёс. Точная геометрия согласуется в мастерской.
      </p>

      <div className="relative mt-6 grid gap-4 sm:grid-cols-2">
        <div
          className={`flex min-h-[140px] flex-col justify-between rounded-xl border p-4 transition ${
            bike
              ? "border-amber-500/35 bg-amber-500/5"
              : "border-white/5 bg-white/[0.02]"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-zinc-500">Мотоцикл</p>
              <p className="mt-1 font-semibold text-white">
                {bike ? (
                  <>
                    <span className="text-amber-500/90">{bike.brand}</span>
                    <br />
                    {bike.name}
                  </>
                ) : (
                  <span className="text-zinc-600">Не выбрано</span>
                )}
              </p>
            </div>
            <Bike
              className={`h-8 w-8 shrink-0 ${bike ? "text-amber-500" : "text-zinc-700"}`}
              strokeWidth={1.25}
            />
          </div>
          {bike?.description && (
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-zinc-500">
              {bike.description}
            </p>
          )}
        </div>

        <div
          className={`flex min-h-[140px] flex-col justify-between rounded-xl border p-4 transition ${
            wheel
              ? "border-orange-500/35 bg-orange-500/5"
              : "border-white/5 bg-white/[0.02]"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-zinc-500">Колёса</p>
              <p className="mt-1 font-semibold text-white">
                {wheel ? wheel.name : <span className="text-zinc-600">Не выбрано</span>}
              </p>
            </div>
            <CircleDot
              className={`h-8 w-8 shrink-0 ${wheel ? "text-orange-400" : "text-zinc-700"}`}
              strokeWidth={1.25}
            />
          </div>
          {wheel?.description && (
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-zinc-500">
              {wheel.description}
            </p>
          )}
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-center gap-2 rounded-lg border border-dashed border-white/10 py-3 text-xs text-zinc-600">
        <span className="h-1 w-12 rounded-full bg-gradient-to-r from-amber-600/40 to-orange-500/40" />
        <span>комплект под вашу модель</span>
        <span className="h-1 w-12 rounded-full bg-gradient-to-r from-orange-500/40 to-amber-600/40" />
      </div>
    </div>
  );
}
