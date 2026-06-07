import Image from "next/image";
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
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <Image
            src="/lbm-logo.png"
            alt="LBM Wheels"
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 rounded-full object-contain sm:h-10 sm:w-10"
            priority
          />
          <span className="text-white">
            LBM <span className="font-normal text-zinc-500">Wheels</span>
          </span>
        </Link>
        {/* Desktop navigation */}
        <nav className="hidden items-center gap-2 sm:flex sm:gap-4">
          <Link
            href="/about"
            className="rounded-lg px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
          >
            О нас
          </Link>
          <Link
            href="/wheels"
            className="rounded-lg px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
          >
            Колёса
          </Link>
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
                className="rounded-lg bg-amber-600/90 px-3 py-1.5 text-sm font-medium text-black shadow-sm transition hover:bg-amber-400"
              >
                Регистрация
              </Link>
            </>
          )}
        </nav>

        {/* Mobile navigation  */}
        <details className="relative sm:hidden">
          <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-lg border border-white/10 bg-white/[0.02] p-2 text-sm text-zinc-200 transition hover:border-amber-500/40 hover:text-white">
            <span className="inline-flex flex-col justify-center gap-1">
              <span className="block h-0.5 w-4 rounded bg-zinc-300" />
              <span className="block h-0.5 w-4 rounded bg-zinc-300" />
              <span className="block h-0.5 w-4 rounded bg-zinc-300" />
            </span>
          </summary>

          <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-white/10 bg-[#0a0c10] p-2 shadow-xl">
            <nav className="flex flex-col">
              <Link
                href="/about"
                className="rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                О нас
              </Link>
              <Link
                href="/wheels"
                className="mt-1 rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                Колёса
              </Link>
              <Link
                href="/configurator"
                className="mt-1 rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                Конфигуратор
              </Link>

              {session && isAdmin(session) && (
                <Link
                  href="/admin/orders"
                  className="mt-1 rounded-lg px-3 py-2 text-sm text-amber-500/90 transition hover:bg-amber-500/10 hover:text-amber-400"
                >
                  Админка
                </Link>
              )}

              <div className="my-2 h-px bg-white/5" />

              {session?.user ? (
                <>
                  <span className="px-3 pb-2 text-sm text-zinc-500">
                    {session.user.name ?? session.user.email}
                  </span>
                  <SignOutForm />
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                  >
                    Вход
                  </Link>
                  <Link
                    href="/register"
                    className="mt-1 rounded-lg bg-amber-600/90 px-3 py-2 text-sm font-medium text-black shadow-sm transition hover:bg-amber-400"
                  >
                    Регистрация
                  </Link>
                </>
              )}
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
