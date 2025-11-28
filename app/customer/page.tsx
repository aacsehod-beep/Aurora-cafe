"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search, Star, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCartStore } from "@/lib/store";
import Link from "next/link";

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  available: boolean;
}

export default function CustomerHome() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState<string[]>([]);
  const { cart, addToCart, removeFromCart, getCartCount, getCartTotal } = useCartStore();

  // Fetch menu items
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch("/api/mock/menu");
        const data = await response.json();
        if (data.data) {
          setMenuItems(data.data);
          setFilteredItems(data.data);
          const cats = ["all", ...new Set(data.data.map((item: MenuItem) => item.category))];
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

  // Filter items
  useEffect(() => {
    let filtered = menuItems;

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term)
      );
    }

    setFilteredItems(filtered);
  }, [searchTerm, selectedCategory, menuItems]);

  // Add to cart
  const handleAddToCart = (item: MenuItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      category: item.category,
    });
  };

  // Remove from cart
  const handleRemoveFromCart = (itemId: number) => {
    removeFromCart(itemId);
  };

  const getCartQuantity = (itemId: number) => {
    const item = cart.find((cartItem) => cartItem.id === itemId);
    return item ? item.quantity : 0;
  };

  const cartCount = getCartCount();
  const cartTotal = getCartTotal();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-slate-600">Loading menu...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header with Search */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Aurora Cafe</h1>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <Input
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="p-4">
        <Card className="p-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 overflow-hidden relative">
          <div className="absolute top-0 right-0 opacity-10">
            <Star className="h-32 w-32" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-5 w-5" />
              <p className="text-sm font-semibold">Special Offer</p>
            </div>
            <h2 className="text-2xl font-bold mb-1">Get 20% Off Today!</h2>
            <p className="text-white/90 text-sm">Use code: WELCOME20 at checkout</p>
          </div>
        </Card>
      </div>

      {/* Categories */}
      <div className="px-4 py-2">
        <p className="text-xs font-semibold text-slate-600 mb-3 uppercase">Categories</p>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? "bg-amber-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {category === "all" ? "All Items" : category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="p-4 space-y-4">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 text-lg">No items found</p>
            <p className="text-slate-500 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-600 font-medium">
              Showing {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => {
                const quantity = getCartQuantity(item.id);

                return (
                  <Card
                    key={item.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow border-0 flex flex-col"
                  >
                    {/* Item Image */}
                    <div className="h-40 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center relative overflow-hidden">
                      {!item.available && (
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-20">
                          <p className="text-white font-bold">Out of Stock</p>
                        </div>
                      )}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>

                    {/* Item Info */}
                    <div className="p-4 flex-1 flex flex-col space-y-3">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>
                          <Badge
                            className={`${
                              item.available
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            } border-0 text-xs`}
                          >
                            {item.available ? "Available" : "Out"}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">
                          {item.category}
                        </p>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2">{item.description}</p>
                      </div>

                      {/* Price and Add to Cart */}
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-auto">
                        <span className="text-xl font-bold text-amber-600">
                          ₹{item.price.toFixed(2)}
                        </span>

                        {item.available && (
                          <div>
                            {quantity > 0 ? (
                              <div className="flex items-center gap-1 bg-amber-50 rounded-lg border border-amber-200">
                                <button
                                  onClick={() => handleRemoveFromCart(item.id)}
                                  className="px-2 py-1 text-amber-600 hover:text-amber-700 font-bold text-lg"
                                >
                                  −
                                </button>
                                <span className="px-2 font-bold text-sm text-slate-900 min-w-[1.5rem] text-center">
                                  {quantity}
                                </span>
                                <button
                                  onClick={() => handleAddToCart(item)}
                                  className="px-2 py-1 text-amber-600 hover:text-amber-700 font-bold text-lg"
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <Button
                                onClick={() => handleAddToCart(item)}
                                size="sm"
                                className="bg-amber-600 hover:bg-amber-700 text-white"
                              >
                                <ShoppingCart className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Floating Cart Summary */}
      {cartCount > 0 && (
        <Link href="/customer/cart">
          <div className="fixed bottom-24 right-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow">
            <div className="p-3 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="font-bold">{cartCount} items</span>
                </div>
                <span className="text-lg font-bold">₹{cartTotal.toFixed(2)}</span>
              </div>
              <Button className="w-full bg-white text-amber-600 hover:bg-amber-50 font-bold">
                View Cart
              </Button>
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}
