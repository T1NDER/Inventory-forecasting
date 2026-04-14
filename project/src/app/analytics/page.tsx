"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  BarChart3,
  TrendingDown,
  TrendingUp,
  Package,
  AlertCircle,
  Download,
} from "lucide-react";

const turnoverData = [
  { category: "Продукты", turnover: 12.5, days: 29 },
  { category: "Электроника", turnover: 6.2, days: 59 },
  { category: "Сырьё", turnover: 8.1, days: 45 },
  { category: "Медикаменты", turnover: 4.8, days: 76 },
  { category: "Повседневные", turnover: 15.3, days: 24 },
];

const lossData = [
  { reason: "Истёк срок годности", amount: 125000, percent: 45 },
  { reason: "Порча при хранении", amount: 68000, percent: 24 },
  { reason: "Повреждение при транспортировке", amount: 52000, percent: 19 },
  { reason: "Другое", amount: 33000, percent: 12 },
];

const COLORS = ["#ef4444", "#f59e0b", "#3b82f6", "#8b5cf6"];

const monthlyMetrics = [
  { month: "Янв", revenue: 2400000, losses: 45000, orders: 850 },
  { month: "Фев", revenue: 2650000, losses: 38000, orders: 920 },
  { month: "Мар", revenue: 2800000, losses: 42000, orders: 980 },
  { month: "Апр", revenue: 3100000, losses: 35000, orders: 1050 },
  { month: "Май", revenue: 3350000, losses: 28000, orders: 1120 },
  { month: "Июн", revenue: 3600000, losses: 32000, orders: 1200 },
];

const topProducts = [
  { name: "Молоко 1л", sales: 4500, revenue: 315000, turnover: 18 },
  { name: "Хлеб белый", sales: 7500, revenue: 450000, turnover: 25 },
  { name: "Смартфон XYZ", sales: 120, revenue: 3600000, turnover: 4 },
  { name: "Антибиотик А", sales: 340, revenue: 1020000, turnover: 6 },
  { name: "Витамины", sales: 890, revenue: 445000, turnover: 8 },
];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "turnover" | "losses">("dashboard");

  const totalRevenue = 3600000;
  const totalLosses = 278000;
  const totalOrders = 1200;
  const avgTurnover = 9.38;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Аналитика и отчётность
          </h1>
          <p className="text-muted-foreground mt-1">
            Ключевые метрики, оборачиваемость и анализ потерь
          </p>
        </div>
        <Button variant="outline">
          <Download size={16} className="mr-2" />
          Экспорт отчёта
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Выручка (июнь)</p>
                <p className="text-2xl font-bold mt-1">
                  {(totalRevenue / 1000000).toFixed(1)} млн ₽
                </p>
                <div className="flex items-center gap-1 mt-1 text-green-600 text-sm">
                  <TrendingUp size={14} />
                  +7.5%
                </div>
              </div>
              <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950">
                <TrendingUp className="text-green-500" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Потери (июнь)</p>
                <p className="text-2xl font-bold mt-1 text-red-600">
                  {(totalLosses / 1000).toFixed(0)} тыс ₽
                </p>
                <div className="flex items-center gap-1 mt-1 text-green-600 text-sm">
                  <TrendingDown size={14} />
                  -12.5%
                </div>
              </div>
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950">
                <TrendingDown className="text-red-500" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Заказы (июнь)</p>
                <p className="text-2xl font-bold mt-1">{totalOrders}</p>
                <div className="flex items-center gap-1 mt-1 text-green-600 text-sm">
                  <TrendingUp size={14} />
                  +6.7%
                </div>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950">
                <Package className="text-blue-500" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ср. оборачиваемость</p>
                <p className="text-2xl font-bold mt-1">{avgTurnover}</p>
                <div className="flex items-center gap-1 mt-1 text-green-600 text-sm">
                  <TrendingUp size={14} />
                  +0.8
                </div>
              </div>
              <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-950">
                <BarChart3 className="text-purple-500" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={activeTab === "dashboard" ? "default" : "outline"}
          onClick={() => setActiveTab("dashboard")}
        >
          Дашборд
        </Button>
        <Button
          variant={activeTab === "turnover" ? "default" : "outline"}
          onClick={() => setActiveTab("turnover")}
        >
          Оборачиваемость
        </Button>
        <Button
          variant={activeTab === "losses" ? "default" : "outline"}
          onClick={() => setActiveTab("losses")}
        >
          Анализ потерь
        </Button>
      </div>

      {/* Dashboard Tab */}
      {activeTab === "dashboard" && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Динамика выручки и заказов</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Выручка (₽)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="orders"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Заказы"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Структура потерь</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={lossData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ reason, percent }: any) => `${reason} (${percent}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="amount"
                  >
                    {lossData.map((_entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Топ товаров по продажам</CardTitle>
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
                        Продажи (шт)
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                        Выручка
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                        Оборачиваемость
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProducts.map((product) => (
                      <tr
                        key={product.name}
                        className="border-b border-border/50 hover:bg-muted/50"
                      >
                        <td className="py-3 px-4 font-medium">{product.name}</td>
                        <td className="py-3 px-4">{product.sales.toLocaleString()}</td>
                        <td className="py-3 px-4 font-semibold">
                          {product.revenue.toLocaleString()} ₽
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              product.turnover >= 10
                                ? "bg-green-100 text-green-800"
                                : product.turnover >= 5
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {product.turnover}x
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Turnover Tab */}
      {activeTab === "turnover" && (
        <Card>
          <CardHeader>
            <CardTitle>Оборачиваемость по категориям</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={turnoverData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="turnover" fill="#3b82f6" name="Оборачиваемость (x)" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Категория
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Оборачиваемость (x)
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Дней оборота
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {turnoverData.map((item) => (
                    <tr
                      key={item.category}
                      className="border-b border-border/50 hover:bg-muted/50"
                    >
                      <td className="py-3 px-4 font-medium">{item.category}</td>
                      <td className="py-3 px-4 font-semibold">{item.turnover}x</td>
                      <td className="py-3 px-4">{item.days} дней</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Losses Tab */}
      {activeTab === "losses" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle size={20} />
                Анализ потерь от порчи и списания
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lossData.map((item, index) => (
                  <div key={item.reason} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{item.reason}</span>
                      <span className="font-semibold">
                        {item.amount.toLocaleString()} ₽ ({item.percent}%)
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-4">
                      <div
                        className="h-4 rounded-full"
                        style={{
                          width: `${item.percent}%`,
                          backgroundColor: COLORS[index],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-lg bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800">
                <p className="font-semibold text-red-800 dark:text-red-200">
                  Итого потерь: {lossData.reduce((sum, i) => sum + i.amount, 0).toLocaleString()} ₽
                </p>
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                  Рекомендация: Усилить контроль сроков годности для продуктов питания
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
