"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Phone, LogOut } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
        <p className="text-slate-600 mt-2">Manage your account information</p>
      </div>

      {/* Profile Card */}
      <Card className="p-6 border-0">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-2xl font-bold">
            JD
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">John Doe</h2>
            <p className="text-slate-600">Customer Account</p>
          </div>
        </div>
      </Card>

      {/* Account Information */}
      <Card className="p-6 border-0 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Account Information</h3>

        {/* Email */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
          <Mail className="h-5 w-5 text-amber-600 flex-shrink-0" />
          <div>
            <p className="text-xs text-slate-600">Email</p>
            <p className="font-medium text-slate-900">john@example.com</p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
          <Phone className="h-5 w-5 text-amber-600 flex-shrink-0" />
          <div>
            <p className="text-xs text-slate-600">Phone</p>
            <p className="font-medium text-slate-900">+1-555-1234</p>
          </div>
        </div>
      </Card>

      {/* Membership */}
      <Card className="p-6 border-0">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Membership</h3>
        <div className="flex items-center justify-between p-4 bg-amber-50 rounded-lg border border-amber-200">
          <div>
            <p className="text-sm text-amber-700">Status</p>
            <p className="font-bold text-amber-900">Premium Member</p>
          </div>
          <Badge className="bg-amber-600 text-white border-0">Active</Badge>
        </div>
      </Card>

      {/* Actions */}
      <div className="space-y-3">
        <Button variant="outline" className="w-full">
          Edit Profile
        </Button>
        <Button variant="outline" className="w-full">
          Change Password
        </Button>
        <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
