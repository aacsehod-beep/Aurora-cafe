"use server";

import { Card } from "@/components/ui/card";
import { TrendingUp, Users, ShoppingCart, DollarSign, Clock, CheckCircle, AlertCircle } from "lucide-react";

async function getOrdersData() {
  try {
    const response = await fetch("http://localhost:3000/api/mock/orders", {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Failed to fetch orders");
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching orders:", error);
    return [];
  }
}

async function calculateDashboardStats(orders: any[]) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Filter today's orders
  const todayOrders = orders.filter((order) => {
    const orderDate = new Date(order.createdAt);
    orderDate.setHours(0, 0, 0, 0);
    return orderDate.getTime() === today.getTime();
  });

  // Count by status
  const pending = todayOrders.filter((o) => o.status === "pending").length;
  const inProgress = todayOrders.filter((o) => o.status === "in-progress").length;
  const completed = todayOrders.filter((o) => o.status === "completed").length;

  // Calculate today's sales
  const todaysSales = todayOrders.reduce((sum, order) => sum + order.total, 0);

  // Get top selling items from all orders
  const itemCounts: Record<string, { name: string; count: number; revenue: number }> = {};
  orders.forEach((order) => {
    order.items.forEach((item: any) => {
      if (!itemCounts[item.id]) {
        itemCounts[item.id] = { name: item.name, count: 0, revenue: 0 };
      }
      itemCounts[item.id].count += item.quantity;
      itemCounts[item.id].revenue += item.price * item.quantity;
    });
  });

  const topItems = Object.values(itemCounts)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    todayOrdersCount: todayOrders.length,
    pending,
    inProgress,
    completed,
    todaysSales,
    topItems,
  };
}

export default async function AdminDashboard() {
  const orders = await getOrdersData();
  const stats = await calculateDashboardStats(orders);

  const statCards = [
    {
      title: "Today's Orders",
      value: stats.todayOrdersCount,
      icon: ShoppingCart,
      color: "bg-blue-100 text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Pending Orders",
      value: stats.pending,
      icon: AlertCircle,
      color: "bg-amber-100 text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      title: "Preparing",
      value: stats.inProgress,
      icon: Clock,
      color: "bg-purple-100 text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Today's Sales",
      value: `₹${stats.todaysSales.toFixed(2)}`,
      icon: DollarSign,
      color: "bg-emerald-100 text-emerald-600",
      bgColor: "bg-emerald-50",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-2">Welcome back to Aurora Cafe admin panel</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.title}
              className={`p-6 hover:shadow-lg transition-shadow border-0 ${stat.bgColor}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Selling Items - Takes 2 columns on large screens */}
        <Card className="lg:col-span-2 p-6 border-0 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Top Selling Items</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Item Name</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-600">Quantity Sold</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-600">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {stats.topItems.length > 0 ? (
                  stats.topItems.map((item, index) => (
                    <tr
                      key={item.name}
                      className={`border-b border-slate-100 hover:bg-slate-50 ${
                        index % 2 === 0 ? "bg-white" : "bg-slate-50"
                      }`}
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          <span className="font-medium text-slate-900">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right text-slate-600">{item.count} units</td>
                      <td className="px-4 py-4 text-right font-semibold text-slate-900">
                        ₹{item.revenue.toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-slate-500">
                      No sales data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Summary Stats Card */}
        <Card className="p-6 border-0 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Summary</h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-slate-600 mb-2">Total Orders Today</p>
              <p className="text-3xl font-bold text-slate-900">{stats.todayOrdersCount}</p>
            </div>
            <div className="border-t pt-6">
              <p className="text-sm text-slate-600 mb-2">Orders by Status</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Pending</span>
                  <span className="text-sm font-semibold text-amber-600">{stats.pending}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Preparing</span>
                  <span className="text-sm font-semibold text-purple-600">{stats.inProgress}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Completed</span>
                  <span className="text-sm font-semibold text-green-600">{stats.completed}</span>
                </div>
              </div>
            </div>
            <div className="border-t pt-6">
              <p className="text-sm text-slate-600 mb-2">Today's Revenue</p>
              <p className="text-3xl font-bold text-emerald-600">₹{stats.todaysSales.toFixed(2)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Orders Table */}
      <Card className="p-6 border-0 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="px-4 py-3 text-left font-semibold text-slate-600">Order ID</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">Customer</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-600">Items</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">Total</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 8).map((order, index) => (
                <tr
                  key={order.id}
                  className={`border-b border-slate-100 hover:bg-slate-50 ${
                    index % 2 === 0 ? "bg-white" : "bg-slate-50"
                  }`}
                >
                  <td className="px-4 py-4 font-semibold text-slate-900">{order.id}</td>
                  <td className="px-4 py-4 text-slate-600">Customer ID: {order.userId}</td>
                  <td className="px-4 py-4 text-center text-slate-600">{order.items.length}</td>
                  <td className="px-4 py-4 text-right font-semibold text-slate-900">
                    ₹{order.total.toFixed(2)}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : order.status === "in-progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace("-", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
