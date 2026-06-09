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

const workflow = [
  {
    step: "01. Бриф и референсы",
    description:
      "Обсуждаем ваш мотоцикл, стиль проекта, задачи по эксплуатации и визуальные пожелания.",
  },
  {
    step: "02. Подбор конфигурации",
    description:
      "Предлагаем варианты по размерам, материалам, покрытию и сопутствующим работам.",
  },
  {
    step: "03. Производство и сборка",
    description:
      "Изготавливаем комплект, проводим контроль качества и подготавливаем к установке.",
  },
  {
    step: "04. Выдача и сопровождение",
    description:
      "Передаём готовый результат и остаёмся на связи для сервисного обслуживания.",
  },
];

const facts = [
  { value: "100+", label: "реализованных кастом-проектов" },
  { value: "3-6 недель", label: "средний срок производства комплекта" },
  { value: "5 лет", label: "гарантия на работы мастерской" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-14 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        О нас
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        LBM Wheels - мастерская кастомных мотоциклетных колёс и сервиса. Мы
        помогаем построить проект от идеи до готового байка: от визуального
        решения до финальной установки и обслуживания.
      </p>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {values.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
          >
            <h2 className="text-lg font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {item.description}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {facts.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 text-center"
          >
            <p className="text-2xl font-semibold text-white">{item.value}</p>
            <p className="mt-2 text-sm text-zinc-300">{item.label}</p>
          </article>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-white">
          Как проходит работа
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {workflow.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-amber-500/90">
                {item.step}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <h2 className="text-xl font-semibold text-white">
          Почему выбирают LBM Wheels
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
          <li>
            Индивидуальный расчёт под конкретную модель мотоцикла и сценарий
            эксплуатации.
          </li>
          <li>
            Прозрачная смета: согласуем стоимость и этапы до старта работ.
          </li>
          <li>
            Комплексный подход: колёса, сервис и сопутствующие доработки в одном
            месте.
          </li>
          <li>
            Поддержка после выдачи: консультации и сервисное сопровождение
            проекта.
          </li>
        </ul>
      </section>

      <section className="mt-12 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
        <h2 className="text-xl font-semibold text-white">Начать проект</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
          Откройте конфигуратор и оставьте заявку: укажите модель мотоцикла,
          желаемые колёса и дополнительные работы.
        </p>
        <Link
          href="/configurator"
          className="mt-5 inline-flex rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-black transition hover:bg-amber-400"
        >
          Перейти в конфигуратор
        </Link>
      </section>
    </div>
  );
}
