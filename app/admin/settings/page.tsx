"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Store, Clock, UserCircle, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { ChangePasswordDialog } from "@/components/admin/change-password-dialog";

interface StoreInfo {
  cafeName: string;
  email: string;
  phone: string;
  address: string;
  gstNumber: string;
}

interface OperatingHours {
  openingTime: string;
  closingTime: string;
  weeklyOff: string;
}

interface AdminProfile {
  name: string;
  email: string;
  role: string;
}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function Settings() {
  // Store Information State
  const [storeInfo, setStoreInfo] = useState<StoreInfo>({
    cafeName: "Aurora Cafe",
    email: "admin@auroracafe.com",
    phone: "+1-555-0100",
    address: "123 Coffee Street, Brew City, BC 12345",
    gstNumber: "18AABCT1234H1Z0",
  });

  // Operating Hours State
  const [operatingHours, setOperatingHours] = useState<OperatingHours>({
    openingTime: "07:00",
    closingTime: "21:00",
    weeklyOff: "Sunday",
  });

  // Admin Profile State
  const [adminProfile] = useState<AdminProfile>({
    name: "Admin User",
    email: "admin@auroracafe.com",
    role: "Admin",
  });

  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);

  // Save Store Info
  const handleSaveStoreInfo = () => {
    toast.success("Café information updated successfully");
  };

  // Save Operating Hours
  const handleSaveOperatingHours = () => {
    toast.success("Operating hours updated successfully");
  };

  // Handle Logout
  const handleLogout = () => {
    toast.success("Logged out successfully");
    // In a real app, this would clear auth and redirect to login
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Settings</h1>
          <p className="text-slate-600 mt-2">Manage café preferences and application configuration</p>
        </div>
      </div>

      {/* 1. Café Information Section */}
      <Card className="border-0">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
          <Store className="h-5 w-5 text-amber-600" />
          <h2 className="text-xl font-bold text-slate-900">Café Information</h2>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Café Name */}
            <div className="space-y-2">
              <Label htmlFor="cafeName">Café Name *</Label>
              <Input
                id="cafeName"
                value={storeInfo.cafeName}
                onChange={(e) => setStoreInfo({ ...storeInfo, cafeName: e.target.value })}
                placeholder="Enter café name"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={storeInfo.email}
                onChange={(e) => setStoreInfo({ ...storeInfo, email: e.target.value })}
                placeholder="Enter email"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                value={storeInfo.phone}
                onChange={(e) => setStoreInfo({ ...storeInfo, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>

            {/* GST Number */}
            <div className="space-y-2">
              <Label htmlFor="gst">GST Number</Label>
              <Input
                id="gst"
                value={storeInfo.gstNumber}
                onChange={(e) => setStoreInfo({ ...storeInfo, gstNumber: e.target.value })}
                placeholder="Enter GST number"
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address">Address *</Label>
            <Textarea
              id="address"
              value={storeInfo.address}
              onChange={(e) => setStoreInfo({ ...storeInfo, address: e.target.value })}
              placeholder="Enter café address"
              rows={3}
            />
          </div>

          <Button
            onClick={handleSaveStoreInfo}
            className="bg-amber-600 hover:bg-amber-700 text-white"
          >
            Save Changes
          </Button>
        </div>
      </Card>

      {/* 2. Operating Hours Section */}
      <Card className="border-0">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
          <Clock className="h-5 w-5 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">Operating Hours</h2>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Opening Time */}
            <div className="space-y-2">
              <Label htmlFor="openingTime">Opening Time *</Label>
              <Input
                id="openingTime"
                type="time"
                value={operatingHours.openingTime}
                onChange={(e) =>
                  setOperatingHours({ ...operatingHours, openingTime: e.target.value })
                }
              />
            </div>

            {/* Closing Time */}
            <div className="space-y-2">
              <Label htmlFor="closingTime">Closing Time *</Label>
              <Input
                id="closingTime"
                type="time"
                value={operatingHours.closingTime}
                onChange={(e) =>
                  setOperatingHours({ ...operatingHours, closingTime: e.target.value })
                }
              />
            </div>

            {/* Weekly Off */}
            <div className="space-y-2">
              <Label htmlFor="weeklyOff">Weekly Off Day</Label>
              <Select value={operatingHours.weeklyOff} onValueChange={(value) =>
                setOperatingHours({ ...operatingHours, weeklyOff: value })
              }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {days.map((day) => (
                    <SelectItem key={day} value={day}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            onClick={handleSaveOperatingHours}
            className="bg-amber-600 hover:bg-amber-700 text-white"
          >
            Save Hours
          </Button>
        </div>
      </Card>

      {/* 3. Account Management Section */}
      <Card className="border-0">
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
          <UserCircle className="h-5 w-5 text-indigo-600" />
          <h2 className="text-xl font-bold text-slate-900">Account Management</h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Admin Profile Info */}
          <div className="bg-slate-50 p-6 rounded-lg">
            <h3 className="font-semibold text-slate-900 mb-4">Your Profile</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-slate-600 font-medium">Name</p>
                <p className="text-lg font-semibold text-slate-900 mt-1">{adminProfile.name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 font-medium">Email</p>
                <p className="text-lg font-semibold text-slate-900 mt-1">{adminProfile.email}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 font-medium">Role</p>
                <div className="mt-1">
                  <Badge className="bg-amber-100 text-amber-800 border-0">
                    {adminProfile.role}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Account Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={() => setPasswordDialogOpen(true)}
              variant="outline"
              className="text-slate-700 border-slate-300 hover:bg-slate-50"
            >
              Change Password
            </Button>
            <Button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </Card>

      {/* Change Password Dialog */}
      <ChangePasswordDialog
        open={passwordDialogOpen}
        onOpenChange={setPasswordDialogOpen}
      />
    </div>
  );
}
