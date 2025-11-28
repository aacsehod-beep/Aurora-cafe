"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Check, X, Edit2 } from "lucide-react";

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  available: boolean;
}

interface EditingState {
  itemId: number | null;
  price: string;
}

export default function PriceList() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<EditingState>({ itemId: null, price: "" });
  const [categories, setCategories] = useState<string[]>([]);

  // Fetch menu items
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch("/api/mock/menu");
        const data = await response.json();
        if (data.data) {
          setMenuItems(data.data);
          const cats = [...new Set(data.data.map((item: MenuItem) => item.category))];
          setCategories(cats as string[]);
        }
      } catch (error) {
        console.error("Error fetching menu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  // Start editing
  const handleStartEdit = (item: MenuItem) => {
    setEditing({ itemId: item.id, price: item.price.toString() });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditing({ itemId: null, price: "" });
  };

  // Save price
  const handleSavePrice = (item: MenuItem) => {
    const newPrice = parseFloat(editing.price);
    
    if (isNaN(newPrice) || newPrice < 0) {
      alert("Please enter a valid price");
      return;
    }

    setMenuItems(
      menuItems.map((i) =>
        i.id === item.id ? { ...i, price: newPrice } : i
      )
    );
    setEditing({ itemId: null, price: "" });
  };

  // Group by category
  const itemsByCategory = categories.map((category) => ({
    category,
    items: menuItems.filter((item) => item.category === category),
  }));

  // Calculate totals
  const totalRevenue = menuItems.reduce((sum, item) => sum + item.price, 0);
  const avgPrice = menuItems.length > 0 ? totalRevenue / menuItems.length : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-slate-600">Loading price list...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-900">Price List</h1>
        <p className="text-slate-600 mt-2">
          Click on any price to edit it. Changes are saved instantly to the local state.
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-0">
          <p className="text-sm text-slate-600 font-medium">Total Items</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{menuItems.length}</p>
        </Card>
        <Card className="p-6 border-0">
          <p className="text-sm text-slate-600 font-medium">Average Price</p>
          <p className="text-3xl font-bold text-amber-600 mt-2">${avgPrice.toFixed(2)}</p>
        </Card>
        <Card className="p-6 border-0">
          <p className="text-sm text-slate-600 font-medium">Highest Price</p>
          <p className="text-3xl font-bold text-amber-600 mt-2">
            ${Math.max(...menuItems.map((i) => i.price), 0).toFixed(2)}
          </p>
        </Card>
      </div>

      {/* Price List by Category */}
      <div className="space-y-6">
        {itemsByCategory.map(({ category, items }) => (
          <Card key={category} className="border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">{category}</h2>
                <Badge variant="secondary">{items.length} items</Badge>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                {items.map((item) => {
                  const isEditing = editing.itemId === item.id;

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-3 px-4 rounded-lg hover:bg-slate-50 transition-colors group"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{item.name}</p>
                        <p className="text-sm text-slate-500 mt-1">{item.description}</p>
                      </div>

                      <div className="flex items-center gap-3 ml-4">
                        {/* Availability Badge */}
                        <Badge
                          className={`${
                            item.available
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          } border-0`}
                        >
                          {item.available ? "In Stock" : "Out of Stock"}
                        </Badge>

                        {/* Price Display or Edit */}
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-semibold text-slate-600">$</span>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              value={editing.price}
                              onChange={(e) =>
                                setEditing({ ...editing, price: e.target.value })
                              }
                              className="w-24 text-right font-semibold text-lg"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  handleSavePrice(item);
                                } else if (e.key === "Escape") {
                                  handleCancelEdit();
                                }
                              }}
                            />
                          </div>
                        ) : (
                          <div
                            onClick={() => handleStartEdit(item)}
                            className="cursor-pointer flex items-center gap-1 group/price"
                          >
                            <span className="text-2xl font-bold text-amber-600">
                              ${item.price.toFixed(2)}
                            </span>
                            <Edit2 className="h-4 w-4 text-slate-400 opacity-0 group-hover/price:opacity-100 transition-opacity" />
                          </div>
                        )}

                        {/* Action Buttons */}
                        {isEditing && (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSavePrice(item)}
                              className="text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={handleCancelEdit}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Pricing Hints */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-slate-900 mb-2">💡 How to Edit Prices</h3>
        <ul className="space-y-2 text-sm text-slate-700">
          <li>✓ Click on any price to start editing</li>
          <li>✓ Type the new price and press <kbd className="bg-white px-2 py-1 rounded border border-slate-300 text-xs font-mono">Enter</kbd> to save</li>
          <li>✓ Press <kbd className="bg-white px-2 py-1 rounded border border-slate-300 text-xs font-mono">Escape</kbd> to cancel</li>
          <li>✓ Use the checkmark button to confirm changes</li>
          <li>✓ All changes are saved to local state (no database persistence)</li>
        </ul>
      </Card>
    </div>
  );
}
