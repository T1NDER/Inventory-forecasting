import Link from "next/link";
import {
  Package,
  TrendingUp,
  Shield,
  MapPin,
  BarChart3,
  LinkIcon,
  ArrowRight,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const modules = [
  {
    title: "Учёт товаров",
    description:
      "Приёмка, отгрузка, перемещения. Интеграция со сканерами штрихкодов и RFID. Фиксация сроков годности и серийных номеров.",
    icon: Package,
    href: "/inventory",
    color: "text-blue-500",
  },
  {
    title: "Прогнозирование спроса",
    description:
      "Анализ исторических продаж. Учёт сезонности, акций, праздников. ML-модели для краткосрочного и долгосрочного прогноза.",
    icon: TrendingUp,
    href: "/forecasting",
    color: "text-green-500",
  },
  {
    title: "Оптимизация запасов",
    description:
      "Расчёт точки заказа и страхового запаса. Рекомендации по закупкам. Управление товарными излишками и дефицитом.",
    icon: Shield,
    href: "/optimization",
    color: "text-purple-500",
  },
  {
    title: "Управление размещением",
    description:
      "Оптимальное распределение товаров по зонам склада. Учёт габаритов, веса, температуры хранения. Визуализация карты склада.",
    icon: MapPin,
    href: "/warehouse",
    color: "text-orange-500",
  },
  {
    title: "Аналитика и отчётность",
    description:
      "Оборачиваемость товаров. Анализ потерь от порчи. Дашборды для руководителей.",
    icon: BarChart3,
    href: "/analytics",
    color: "text-red-500",
  },
  {
    title: "Интеграции",
    description:
      "Подключение к ERP, WMS, CRM. API для маркетплейсов (Ozon, Wildberries). Обмен данными с поставщиками.",
    icon: LinkIcon,
    href: "/integrations",
    color: "text-teal-500",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Добро пожаловать в SmartStock
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Интеллектуальная система прогнозирования и оптимизации запасов
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <Card key={module.href} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg bg-muted ${module.color}`}>
                    <Icon size={24} />
                  </div>
                  <CardTitle className="text-lg">{module.title}</CardTitle>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  {module.description}
                </p>
                <Link
                  href={module.href}
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
                >
                  Перейти <ArrowRight size={14} />
                </Link>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Поддерживаемые типы товаров</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-2 md:grid-cols-2">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Продукты питания с ограниченным сроком годности
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Товары повседневного спроса
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              Электроника и бытовая техника
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              Сырьё и материалы для производства
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Медикаменты и медицинские изделия
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
