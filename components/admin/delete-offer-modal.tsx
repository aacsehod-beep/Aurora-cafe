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

interface DeleteOfferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  offerTitle: string;
  offerCode: string;
  onDelete: () => void;
}

export function DeleteOfferModal({
  open,
  onOpenChange,
  offerTitle,
  offerCode,
  onDelete,
}: DeleteOfferModalProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-red-600" />
            </div>
            <AlertDialogTitle>Delete Offer</AlertDialogTitle>
          </div>
          <AlertDialogDescription>
            Are you sure you want to delete the offer <span className="font-semibold text-slate-900">"{offerTitle}"</span> (Code: <span className="font-mono font-semibold text-slate-900">{offerCode}</span>)? 
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex gap-2 justify-end pt-2">
          <AlertDialogCancel>Keep Offer</AlertDialogCancel>
          <AlertDialogAction
            onClick={onDelete}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Delete Offer
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
