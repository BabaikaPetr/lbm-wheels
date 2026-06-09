import Image from "next/image";
import Link from "next/link";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  alternateText: string;
  alternateHref: string;
  alternateLabel: string;
};

export function AuthShell({
  title,
  subtitle,
  children,
  alternateText,
  alternateHref,
  alternateLabel,
}: AuthShellProps) {
  return (
    <div className="relative flex min-h-[75vh] items-center justify-center px-4 py-12 sm:py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(191,136,48,0.12),transparent)]" />

      <div className="relative w-full max-w-md">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#12151c] to-[#0a0c10] shadow-xl shadow-black/40">
          <div className="border-b border-white/5 px-8 pb-6 pt-8 text-center">
            <Image
              src="/lbm-logo.png"
              alt="LBM Wheels"
              width={56}
              height={56}
              className="mx-auto h-14 w-14 rounded-full object-contain"
            />
            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">{subtitle}</p>
          </div>

          <div className="px-8 py-6">{children}</div>

          <div className="border-t border-white/5 bg-white/[0.02] px-8 py-4 text-center">
            <p className="text-sm text-zinc-500">
              {alternateText}{" "}
              <Link
                href={alternateHref}
                className="font-medium text-amber-500 transition hover:text-amber-400"
              >
                {alternateLabel}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
