"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  CheckCircle,
  ChefHat,
  Zap,
  PackageCheck,
  ArrowLeft,
  MapPin,
  Phone,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

interface OrderTrackingStep {
  status: string;
  label: string;
  icon: React.ReactNode;
  timestamp?: string;
  completed: boolean;
}

interface Order {
  id: string;
  customerName: string;
  mobile: string;
  orderType: string;
  paymentMethod: string;
  items: any[];
  total: number;
  status: string;
  createdAt: string;
  estimatedTime: string;
}

export default function OrderTrackingPage() {
  const params = useParams();
  const orderId = params.id as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const statusSteps: OrderTrackingStep[] = [
    {
      status: "pending",
      label: "Order Placed",
      icon: <Clock className="h-6 w-6" />,
      completed: true,
    },
    {
      status: "accepted",
      label: "Accepted",
      icon: <CheckCircle className="h-6 w-6" />,
      completed: false,
    },
    {
      status: "preparing",
      label: "Preparing",
      icon: <ChefHat className="h-6 w-6" />,
      completed: false,
    },
    {
      status: "ready",
      label: "Ready",
      icon: <Zap className="h-6 w-6" />,
      completed: false,
    },
    {
      status: "completed",
      label: "Completed",
      icon: <PackageCheck className="h-6 w-6" />,
      completed: false,
    },
  ];

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        // Fetch order from API
        const response = await fetch(`/api/mock/order/${orderId}`);

        if (!response.ok) {
          throw new Error("Order not found");
        }

        const data = await response.json();
        setOrder(data.data || data);

        // Update completed steps based on order status
        const currentStatusIndex = statusSteps.findIndex(
          (step) => step.status === (data.data?.status || data.status)
        );
        if (currentStatusIndex !== -1) {
          statusSteps.forEach((step, index) => {
            step.completed = index <= currentStatusIndex;
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch order");
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4">
          <h1 className="text-2xl font-bold text-slate-900">Order Tracking</h1>
        </div>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin h-12 w-12 border-4 border-amber-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-slate-600">Loading order details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4">
          <Link
            href="/customer"
            className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Order Tracking</h1>
        </div>

        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Order Not Found</h2>
          <p className="text-slate-600 text-center mb-6">{error || "Unable to load order details"}</p>
          <Link href="/customer/orders">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              View All Orders
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Update completed steps based on order status
  const currentStatusIndex = statusSteps.findIndex((step) => step.status === order.status);
  statusSteps.forEach((step, index) => {
    step.completed = index <= currentStatusIndex;
  });

  const currentStep = statusSteps.find((step) => step.status === order.status);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4">
        <Link
          href="/customer/orders"
          className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold mb-4"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Orders
        </Link>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Order #{order.id}</h1>
          <Badge className="bg-amber-100 text-amber-800 border-0">
            {order.orderType === "dine-in" ? "Dine-In" : "Takeaway"}
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Current Status */}
        <Card className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-0">
          <div className="flex items-center gap-4">
            <div className="bg-amber-600 rounded-full p-3 flex-shrink-0">
              {currentStep?.icon && (
                <div className="text-white">{currentStep.icon}</div>
              )}
            </div>
            <div>
              <p className="text-sm text-slate-600 uppercase font-semibold">Current Status</p>
              <p className="text-2xl font-bold text-slate-900 capitalize">
                {currentStep?.label}
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Estimated time: {order.estimatedTime}
              </p>
            </div>
          </div>
        </Card>

        {/* Status Timeline */}
        <Card className="p-6 border-0">
          <h3 className="font-bold text-lg text-slate-900 mb-6">Order Progress</h3>

          <div className="space-y-4">
            {statusSteps.map((step, index) => (
              <div key={step.status}>
                <div className="flex gap-4">
                  {/* Timeline Icon */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div
                      className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                        step.completed
                          ? "bg-green-600 text-white"
                          : index === currentStatusIndex
                          ? "bg-amber-600 text-white animate-pulse"
                          : "bg-slate-200 text-slate-400"
                      }`}
                    >
                      {step.completed ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        step.icon
                      )}
                    </div>

                    {/* Timeline Line */}
                    {index < statusSteps.length - 1 && (
                      <div
                        className={`w-1 h-12 my-2 transition-all ${
                          step.completed ? "bg-green-600" : "bg-slate-200"
                        }`}
                      ></div>
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 pt-1">
                    <p
                      className={`font-semibold text-base ${
                        step.completed || index === currentStatusIndex
                          ? "text-slate-900"
                          : "text-slate-500"
                      }`}
                    >
                      {step.label}
                    </p>
                    {step.timestamp && (
                      <p className="text-sm text-slate-600">{step.timestamp}</p>
                    )}
                    {index === currentStatusIndex && (
                      <p className="text-sm text-amber-600 font-semibold mt-1">
                        In Progress
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Order Details */}
        <Card className="p-6 border-0 space-y-4">
          <h3 className="font-bold text-lg text-slate-900">Order Details</h3>

          {/* Items */}
          <div className="space-y-2 pb-4 border-b border-slate-200">
            <p className="text-sm font-semibold text-slate-600 uppercase">Items</p>
            {order.items.map((item: any, idx: number) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-slate-700">
                  {item.name} x {item.quantity}
                </span>
                <span className="font-semibold text-slate-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Customer Info */}
          <div className="space-y-3 pb-4 border-b border-slate-200">
            <p className="text-sm font-semibold text-slate-600 uppercase">Customer Info</p>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-slate-600">
                    {order.customerName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Name</p>
                  <p className="font-semibold text-slate-900">{order.customerName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-slate-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-slate-600">Mobile</p>
                  <p className="font-semibold text-slate-900">{order.mobile}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Info */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-600 text-sm">Total Amount</span>
              <span className="font-bold text-amber-600">${order.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 text-sm">Payment Method</span>
              <span className="font-semibold text-slate-900 uppercase">
                {order.paymentMethod}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 text-sm">Order Time</span>
              <span className="font-semibold text-slate-900">
                {new Date(order.createdAt).toLocaleTimeString()}
              </span>
            </div>
          </div>
        </Card>

        {/* Support Card */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-sm text-blue-900 mb-3">Need help?</p>
          <Link href="/customer/profile">
            <Button variant="outline" className="w-full border-blue-300 text-blue-600 hover:bg-blue-100">
              <Phone className="h-4 w-4 mr-2" />
              Contact Support
            </Button>
          </Link>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link href="/customer/orders">
            <Button variant="outline" className="w-full border-slate-300 text-slate-900 hover:bg-slate-100">
              View All Orders
            </Button>
          </Link>
          <Link href="/customer">
            <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
