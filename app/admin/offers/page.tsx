"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit2, Trash2, Tag } from "lucide-react";
import { AddOfferModal } from "@/components/admin/add-offer-modal";
import { EditOfferModal } from "@/components/admin/edit-offer-modal";
import { DeleteOfferModal } from "@/components/admin/delete-offer-modal";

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

const discountTypeLabels = {
  percentage: "Percentage",
  flat: "Flat Amount",
  bogo: "Buy 1 Get 1",
  free_item: "Free Item",
};

const getDiscountDisplay = (offer: Offer): string => {
  switch (offer.discountType) {
    case "percentage":
      return `${offer.discountValue}% Off`;
    case "flat":
      return `$${offer.discountValue.toFixed(2)} Off`;
    case "bogo":
      return "Buy 1 Get 1 Free";
    case "free_item":
      return `Free Item ($${offer.discountValue.toFixed(2)})`;
    default:
      return "Offer";
  }
};

export default function OffersManagement() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

  // Fetch offers on mount
  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const response = await fetch("/api/mock/offers");
        const data = await response.json();
        if (data.data) {
          setOffers(Array.isArray(data.data) ? data.data : [data.data]);
        }
      } catch (error) {
        console.error("Error fetching offers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  // Add offer handler
  const handleAddOffer = (newOfferData: Omit<Offer, "id" | "usedCount">) => {
    const newOffer: Offer = {
      ...newOfferData,
      id: `OFFER-${(offers.length + 1).toString().padStart(3, "0")}`,
      usedCount: 0,
    };
    setOffers([...offers, newOffer]);
    setAddModalOpen(false);
  };

  // Edit offer handler
  const handleEditOffer = (updatedOffer: Offer) => {
    setOffers(offers.map((offer) => (offer.id === updatedOffer.id ? updatedOffer : offer)));
    setEditModalOpen(false);
    setSelectedOffer(null);
  };

  // Delete offer handler
  const handleDeleteOffer = () => {
    if (selectedOffer) {
      setOffers(offers.filter((offer) => offer.id !== selectedOffer.id));
      setDeleteModalOpen(false);
      setSelectedOffer(null);
    }
  };

  // Open edit modal
  const handleOpenEditModal = (offer: Offer) => {
    setSelectedOffer(offer);
    setEditModalOpen(true);
  };

  // Open delete modal
  const handleOpenDeleteModal = (offer: Offer) => {
    setSelectedOffer(offer);
    setDeleteModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-slate-600">Loading offers...</p>
      </div>
    );
  }

  // Separate active and inactive offers
  const activeOffers = offers.filter((o) => o.active);
  const inactiveOffers = offers.filter((o) => !o.active);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Offers & Promotions</h1>
          <p className="text-slate-600 mt-2">
            Create and manage promotional offers for your customers
          </p>
        </div>
        <Button
          onClick={() => setAddModalOpen(true)}
          className="bg-amber-600 hover:bg-amber-700 text-white"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Offer
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-0">
          <p className="text-sm text-slate-600 font-medium">Total Offers</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{offers.length}</p>
        </Card>
        <Card className="p-6 border-0">
          <p className="text-sm text-slate-600 font-medium">Active Offers</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{activeOffers.length}</p>
        </Card>
        <Card className="p-6 border-0">
          <p className="text-sm text-slate-600 font-medium">Inactive Offers</p>
          <p className="text-3xl font-bold text-slate-600 mt-2">{inactiveOffers.length}</p>
        </Card>
      </div>

      {/* Active Offers Section */}
      {activeOffers.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">🟢 Active Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeOffers.map((offer) => (
              <Card
                key={offer.id}
                className="p-6 hover:shadow-lg transition-shadow border-0 relative overflow-hidden"
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-500" />

                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 text-lg">{offer.title}</h3>
                      {offer.description && (
                        <p className="text-sm text-slate-600 mt-1">{offer.description}</p>
                      )}
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-0 whitespace-nowrap">
                      Active
                    </Badge>
                  </div>

                  {/* Discount Display */}
                  <div className="py-3 px-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg text-center">
                    <p className="text-3xl font-bold text-amber-600">
                      {getDiscountDisplay(offer)}
                    </p>
                  </div>

                  {/* Code and Type */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-slate-400" />
                      <code className="font-mono font-semibold text-slate-900">
                        {offer.code}
                      </code>
                    </div>
                    <p className="text-slate-600">
                      Type: <span className="font-medium text-slate-900">
                        {discountTypeLabels[offer.discountType]}
                      </span>
                    </p>
                  </div>

                  {/* Terms */}
                  <div className="border-t pt-3 space-y-1 text-xs text-slate-600">
                    {offer.minPurchase > 0 && (
                      <p>Min Purchase: ${offer.minPurchase.toFixed(2)}</p>
                    )}
                    <p>Max Discount: ${offer.maxDiscount.toFixed(2)}</p>
                    <p>Usage: {offer.usedCount} / {offer.usageLimit}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenEditModal(offer)}
                      className="flex-1 text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                    >
                      <Edit2 className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenDeleteModal(offer)}
                      className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Inactive Offers Section */}
      {inactiveOffers.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">⚫ Inactive Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inactiveOffers.map((offer) => (
              <Card
                key={offer.id}
                className="p-6 hover:shadow-lg transition-shadow border-0 relative overflow-hidden opacity-75"
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-slate-300 to-slate-400" />

                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 text-lg">{offer.title}</h3>
                      {offer.description && (
                        <p className="text-sm text-slate-600 mt-1">{offer.description}</p>
                      )}
                    </div>
                    <Badge className="bg-slate-100 text-slate-800 border-0 whitespace-nowrap">
                      Inactive
                    </Badge>
                  </div>

                  {/* Discount Display */}
                  <div className="py-3 px-4 bg-slate-100 rounded-lg text-center">
                    <p className="text-3xl font-bold text-slate-600">
                      {getDiscountDisplay(offer)}
                    </p>
                  </div>

                  {/* Code and Type */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-slate-400" />
                      <code className="font-mono font-semibold text-slate-900">
                        {offer.code}
                      </code>
                    </div>
                    <p className="text-slate-600">
                      Type: <span className="font-medium text-slate-900">
                        {discountTypeLabels[offer.discountType]}
                      </span>
                    </p>
                  </div>

                  {/* Terms */}
                  <div className="border-t pt-3 space-y-1 text-xs text-slate-600">
                    {offer.minPurchase > 0 && (
                      <p>Min Purchase: ${offer.minPurchase.toFixed(2)}</p>
                    )}
                    <p>Max Discount: ${offer.maxDiscount.toFixed(2)}</p>
                    <p>Usage: {offer.usedCount} / {offer.usageLimit}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenEditModal(offer)}
                      className="flex-1 text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                    >
                      <Edit2 className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenDeleteModal(offer)}
                      className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {offers.length === 0 && (
        <Card className="p-12 text-center border-0">
          <p className="text-slate-600 text-lg">No offers yet</p>
          <p className="text-slate-500 text-sm mt-1">
            Create your first promotional offer to get started
          </p>
          <Button
            onClick={() => setAddModalOpen(true)}
            className="mt-4 bg-amber-600 hover:bg-amber-700 text-white"
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Offer
          </Button>
        </Card>
      )}

      {/* Modals */}
      <AddOfferModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        onAdd={handleAddOffer}
      />

      {selectedOffer && (
        <>
          <EditOfferModal
            open={editModalOpen}
            onOpenChange={setEditModalOpen}
            offer={selectedOffer}
            onSave={handleEditOffer}
          />

          <DeleteOfferModal
            open={deleteModalOpen}
            onOpenChange={setDeleteModalOpen}
            offerTitle={selectedOffer.title}
            offerCode={selectedOffer.code}
            onDelete={handleDeleteOffer}
          />
        </>
      )}
    </div>
  );
}
