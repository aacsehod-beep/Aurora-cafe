"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingCart, ClipboardList, User } from "lucide-react";

const navItems = [
  { href: "/customer", label: "Home", icon: Home },
  { href: "/customer/cart", label: "Cart", icon: ShoppingCart },
  { href: "/customer/orders", label: "Orders", icon: ClipboardList },
  { href: "/customer/profile", label: "Profile", icon: User },
];

export function CustomerBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/customer" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full py-3 px-2 transition-colors ${
                isActive
                  ? "text-amber-600 border-t-2 border-amber-600"
                  : "text-slate-600 hover:text-amber-600"
              }`}
            >
              <Icon className="h-6 w-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
