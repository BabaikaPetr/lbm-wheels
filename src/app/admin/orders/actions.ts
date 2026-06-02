"use server";

import { revalidatePath } from "next/cache";
import { OrderStatus } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin";

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const session = await auth();
  if (!isAdmin(session)) {
    return { error: "Нет доступа" };
  }

  try {
    await prisma.order.update({
      where: { id: orderId },
      data: { status },
    });
    revalidatePath("/admin/orders");
    return { ok: true as const };
  } catch {
    return { error: "Не удалось обновить статус" };
  }
}
