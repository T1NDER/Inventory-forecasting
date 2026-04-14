"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  LinkIcon,
  CheckCircle,
  XCircle,
  Settings,
  RefreshCw,
  Plus,
  Store,
  Building2,
  ShoppingCart,
} from "lucide-react";

const integrations = [
  {
    id: "1c-erp",
    name: "1С:ERP",
    type: "erp",
    status: "connected",
    lastSync: "13.04.2026 09:45",
    description: "Интеграция с 1С:ERP Управление предприятием",
    icon: Building2,
  },
  {
    id: "wms",
    name: "WMS Система",
    type: "wms",
    status: "connected",
    lastSync: "13.04.2026 09:50",
    description: "Warehouse Management System — управление складом",
    icon: Store,
  },
  {
    id: "ozon",
    name: "Ozon Marketplace",
    type: "marketplace",
    status: "connected",
    lastSync: "13.04.2026 09:30",
    description: "Синхронизация остатков и заказов с Ozon",
    icon: ShoppingCart,
  },
  {
    id: "wb",
    name: "Wildberries",
    type: "marketplace",
    status: "disconnected",
    lastSync: "—",
    description: "Синхронизация остатков и заказов с Wildberries",
    icon: ShoppingCart,
  },
  {
    id: "crm",
    name: "CRM Битрикс24",
    type: "crm",
    status: "disconnected",
    lastSync: "—",
    description: "Интеграция с CRM-системой для управления клиентами",
    icon: Building2,
  },
  {
    id: "supplier-api",
    name: "API Поставщиков",
    type: "supplier",
    status: "connected",
    lastSync: "13.04.2026 08:00",
    description: "Обмен данными с ключевыми поставщиками",
    icon: LinkIcon,
  },
];

const apiEndpoints = [
  { method: "GET", path: "/api/v1/products", description: "Список товаров" },
  { method: "POST", path: "/api/v1/products", description: "Создать товар" },
  { method: "GET", path: "/api/v1/movements", description: "Движения товаров" },
  { method: "POST", path: "/api/v1/movements/receipt", description: "Приёмка" },
  { method: "POST", path: "/api/v1/movements/shipment", description: "Отгрузка" },
  { method: "GET", path: "/api/v1/forecast", description: "Прогноз спроса" },
  { method: "GET", path: "/api/v1/optimization", description: "Рекомендации по закупкам" },
  { method: "GET", path: "/api/v1/analytics/turnover", description: "Оборачиваемость" },
];

export default function IntegrationsPage() {
  const [activeTab, setActiveTab] = useState<"integrations" | "api">("integrations");
  const [showForm, setShowForm] = useState(false);
  const [newIntegration, setNewIntegration] = useState({
    name: "",
    type: "erp",
    url: "",
    apiKey: "",
  });

  const getStatusIcon = (status: string) => {
    if (status === "connected") {
      return <CheckCircle className="text-green-500" size={20} />;
    }
    return <XCircle className="text-red-500" size={20} />;
  };

  const getStatusText = (status: string) => {
    return status === "connected" ? "Подключено" : "Не подключено";
  };

  const getIntegrationIcon = (type: string) => {
    switch (type) {
      case "erp":
        return <Building2 size={24} />;
      case "wms":
        return <Store size={24} />;
      case "marketplace":
        return <ShoppingCart size={24} />;
      case "crm":
        return <Building2 size={24} />;
      case "supplier":
        return <LinkIcon size={24} />;
      default:
        return <LinkIcon size={24} />;
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "POST":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "PUT":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "DELETE":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Интеграции
          </h1>
          <p className="text-muted-foreground mt-1">
            Подключение к ERP, WMS, CRM, маркетплейсам и API поставщиков
          </p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus size={16} className="mr-2" />
          Добавить интеграцию
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={activeTab === "integrations" ? "default" : "outline"}
          onClick={() => setActiveTab("integrations")}
        >
          <LinkIcon size={16} className="mr-2" />
          Интеграции
        </Button>
        <Button
          variant={activeTab === "api" ? "default" : "outline"}
          onClick={() => setActiveTab("api")}
        >
          API Документация
        </Button>
      </div>

      {/* Integrations Tab */}
      {activeTab === "integrations" && (
        <div className="grid md:grid-cols-2 gap-6">
          {integrations.map((integration) => {
            const Icon = integration.icon;
            return (
              <Card key={integration.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-muted">
                        <Icon />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{integration.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {integration.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(integration.status)}
                      <span className="text-sm">{getStatusText(integration.status)}</span>
                    </div>
                  </div>

                  {integration.status === "connected" && (
                    <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        Последняя синхронизация: {integration.lastSync}
                      </p>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <RefreshCw size={14} />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Settings size={14} />
                        </Button>
                      </div>
                    </div>
                  )}

                  {integration.status === "disconnected" && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <Button size="sm">Подключить</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* API Tab */}
      {activeTab === "api" && (
        <Card>
          <CardHeader>
            <CardTitle>REST API эндпоинты</CardTitle>
            <p className="text-sm text-muted-foreground">
              Base URL: https://api.smartstock.local/api/v1
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {apiEndpoints.map((endpoint) => (
                <div
                  key={endpoint.method + endpoint.path}
                  className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-mono font-bold ${getMethodColor(endpoint.method)}`}
                  >
                    {endpoint.method}
                  </span>
                  <code className="text-sm font-mono flex-1">
                    {endpoint.path}
                  </code>
                  <span className="text-sm text-muted-foreground">
                    {endpoint.description}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-lg bg-muted">
              <h4 className="font-semibold mb-2">Пример запроса:</h4>
              <pre className="text-xs bg-card p-4 rounded-md overflow-x-auto">
{`GET /api/v1/products?category=food&limit=50
Authorization: Bearer <your-api-key>
Content-Type: application/json

Response:
{
  "products": [
    {
      "id": 1,
      "name": "Молоко 1л",
      "category": "food",
      "quantity": 150,
      "expiryDate": "2026-04-20"
    }
  ],
  "total": 1
}`}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Integration Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Добавить интеграцию</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Название</Label>
                <Input
                  value={newIntegration.name}
                  onChange={(e) =>
                    setNewIntegration({ ...newIntegration, name: e.target.value })
                  }
                  placeholder="Например: 1С:ERP"
                />
              </div>
              <div>
                <Label>Тип</Label>
                <select
                  className="w-full h-9 rounded-md border border-input bg-transparent px-3"
                  value={newIntegration.type}
                  onChange={(e) =>
                    setNewIntegration({ ...newIntegration, type: e.target.value })
                  }
                >
                  <option value="erp" className="bg-background">ERP</option>
                  <option value="wms" className="bg-background">WMS</option>
                  <option value="marketplace" className="bg-background">Маркетплейс</option>
                  <option value="crm" className="bg-background">CRM</option>
                  <option value="supplier" className="bg-background">API поставщика</option>
                </select>
              </div>
              <div>
                <Label>URL API</Label>
                <Input
                  value={newIntegration.url}
                  onChange={(e) =>
                    setNewIntegration({ ...newIntegration, url: e.target.value })
                  }
                  placeholder="https://api.example.com"
                />
              </div>
              <div>
                <Label>API Key</Label>
                <Input
                  type="password"
                  value={newIntegration.apiKey}
                  onChange={(e) =>
                    setNewIntegration({
                      ...newIntegration,
                      apiKey: e.target.value,
                    })
                  }
                  placeholder="Ключ авторизации"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowForm(false)}>
                  Отмена
                </Button>
                <Button>Подключить</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
