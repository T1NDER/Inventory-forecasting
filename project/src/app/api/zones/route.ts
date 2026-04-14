import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/zones - Получить все складские зоны
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const isActive = searchParams.get("isActive");

    const where: any = {};

    if (type) where.type = type;
    if (isActive !== null && isActive !== undefined) {
      where.isActive = isActive === "true";
    }

    const zones = await prisma.warehouseZone.findMany({
      where,
      include: {
        _count: {
          select: { products: true },
        },
      },
      orderBy: { code: "asc" },
    });

    return NextResponse.json({ zones });
  } catch (error) {
    console.error("Error fetching zones:", error);
    return NextResponse.json(
      { error: "Failed to fetch zones" },
      { status: 500 }
    );
  }
}

// POST /api/zones - Создать складскую зону
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      code,
      name,
      type,
      temperature,
      humidity,
      capacity,
      floor,
      section,
      description,
    } = body;

    if (!code || !name || !type || !capacity) {
      return NextResponse.json(
        { error: "Code, name, type and capacity are required" },
        { status: 400 }
      );
    }

    const zone = await prisma.warehouseZone.create({
      data: {
        code,
        name,
        type,
        temperature: temperature || null,
        humidity: humidity || null,
        capacity: parseInt(capacity),
        floor: floor || 1,
        section: section || null,
        description: description || null,
      },
    });

    return NextResponse.json({ zone }, { status: 201 });
  } catch (error) {
    console.error("Error creating zone:", error);
    return NextResponse.json(
      { error: "Failed to create zone" },
      { status: 500 }
    );
  }
}
