"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  ArrowLeft,
  ShoppingBag,
  Clock,
  CheckCircle,
  Loader2,
} from "lucide-react";
import Link from "next/link";

interface Order {
  id: string;
  customerName: string;
  items: any[];
  total: number;
  status: string;
  createdAt: string;
  orderType: string;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "accepted":
      return "bg-blue-100 text-blue-800";
    case "preparing":
      return "bg-orange-100 text-orange-800";
    case "ready":
      return "bg-green-100 text-green-800";
    case "completed":
      return "bg-green-100 text-green-800";
    default:
      return "bg-slate-100 text-slate-800";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "pending":
      return <Clock className="h-4 w-4" />;
    case "preparing":
      return <Loader2 className="h-4 w-4 animate-spin" />;
    case "completed":
      return <CheckCircle className="h-4 w-4" />;
    default:
      return <ChevronRight className="h-4 w-4" />;
  }
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/mock/orders");
        const data = await response.json();
        setOrders(data.data || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
        // Set mock orders if fetch fails
        setOrders([
          {
            id: "ORD001",
            customerName: "John Doe",
            items: [
              { name: "Cappuccino", quantity: 2, price: 5.0 },
              { name: "Croissant", quantity: 1, price: 3.5 },
            ],
            total: 13.5,
            status: "pending",
            createdAt: new Date().toISOString(),
            orderType: "dine-in",
          },
          {
            id: "ORD002",
            customerName: "Jane Smith",
            items: [
              { name: "Espresso", quantity: 1, price: 3.5 },
              { name: "Muffin", quantity: 2, price: 4.0 },
            ],
            total: 11.5,
            status: "preparing",
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            orderType: "takeaway",
          },
          {
            id: "ORD003",
            customerName: "Mike Johnson",
            items: [{ name: "Latte", quantity: 1, price: 5.0 }],
            total: 5.0,
            status: "completed",
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            orderType: "dine-in",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((order) => {
    if (filter === "all") return true;
    return order.status === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4">
          <h1 className="text-2xl font-bold text-slate-900">My Orders</h1>
        </div>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin h-12 w-12 border-4 border-amber-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-slate-600">Loading orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-200 p-4">
        <Link
          href="/customer"
          className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold mb-4"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">My Orders</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {["all", "pending", "preparing", "ready", "completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === status
                  ? "bg-amber-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {status === "all" ? "All Orders" : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <Card className="p-12 text-center border-0">
            <ShoppingBag className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No Orders Found</h2>
            <p className="text-slate-600 mb-6">
              {filter === "all"
                ? "You haven't placed any orders yet"
                : `No orders with status "${filter}"`}
            </p>
            <Link href="/customer">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                Start Ordering
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <Link key={order.id} href={`/customer/orders/${order.id}`}>
                <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-0">
                  <div className="flex items-start justify-between gap-4">
                    {/* Order Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-slate-900">Order #{order.id}</h3>
                        <Badge className={`border-0 text-xs ${getStatusColor(order.status)}`}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(order.status)}
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </Badge>
                      </div>

                      {/* Items Summary */}
                      <p className="text-sm text-slate-600 mb-2">
                        {order.items.length} item{order.items.length !== 1 ? "s" : ""} •{" "}
                        <span className="font-semibold text-amber-600">
                          ${order.total.toFixed(2)}
                        </span>
                      </p>

                      {/* Items List */}
                      <p className="text-xs text-slate-500">
                        {order.items.map((item) => item.name).join(", ")}
                      </p>

                      {/* Order Time and Type */}
                      <p className="text-xs text-slate-500 mt-2">
                        {new Date(order.createdAt).toLocaleDateString()} •{" "}
                        {order.orderType === "dine-in" ? "🪑 Dine-In" : "🛍️ Takeaway"}
                      </p>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="h-5 w-5 text-slate-400 flex-shrink-0 mt-1" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
