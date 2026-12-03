import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import type { Testimonial } from "@/data/mockData";

type TestimonialCardProps = Omit<Testimonial, "id">;

export default function TestimonialCard({ name, role, quote }: TestimonialCardProps) {
  const initials = name.split(" ").map((part) => part[0]).join("");
  return (
    <Card>
      <CardContent className="pt-6">
        <Quote className="mb-3 h-5 w-5 text-primary" />
        <p className="text-sm text-muted-foreground">{quote}</p>
        <div className="mt-6 flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{name}</p>
            <p className="text-xs text-muted-foreground">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
