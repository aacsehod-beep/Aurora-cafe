"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface UpdateStatusModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
  currentStatus: string;
  onUpdate: (orderId: string, newStatus: string) => void;
}

const statuses = [
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export function UpdateStatusModal({
  open,
  onOpenChange,
  orderId,
  currentStatus,
  onUpdate,
}: UpdateStatusModalProps) {
  const [newStatus, setNewStatus] = useState(currentStatus);

  const handleUpdate = () => {
    if (newStatus !== currentStatus) {
      onUpdate(orderId, newStatus);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Order Status</DialogTitle>
          <DialogDescription>
            Change the status for order #{orderId}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="status">New Status *</Label>
            <Select value={newStatus} onValueChange={setNewStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800">
            <p>
              <strong>Current Status:</strong> {statuses.find((s) => s.value === currentStatus)?.label}
            </p>
            <p className="mt-1">
              <strong>New Status:</strong> {statuses.find((s) => s.value === newStatus)?.label}
            </p>
          </div>
        </div>

        <div className="flex gap-2 justify-end pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleUpdate}
            disabled={newStatus === currentStatus}
            className="bg-amber-600 hover:bg-amber-700 text-white disabled:opacity-50"
          >
            Update Status
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
