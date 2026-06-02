import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const orderSchema = z.object({
  motorcycleModelId: z.string().min(1),
  wheelId: z.string().min(1),
  serviceIds: z.array(z.string()).default([]),
  customerNote: z.string().max(2000).optional(),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Войдите или зарегистрируйтесь, чтобы отправить заявку" },
      { status: 401 },
    );
  }

  try {
    const json = await req.json();
    const parsed = orderSchema.safeParse(json);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message ?? "Некорректные данные";
      return NextResponse.json({ error: msg }, { status: 400 });
    }
    const data = parsed.data;

    const [bike, wheel, services] = await Promise.all([
      prisma.motorcycleModel.findUnique({
        where: { id: data.motorcycleModelId },
      }),
      prisma.wheel.findUnique({ where: { id: data.wheelId } }),
      data.serviceIds.length
        ? prisma.service.findMany({ where: { id: { in: data.serviceIds } } })
        : Promise.resolve([]),
    ]);

    if (!bike || !wheel) {
      return NextResponse.json(
        { error: "Некорректная конфигурация" },
        { status: 400 },
      );
    }

    if (services.length !== data.serviceIds.length) {
      return NextResponse.json(
        { error: "Один из выбранных сервисов не найден" },
        { status: 400 },
      );
    }

    const servicesTotal = services.reduce((s, x) => s + x.price, 0);
    const totalPrice = wheel.price + servicesTotal;

    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        motorcycleModelId: bike.id,
        wheelId: wheel.id,
        totalPrice,
        customerNote: data.customerNote?.trim() || null,
        services: {
          create: data.serviceIds.map((serviceId) => ({ serviceId })),
        },
      },
    });

    return NextResponse.json({ id: order.id, totalPrice: order.totalPrice });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Не удалось создать заявку" },
      { status: 500 },
    );
  }
}
