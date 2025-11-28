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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertCircle } from "lucide-react";

interface Offer {
  id: string;
  title: string;
  description: string;
  discountType: "percentage" | "flat" | "bogo" | "free_item";
  discountValue: number;
  code: string;
  minPurchase: number;
  maxDiscount: number;
  validFrom: string;
  validUntil: string;
  active: boolean;
  usageLimit: number;
  usedCount: number;
}

interface AddOfferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (offer: Omit<Offer, "id" | "usedCount">) => void;
}

const discountTypes = [
  { value: "percentage", label: "Percentage (%)" },
  { value: "flat", label: "Flat Amount ($)" },
  { value: "bogo", label: "Buy One Get One" },
  { value: "free_item", label: "Free Item" },
];

export function AddOfferModal({ open, onOpenChange, onAdd }: AddOfferModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    discountType: "percentage" as const,
    discountValue: 0,
    code: "",
    minPurchase: 0,
    maxDiscount: 100,
    validFrom: new Date().toISOString().split("T")[0],
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    active: true,
    usageLimit: 1000,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.code.trim()) newErrors.code = "Code is required";
    if (formData.discountValue <= 0) newErrors.discountValue = "Discount value must be greater than 0";
    if (formData.maxDiscount <= 0) newErrors.maxDiscount = "Max discount must be greater than 0";
    if (formData.minPurchase < 0) newErrors.minPurchase = "Min purchase cannot be negative";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onAdd({
        ...formData,
        code: formData.code.toUpperCase(),
        validFrom: new Date(formData.validFrom).toISOString(),
        validUntil: new Date(formData.validUntil).toISOString(),
      });
      setFormData({
        title: "",
        description: "",
        discountType: "percentage",
        discountValue: 0,
        code: "",
        minPurchase: 0,
        maxDiscount: 100,
        validFrom: new Date().toISOString().split("T")[0],
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        active: true,
        usageLimit: 1000,
      });
      setErrors({});
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto z-[100]">
        <DialogHeader className="sticky top-0 bg-white pb-4">
          <DialogTitle>Create New Offer</DialogTitle>
          <DialogDescription>Add a new promotional offer for your cafe</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Offer Title *</Label>
            <Input
              id="title"
              placeholder="e.g., 10% Off Coffee"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="Brief description of the offer"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* Discount Type */}
          <div className="space-y-2">
            <Label htmlFor="discountType">Discount Type *</Label>
            <Select value={formData.discountType} onValueChange={(value) => handleChange("discountType", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {discountTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Discount Value */}
          <div className="space-y-2">
            <Label htmlFor="discountValue">
              Discount Value {formData.discountType === "percentage" ? "(%)" : "($)"} *
            </Label>
            <Input
              id="discountValue"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={formData.discountValue || ""}
              onChange={(e) => handleChange("discountValue", parseFloat(e.target.value) || 0)}
              className={errors.discountValue ? "border-red-500" : ""}
            />
            {errors.discountValue && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.discountValue}
              </p>
            )}
          </div>

          {/* Code */}
          <div className="space-y-2">
            <Label htmlFor="code">Promo Code *</Label>
            <Input
              id="code"
              placeholder="e.g., COFFEE10"
              value={formData.code}
              onChange={(e) => handleChange("code", e.target.value)}
              className={errors.code ? "border-red-500" : ""}
            />
            {errors.code && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.code}
              </p>
            )}
          </div>

          {/* Min Purchase */}
          <div className="space-y-2">
            <Label htmlFor="minPurchase">Minimum Purchase ($)</Label>
            <Input
              id="minPurchase"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={formData.minPurchase || ""}
              onChange={(e) => handleChange("minPurchase", parseFloat(e.target.value) || 0)}
              className={errors.minPurchase ? "border-red-500" : ""}
            />
            {errors.minPurchase && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.minPurchase}
              </p>
            )}
          </div>

          {/* Max Discount */}
          <div className="space-y-2">
            <Label htmlFor="maxDiscount">Max Discount Value ($) *</Label>
            <Input
              id="maxDiscount"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={formData.maxDiscount || ""}
              onChange={(e) => handleChange("maxDiscount", parseFloat(e.target.value) || 0)}
              className={errors.maxDiscount ? "border-red-500" : ""}
            />
            {errors.maxDiscount && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.maxDiscount}
              </p>
            )}
          </div>

          {/* Valid From */}
          <div className="space-y-2">
            <Label htmlFor="validFrom">Valid From</Label>
            <Input
              id="validFrom"
              type="date"
              value={formData.validFrom}
              onChange={(e) => handleChange("validFrom", e.target.value)}
            />
          </div>

          {/* Valid Until */}
          <div className="space-y-2">
            <Label htmlFor="validUntil">Valid Until</Label>
            <Input
              id="validUntil"
              type="date"
              value={formData.validUntil}
              onChange={(e) => handleChange("validUntil", e.target.value)}
            />
          </div>

          {/* Usage Limit */}
          <div className="space-y-2">
            <Label htmlFor="usageLimit">Usage Limit</Label>
            <Input
              id="usageLimit"
              type="number"
              min="1"
              placeholder="1000"
              value={formData.usageLimit || ""}
              onChange={(e) => handleChange("usageLimit", parseInt(e.target.value) || 1000)}
            />
          </div>

          {/* Active Status */}
          <div className="flex items-center gap-3 pt-2">
            <input
              type="checkbox"
              id="active"
              checked={formData.active}
              onChange={(e) => handleChange("active", e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-amber-600"
            />
            <Label htmlFor="active" className="mb-0 cursor-pointer">
              Active Offer
            </Label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 justify-end pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-amber-600 hover:bg-amber-700 text-white"
          >
            Create Offer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
