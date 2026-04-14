import { PrismaClient, WarehouseZone, Product } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // Создаём складские зоны последовательно
  const zone1 = await prisma.warehouseZone.create({
    data: { code: "A1", name: "Холодильная зона A1", type: "COLD", temperature: -2, capacity: 500, currentLoad: 350, floor: 1 },
  });
  const zone2 = await prisma.warehouseZone.create({
    data: { code: "B2", name: "Зона свежих продуктов B2", type: "FRESH", temperature: 4, capacity: 300, currentLoad: 280, floor: 1 },
  });
  const zone3 = await prisma.warehouseZone.create({
    data: { code: "C1", name: "Зона электроники C1", type: "ELECTRONICS", temperature: 22, capacity: 200, currentLoad: 85, floor: 2 },
  });
  const zone4 = await prisma.warehouseZone.create({
    data: { code: "D1", name: "Зона сырья D1", type: "RAW_MATERIALS", temperature: 18, capacity: 1000, currentLoad: 620, floor: 1 },
  });
  const zone5 = await prisma.warehouseZone.create({
    data: { code: "E1", name: "Фармацевтическая зона E1", type: "PHARMA", temperature: 5, capacity: 150, currentLoad: 90, floor: 2 },
  });
  const zones: WarehouseZone[] = [zone1, zone2, zone3, zone4, zone5];
  console.log(`Created ${zones.length} warehouse zones`);

  // Создаём товары последовательно
  const product1 = await prisma.product.create({
    data: { name: "Молоко 1л", barcode: "4601234567890", serialNumber: "BATCH-2026-001", type: "FOOD", quantity: 150, price: 70.0, cost: 50.0, weight: 1.0, expiryDate: new Date("2026-04-20"), minStock: 50, reorderPoint: 100, safetyStock: 50, avgDailySales: 15, leadTime: 3, zoneId: zone1.id },
  });
  const product2 = await prisma.product.create({
    data: { name: "Хлеб белый", barcode: "4601234567891", serialNumber: "BATCH-2026-002", type: "FOOD", quantity: 80, price: 60.0, cost: 40.0, weight: 0.4, expiryDate: new Date("2026-04-15"), minStock: 40, reorderPoint: 80, safetyStock: 40, avgDailySales: 25, leadTime: 1, zoneId: zone2.id },
  });
  const product3 = await prisma.product.create({
    data: { name: "Смартфон XYZ", barcode: "4601234567892", serialNumber: "SN-2026-12345", type: "ELECTRONICS", quantity: 45, price: 30000.0, cost: 22000.0, weight: 0.2, length: 15, width: 7, height: 1, minStock: 15, reorderPoint: 30, safetyStock: 15, avgDailySales: 3, leadTime: 7, zoneId: zone3.id },
  });
  const product4 = await prisma.product.create({
    data: { name: "Антибиотик А", barcode: "4601234567893", serialNumber: "MED-2026-003", type: "MEDICAL", quantity: 60, price: 850.0, cost: 600.0, weight: 0.05, expiryDate: new Date("2027-01-01"), minStock: 30, reorderPoint: 50, safetyStock: 30, avgDailySales: 8, leadTime: 5, zoneId: zone5.id },
  });
  const product5 = await prisma.product.create({
    data: { name: "Сталь листовая", barcode: "4601234567894", type: "RAW_MATERIALS", quantity: 500, price: 5000.0, cost: 4200.0, weight: 50.0, length: 200, width: 100, height: 5, minStock: 200, avgDailySales: 10, leadTime: 14, zoneId: zone4.id },
  });
  const products: Product[] = [product1, product2, product3, product4, product5];
  console.log(`Created ${products.length} products`);

  // Создаём движения
  await prisma.movement.create({
    data: { type: "RECEIPT", productId: product1.id, quantity: 200, zoneToId: zone1.id, documentNo: "PR-2026-001", notes: "Плановая поставка молока" },
  });
  await prisma.movement.create({
    data: { type: "SHIPMENT", productId: product2.id, quantity: 50, zoneFromId: zone2.id, documentNo: "SH-2026-001", notes: "Отгрузка в магазин №5" },
  });
  await prisma.movement.create({
    data: { type: "TRANSFER", productId: product3.id, quantity: 10, zoneFromId: zone3.id, zoneToId: zone3.id, documentNo: "TR-2026-001", notes: "Перемещение между стеллажами" },
  });
  console.log("Created 3 movements");

  // Создаём прогнозы
  for (let i = 0; i < 6; i++) {
    const predicted = 1000 + Math.floor(Math.random() * 500);
    await prisma.forecast.create({
      data: {
        productId: product1.id,
        period: new Date(2026, i, 1),
        predicted,
        lower: Math.floor(predicted * 0.9),
        upper: Math.floor(predicted * 1.1),
        model: "random_forest",
        confidence: 0.95,
      },
    });
  }
  console.log("Created 6 forecasts");

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
