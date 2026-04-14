"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  ShoppingCart,
  Calculator,
} from "lucide-react";

const inventoryItems = [
  {
    id: 1,
    name: "Молоко 1л",
    currentStock: 150,
    reorderPoint: 100,
    safetyStock: 50,
    avgDailySales: 15,
    leadTime: 3,
    status: "ok",
  },
  {
    id: 2,
    name: "Хлеб белый",
    currentStock: 20,
    reorderPoint: 80,
    safetyStock: 40,
    avgDailySales: 25,
    leadTime: 1,
    status: "critical",
  },
  {
    id: 3,
    name: "Смартфон XYZ",
    currentStock: 45,
    reorderPoint: 30,
    safetyStock: 15,
    avgDailySales: 3,
    leadTime: 7,
    status: "ok",
  },
  {
    id: 4,
    name: "Антибиотик А",
    currentStock: 60,
    reorderPoint: 50,
    safetyStock: 30,
    avgDailySales: 8,
    leadTime: 5,
    status: "warning",
  },
];

const purchaseRecommendations = [
  {
    id: 1,
    product: "Хлеб белый",
    recommendedQty: 200,
    urgency: "high",
    supplier: "Хлебозавод №1",
    estimatedCost: 12000,
  },
  {
    id: 2,
    product: "Антибиотик А",
    recommendedQty: 100,
    urgency: "medium",
    supplier: "ФармСнаб",
    estimatedCost: 85000,
  },
  {
    id: 3,
    product: "Молоко 1л",
    recommendedQty: 150,
    urgency: "low",
    supplier: "Молочная ферма",
    estimatedCost: 45000,
  },
];

export default function OptimizationPage() {
  const [activeTab, setActiveTab] = useState<"status" | "recommendations" | "calculator">("status");
  const [calcData, setCalcData] = useState({
    dailyDemand: "",
    leadTime: "",
    demandVariability: "",
    serviceLevel: "",
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "ok":
        return <CheckCircle className="text-green-500" size={20} />;
      case "warning":
        return <AlertTriangle className="text-yellow-500" size={20} />;
      case "critical":
        return <AlertTriangle className="text-red-500" size={20} />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "ok":
        return "В норме";
      case "warning":
        return "Близок к минимуму";
      case "critical":
        return "Критически мало";
      default:
        return "";
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "text-red-500 bg-red-50 dark:bg-red-950";
      case "medium":
        return "text-yellow-500 bg-yellow-50 dark:bg-yellow-950";
      case "low":
        return "text-green-500 bg-green-50 dark:bg-green-950";
      default:
        return "";
    }
  };

  const getUrgencyText = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "Срочно";
      case "medium":
        return "Средний";
      case "low":
        return "Плановый";
      default:
        return "";
    }
  };

  // Calculator: Safety Stock = Z * σd * √LT
  const calculateSafetyStock = () => {
    const dailyDemand = parseFloat(calcData.dailyDemand) || 0;
    const leadTime = parseFloat(calcData.leadTime) || 0;
    const variability = parseFloat(calcData.demandVariability) || 0;
    const serviceLevel = parseFloat(calcData.serviceLevel) || 95;

    // Z-score approximation
    const zScores: Record<number, number> = {
      90: 1.28,
      95: 1.65,
      99: 2.33,
    };
    const z = zScores[serviceLevel] || 1.65;

    const safetyStock = Math.round(z * (dailyDemand * variability / 100) * Math.sqrt(leadTime));
    const reorderPoint = Math.round(dailyDemand * leadTime + safetyStock);

    return { safetyStock, reorderPoint };
  };

  const calcResult = calculateSafetyStock();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Оптимизация запасов
        </h1>
        <p className="text-muted-foreground mt-1">
          Расчёт точки заказа, страхового запаса и рекомендации по закупкам
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={activeTab === "status" ? "default" : "outline"}
          onClick={() => setActiveTab("status")}
        >
          <Shield size={16} className="mr-2" />
          Статус запасов
        </Button>
        <Button
          variant={activeTab === "recommendations" ? "default" : "outline"}
          onClick={() => setActiveTab("recommendations")}
        >
          <ShoppingCart size={16} className="mr-2" />
          Рекомендации
        </Button>
        <Button
          variant={activeTab === "calculator" ? "default" : "outline"}
          onClick={() => setActiveTab("calculator")}
        >
          <Calculator size={16} className="mr-2" />
          Калькулятор
        </Button>
      </div>

      {/* Status Tab */}
      {activeTab === "status" && (
        <Card>
          <CardHeader>
            <CardTitle>Текущий статус товарных запасов</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Товар
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Текущий остаток
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Точка заказа
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Страховой запас
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Среднедн. продажи
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Срок поставки (дн)
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Статус
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryItems.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-border/50 hover:bg-muted/50"
                    >
                      <td className="py-3 px-4 font-medium">{item.name}</td>
                      <td className="py-3 px-4 font-semibold">{item.currentStock}</td>
                      <td className="py-3 px-4">{item.reorderPoint}</td>
                      <td className="py-3 px-4">{item.safetyStock}</td>
                      <td className="py-3 px-4">{item.avgDailySales}</td>
                      <td className="py-3 px-4">{item.leadTime}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(item.status)}
                          <span>{getStatusText(item.status)}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommendations Tab */}
      {activeTab === "recommendations" && (
        <div className="space-y-4">
          {purchaseRecommendations.map((rec) => (
            <Card key={rec.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-lg ${getUrgencyColor(rec.urgency)}`}
                    >
                      <ShoppingCart size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{rec.product}</h3>
                      <p className="text-sm text-muted-foreground">
                        Поставщик: {rec.supplier}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Рекомендуемое кол-во</p>
                      <p className="text-2xl font-bold">{rec.recommendedQty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Ориент. стоимость</p>
                      <p className="text-lg font-semibold">{rec.estimatedCost.toLocaleString()} ₽</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(rec.urgency)}`}
                    >
                      {getUrgencyText(rec.urgency)}
                    </span>
                    <Button size="sm">Заказать</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Calculator Tab */}
      {activeTab === "calculator" && (
        <Card>
          <CardHeader>
            <CardTitle>Калькулятор страхового запаса и точки заказа</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label>Средний дневной спрос (шт)</Label>
                  <Input
                    type="number"
                    value={calcData.dailyDemand}
                    onChange={(e) =>
                      setCalcData({ ...calcData, dailyDemand: e.target.value })
                    }
                    placeholder="Например: 15"
                  />
                </div>
                <div>
                  <Label>Срок поставки (дней)</Label>
                  <Input
                    type="number"
                    value={calcData.leadTime}
                    onChange={(e) =>
                      setCalcData({ ...calcData, leadTime: e.target.value })
                    }
                    placeholder="Например: 3"
                  />
                </div>
                <div>
                  <Label>Изменчивость спроса (%)</Label>
                  <Input
                    type="number"
                    value={calcData.demandVariability}
                    onChange={(e) =>
                      setCalcData({
                        ...calcData,
                        demandVariability: e.target.value,
                      })
                    }
                    placeholder="Например: 20"
                  />
                </div>
                <div>
                  <Label>Уровень сервиса (%)</Label>
                  <Input
                    type="number"
                    value={calcData.serviceLevel}
                    onChange={(e) =>
                      setCalcData({
                        ...calcData,
                        serviceLevel: e.target.value,
                      })
                    }
                    placeholder="95"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-6 rounded-lg bg-muted">
                  <p className="text-sm text-muted-foreground">Страховой запас</p>
                  <p className="text-4xl font-bold text-primary mt-2">
                    {calcResult.safetyStock || "—"} шт
                  </p>
                </div>
                <div className="p-6 rounded-lg bg-muted">
                  <p className="text-sm text-muted-foreground">Точка заказа</p>
                  <p className="text-4xl font-bold text-green-600 mt-2">
                    {calcResult.reorderPoint || "—"} шт
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Формула: Страховой запас = Z × σd × √LT, Точка заказа = d × LT + SS
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
