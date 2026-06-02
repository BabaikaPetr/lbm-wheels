import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [motorcycles, wheels, services] = await Promise.all([
      prisma.motorcycleModel.findMany({
        orderBy: [{ sortOrder: "asc" }, { brand: "asc" }],
      }),
      prisma.wheel.findMany({
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      }),
      prisma.service.findMany({
        orderBy: [{ category: "asc" }, { sortOrder: "asc" }],
      }),
    ]);

    return NextResponse.json({ motorcycles, wheels, services });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Каталог временно недоступен" },
      { status: 500 },
    );
  }
}
