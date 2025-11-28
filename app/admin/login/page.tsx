"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Eye, EyeOff, Shield } from "lucide-react";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch("/api/mock/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          userType: "admin",
        }),
      });

      const data = await response.json();
      console.log("Admin login response:", data);

      if (data.success && data.token) {
        // Store token in localStorage FIRST
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("userType", "admin");
        localStorage.setItem("userEmail", formData.email);
        
        console.log("✓ Credentials stored");
        
        // Use router to navigate (Next.js way)
        // This is better than window.location.href because it doesn't cause full page reload
        router.replace("/admin");
      } else {
        console.log("✗ Login failed:", data);
        setErrors({ submit: data.message || "Login failed. Please try again." });
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Admin login error:", error);
      setErrors({ submit: "An error occurred. Please try again." });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="bg-amber-600 rounded-full p-4">
            <Shield className="h-8 w-8 text-white" />
          </div>
        </div>

        {/* Card */}
        <Card className="p-8 border-0 shadow-lg bg-slate-800 text-white">
          <h1 className="text-3xl font-bold mb-2 text-center">Aurora Cafe</h1>
          <p className="text-slate-400 text-center mb-8">Admin Portal</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.submit && (
              <div className="p-3 bg-red-900/30 border border-red-700 rounded-lg flex gap-3">
                <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-300 text-sm">{errors.submit}</p>
              </div>
            )}

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="font-semibold text-white">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`bg-slate-700 border-slate-600 text-white placeholder-slate-400 ${
                  errors.email ? "border-red-500" : ""
                }`}
                disabled={isLoading}
                autoComplete="email"
              />
              {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="font-semibold text-white">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`bg-slate-700 border-slate-600 text-white placeholder-slate-400 pr-10 ${
                    errors.password ? "border-red-500" : ""
                  }`}
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-lg py-6 mt-6"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 bg-amber-900/20 border border-amber-700 rounded-lg">
            <p className="text-xs text-amber-300 font-semibold mb-2">Demo Credentials:</p>
            <p className="text-xs text-amber-200">Email: admin@example.com</p>
            <p className="text-xs text-amber-200">Password: admin123</p>
          </div>
        </Card>

        {/* Back to Customer Link */}
        <p className="text-center text-slate-400 mt-6">
          Customer login?{" "}
          <Link href="/customer/login" className="text-amber-400 hover:text-amber-300 font-semibold">
            Go here
          </Link>
        </p>
      </div>
    </div>
  );
}
