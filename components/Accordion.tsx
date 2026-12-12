import { Plus } from "lucide-react";

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
  titleClass = "text-lg",
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  titleClass?: string;
}) {
  return (
    <details className="acc border-line group border-b" open={defaultOpen}>
      <summary className={`flex items-center justify-between gap-6 py-5 ${titleClass}`}>
        <span>{title}</span>
        <Plus size={18} strokeWidth={1.5} className="acc-icon shrink-0" aria-hidden="true" />
      </summary>
      <div className="text-fg/85 prose-store pb-6 text-[0.9375rem] leading-relaxed">{children}</div>
    </details>
  );
}

export function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n{2,}/).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}
