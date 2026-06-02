"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { formatRub } from "@/lib/format-price";
import { serviceCategoryLabel } from "@/lib/service-categories";
import { useConfigurator } from "../configurator-context";

export function StepSummary() {
  const { data: session, status } = useSession();
  const {
    selectedBike,
    selectedWheel,
    selectedServices,
    totalPrice,
    bikeId,
    wheelId,
    serviceIds,
  } = useConfigurator();

  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneId, setDoneId] = useState<string | null>(null);

  async function submit() {
    if (!bikeId || !wheelId || !session?.user) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          motorcycleModelId: bikeId,
          wheelId,
          serviceIds,
          customerNote: note.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Ошибка отправки");
        return;
      }
      setDoneId(data.id as string);
    } catch {
      setError("Сеть недоступна. Попробуйте позже.");
    } finally {
      setSubmitting(false);
    }
  }

  if (doneId) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
        <p className="text-lg font-semibold text-emerald-400">Заявка отправлена</p>
        <p className="mt-2 text-sm text-zinc-400">
          Номер заявки: <span className="font-mono text-white">{doneId}</span>
        </p>
        <p className="mt-3 text-sm text-zinc-500">
          Мастерская LBM свяжется с вами по email: {session?.user?.email}
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/15"
        >
          На главную
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
        <h3 className="text-sm font-medium text-zinc-400">Конфигурация</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-500">Мотоцикл</dt>
            <dd className="text-right text-white">
              {selectedBike ? `${selectedBike.brand} ${selectedBike.name}` : "—"}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-500">Колёса</dt>
            <dd className="text-right text-white">{selectedWheel?.name ?? "—"}</dd>
          </div>
        </dl>
      </div>

      {selectedServices.length > 0 && (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <h3 className="text-sm font-medium text-zinc-400">Услуги</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {selectedServices.map((s) => (
              <li key={s.id} className="flex justify-between gap-4">
                <span className="text-zinc-300">
                  <span className="text-zinc-600">
                    {serviceCategoryLabel(s.category)} ·{" "}
                  </span>
                  {s.name}
                </span>
                <span className="shrink-0 text-amber-500/90">{formatRub(s.price)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-baseline justify-between border-t border-white/10 pt-4">
        <span className="text-zinc-400">Итого</span>
        <span className="text-2xl font-semibold tabular-nums text-white">
          {formatRub(totalPrice)}
        </span>
      </div>

      <div>
        <label htmlFor="note" className="text-sm text-zinc-400">
          Комментарий к заявке
        </label>
        <textarea
          id="note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Пожелания по срокам, цвету, монтажу…"
          className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0a0c10] px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/30"
        />
      </div>

      {status === "loading" && (
        <p className="flex items-center gap-2 text-sm text-zinc-500">
          <Loader2 className="h-4 w-4 animate-spin" />
          Проверка сессии…
        </p>
      )}

      {status === "unauthenticated" && (
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4">
          <p className="text-sm text-zinc-300">
            Чтобы отправить заявку, войдите или зарегистрируйтесь — так мастерская сможет
            связаться с вами и сохранить конфигурацию.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href={`/login?callbackUrl=${encodeURIComponent("/configurator")}`}
              className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-black hover:bg-amber-500"
            >
              Войти
            </Link>
            <Link
              href={`/register?callbackUrl=${encodeURIComponent("/configurator")}`}
              className="rounded-lg border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/5"
            >
              Регистрация
            </Link>
          </div>
        </div>
      )}

      {status === "authenticated" && (
        <>
          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {error}
            </p>
          )}
          <button
            type="button"
            disabled={submitting || !selectedBike || !selectedWheel}
            onClick={submit}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 py-3 text-sm font-semibold text-black shadow-lg shadow-amber-900/20 transition hover:from-amber-500 hover:to-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            Отправить заявку в LBM
          </button>
        </>
      )}
    </div>
  );
}
