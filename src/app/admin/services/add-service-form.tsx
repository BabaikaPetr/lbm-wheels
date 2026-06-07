"use client";

import { useActionState, useEffect, useRef } from "react";
import { createService, type CreateServiceState } from "./actions";

const CATEGORIES = [
  { value: "oil", label: "Масла и жидкости" },
  { value: "maintenance", label: "Обслуживание" },
  { value: "custom", label: "Кастомные доработки" },
  { value: "other", label: "Другие" },
] as const;

export function AddServiceForm() {
  const [state, formAction, pending] = useActionState<
    CreateServiceState | null,
    FormData
  >(createService, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) formRef.current?.reset();
  }, [state?.success]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="space-y-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5"
    >
      <h2 className="text-lg font-semibold text-white">Новая услуга</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="slug" className="text-sm text-zinc-400">
            Slug (латиница, уникальный ключ)
          </label>
          <input
            id="slug"
            name="slug"
            required
            placeholder="naprimer-tonirovka-diskov"
            className="mt-1 w-full rounded-lg border border-white/10 bg-[#0a0c10] px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-amber-500/50 focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="name" className="text-sm text-zinc-400">
            Название
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-1 w-full rounded-lg border border-white/10 bg-[#0a0c10] px-3 py-2 text-sm text-white focus:border-amber-500/50 focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="description" className="text-sm text-zinc-400">
            Описание (необязательно)
          </label>
          <textarea
            id="description"
            name="description"
            rows={2}
            className="mt-1 w-full resize-y rounded-lg border border-white/10 bg-[#0a0c10] px-3 py-2 text-sm text-white focus:border-amber-500/50 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="price" className="text-sm text-zinc-400">
            Цена, ₽
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={0}
            step={1}
            required
            className="mt-1 w-full rounded-lg border border-white/10 bg-[#0a0c10] px-3 py-2 text-sm text-white focus:border-amber-500/50 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="sortOrder" className="text-sm text-zinc-400">
            Порядок сортировки
          </label>
          <input
            id="sortOrder"
            name="sortOrder"
            type="number"
            min={0}
            defaultValue={0}
            className="mt-1 w-full rounded-lg border border-white/10 bg-[#0a0c10] px-3 py-2 text-sm text-white focus:border-amber-500/50 focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="category" className="text-sm text-zinc-400">
            Категория
          </label>
          <select
            id="category"
            name="category"
            required
            className="mt-1 w-full rounded-lg border border-white/10 bg-[#0a0c10] px-3 py-2 text-sm text-white focus:border-amber-500/50 focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {state?.error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
          Услуга добавлена.
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400 disabled:opacity-50"
      >
        {pending ? "Сохранение…" : "Добавить услугу"}
      </button>
    </form>
  );
}
