import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/products - Получить все товары
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const zoneId = searchParams.get("zoneId");
    const search = searchParams.get("search");
    const limit = parseInt(searchParams.get("limit") || "100");

    const where: any = {};

    if (type) where.type = type;
    if (zoneId) where.zoneId = zoneId;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" as const } },
        { barcode: { contains: search } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        zone: true,
        typeData: true,
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products - Создать товар
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      barcode,
      serialNumber,
      type,
      category,
      description,
      quantity,
      price,
      cost,
      weight,
      length: prodLength,
      width,
      height,
      expiryDate,
      minStock,
      maxStock,
      reorderPoint,
      safetyStock,
      zoneId,
      supplierId,
    } = body;

    if (!name || !barcode || !type) {
      return NextResponse.json(
        { error: "Name, barcode and type are required" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        barcode,
        serialNumber,
        type,
        category,
        description,
        quantity: quantity || 0,
        price: price ? parseFloat(price) : null,
        cost: cost ? parseFloat(cost) : null,
        weight: weight ? parseFloat(weight) : null,
        length: prodLength ? parseFloat(prodLength) : null,
        width: width ? parseFloat(width) : null,
        height: height ? parseFloat(height) : null,
        expiryDate: expiryDate ? new Date(expiryDate) : null,
        minStock: minStock || 0,
        maxStock: maxStock || null,
        reorderPoint: reorderPoint || null,
        safetyStock: safetyStock || null,
        zoneId: zoneId || null,
        supplierId: supplierId || null,
      },
      include: {
        zone: true,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
