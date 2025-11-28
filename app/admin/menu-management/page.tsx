"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit2, Trash2, AlertCircle, Check } from "lucide-react";
import { AddMenuItemModal } from "@/components/admin/add-menu-modal";
import { EditMenuItemModal } from "@/components/admin/edit-menu-modal";
import { DeleteMenuItemDialog } from "@/components/admin/delete-menu-dialog";

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  available: boolean;
}

export default function MenuManagement() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [categories, setCategories] = useState<string[]>([]);

  // Fetch menu items
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch("/api/mock/menu");
        const data = await response.json();
        if (data.data) {
          setMenuItems(data.data);
          // Extract unique categories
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

  // Add item handler
  const handleAddItem = (newItem: Omit<MenuItem, "id">) => {
    const item: MenuItem = {
      ...newItem,
      id: Math.max(...menuItems.map((i) => i.id), 0) + 1,
    };
    setMenuItems([...menuItems, item]);
    setAddModalOpen(false);
  };

  // Edit item handler
  const handleEditItem = (updatedItem: MenuItem) => {
    setMenuItems(menuItems.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
    setEditModalOpen(false);
    setSelectedItem(null);
  };

  // Delete item handler
  const handleDeleteItem = () => {
    if (selectedItem) {
      setMenuItems(menuItems.filter((item) => item.id !== selectedItem.id));
      setDeleteDialogOpen(false);
      setSelectedItem(null);
    }
  };

  // Toggle availability
  const handleToggleAvailability = (id: number) => {
    setMenuItems(
      menuItems.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item
      )
    );
  };

  // Group items by category
  const itemsByCategory = categories.map((category) => ({
    category,
    items: menuItems.filter((item) => item.category === category),
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <p className="text-slate-600">Loading menu items...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Menu Management</h1>
          <p className="text-slate-600 mt-2">Manage cafe menu items and categories</p>
        </div>
        <Button
          onClick={() => setAddModalOpen(true)}
          className="bg-amber-600 hover:bg-amber-700 text-white"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      {/* Categories View */}
      <div className="space-y-6">
        {itemsByCategory.map(({ category, items }) => (
          <div key={category} className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-slate-900">{category}</h2>
              <span className="text-sm font-medium text-slate-500">
                ({items.length} items)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow border-0"
                >
                  {/* Item Image */}
                  <div className="h-40 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>

                  {/* Item Content */}
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-slate-900">{item.name}</h3>
                          <p className="text-sm text-slate-600 mt-1">{item.description}</p>
                        </div>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap ${
                            item.available
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.available ? "In Stock" : "Out of Stock"}
                        </span>
                      </div>
                    </div>

                    <div className="border-t pt-3">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl font-bold text-amber-600">₹{item.price.toFixed(2)}</span>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-2">
                        <Button
                          onClick={() => handleToggleAvailability(item.id)}
                          variant="outline"
                          className="w-full text-sm"
                        >
                          {item.available ? (
                            <>
                              <AlertCircle className="mr-2 h-4 w-4" />
                              Mark Out of Stock
                            </>
                          ) : (
                            <>
                              <Check className="mr-2 h-4 w-4" />
                              Mark In Stock
                            </>
                          )}
                        </Button>

                        <div className="flex gap-2">
                          <Button
                            onClick={() => {
                              setSelectedItem(item);
                              setEditModalOpen(true);
                            }}
                            variant="outline"
                            className="flex-1 text-sm"
                          >
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit
                          </Button>
                          <Button
                            onClick={() => {
                              setSelectedItem(item);
                              setDeleteDialogOpen(true);
                            }}
                            variant="outline"
                            className="flex-1 text-sm text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modals and Dialogs */}
      <AddMenuItemModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        onAdd={handleAddItem}
        categories={categories}
      />

      {selectedItem && (
        <>
          <EditMenuItemModal
            open={editModalOpen}
            onOpenChange={setEditModalOpen}
            item={selectedItem}
            onSave={handleEditItem}
            categories={categories}
          />

          <DeleteMenuItemDialog
            open={deleteDialogOpen}
            onOpenChange={setDeleteDialogOpen}
            itemName={selectedItem.name}
            onDelete={handleDeleteItem}
          />
        </>
      )}
    </div>
  );
}
