import type { TitledText } from "@/types/content";

export function AuditChecklist({ items }: { items: TitledText[] }) {
  return (
    <ul className="mt-10 grid gap-x-12 sm:mt-14 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="audit-item">
          <h3 className="area-title">{item.title}</h3>
          <p className="area-text">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
