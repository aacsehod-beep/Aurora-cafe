"use client";

import { CustomerBottomNav } from "@/components/customer/bottom-nav";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Always allow login and register pages to render
    if (pathname === "/customer/login" || pathname === "/customer/register") {
      setIsReady(true);
      return;
    }

    // For protected pages, check if user is authenticated
    const token = localStorage.getItem("authToken");
    const userType = localStorage.getItem("userType");

    if (token && userType === "customer") {
      // User is authenticated, show the page
      setIsReady(true);
    } else {
      // User is not authenticated, redirect to login
      router.push("/customer/login");
    }
  }, [pathname, router]);

  // Render login/register without any layout wrapping
  if (pathname === "/customer/login" || pathname === "/customer/register") {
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
      <main className="pb-20">{children}</main>
      <CustomerBottomNav />
    </div>
  );
}
