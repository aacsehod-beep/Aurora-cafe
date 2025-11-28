"use client";

import { useState, useEffect } from "react";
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

interface EditOfferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  offer: Offer | null;
  onSave: (offer: Offer) => void;
}

const discountTypes = [
  { value: "percentage", label: "Percentage (%)" },
  { value: "flat", label: "Flat Amount ($)" },
  { value: "bogo", label: "Buy One Get One" },
  { value: "free_item", label: "Free Item" },
];

export function EditOfferModal({ open, onOpenChange, offer, onSave }: EditOfferModalProps) {
  const [formData, setFormData] = useState<Offer | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (offer) {
      setFormData(offer);
      setErrors({});
    }
  }, [offer, open]);

  if (!formData) return null;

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
    if (validateForm() && formData) {
      onSave(formData);
    }
  };

  const formatDateForInput = (dateString: string) => {
    return dateString.split("T")[0];
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto z-[100]">
        <DialogHeader className="sticky top-0 bg-white pb-4">
          <DialogTitle>Edit Offer</DialogTitle>
          <DialogDescription>Update the promotional offer details</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="edit-title">Offer Title *</Label>
            <Input
              id="edit-title"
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
            <Label htmlFor="edit-description">Description</Label>
            <Input
              id="edit-description"
              placeholder="Brief description of the offer"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* Discount Type */}
          <div className="space-y-2">
            <Label htmlFor="edit-discountType">Discount Type *</Label>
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
            <Label htmlFor="edit-discountValue">
              Discount Value {formData.discountType === "percentage" ? "(%)" : "($)"} *
            </Label>
            <Input
              id="edit-discountValue"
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
            <Label htmlFor="edit-code">Promo Code *</Label>
            <Input
              id="edit-code"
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
            <Label htmlFor="edit-minPurchase">Minimum Purchase ($)</Label>
            <Input
              id="edit-minPurchase"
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
            <Label htmlFor="edit-maxDiscount">Max Discount Value ($) *</Label>
            <Input
              id="edit-maxDiscount"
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
            <Label htmlFor="edit-validFrom">Valid From</Label>
            <Input
              id="edit-validFrom"
              type="date"
              value={formatDateForInput(formData.validFrom)}
              onChange={(e) => handleChange("validFrom", new Date(e.target.value).toISOString())}
            />
          </div>

          {/* Valid Until */}
          <div className="space-y-2">
            <Label htmlFor="edit-validUntil">Valid Until</Label>
            <Input
              id="edit-validUntil"
              type="date"
              value={formatDateForInput(formData.validUntil)}
              onChange={(e) => handleChange("validUntil", new Date(e.target.value).toISOString())}
            />
          </div>

          {/* Usage Limit */}
          <div className="space-y-2">
            <Label htmlFor="edit-usageLimit">Usage Limit</Label>
            <Input
              id="edit-usageLimit"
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
              id="edit-active"
              checked={formData.active}
              onChange={(e) => handleChange("active", e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-amber-600"
            />
            <Label htmlFor="edit-active" className="mb-0 cursor-pointer">
              Active Offer
            </Label>
          </div>

          {/* Usage Stats */}
          <div className="bg-blue-50 p-3 rounded-lg text-sm">
            <p className="text-blue-800">
              <strong>Usage:</strong> {formData.usedCount} / {formData.usageLimit} used
            </p>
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
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
