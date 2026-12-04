"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/components/ui/sidebar";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({ items }) {
  const pathname = usePathname();

  return (
    <SidebarGroup className="p-0">
      <SidebarGroupContent>
        <SidebarMenu className="gap-1">
          {items.map(item => {
            const isActive =
              pathname === item.url ||
              (item.url !== "/dashboard" && pathname.startsWith(`${item.url}/`));

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={item.title}
                  className={`
                    relative h-11 w-full rounded-md
                    justify-start gap-3 px-3
                    transition-colors duration-150

                    group-data-[collapsible=icon]:size-10!
                    group-data-[collapsible=icon]:justify-center!
                    group-data-[collapsible=icon]:p-0!

                    ${
                      isActive
                        ? "bg-[#F5F3EC] text-[#24231F] font-medium"
                        : "text-[#777970] hover:bg-[#F5F3EC] hover:text-[#24231F]"
                    }
                  `}
                >
                  <Link href={item.url}>
                    {item.icon && (
                      <item.icon
                        size={18}
                        strokeWidth={1.6}
                        className={`
                          shrink-0 transition-colors
                          ${isActive ? "text-[#24231F]" : "text-[#85867F]"}
                        `}
                      />
                    )}

                    <span className="min-w-0 flex-1 truncate font-sans text-[13px] group-data-[collapsible=icon]:hidden">
                      {item.title}
                    </span>

                    {item.badge && (
                      <span
                        className="
                          ml-auto rounded-sm
                          bg-[#EAE8E0] px-2 py-1
                          font-mono text-[9px] font-medium
                          uppercase tracking-wide text-[#62645D]
                          group-data-[collapsible=icon]:hidden
                        "
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
