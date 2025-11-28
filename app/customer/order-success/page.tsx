"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, Clock, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId");
  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate mock order data
    if (orderId) {
      const mockOrder = {
        id: orderId,
        status: "confirmed",
        estimatedTime: "25-30 mins",
        createdAt: new Date().toLocaleString(),
        message: "Your order has been successfully placed!",
      };
      setOrderData(mockOrder);
      setLoading(false);
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-amber-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600">Processing your order...</p>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20">
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
          <p className="text-slate-600 text-center mb-6">Order not found</p>
          <Link href="/customer">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-50 pb-20">
      {/* Success Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4">
        <h1 className="text-2xl font-bold text-slate-900">Order Confirmation</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Success Icon and Message */}
        <div className="text-center pt-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-600 rounded-full animate-ping opacity-25"></div>
              <CheckCircle className="h-20 w-20 text-green-600 relative" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Order Placed!</h2>
          <p className="text-slate-600 text-lg">{orderData.message}</p>
        </div>

        {/* Order ID Card */}
        <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-0">
          <p className="text-sm text-slate-600 uppercase tracking-wide font-semibold mb-2">
            Order ID
          </p>
          <p className="text-2xl font-bold text-amber-600 font-mono break-all">{orderData.id}</p>
        </Card>

        {/* Order Details */}
        <Card className="p-6 border-0 space-y-4">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Order Details</h3>

          {/* Estimated Time */}
          <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
            <div className="bg-blue-100 rounded-lg p-3 flex-shrink-0">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 uppercase font-semibold">Estimated Time</p>
              <p className="text-xl font-bold text-slate-900 mt-1">{orderData.estimatedTime}</p>
            </div>
          </div>

          {/* Order Status */}
          <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
            <div className="bg-green-100 rounded-lg p-3 flex-shrink-0">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 uppercase font-semibold">Status</p>
              <p className="text-xl font-bold text-green-600 mt-1 capitalize">
                {orderData.status}
              </p>
            </div>
          </div>

          {/* Order Time */}
          <div className="flex items-start gap-4">
            <div className="bg-slate-100 rounded-lg p-3 flex-shrink-0">
              <Clock className="h-6 w-6 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 uppercase font-semibold">Order Time</p>
              <p className="text-slate-900 mt-1">{orderData.createdAt}</p>
            </div>
          </div>
        </Card>

        {/* What's Next */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h3 className="font-bold text-slate-900 mb-3">What's Next?</h3>
          <ol className="space-y-3">
            <li className="flex gap-3">
              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-600 text-white text-sm font-bold flex-shrink-0">
                1
              </span>
              <span className="text-slate-700">Your order is being prepared</span>
            </li>
            <li className="flex gap-3">
              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-600 text-white text-sm font-bold flex-shrink-0">
                2
              </span>
              <span className="text-slate-700">We'll notify you when it's ready</span>
            </li>
            <li className="flex gap-3">
              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-600 text-white text-sm font-bold flex-shrink-0">
                3
              </span>
              <span className="text-slate-700">Pick up your order or enjoy it here</span>
            </li>
          </ol>
        </Card>

        {/* Contact Support */}
        <Card className="p-4 border-slate-200">
          <p className="text-sm text-slate-600 mb-3">Need help?</p>
          <Link href="/customer/profile">
            <Button variant="outline" className="w-full border-amber-300 text-amber-600 hover:bg-amber-50">
              <Phone className="h-4 w-4 mr-2" />
              Contact Support
            </Button>
          </Link>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          <Link href="/customer/orders">
            <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-lg py-6">
              Track Order
            </Button>
          </Link>

          <Link href="/customer">
            <Button variant="outline" className="w-full border-slate-300 text-slate-900 hover:bg-slate-100 font-bold text-lg py-6">
              <Home className="h-5 w-5 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
