import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || "http://localhost:8000";

// GET /api/forecast - Получить прогнозы спроса
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    const horizon = searchParams.get("horizon") || "short"; // short | long

    const where: any = {};
    if (productId) where.productId = productId;

    const forecasts = await prisma.forecast.findMany({
      where,
      include: {
        product: {
          select: {
            id: true,
            name: true,
            barcode: true,
          },
        },
      },
      orderBy: { period: "asc" },
      take: horizon === "long" ? 12 : 3,
    });

    return NextResponse.json({ forecasts });
  } catch (error) {
    console.error("Error fetching forecasts:", error);
    return NextResponse.json(
      { error: "Failed to fetch forecasts" },
      { status: 500 }
    );
  }
}

// POST /api/forecast - Запустить прогнозирование
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, horizon, model } = body;

    // В production здесь будет вызов ML сервиса
    // const response = await fetch(`${ML_SERVICE_URL}/api/v1/forecast`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ productId, horizon, model }),
    // });

    // Заглушка для демонстрации
    const mockForecasts = [];
    const months = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн"];

    for (let i = 0; i < (horizon === "long" ? 6 : 3); i++) {
      const predicted = Math.floor(Math.random() * 500) + 1000;
      mockForecasts.push({
        productId: productId || "mock",
        period: new Date(2026, i, 1),
        predicted,
        lower: Math.floor(predicted * 0.9),
        upper: Math.floor(predicted * 1.1),
        model: model || "random_forest",
        confidence: 0.95,
      });
    }

    // Сохраняем прогнозы в БД
    if (productId) {
      for (const forecast of mockForecasts) {
        await prisma.forecast.create({
          data: forecast,
        });
      }
    }

    return NextResponse.json({
      forecasts: mockForecasts,
      message: "Forecast generated successfully",
    });
  } catch (error) {
    console.error("Error running forecast:", error);
    return NextResponse.json(
      { error: "Failed to run forecast" },
      { status: 500 }
    );
  }
}
