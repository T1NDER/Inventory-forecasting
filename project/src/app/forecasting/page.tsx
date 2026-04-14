"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Brain, TrendingUp, Calendar, Download } from "lucide-react";

const historicalData = [
  { month: "Янв", sales: 1200, forecast: 1150 },
  { month: "Фев", sales: 1350, forecast: 1300 },
  { month: "Мар", sales: 1500, forecast: 1450 },
  { month: "Апр", sales: 1650, forecast: 1600 },
  { month: "Май", sales: 1800, forecast: 1750 },
  { month: "Июн", sales: 2100, forecast: 2000 },
  { month: "Июл", sales: 2300, forecast: 2200 },
  { month: "Авг", sales: 2150, forecast: 2100 },
  { month: "Сен", sales: 1900, forecast: 1850 },
  { month: "Окт", sales: 1700, forecast: 1650 },
  { month: "Ноя", sales: 1850, forecast: 1800 },
  { month: "Дек", sales: 2400, forecast: 2300 },
];

const forecastData = [
  { month: "Янв 2026", predicted: 1250, lower: 1100, upper: 1400 },
  { month: "Фев 2026", predicted: 1400, lower: 1250, upper: 1550 },
  { month: "Мар 2026", predicted: 1580, lower: 1400, upper: 1760 },
  { month: "Апр 2026", predicted: 1720, lower: 1520, upper: 1920 },
  { month: "Май 2026", predicted: 1900, lower: 1680, upper: 2120 },
  { month: "Июн 2026", predicted: 2250, lower: 2000, upper: 2500 },
];

const seasonalityData = [
  { factor: "Сезонность", impact: 35 },
  { factor: "Акции", impact: 25 },
  { factor: "Праздники", impact: 20 },
  { factor: "Тренд", impact: 15 },
  { factor: "Другое", impact: 5 },
];

export default function ForecastingPage() {
  const [forecastHorizon, setForecastHorizon] = useState<"short" | "long">("short");
  const [isRunning, setIsRunning] = useState(false);

  const handleRunForecast = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Прогнозирование спроса
          </h1>
          <p className="text-muted-foreground mt-1">
            ML-модели для анализа и прогнозирования спроса
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download size={16} className="mr-2" />
            Экспорт
          </Button>
          <Button onClick={handleRunForecast} disabled={isRunning}>
            <Brain size={16} className="mr-2" />
            {isRunning ? "Расчёт..." : "Запустить прогноз"}
          </Button>
        </div>
      </div>

      {/* Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div>
              <label className="text-sm text-muted-foreground block mb-1">
                Горизонт прогноза
              </label>
              <div className="flex gap-2">
                <Button
                  variant={forecastHorizon === "short" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setForecastHorizon("short")}
                >
                  Краткосрочный (1-3 мес)
                </Button>
                <Button
                  variant={forecastHorizon === "long" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setForecastHorizon("long")}
                >
                  Долгосрочный (6-12 мес)
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={20} />
            Исторические продажи и прогноз
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Фактические продажи"
              />
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Прогноз модели"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Forecast & Seasonality */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Прогноз на 6 месяцев
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="predicted" fill="#3b82f6" name="Прогноз" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Факторы влияния</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={seasonalityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="factor" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="impact" fill="#8b5cf6" name="Влияние %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Model Info */}
      <Card>
        <CardHeader>
          <CardTitle>Параметры модели</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-muted">
              <p className="text-sm text-muted-foreground">Алгоритм</p>
              <p className="text-lg font-semibold mt-1">Random Forest</p>
            </div>
            <div className="p-4 rounded-lg bg-muted">
              <p className="text-sm text-muted-foreground">Точность (MAPE)</p>
              <p className="text-lg font-semibold mt-1 text-green-600">8.5%</p>
            </div>
            <div className="p-4 rounded-lg bg-muted">
              <p className="text-sm text-muted-foreground">Последнее обучение</p>
              <p className="text-lg font-semibold mt-1">12.04.2026</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
