"use client";

import { useEffect } from "react";

export default function RedirectPage() {
  useEffect(() => {
    // This page just redirects to home after a small delay
    // to ensure localStorage is synced
    const timer = setTimeout(() => {
      window.location.href = "/customer";
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin h-12 w-12 border-4 border-amber-600 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-slate-600">Redirecting...</p>
      </div>
    </div>
  );
}
