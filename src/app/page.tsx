import Link from "next/link";
import {
  ArrowRight,
  CircleDot,
  Gauge,
  Sparkles,
  Wrench,
  Bike,
  Settings2,
} from "lucide-react";

const features = [
  {
    icon: Gauge,
    title: "Под вашу модель",
    description:
      "Мастерская адаптирует геометрию и производит колёса под конкретный мотоцикл — без ограничений по каталогу.",
    large: true,
  },
  {
    icon: Sparkles,
    title: "Прозрачная цена",
    description:
      "Стоимость колёс и услуг суммируется в реальном времени. Итог фиксируется в заявке.",
    large: false,
  },
  {
    icon: Wrench,
    title: "Сервис рядом",
    description:
      "Масла, ТО и кастомные доработки можно добавить к заказу одним набором.",
    large: false,
  },
];

const steps = [
  { num: "01", label: "Модель", text: "Выберите мотоцикл в конфигураторе" },
  { num: "02", label: "Комплект", text: "Подберите колёса и услуги" },
  { num: "03", label: "Заявка", text: "Отправьте — мастерская свяжется с вами" },
];

const quickLinks = [
  { href: "/configurator", label: "Конфигуратор", icon: Settings2 },
  { href: "/wheels", label: "Колёса", icon: CircleDot },
  { href: "/about", label: "О нас", icon: Bike },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero: текст слева, навигация и визуал справа */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_100%_0%,rgba(191,136,48,0.14),transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_100%,rgba(191,136,48,0.08),transparent)]" />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14 lg:py-24">
          <div>
            <p className="inline-flex rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-amber-500/90">
              Мотомастерская LBM
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[2.75rem]">
              Кастомные колёса и сервис под ваш мотоцикл
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
              Соберите комплект в конфигураторе: модель байка, дизайн колёс и дополнительные работы.
              Заявка уходит в мастерскую — мы уточним детали и сроки.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/configurator"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3.5 text-sm font-semibold text-black shadow-lg shadow-amber-900/25 transition hover:from-amber-400 hover:to-orange-400"
              >
                Открыть конфигуратор
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 px-6 py-3.5 text-sm font-medium text-white transition hover:border-amber-500/30 hover:bg-white/5"
              >
                Создать аккаунт
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#12151c] to-[#0a0c10] p-6 shadow-xl">
              <p className="text-xs font-medium uppercase tracking-widest text-amber-500/90">
                Быстрый старт
              </p>
              <div className="mt-4 grid gap-2">
                {quickLinks.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-amber-500/35 hover:bg-amber-500/5"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500 transition group-hover:bg-amber-500/25">
                        <Icon className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                      <span className="text-sm font-medium text-white">{label}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-zinc-600 transition group-hover:text-amber-500" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-dashed border-amber-500/20 bg-amber-500/[0.04] p-4">
              {steps.map((s) => (
                <div key={s.num} className="text-center">
                  <p className="font-mono text-lg font-semibold text-amber-500/80">{s.num}</p>
                  <p className="mt-1 text-xs font-medium text-white">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Как это работает — горизонтальная полоса */}
      <section className="border-b border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className="relative flex gap-4 sm:block sm:text-center"
              >
                {i < steps.length - 1 && (
                  <span
                    className="absolute left-[calc(50%+2rem)] top-5 hidden h-px w-[calc(100%-4rem)] bg-gradient-to-r from-amber-500/40 to-transparent sm:block"
                    aria-hidden
                  />
                )}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/10 font-mono text-sm font-semibold text-amber-500 sm:mx-auto">
                  {s.num}
                </span>
                <div className="min-w-0 sm:mt-4">
                  <p className="font-semibold text-white">{s.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-500">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Преимущества: bento-сетка */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Почему LBM Wheels
            </h2>
            <p className="mt-2 max-w-md text-sm text-zinc-500">
              Производство, прозрачная смета и сервис — в одном месте.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1 text-sm text-amber-500/90 transition hover:text-amber-400"
          >
            Подробнее о мастерской
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {features.map(({ icon: Icon, title, description, large }) => (
            <article
              key={title}
              className={`group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-amber-500/25 hover:bg-amber-500/[0.03] ${
                large ? "sm:col-span-2 lg:row-span-2 lg:flex lg:justify-between" : ""
              }`}
            >
              <div className={large ? "lg:max-w-sm" : undefined}>
                <span className="inline-flex rounded-xl bg-amber-500/10 p-2.5 text-amber-500 transition group-hover:bg-amber-500/20">
                  <Icon className="h-6 w-6" strokeWidth={1.25} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{description}</p>
              </div>
              {large && (
                <div className="mt-6 flex items-end justify-end lg:mt-0 lg:shrink-0">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-dashed border-amber-500/25 bg-amber-500/5">
                    <CircleDot
                      className="h-14 w-14 text-amber-500/40"
                      strokeWidth={1}
                    />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Нижний CTA */}
      <section className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 sm:py-16">
          <p className="max-w-xl text-lg font-medium text-white">
            Готовы собрать комплект? Конфигуратор займёт несколько минут.
          </p>
          <Link
            href="/configurator"
            className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-8 py-3.5 text-sm font-semibold text-amber-500 transition hover:border-amber-500/50 hover:bg-amber-500/15"
          >
            Перейти в конфигуратор
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
