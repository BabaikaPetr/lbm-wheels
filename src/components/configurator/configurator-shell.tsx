"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { ConfiguratorProvider, useConfigurator } from "./configurator-context";
import { PreviewPanel } from "./preview-panel";
import { StepIndicator } from "./step-indicator";
import { StepMotorcycle } from "./steps/step-motorcycle";
import { StepServices } from "./steps/step-services";
import { StepSummary } from "./steps/step-summary";
import { StepWheels } from "./steps/step-wheels";
import { formatRub } from "@/lib/format-price";

const TITLES = [
  "Выберите модель мотоцикла",
  "Выберите комплект колёс",
  "Дополнительные услуги",
  "Итог и отправка заявки",
];

function ConfiguratorInner() {
  const {
    step,
    next,
    back,
    canNext,
    loading,
    loadError,
    selectedBike,
    selectedWheel,
    totalPrice,
  } = useConfigurator();

  if (loading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  if (loadError) {
    return (
      <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-200">
        {loadError}
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
      <div>
        <StepIndicator step={step} />
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {TITLES[step]}
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Шаг {step + 1} из 4 · ориентировочная сумма{" "}
              <span className="tabular-nums text-amber-500/90">{formatRub(totalPrice)}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
              Назад
            </button>
            <button
              type="button"
              onClick={next}
              disabled={step >= 3 || !canNext}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Далее
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8">
          {step === 0 && <StepMotorcycle />}
          {step === 1 && <StepWheels />}
          {step === 2 && <StepServices />}
          {step === 3 && <StepSummary />}
        </div>
      </div>

      <aside className="lg:sticky lg:top-24">
        <PreviewPanel bike={selectedBike} wheel={selectedWheel} />
      </aside>
    </div>
  );
}

export function ConfiguratorShell() {
  return (
    <ConfiguratorProvider>
      <ConfiguratorInner />
    </ConfiguratorProvider>
  );
}
