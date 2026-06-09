import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Колёса",
  description: "Линейка кастомных колёс LBM Wheels для разных стилей и задач.",
};

const wheelCollections = [
  {
    name: "Street Line",
    description:
      "Лёгкие повседневные колёса для города и трассы с акцентом на баланс и ресурс.",
    features: "17-19 дюймов, порошковая окраска, усиленные спицы.",
    image: "/moto1.JPG",
  },
  {
    name: "Custom Chrome",
    description:
      "Премиальная серия для шоу-байков и индивидуальных проектов с полированной отделкой.",
    features: "Хром/полировка, декоративные элементы, подбор цвета под проект.",
    image: "/moto2.jpg",
  },
  {
    name: "Adventure Pro",
    description:
      "Надёжные колёса для дальних поездок и смешанных покрытий, включая грунтовые маршруты.",
    features:
      "Усиленный обод, повышенная стойкость, возможность бескамерной конфигурации.",
    image: "/moto-qlaq.jpg",
  },
];

export default function WheelsPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-14 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Колёса
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        Подбираем колёса под стиль мотоцикла, задачи и ваш визуальный референс.
        Ниже - базовые коллекции, которые можно кастомизировать по параметрам и
        отделке.
      </p>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {wheelCollections.map((wheel) => (
          <article
            key={wheel.name}
            className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#0b0e12]">
              <Image
                src={wheel.image}
                alt={`Колёса ${wheel.name}`}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <h2 className="text-lg font-semibold text-white">{wheel.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {wheel.description}
            </p>
            <p className="mt-4 text-xs uppercase tracking-wide text-amber-500/80">
              {wheel.features}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <h2 className="text-xl font-semibold text-white">
          Нужна индивидуальная конфигурация?
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
          Мы соберём комплект по вашим параметрам: размер, геометрия, цвет,
          покрытие и сервисные работы под конкретный мотоцикл.
        </p>
        <Link
          href="/configurator"
          className="mt-5 inline-flex rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-black transition hover:bg-amber-400"
        >
          Собрать комплект
        </Link>
      </section>
    </div>
  );
}
