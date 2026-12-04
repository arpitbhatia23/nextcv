"use client";

import { Separator } from "@/shared/components/ui/separator";
import { SidebarTrigger } from "@/shared/components/ui/sidebar";
import { LogOut } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export function SiteHeader() {
  const { status } = useSession();

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b border-[#EAE8E0] bg-[#FFFEF9] transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1 text-[#62645D] hover:bg-[#F5F3EC] hover:text-[#24231F]" />

        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4 bg-[#DCD9D0]"
        />

        <div className="flex-1">
          <span className="font-serif text-base text-[#24231F]">Dashboard</span>
        </div>

        <button
          className={
            status === "authenticated"
              ? "ml-auto inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-[#62645D] transition-colors hover:bg-[#F5F3EC] hover:text-[#24231F] cursor-pointer"
              : "hidden"
          }
          onClick={() => signOut()}
        >
          <span className="font-sans">Log out</span>
          <LogOut size={15} strokeWidth={1.6} className="text-[#777970]" />
        </button>
      </div>
    </header>
  );
}
