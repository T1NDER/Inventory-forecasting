import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/analytics/dashboard - Получить данные для дашборда
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "month";

    // Общая выручка
    const totalRevenue = await prisma.sale.aggregate({
      _sum: { total: true },
    });

    // Общее количество заказов
    const totalOrders = await prisma.sale.count();

    // Оборачиваемость по категориям
    const turnoverByCategory = await prisma.product.groupBy({
      by: ["type"],
      _avg: {
        avgDailySales: true,
      },
      _sum: {
        quantity: true,
      },
    });

    // Потери по причинам
    const lossesByReason = await prisma.lossRecord.groupBy({
      by: ["reason"],
      _sum: { amount: true },
      _count: true,
    });

    // Топ товаров по продажам
    const topProducts = await prisma.sale.groupBy({
      by: ["productId"],
      _sum: {
        quantity: true,
        total: true,
      },
      orderBy: {
        _sum: {
          total: "desc",
        },
      },
      take: 10,
    });

    // Последние движения
    const recentMovements = await prisma.movement.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        product: { select: { name: true } },
      },
    });

    return NextResponse.json({
      revenue: totalRevenue._sum.total?.toString() || "0",
      orders: totalOrders,
      turnoverByCategory,
      lossesByReason,
      topProducts,
      recentMovements,
    });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
