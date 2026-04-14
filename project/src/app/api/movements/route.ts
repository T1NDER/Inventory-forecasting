import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/movements - Получить все движения товаров
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const productId = searchParams.get("productId");
    const userId = searchParams.get("userId");
    const limit = parseInt(searchParams.get("limit") || "50");

    const where: any = {};

    if (type) where.type = type;
    if (productId) where.productId = productId;
    if (userId) where.userId = userId;

    const movements = await prisma.movement.findMany({
      where,
      include: {
        product: {
          select: {
            id: true,
            name: true,
            barcode: true,
          },
        },
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        zoneFrom: {
          select: {
            id: true,
            code: true,
            name: true,
          },
        },
        zoneTo: {
          select: {
            id: true,
            code: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    return NextResponse.json({ movements });
  } catch (error) {
    console.error("Error fetching movements:", error);
    return NextResponse.json(
      { error: "Failed to fetch movements" },
      { status: 500 }
    );
  }
}

// POST /api/movements - Создать движение товара
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      type,
      productId,
      quantity,
      userId,
      zoneFromId,
      zoneToId,
      notes,
      barcode,
      documentNo,
    } = body;

    if (!type || !productId || !quantity || !userId) {
      return NextResponse.json(
        { error: "Type, productId, quantity and userId are required" },
        { status: 400 }
      );
    }

    // Получаем текущий остаток товара
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // Проверяем достаточность товара для отгрузки
    if (type === "SHIPMENT" && product.quantity < quantity) {
      return NextResponse.json(
        { error: "Insufficient stock" },
        { status: 400 }
      );
    }

    // Создаём движение и обновляем остаток в одной транзакции
    const result = await prisma.$transaction(async (tx) => {
      // Создаём запись движения
      const movement = await tx.movement.create({
        data: {
          type,
          productId,
          quantity,
          userId,
          zoneFromId: zoneFromId || null,
          zoneToId: zoneToId || null,
          notes,
          barcode,
          documentNo,
        },
        include: {
          product: {
            select: { id: true, name: true },
          },
        },
      });

      // Обновляем остаток товара
      let newQuantity: number;
      switch (type) {
        case "RECEIPT":
          newQuantity = product.quantity + quantity;
          break;
        case "SHIPMENT":
          newQuantity = product.quantity - quantity;
          break;
        case "WRITE_OFF":
          newQuantity = product.quantity - quantity;
          break;
        case "RETURN":
          newQuantity = product.quantity + quantity;
          break;
        default:
          newQuantity = product.quantity;
      }

      await tx.product.update({
        where: { id: productId },
        data: { quantity: newQuantity },
      });

      // Если перемещение, обновляем загрузку зон
      if (type === "TRANSFER" && zoneFromId && zoneToId) {
        await tx.warehouseZone.update({
          where: { id: zoneFromId },
          data: { currentLoad: { decrement: quantity } },
        });
        await tx.warehouseZone.update({
          where: { id: zoneToId },
          data: { currentLoad: { increment: quantity } },
        });
      }

      return movement;
    });

    return NextResponse.json({ movement: result }, { status: 201 });
  } catch (error) {
    console.error("Error creating movement:", error);
    return NextResponse.json(
      { error: "Failed to create movement" },
      { status: 500 }
    );
  }
}
