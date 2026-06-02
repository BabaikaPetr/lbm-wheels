import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { isAdmin } from "@/lib/admin";

export const metadata: Metadata = {
  title: "Админка",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/admin/orders");
  }
  if (!isAdmin(session)) {
    redirect("/");
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] border-t border-white/5 bg-[#07080a]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:px-6">
        <aside className="shrink-0 sm:w-48">
          <p className="text-xs font-medium uppercase tracking-widest text-amber-600/90">
            Админка
          </p>
          <nav className="mt-4 flex flex-col gap-1">
            <Link
              href="/admin/orders"
              className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              Заявки
            </Link>
            <Link
              href="/admin/services"
              className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              Услуги
            </Link>
            <Link
              href="/"
              className="mt-4 rounded-lg px-3 py-2 text-sm text-zinc-500 hover:text-zinc-300"
            >
              ← На сайт
            </Link>
          </nav>
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
