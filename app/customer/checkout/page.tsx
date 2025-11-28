"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getCartTotal, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    mobile: "",
    orderType: "dine-in",
    paymentMethod: "upi",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Redirect to home if cart is empty
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <Link
              href="/customer"
              className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold"
            >
              <ArrowLeft className="h-5 w-5" />
              Back
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 md:px-6">
          <p className="text-slate-600 text-center mb-6">Your cart is empty</p>
          <Link href="/customer">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Name is required";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobile.replace(/\D/g, ""))) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsProcessing(true);

    try {
      // Create dummy order
      const orderData = {
        id: Math.random().toString(36).substring(7),
        customerName: formData.customerName,
        mobile: formData.mobile,
        orderType: formData.orderType,
        paymentMethod: formData.paymentMethod,
        items: cart,
        subtotal: getCartTotal(),
        tax: parseFloat((getCartTotal() * 0.1).toFixed(2)),
        deliveryFee: getCartTotal() > 50 ? 0 : 5,
        total: getCartTotal() + parseFloat((getCartTotal() * 0.1).toFixed(2)) + (getCartTotal() > 50 ? 0 : 5),
        status: "confirmed",
        createdAt: new Date().toISOString(),
      };

      // Simulate API call
      const response = await fetch("/api/mock/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      }).catch(() => ({ json: async () => orderData }));

      const result = await response.json?.() ?? orderData;

      // Clear cart and redirect
      clearCart();
      router.push(`/customer/order-success?orderId=${result.id}`);
    } catch (error) {
      console.error("Error creating order:", error);
      setErrors({ submit: "Failed to create order. Please try again." });
      setIsProcessing(false);
    }
  };

  const subtotal = getCartTotal();
  const tax = parseFloat((subtotal * 0.1).toFixed(2));
  const deliveryFee = subtotal > 50 ? 0 : 5;
  const total = subtotal + tax + deliveryFee;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/customer/cart"
            className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Cart
          </Link>
          <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Checkout Form - Left Column */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {errors.submit && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm font-semibold">{errors.submit}</p>
                </div>
              )}

              {/* Customer Information Card */}
              <Card className="p-6 border-0">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Customer Information</h2>
                
                <div className="space-y-4">
                  {/* Customer Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-semibold text-slate-900">
                      Customer Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      className={`py-2.5 ${errors.customerName ? "border-red-500" : ""}`}
                      disabled={isProcessing}
                      autoComplete="name"
                    />
                    {errors.customerName && (
                      <p className="text-red-600 text-sm font-medium">{errors.customerName}</p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-2">
                    <Label htmlFor="mobile" className="font-semibold text-slate-900">
                      Mobile Number *
                    </Label>
                    <Input
                      id="mobile"
                      type="tel"
                      placeholder="Enter 10-digit mobile number"
                      value={formData.mobile}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setFormData({ ...formData, mobile: value });
                      }}
                      className={`py-2.5 ${errors.mobile ? "border-red-500" : ""}`}
                      disabled={isProcessing}
                      maxLength={10}
                      autoComplete="tel"
                    />
                    {errors.mobile && (
                      <p className="text-red-600 text-sm font-medium">{errors.mobile}</p>
                    )}
                  </div>
                </div>
              </Card>

              {/* Order Details Card */}
              <Card className="p-6 border-0">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Order Details</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Order Type */}
                  <div className="space-y-2">
                    <Label htmlFor="orderType" className="font-semibold text-slate-900">
                      Order Type
                    </Label>
                    <select
                      id="orderType"
                      value={formData.orderType}
                      onChange={(e) => setFormData({ ...formData, orderType: e.target.value })}
                      disabled={isProcessing}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
                    >
                      <option value="dine-in">Dine-In</option>
                      <option value="takeaway">Takeaway</option>
                    </select>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-2">
                    <Label htmlFor="payment" className="font-semibold text-slate-900">
                      Payment Method
                    </Label>
                    <select
                      id="payment"
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      disabled={isProcessing}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
                    >
                      <option value="upi">UPI</option>
                      <option value="cash">Cash</option>
                    </select>
                  </div>
                </div>
              </Card>

              {/* Security Note */}
              <Card className="p-4 bg-green-50 border-green-200">
                <div className="flex items-center gap-3">
                  <Lock className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <p className="text-sm text-green-900 font-medium">Your payment information is secure and encrypted</p>
                </div>
              </Card>

              {/* Submit Button - Mobile */}
              <Button
                type="submit"
                disabled={isProcessing}
                className="lg:hidden w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-base py-3 rounded-lg"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                    Processing Payment...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Place Order
                    <ArrowRight className="h-5 w-5" />
                  </span>
                )}
              </Button>
            </form>
          </div>

          {/* Order Summary - Right Column */}
          <div>
            <Card className="p-6 bg-blue-50 border-blue-200 sticky top-24 lg:top-auto">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-700">
                      {item.name} <span className="text-slate-500">x{item.quantity}</span>
                    </span>
                    <span className="font-semibold text-slate-900">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2.5 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-semibold text-slate-900">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Tax (10%)</span>
                  <span className="font-semibold text-slate-900">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Delivery Fee</span>
                  <span className={`font-semibold ${deliveryFee === 0 ? "text-green-600" : "text-slate-900"}`}>
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between text-lg">
                <span className="font-bold text-slate-900">Total</span>
                <span className="font-bold text-amber-600 text-xl">₹{total.toFixed(2)}</span>
              </div>

              {/* Submit Button - Desktop */}
              <form onSubmit={handleSubmit}>
                <Button
                  type="submit"
                  disabled={isProcessing}
                  className="hidden lg:flex w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-base py-3 rounded-lg mt-6 justify-center"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Place Order
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
