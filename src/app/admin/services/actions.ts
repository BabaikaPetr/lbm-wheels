"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin";

const schema = z.object({
  slug: z
    .string()
    .min(1, "Укажите slug")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug: латиница, цифры и дефисы (например: custom-wrap)",
    ),
  name: z.string().min(1, "Укажите название").max(200),
  description: z.string().max(2000).optional(),
  price: z.coerce.number().int().min(0, "Цена не отрицательная"),
  category: z.enum(["oil", "maintenance", "custom", "other"]),
  sortOrder: z.coerce.number().int().min(0).max(9999).optional(),
});

export type CreateServiceState = { error?: string; success?: boolean };

export async function createService(
  _prev: CreateServiceState | null,
  formData: FormData,
): Promise<CreateServiceState> {
  const session = await auth();
  if (!isAdmin(session)) {
    return { error: "Нет доступа" };
  }

  const raw = {
    slug: formData.get("slug"),
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    price: formData.get("price"),
    category: formData.get("category"),
    sortOrder: formData.get("sortOrder") || undefined,
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Некорректные данные",
    };
  }

  const d = parsed.data;
  const existing = await prisma.service.findUnique({
    where: { slug: d.slug },
  });
  if (existing) {
    return { error: "Услуга с таким slug уже есть" };
  }

  try {
    await prisma.service.create({
      data: {
        slug: d.slug,
        name: d.name,
        description: d.description?.trim() || null,
        price: d.price,
        category: d.category,
        sortOrder: d.sortOrder ?? 0,
      },
    });
    revalidatePath("/admin/services");
    revalidatePath("/api/catalog");
    return { success: true };
  } catch {
    return { error: "Не удалось сохранить услугу" };
  }
}
