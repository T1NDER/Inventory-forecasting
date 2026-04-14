"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Thermometer, Ruler, Weight, Plus } from "lucide-react";

const warehouseZones = [
  {
    id: "A1",
    name: "Холодильная зона A1",
    type: "cold",
    temperature: -2,
    capacity: 500,
    currentLoad: 350,
    products: ["Молоко 1л", "Йогурт 200г", "Сыр 300г"],
    color: "#3b82f6",
  },
  {
    id: "B2",
    name: "Зона свежих продуктов B2",
    type: "fresh",
    temperature: 4,
    capacity: 300,
    currentLoad: 280,
    products: ["Хлеб белый", "Батон", "Булки"],
    color: "#10b981",
  },
  {
    id: "C1",
    name: "Зона электроники C1",
    type: "electronics",
    temperature: 22,
    capacity: 200,
    currentLoad: 85,
    products: ["Смартфон XYZ", "Наушники BT", "Чехлы"],
    color: "#8b5cf6",
  },
  {
    id: "D1",
    name: "Зона сырья D1",
    type: "raw",
    temperature: 18,
    capacity: 1000,
    currentLoad: 620,
    products: ["Сталь листоваая", "Пластик гранулы", "Кабель"],
    color: "#f59e0b",
  },
  {
    id: "E1",
    name: "Фарм. зона E1",
    type: "pharma",
    temperature: 5,
    capacity: 150,
    currentLoad: 90,
    products: ["Антибиотик А", "Витамины", "Антисептик"],
    color: "#ef4444",
  },
];

export default function WarehousePage() {
  const [showForm, setShowForm] = useState(false);
  const [newZone, setNewZone] = useState({
    name: "",
    type: "general",
    temperature: "",
    capacity: "",
  });

  const getLoadPercent = (zone: typeof warehouseZones[0]) =>
    Math.round((zone.currentLoad / zone.capacity) * 100);

  const getLoadColor = (percent: number) => {
    if (percent >= 90) return "bg-red-500";
    if (percent >= 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "cold":
        return "❄️";
      case "fresh":
        return "🥬";
      case "electronics":
        return "📱";
      case "raw":
        return "🔧";
      case "pharma":
        return "💊";
      default:
        return "📦";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Управление размещением
          </h1>
          <p className="text-muted-foreground mt-1">
            Карта склада и распределение товаров по зонам
          </p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus size={16} className="mr-2" />
          Добавить зону
        </Button>
      </div>

      {/* Warehouse Map Visualization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin size={20} />
            Визуальная карта склада
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {warehouseZones.map((zone) => {
              const loadPercent = getLoadPercent(zone);
              return (
                <div
                  key={zone.id}
                  className="relative rounded-lg border-2 p-4 cursor-pointer hover:shadow-lg transition-shadow"
                  style={{ borderColor: zone.color }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{getTypeIcon(zone.type)}</span>
                    <span className="font-bold text-sm">{zone.id}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3 truncate">
                    {zone.name}
                  </p>

                  {/* Load bar */}
                  <div className="w-full bg-muted rounded-full h-2 mb-2">
                    <div
                      className={`h-2 rounded-full ${getLoadColor(loadPercent)}`}
                      style={{ width: `${loadPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>{zone.currentLoad}/{zone.capacity}</span>
                    <span className="font-semibold">{loadPercent}%</span>
                  </div>

                  {/* Temperature badge */}
                  <div className="mt-2 flex items-center gap-1">
                    <Thermometer size={12} className="text-muted-foreground" />
                    <span className="text-xs">{zone.temperature}°C</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Zone Details */}
      <div className="grid md:grid-cols-2 gap-6">
        {warehouseZones.map((zone) => {
          const loadPercent = getLoadPercent(zone);
          return (
            <Card key={zone.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <span>{getTypeIcon(zone.type)}</span>
                    {zone.name}
                  </CardTitle>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      loadPercent >= 90
                        ? "bg-red-100 text-red-800"
                        : loadPercent >= 70
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {loadPercent}% заполнено
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Thermometer size={16} className="text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Температура</p>
                      <p className="font-semibold">{zone.temperature}°C</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Ruler size={16} className="text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Ёмкость</p>
                      <p className="font-semibold">{zone.capacity} ед.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Товары в зоне:</p>
                  <div className="flex flex-wrap gap-2">
                    {zone.products.map((product) => (
                      <span
                        key={product}
                        className="px-2 py-1 bg-muted rounded-md text-xs"
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Add Zone Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Добавить новую зону</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Название зоны</Label>
                <Input
                  value={newZone.name}
                  onChange={(e) =>
                    setNewZone({ ...newZone, name: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Тип зоны</Label>
                <select
                  className="w-full h-9 rounded-md border border-input bg-transparent px-3"
                  value={newZone.type}
                  onChange={(e) =>
                    setNewZone({ ...newZone, type: e.target.value })
                  }
                >
                  <option value="cold" className="bg-background">Холодильная</option>
                  <option value="fresh" className="bg-background">Свежие продукты</option>
                  <option value="electronics" className="bg-background">Электроника</option>
                  <option value="raw" className="bg-background">Сырьё</option>
                  <option value="pharma" className="bg-background">Фармацевтика</option>
                  <option value="general" className="bg-background">Общая</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Температура (°C)</Label>
                  <Input
                    type="number"
                    value={newZone.temperature}
                    onChange={(e) =>
                      setNewZone({
                        ...newZone,
                        temperature: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Ёмкость (ед.)</Label>
                  <Input
                    type="number"
                    value={newZone.capacity}
                    onChange={(e) =>
                      setNewZone({ ...newZone, capacity: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowForm(false)}>
                  Отмена
                </Button>
                <Button>Добавить</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
