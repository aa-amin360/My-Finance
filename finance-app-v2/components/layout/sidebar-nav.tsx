"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  ArrowLeftRight,
  HandCoins,
  Wallet,
  BarChart3,
  Settings,
} from "lucide-react";

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Transactions",
    href: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    title: "Borrowed",
    href: "/borrowed",
    icon: HandCoins,
  },
  {
    title: "Lent",
    href: "/lent",
    icon: Wallet,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BarChart3,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

interface SidebarNavProps {
  onNavigate?: () => void;
}

export function SidebarNav({
  onNavigate,
}: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav className="flex-1 space-y-2 p-4">
      {navItems.map((item) => {
        const Icon = item.icon;

        const isActive = pathname === item.href;

        return (
          <Link onClick={onNavigate}
            key={item.href}
            href={item.href}
            className={
              isActive
                ? "flex items-center gap-3 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-medium text-white"
                : "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100"
            }
          >
            <Icon size={18} />

            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}