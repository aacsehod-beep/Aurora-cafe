"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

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

interface ViewOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
}

const statusConfig = {
  pending: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Pending" },
  "in-progress": { bg: "bg-blue-100", text: "text-blue-800", label: "In Progress" },
  completed: { bg: "bg-green-100", text: "text-green-800", label: "Completed" },
  cancelled: { bg: "bg-red-100", text: "text-red-800", label: "Cancelled" },
};

export function ViewOrderModal({ open, onOpenChange, order }: ViewOrderModalProps) {
  if (!order) return null;

  const status = statusConfig[order.status] || statusConfig.pending;
  const orderDate = new Date(order.createdAt).toLocaleDateString();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto z-[100]">
        <DialogHeader className="sticky top-0 bg-white pb-4">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>Order Details</DialogTitle>
              <DialogDescription>Order #{order.orderNumber}</DialogDescription>
            </div>
            <Badge className={`${status.bg} ${status.text} border-0`}>
              {status.label}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-600">Order Date</p>
              <p className="font-semibold text-slate-900">{orderDate}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Order Status</p>
              <p className="font-semibold text-slate-900">{status.label}</p>
            </div>
          </div>

          {/* Customer Info */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-slate-900 mb-3">Customer Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-600">Name</p>
                <p className="text-slate-900">{order.customerName}</p>
              </div>
              <div>
                <p className="text-slate-600">Email</p>
                <p className="text-slate-900">{order.email}</p>
              </div>
              <div>
                <p className="text-slate-600">Phone</p>
                <p className="text-slate-900">{order.phone}</p>
              </div>
              <div>
                <p className="text-slate-600">Delivery Address</p>
                <p className="text-slate-900">{order.deliveryAddress}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-slate-900 mb-3">Order Items</h3>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex-1">
                    <p className="text-slate-900 font-medium">{item.name}</p>
                    <p className="text-sm text-slate-600">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-slate-900 font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="border-t pt-4 bg-slate-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <p className="text-slate-600">Subtotal</p>
              <p className="text-slate-900">₹{(order.total * 0.9).toFixed(2)}</p>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-slate-600">Tax</p>
              <p className="text-slate-900">₹{(order.total * 0.1).toFixed(2)}</p>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t">
              <p className="font-semibold text-slate-900">Total Amount</p>
              <p className="font-bold text-lg text-amber-600">₹{order.total.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
