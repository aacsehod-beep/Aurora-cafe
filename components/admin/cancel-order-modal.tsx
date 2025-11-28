"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { AlertCircle } from "lucide-react";

interface CancelOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
  orderNumber: string;
  onCancel: (orderId: string) => void;
}

export function CancelOrderModal({
  open,
  onOpenChange,
  orderId,
  orderNumber,
  onCancel,
}: CancelOrderModalProps) {
  const handleCancel = () => {
    onCancel(orderId);
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-red-600" />
            </div>
            <AlertDialogTitle>Cancel Order</AlertDialogTitle>
          </div>
          <AlertDialogDescription>
            Are you sure you want to cancel order <span className="font-semibold text-slate-900">#{orderNumber}</span>? 
            This action will notify the customer and process a refund if applicable.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex gap-2 justify-end pt-2">
          <AlertDialogCancel>Keep Order</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleCancel}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Cancel Order
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
