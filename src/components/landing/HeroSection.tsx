import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroSectionProps {
  badge: string;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
}

export default function HeroSection({ badge, title, description, primaryCta, secondaryCta }: HeroSectionProps) {
  return (
    <section className="border-b bg-muted/40">
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <Badge variant="secondary" className="mb-6">{badge}</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{description}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg">{primaryCta}</Button>
          <Button size="lg" variant="outline">{secondaryCta}</Button>
        </div>
      </div>
    </section>
  );
}
