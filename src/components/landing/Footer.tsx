import { GraduationCap } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import type { FooterColumn } from "@/data/mockData";

interface FooterProps { brand: string; tagline: string; columns: FooterColumn[] }

export default function Footer({ brand, tagline, columns }: FooterProps) {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2 font-semibold">
              <GraduationCap className="h-5 w-5 text-primary" />
              {brand}
            </a>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">{tagline}</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-3 text-sm font-semibold">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8" />
        <p className="text-sm text-muted-foreground">© 2026 {brand}. All rights reserved.</p>
      </div>
    </footer>
  );
}
