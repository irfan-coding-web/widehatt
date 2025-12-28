"use client";

import { usePathname } from "next/navigation";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";

export default function DashboardClient({ children, sidebar }) {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];

  const formatTitle = (slug) => {
    if (!slug || slug === "dashboard") return "Overview";
    return slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const pageTitle = formatTitle(lastSegment);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        {sidebar}
        <main className="flex-1 flex flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-background/80 backdrop-blur-md px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <div className="flex items-center gap-2 font-medium text-sm">
                <span className="text-muted-foreground">Dashboard</span>
                <span className="text-muted-foreground/50">/</span>
                <span className="text-foreground">{pageTitle}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ModeToggle />
            </div>
          </header>
          <div className="flex-1 overflow-auto p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">{children}</div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}