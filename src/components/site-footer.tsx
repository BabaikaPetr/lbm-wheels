import Image from "next/image";
import Link from "next/link";

const mainLinks = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О нас" },
  { href: "/wheels", label: "Колёса" },
  { href: "/configurator", label: "Конфигуратор" },
];

const socialLinks = [
  {
    href: "https://www.instagram.com/lbm_bike?igsh=MWI1Y2luaXl4cm4yNg==",
    label: "Instagram",
    icon: "/insta.png",
  },
  {
    href: "https://t.me/verapetr16",
    label: "Telegram",
    icon: "/icon-telegram.png",
  },
  {
    href: "https://www.youtube.com/@lbm8631",
    label: "YouTube",
    icon: "/youtube.png",
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#090b0e]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <Image
                src="/lbm-logo.png"
                alt="LBM Wheels"
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 rounded-full object-contain"
              />
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-500/90">
                LBM Wheels
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Кастомные колёса и сервис для мотоциклов. Подбираем, производим и
              обслуживаем проекты любой сложности.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-white">Основные ссылки</p>
            <nav className="flex flex-col gap-2">
              {mainLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-zinc-400 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-white">Мы в соцсетях</p>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="rounded-lg border border-white/10 p-1.5 transition hover:border-amber-500/40 hover:opacity-90"
                >
                  <Image
                    src={icon}
                    alt={label}
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-4 text-xs text-zinc-500">
          © {new Date().getFullYear()} LBM Wheels. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
