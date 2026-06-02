import Link from "next/link";
import { auth, signOut } from "@/auth";
import { isAdmin } from "@/lib/admin";

function SignOutForm() {
  async function logout() {
    "use server";
    await signOut({ redirectTo: "/" });
  }
  return (
    <form action={logout}>
      <button
        type="submit"
        className="rounded-lg border border-white/10 px-3 py-1.5 text-sm text-zinc-300 transition hover:border-amber-500/40 hover:text-white"
      >
        Выйти
      </button>
    </form>
  );
}

export async function SiteHeader() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0c10]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-700 shadow-[0_0_24px_rgba(245,158,11,0.25)]" />
          <span className="text-white">
            LBM <span className="text-zinc-500 font-normal">Wheels</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/configurator"
            className="rounded-lg px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
          >
            Конфигуратор
          </Link>
          {session && isAdmin(session) && (
            <Link
              href="/admin/orders"
              className="rounded-lg px-3 py-1.5 text-sm text-amber-500/90 transition hover:bg-amber-500/10 hover:text-amber-400"
            >
              Админка
            </Link>
          )}
          {session?.user ? (
            <>
              <span className="hidden max-w-[140px] truncate text-sm text-zinc-500 sm:inline">
                {session.user.name ?? session.user.email}
              </span>
              <SignOutForm />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                Вход
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-amber-600/90 px-3 py-1.5 text-sm font-medium text-black shadow-sm transition hover:bg-amber-500"
              >
                Регистрация
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
