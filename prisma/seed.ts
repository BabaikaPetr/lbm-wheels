import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.orderService.deleteMany();
  await prisma.order.deleteMany();
  await prisma.service.deleteMany();
  await prisma.wheel.deleteMany();
  await prisma.motorcycleModel.deleteMany();

  await prisma.motorcycleModel.createMany({
    data: [
      {
        slug: "harley-softail-2022",
        brand: "Harley-Davidson",
        name: "Softail Standard 2022",
        description:
          "Классический круизер. Колёса и ступицы изготавливаются под вашу геометрию подвески.",
        sortOrder: 1,
      },
      {
        slug: "bmw-r18",
        brand: "BMW",
        name: "R 18",
        description:
          "Боксер с низким центром тяжести. Подойдут широкие задние диски и кастомные спицы.",
        sortOrder: 2,
      },
      {
        slug: "indian-chief",
        brand: "Indian",
        name: "Chief Dark Horse",
        description:
          "Тяжёлый байк с характерным силуэтом. Возможны комбинации полированного алюминия и чёрного анода.",
        sortOrder: 3,
      },
      {
        slug: "yamaha-xsr900",
        brand: "Yamaha",
        name: "XSR900",
        description:
          "Неоклассика на трёхцилиндровом моторе. Лёгкие кованые диски для городского и туристического стиля.",
        sortOrder: 4,
      },
    ],
  });

  await prisma.wheel.createMany({
    data: [
      {
        slug: "lbm-apex-7",
        name: "LBM Apex 7",
        description:
          "Семь тонких спиц, кованый обод. Универсальный вид для круизеров и неоклассики.",
        price: 185_000,
        sortOrder: 1,
      },
      {
        slug: "lbm-monolith",
        name: "LBM Monolith",
        description:
          "Монолитный диск с фрезеровкой. Агрессивный силуэт, хорошо смотрится на тяжёлых байках.",
        price: 210_000,
        sortOrder: 2,
      },
      {
        slug: "lbm-vintage-36",
        name: "LBM Vintage 36",
        description:
          "36 спиц из нержавеющей стали, полированные ниппели. Ретро-эстетика без компромиссов по прочности.",
        price: 165_000,
        sortOrder: 3,
      },
      {
        slug: "lbm-track-lite",
        name: "LBM Track Lite",
        description:
          "Облегчённый диск для динамичной езды. Меньше неподрессоренных масс, чёткая обратная связь.",
        price: 198_000,
        sortOrder: 4,
      },
    ],
  });

  await prisma.service.createMany({
    data: [
      {
        slug: "oil-full",
        name: "Комплексная замена масла и фильтров",
        description: "Моторное масло, фильтр, контроль уровней жидкостей.",
        price: 8_500,
        category: "oil",
        sortOrder: 1,
      },
      {
        slug: "brake-fluid",
        name: "Замена тормозной жидкости",
        description: "Прокачка контуров, тест на герметичность.",
        price: 4_200,
        category: "oil",
        sortOrder: 2,
      },
      {
        slug: "season-prep",
        name: "Сезонное ТО",
        description:
          "Диагностика подвески, контроль натяжения цепи/ремени, чек-лист безопасности.",
        price: 12_000,
        category: "maintenance",
        sortOrder: 1,
      },
      {
        slug: "wheel-balance",
        name: "Балансировка и посадка колёс",
        description: "Работы по установке изготовленных колёс на мотоцикл.",
        price: 6_500,
        category: "maintenance",
        sortOrder: 2,
      },
      {
        slug: "custom-paint",
        name: "Индивидуальная покраска ободов",
        description: "Порошок, лак, фирменные оттенки LBM по согласованию.",
        price: 35_000,
        category: "custom",
        sortOrder: 1,
      },
      {
        slug: "cnc-accents",
        name: "Фрезерованные акценты на ступице",
        description: "Гравировка, контрастные вставки, логотип мастерской.",
        price: 22_000,
        category: "custom",
        sortOrder: 2,
      },
      {
        slug: "delivery-moscow",
        name: "Доставка по Москве и МО",
        description: "Ориентировочно 1–2 рабочих дня после готовности заказа.",
        price: 5_000,
        category: "other",
        sortOrder: 1,
      },
      {
        slug: "storage",
        name: "Хранение шин и сток-колёс",
        description: "До 6 месяцев на складе мастерской.",
        price: 9_000,
        category: "other",
        sortOrder: 2,
      },
    ],
  });

  const adminEmail = process.env.ADMIN_SEED_EMAIL?.toLowerCase().trim();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD;
  if (adminEmail && adminPassword) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.user.upsert({
      where: { email: adminEmail },
      create: {
        email: adminEmail,
        name: "Администратор",
        passwordHash,
        role: "ADMIN",
      },
      update: {
        passwordHash,
        role: "ADMIN",
      },
    });
    console.log(`Админ создан/обновлён: ${adminEmail}`);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
