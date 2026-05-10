"use client";

import { ReactNode, useState } from "react";

import { Sheet, SheetContent } from "@/components/ui/sheet";

import { SidebarNav } from "./sidebar-nav";
import { Topbar } from "./topbar";

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({
  children,
}: DashboardShellProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-zinc-100">
      <aside className="hidden w-[260px] flex-col border-r border-zinc-200 bg-white lg:flex">
        <div className="border-b border-zinc-200 p-6">
          <h2 className="text-2xl font-bold text-zinc-900">
            Finance Engine
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Personal finance OS
          </p>
        </div>

        <SidebarNav />
      </aside>

      <Sheet
        open={open}
        onOpenChange={setOpen}
      >
        <SheetContent
          side="left"
          className="w-[260px] border-zinc-200 bg-white p-0"
        >
          <div className="border-b border-zinc-200 p-6">
            <h2 className="text-2xl font-bold text-zinc-900">
              Finance Engine
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Personal finance OS
            </p>
          </div>

          <SidebarNav
            onNavigate={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="flex-1">
        <Topbar onMenuClick={() => setOpen(true)}/>

        {children}
      </div>
    </div>
  );
}