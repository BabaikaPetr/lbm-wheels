"use client";

import { useTransition } from "react";
import type { OrderStatus } from "@prisma/client";
import { updateOrderStatus } from "./actions";

const STATUS_LABELS: Record<OrderStatus, string> = {
  NEW: "Новая",
  IN_REVIEW: "В работе",
  COMPLETED: "Завершена",
  CANCELLED: "Отменена",
};

const STATUSES: OrderStatus[] = [
  "NEW",
  "IN_REVIEW",
  "COMPLETED",
  "CANCELLED",
];

type Props = {
  orderId: string;
  current: OrderStatus;
};

export function OrderStatusForm({ orderId, current }: Props) {
  const [pending, startTransition] = useTransition();

  return (
    <select
      aria-label="Статус заявки"
      disabled={pending}
      defaultValue={current}
      onChange={(e) => {
        const status = e.target.value as OrderStatus;
        startTransition(async () => {
          await updateOrderStatus(orderId, status);
        });
      }}
      className="rounded-lg border border-white/15 bg-[#0a0c10] px-2 py-1.5 text-xs text-white focus:border-amber-500/50 focus:outline-none disabled:opacity-50"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>
          {STATUS_LABELS[s]}
        </option>
      ))}
    </select>
  );
}
