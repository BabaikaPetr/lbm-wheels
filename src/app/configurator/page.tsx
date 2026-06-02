import type { Metadata } from "next";
import { ConfiguratorShell } from "@/components/configurator/configurator-shell";

export const metadata: Metadata = {
  title: "Конфигуратор | LBM Wheels",
  description:
    "Соберите комплект колёс и услуг для вашего мотоцикла и отправьте заявку в мастерскую LBM.",
};

export default function ConfiguratorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <ConfiguratorShell />
    </div>
  );
}
