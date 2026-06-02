import { prisma } from "@/lib/prisma";
import { formatRub } from "@/lib/format-price";
import { serviceCategoryLabel } from "@/lib/service-categories";
import { AddServiceForm } from "./add-service-form";

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold text-white">Услуги</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Новые позиции сразу появляются в конфигураторе (каталог подгружается из API).
        </p>
      </div>

      <AddServiceForm />

      <div>
        <h2 className="text-lg font-semibold text-white">Текущий каталог</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-4 py-3 font-medium">Slug</th>
                <th className="px-4 py-3 font-medium">Название</th>
                <th className="px-4 py-3 font-medium">Категория</th>
                <th className="px-4 py-3 font-medium text-right">Цена</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {services.map((s) => (
                <tr key={s.id} className="text-zinc-300">
                  <td className="px-4 py-3 font-mono text-xs text-zinc-500">
                    {s.slug}
                  </td>
                  <td className="px-4 py-3 text-white">{s.name}</td>
                  <td className="px-4 py-3">{serviceCategoryLabel(s.category)}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-amber-500/90">
                    {formatRub(s.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
