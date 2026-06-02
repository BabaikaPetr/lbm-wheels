import Link from "next/link";

export const metadata = {
  title: "О нас",
  description: "О мастерской LBM Wheels и нашем подходе к кастомным проектам.",
};

const values = [
  {
    title: "Опыт в кастоме",
    description:
      "Работаем с дорожными и шоу-проектами: подбираем решения под стиль езды, задачу и бюджет.",
  },
  {
    title: "Производство под заказ",
    description:
      "Каждый комплект колёс и пакет услуг собирается индивидуально после согласования всех деталей.",
  },
  {
    title: "Честная коммуникация",
    description:
      "Обсуждаем сроки, стоимость и этапы заранее. Вы понимаете, что будет сделано и когда.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-14 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">О нас</h1>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        LBM Wheels - мастерская кастомных мотоциклетных колёс и сервиса. Мы помогаем построить
        проект от идеи до готового байка: от визуального решения до финальной установки и
        обслуживания.
      </p>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {values.map((item) => (
          <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <h2 className="text-lg font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="mt-12 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
        <h2 className="text-xl font-semibold text-white">Начать проект</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
          Откройте конфигуратор и оставьте заявку: укажите модель мотоцикла, желаемые колёса и
          дополнительные работы.
        </p>
        <Link
          href="/configurator"
          className="mt-5 inline-flex rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-black transition hover:bg-amber-500"
        >
          Перейти в конфигуратор
        </Link>
      </section>
    </div>
  );
}
