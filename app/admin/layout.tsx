"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AdminNavbar } from "@/components/admin/navbar";
import { AdminSidebar } from "@/components/admin/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Always allow login page to render
    if (pathname === "/admin/login") {
      setIsReady(true);
      return;
    }

    // For protected pages, check if user is authenticated
    const token = localStorage.getItem("authToken");
    const userType = localStorage.getItem("userType");

    if (token && userType === "admin") {
      // User is authenticated, show the page
      setIsReady(true);
    } else {
      // User is not authenticated, redirect to login
      router.push("/admin/login");
    }
  }, [pathname, router]);

  // Render login page without any layout wrapping
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  // For protected pages, show loading while checking auth
  if (!isReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-amber-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600">Verifying access...</p>
        </div>
      </div>
    );
  }

  // Render authenticated page with layout
  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex pt-16">
        <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 overflow-y-auto">
          <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
