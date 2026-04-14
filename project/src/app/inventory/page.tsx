"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Search, Barcode, Calendar, Hash } from "lucide-react";

const productTypes = [
  { value: "food", label: "Продукты питания" },
  { value: "daily", label: "Товары повседневного спроса" },
  { value: "electronics", label: "Электроника и бытовая техника" },
  { value: "raw", label: "Сырьё и материалы" },
  { value: "medical", label: "Медикаменты" },
];

const initialProducts = [
  {
    id: 1,
    name: "Молоко 1л",
    type: "food",
    barcode: "4601234567890",
    serialNumber: "BATCH-2026-001",
    expiryDate: "2026-04-20",
    quantity: 150,
    zone: "Холодильная зона A1",
  },
  {
    id: 2,
    name: "Хлеб белый",
    type: "food",
    barcode: "4601234567891",
    serialNumber: "BATCH-2026-002",
    expiryDate: "2026-04-15",
    quantity: 80,
    zone: "Зона свежих продуктов B2",
  },
  {
    id: 3,
    name: "Смартфон XYZ",
    type: "electronics",
    barcode: "4601234567892",
    serialNumber: "SN-2026-12345",
    expiryDate: null,
    quantity: 45,
    zone: "Зона электроники C1",
  },
];

type MovementType = "receipt" | "shipment" | "transfer";

export default function InventoryPage() {
  const [products, setProducts] = useState(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [showMovementForm, setShowMovementForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [movementType, setMovementType] = useState<MovementType>("receipt");
  const [newProduct, setNewProduct] = useState({
    name: "",
    type: "food",
    barcode: "",
    serialNumber: "",
    expiryDate: "",
    quantity: 0,
    zone: "",
  });
  const [movement, setMovement] = useState({
    productId: 0,
    quantity: 0,
    notes: "",
  });

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.barcode.includes(searchTerm)
  );

  const handleAddProduct = () => {
    setProducts([...products, { ...newProduct, id: Date.now() }]);
    setNewProduct({
      name: "",
      type: "food",
      barcode: "",
      serialNumber: "",
      expiryDate: "",
      quantity: 0,
      zone: "",
    });
    setShowForm(false);
  };

  const handleMovement = () => {
    if (movement.productId && movement.quantity > 0) {
      setProducts(
        products.map((p) =>
          p.id === movement.productId
            ? {
                ...p,
                quantity:
                  movementType === "shipment"
                    ? p.quantity - movement.quantity
                    : p.quantity + movement.quantity,
              }
            : p
        )
      );
      setMovement({ productId: 0, quantity: 0, notes: "" });
      setShowMovementForm(false);
    }
  };

  const getTypeLabel = (type: string) =>
    productTypes.find((pt) => pt.value === type)?.label || type;

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      food: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      daily:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      electronics:
        "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      raw: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      medical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Учёт движения товаров
          </h1>
          <p className="text-muted-foreground mt-1">
            Приёмка, отгрузка, перемещения и отслеживание товаров
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowForm(true)}>
            <Plus size={16} /> Добавить товар
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowMovementForm(true)}
          >
            Операция движения
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <Input
              placeholder="Поиск по названию или штрихкоду..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Складские товары ({filteredProducts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Название
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Тип
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    <Barcode size={14} className="inline mr-1" />
                    Штрихкод
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    <Hash size={14} className="inline mr-1" />
                    Серийный №
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    <Calendar size={14} className="inline mr-1" />
                    Годен до
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Кол-во
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Зона
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-border/50 hover:bg-muted/50"
                  >
                    <td className="py-3 px-4 font-medium">{product.name}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(product.type)}`}
                      >
                        {getTypeLabel(product.type)}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">
                      {product.barcode}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">
                      {product.serialNumber}
                    </td>
                    <td className="py-3 px-4">
                      {product.expiryDate ? (
                        <span
                          className={
                            new Date(product.expiryDate) <
                            new Date("2026-04-18")
                              ? "text-red-500 font-medium"
                              : ""
                          }
                        >
                          {product.expiryDate}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-semibold">{product.quantity}</td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {product.zone}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add Product Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <CardTitle>Добавить новый товар</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Название</Label>
                <Input
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Тип товара</Label>
                <select
                  className="w-full h-9 rounded-md border border-input bg-transparent px-3"
                  value={newProduct.type}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, type: e.target.value })
                  }
                >
                  {productTypes.map((pt) => (
                    <option key={pt.value} value={pt.value} className="bg-background">
                      {pt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Штрихкод</Label>
                  <Input
                    value={newProduct.barcode}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, barcode: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Серийный номер</Label>
                  <Input
                    value={newProduct.serialNumber}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        serialNumber: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Срок годности</Label>
                  <Input
                    type="date"
                    value={newProduct.expiryDate}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        expiryDate: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Количество</Label>
                  <Input
                    type="number"
                    value={newProduct.quantity}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        quantity: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <Label>Зона хранения</Label>
                <Input
                  value={newProduct.zone}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, zone: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowForm(false)}>
                  Отмена
                </Button>
                <Button onClick={handleAddProduct}>Добавить</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Movement Modal */}
      {showMovementForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Операция движения</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Тип операции</Label>
                <div className="flex gap-2 mt-2">
                  <Button
                    variant={movementType === "receipt" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMovementType("receipt")}
                  >
                    Приёмка
                  </Button>
                  <Button
                    variant={movementType === "shipment" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMovementType("shipment")}
                  >
                    Отгрузка
                  </Button>
                  <Button
                    variant={movementType === "transfer" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMovementType("transfer")}
                  >
                    Перемещение
                  </Button>
                </div>
              </div>
              <div>
                <Label>Товар</Label>
                <select
                  className="w-full h-9 rounded-md border border-input bg-transparent px-3"
                  value={movement.productId}
                  onChange={(e) =>
                    setMovement({
                      ...movement,
                      productId: parseInt(e.target.value),
                    })
                  }
                >
                  <option value={0} className="bg-background">
                    Выберите товар
                  </option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id} className="bg-background">
                      {p.name} (остаток: {p.quantity})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Количество</Label>
                <Input
                  type="number"
                  value={movement.quantity}
                  onChange={(e) =>
                    setMovement({
                      ...movement,
                      quantity: parseInt(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div>
                <Label>Примечания</Label>
                <Input
                  value={movement.notes}
                  onChange={(e) =>
                    setMovement({ ...movement, notes: e.target.value })
                  }
                  placeholder="Необязательно"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setShowMovementForm(false)}
                >
                  Отмена
                </Button>
                <Button onClick={handleMovement}>Выполнить</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
