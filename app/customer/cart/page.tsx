"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ShoppingCart, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { useState } from "react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart } = useCartStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = getCartTotal();
  const tax = parseFloat((subtotal * 0.1).toFixed(2)); // 10% tax
  const deliveryFee = subtotal > 50 ? 0 : 5;
  const total = subtotal + tax + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <Link
              href="/customer"
              className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold mb-4"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Menu
            </Link>
            <h1 className="text-3xl font-bold text-slate-900">Shopping Cart</h1>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 md:px-6">
          <ShoppingCart className="h-16 w-16 text-slate-300 mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
          <p className="text-slate-600 text-center mb-6">Add some delicious items to your cart</p>
          <Link href="/customer">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      clearCart();
      setIsCheckingOut(false);
      // In a real app, redirect to order confirmation
      alert("Order placed successfully!");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/customer"
            className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Menu
          </Link>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-slate-900">Shopping Cart</h1>
            <Badge className="bg-amber-100 text-amber-800 border-0 text-base px-3 py-1">
              {getCartCount()} item{getCartCount() !== 1 ? "s" : ""}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items - Left Column (Desktop) */}
          <div className="lg:col-span-2">
            <div className="space-y-3">
              {cart.map((item) => (
                <Card key={item.id} className="p-4 md:p-6 border-0 hover:shadow-md transition-shadow">
                  <div className="flex gap-4 md:gap-6">
                    {/* Item Image Placeholder */}
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex-shrink-0 flex items-center justify-center">
                      <ShoppingCart className="h-8 w-8 text-amber-400" />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">{item.name}</h3>
                        <p className="text-sm text-slate-600 uppercase tracking-wide">
                          {item.category}
                        </p>
                        <p className="text-xl font-bold text-amber-600 mt-2">
                          ₹{item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Quantity Controls and Remove */}
                    <div className="flex flex-col items-end justify-between gap-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>

                      <div className="flex items-center gap-1 bg-slate-100 rounded-lg border border-slate-200">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-slate-600 hover:text-slate-900 font-bold text-lg transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-3 font-bold text-sm text-slate-900 min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-slate-600 hover:text-slate-900 font-bold text-lg transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Item Subtotal */}
                  <div className="mt-4 pt-4 border-t border-slate-100 text-right text-sm font-semibold text-slate-900">
                    Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                  </div>
                </Card>
              ))}
            </div>

            {/* Delivery Note */}
            <Card className="mt-6 p-4 bg-blue-50 border-blue-200">
              <p className="text-sm text-blue-900">
                {deliveryFee === 0 ? (
                  <span className="font-semibold">✓ Free delivery! Order over ₹2500</span>
                ) : (
                  <span>Delivery fee applies. Order over ₹2500 for free delivery.</span>
                )}
              </p>
            </Card>
          </div>

          {/* Price Summary - Right Column (Desktop) */}
          <div>
            <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-0 sticky top-24 lg:top-auto">
              <h3 className="font-bold text-lg text-slate-900 mb-6">Price Summary</h3>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-semibold text-slate-900">₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Tax (10%)</span>
                  <span className="font-semibold text-slate-900">₹{tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Delivery Fee</span>
                  <span className={`font-semibold ${deliveryFee === 0 ? "text-green-600" : "text-slate-900"}`}>
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee.toFixed(2)}`}
                  </span>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between text-lg">
                  <span className="font-bold text-slate-900">Total</span>
                  <span className="font-bold text-amber-600 text-xl">₹{total.toFixed(2)}</span>
                </div>

                <Link href="/customer/checkout" className="w-full block mt-6">
                  <Button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-base py-6 rounded-lg">
                    <span className="flex items-center justify-center gap-2">
                      Proceed to Checkout
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </Button>
                </Link>

                <Link href="/customer" className="w-full block">
                  <Button variant="outline" className="w-full border-slate-300 text-slate-900 hover:bg-slate-100">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
