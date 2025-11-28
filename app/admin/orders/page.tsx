"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Eye, Edit2, Trash2, Search } from "lucide-react";
import { ViewOrderModal } from "@/components/admin/view-order-modal";
import { UpdateStatusModal } from "@/components/admin/update-status-modal";
import { CancelOrderModal } from "@/components/admin/cancel-order-modal";

interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "in-progress" | "completed" | "cancelled";
  createdAt: string;
}

const statusConfig = {
  pending: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Pending" },
  "in-progress": { bg: "bg-blue-100", text: "text-blue-800", label: "In Progress" },
  completed: { bg: "bg-green-100", text: "text-green-800", label: "Completed" },
  cancelled: { bg: "bg-red-100", text: "text-red-800", label: "Cancelled" },
};

export default function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter and search states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all");

  // Modal states
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [updateStatusModalOpen, setUpdateStatusModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Fetch orders on mount
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch("/api/mock/orders");
        const data = await response.json();
        if (data.data) {
          setOrders(data.data);
          setFilteredOrders(data.data);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Filter orders based on search and filters
  useEffect(() => {
    let filtered = orders;

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (order) =>
          order.orderNumber.toLowerCase().includes(term) ||
          order.customerName.toLowerCase().includes(term) ||
          order.email.toLowerCase().includes(term) ||
          order.phone.includes(term)
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    // Date filter
    if (dateFilter !== "all") {
      const today = new Date();
      const orderDate = new Date();

      filtered = filtered.filter((order) => {
        const oDate = new Date(order.createdAt);
        oDate.setHours(0, 0, 0, 0);
        const checkDate = new Date(today);
        checkDate.setHours(0, 0, 0, 0);

        if (dateFilter === "today") {
          return oDate.getTime() === checkDate.getTime();
        } else if (dateFilter === "week") {
          const sevenDaysAgo = new Date(checkDate);
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
          return oDate >= sevenDaysAgo && oDate <= checkDate;
        } else if (dateFilter === "month") {
          const thirtyDaysAgo = new Date(checkDate);
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
          return oDate >= thirtyDaysAgo && oDate <= checkDate;
        }
        return true;
      });
    }

    setFilteredOrders(filtered);
  }, [searchTerm, statusFilter, dateFilter, orders]);

  // Update order status
  const handleUpdateStatus = (orderId: string, newStatus: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus as any } : order
      )
    );
    setSelectedOrder(null);
  };

  // Cancel order
  const handleCancelOrder = (orderId: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: "cancelled" } : order
      )
    );
    setSelectedOrder(null);
  };

  // View order
  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setViewModalOpen(true);
  };

  // Update status
  const handleOpenUpdateStatus = (order: Order) => {
    setSelectedOrder(order);
    setUpdateStatusModalOpen(true);
  };

  // Cancel order
  const handleOpenCancelOrder = (order: Order) => {
    setSelectedOrder(order);
    setCancelModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-slate-600">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-900">Orders Management</h1>
        <p className="text-slate-600 mt-2">Manage and track all customer orders</p>
      </div>

      {/* Search and Filters */}
      <Card className="p-6 border-0">
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <Input
              placeholder="Search by order number, customer name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Status Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Date Range</label>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">Last 7 Days</SelectItem>
                  <SelectItem value="month">Last 30 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results Count */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Results</label>
              <div className="h-10 flex items-center px-3 bg-slate-50 rounded-md border border-slate-200">
                <p className="text-sm text-slate-600">
                  Showing <span className="font-semibold">{filteredOrders.length}</span> of{" "}
                  <span className="font-semibold">{orders.length}</span> orders
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card className="border-0 overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-slate-600 text-lg">No orders found</p>
            <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow className="hover:bg-slate-50 border-b border-slate-200">
                  <TableHead className="font-semibold text-slate-900">Order #</TableHead>
                  <TableHead className="font-semibold text-slate-900">Customer</TableHead>
                  <TableHead className="font-semibold text-slate-900">Items</TableHead>
                  <TableHead className="font-semibold text-slate-900">Total</TableHead>
                  <TableHead className="font-semibold text-slate-900">Status</TableHead>
                  <TableHead className="font-semibold text-slate-900">Date</TableHead>
                  <TableHead className="font-semibold text-slate-900 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => {
                  const status = statusConfig[order.status] || statusConfig.pending;
                  const orderDate = new Date(order.createdAt).toLocaleDateString();

                  return (
                    <TableRow key={order.id} className="hover:bg-slate-50 border-b border-slate-100">
                      <TableCell className="font-semibold text-slate-900">
                        #{order.orderNumber}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-slate-900">{order.customerName}</p>
                          <p className="text-xs text-slate-500">{order.email}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                      </TableCell>
                      <TableCell className="font-semibold text-amber-600">
                        ${order.total.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Badge className={`${status.bg} ${status.text} border-0`}>
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-600 text-sm">{orderDate}</TableCell>
                      <TableCell>
                        <div className="flex gap-2 justify-end">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewOrder(order)}
                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleOpenUpdateStatus(order)}
                            className="text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleOpenCancelOrder(order)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>

      {/* Modals */}
      <ViewOrderModal open={viewModalOpen} onOpenChange={setViewModalOpen} order={selectedOrder} />

      {selectedOrder && (
        <>
          <UpdateStatusModal
            open={updateStatusModalOpen}
            onOpenChange={setUpdateStatusModalOpen}
            orderId={selectedOrder.id}
            currentStatus={selectedOrder.status}
            onUpdate={handleUpdateStatus}
          />

          <CancelOrderModal
            open={cancelModalOpen}
            onOpenChange={setCancelModalOpen}
            orderId={selectedOrder.id}
            orderNumber={selectedOrder.orderNumber}
            onCancel={handleCancelOrder}
          />
        </>
      )}
    </div>
  );
}
