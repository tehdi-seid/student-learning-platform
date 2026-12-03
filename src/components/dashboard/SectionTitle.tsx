interface SectionTitleProps { id: string; title: string; description: string }

export default function SectionTitle({ id, title, description }: SectionTitleProps) {
  return (
    <div id={id} className="scroll-mt-6 mb-4">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
