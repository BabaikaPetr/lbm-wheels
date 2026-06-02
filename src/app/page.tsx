import Link from "next/link";
import { ArrowRight, Gauge, Sparkles, Wrench } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(245,158,11,0.18),transparent)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-500/90">
            Мотомастерская LBM
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Кастомные колёса и сервис под ваш мотоцикл
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
            Соберите комплект в конфигураторе: модель байка, дизайн колёс и дополнительные работы.
            Заявка уходит в мастерскую — мы уточним детали и сроки.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/configurator"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-amber-900/25 transition hover:from-amber-500 hover:to-orange-500"
            >
              Открыть конфигуратор
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center rounded-xl border border-white/15 px-6 py-3 text-sm font-medium text-white hover:bg-white/5"
            >
              Создать аккаунт
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-3 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <Gauge className="h-8 w-8 text-amber-500" strokeWidth={1.25} />
          <h2 className="mt-4 font-semibold text-white">Под вашу модель</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Совместимость не ограничивает выбор: мастерская адаптирует геометрию и производит колёса
            под конкретный мотоцикл.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <Sparkles className="h-8 w-8 text-orange-400" strokeWidth={1.25} />
          <h2 className="mt-4 font-semibold text-white">Прозрачная цена</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Стоимость колёс и услуг суммируется в реальном времени. Итог фиксируется в заявке.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <Wrench className="h-8 w-8 text-zinc-400" strokeWidth={1.25} />
          <h2 className="mt-4 font-semibold text-white">Сервис рядом</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Масла, ТО и кастомные доработки можно добавить к заказу одним набором.
          </p>
        </div>
      </section>
    </div>
  );
}
