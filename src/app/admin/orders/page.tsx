import { prisma } from "@/lib/prisma";
import { formatRub } from "@/lib/format-price";
import { serviceCategoryLabel } from "@/lib/service-categories";
import { OrderStatusForm } from "./order-status-form";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { email: true, name: true } },
      motorcycleModel: true,
      wheel: true,
      services: { include: { service: true } },
    },
  });

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Заявки</h1>
      <p className="mt-1 text-sm text-zinc-500">
        Оформленные через конфигуратор заказы и их статусы.
      </p>

      {orders.length === 0 ? (
        <p className="mt-10 rounded-xl border border-white/10 bg-white/[0.02] p-8 text-center text-zinc-500">
          Пока нет заявок.
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {orders.map((o) => (
            <li
              key={o.id}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-zinc-500">{o.id}</p>
                  <p className="mt-1 text-sm text-zinc-300">
                    {o.user.name ?? "—"}{" "}
                    <span className="text-zinc-500">({o.user.email})</span>
                  </p>
                  <p className="mt-2 text-xs text-zinc-500">
                    {o.createdAt.toLocaleString("ru-RU", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <OrderStatusForm
                    key={`${o.id}-${o.status}`}
                    orderId={o.id}
                    current={o.status}
                  />
                  <p className="text-lg font-semibold tabular-nums text-amber-500/90">
                    {formatRub(o.totalPrice)}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-zinc-500">
                    Мотоцикл
                  </p>
                  <p className="mt-0.5 text-white">
                    {o.motorcycleModel.brand} {o.motorcycleModel.name}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-zinc-500">
                    Колёса
                  </p>
                  <p className="mt-0.5 text-white">{o.wheel.name}</p>
                </div>
              </div>

              {o.services.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs uppercase tracking-wide text-zinc-500">
                    Услуги
                  </p>
                  <ul className="mt-1 space-y-1 text-sm text-zinc-300">
                    {o.services.map((line) => (
                      <li key={line.serviceId}>
                        <span className="text-zinc-600">
                          {serviceCategoryLabel(line.service.category)} ·{" "}
                        </span>
                        {line.service.name}{" "}
                        <span className="tabular-nums text-zinc-500">
                          ({formatRub(line.service.price)})
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {o.customerNote && (
                <div className="mt-3 rounded-lg border border-white/5 bg-black/20 p-3">
                  <p className="text-xs text-zinc-500">Комментарий клиента</p>
                  <p className="mt-1 text-sm text-zinc-300 whitespace-pre-wrap">
                    {o.customerNote}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
