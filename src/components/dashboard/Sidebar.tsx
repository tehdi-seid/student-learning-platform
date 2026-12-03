import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SidebarItem } from "@/data/mockData";

interface SidebarProps { brand: string; items: SidebarItem[] }

export default function Sidebar({ brand, items }: SidebarProps) {
  return (
    <aside className="border-b bg-background lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex h-16 items-center gap-2 px-4 font-semibold sm:px-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <GraduationCap className="h-5 w-5" />
        </span>
        {brand}
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0">
        {items.map(({ id, label, href, icon: Icon, active }) => (
          <a
            key={id}
            href={href}
            className={cn(
              "flex shrink-0 items-center gap-3 rounded-md px-3 py-2 text-sm font-medium",
              active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
