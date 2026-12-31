import { Icon } from "./icon";

interface AccordionProps {
  items: { title: string; body: string; meta?: string }[];
}

export function Accordion({ items }: AccordionProps) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.title} className="border-b border-demo-line last:border-b-0">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden">
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-body font-medium">{item.title}</span>
                {item.meta && <span className="text-caption text-demo-caption">{item.meta}</span>}
              </span>
              <Icon
                name="down"
                size={18}
                className="text-demo-caption transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="bg-demo-surface px-4 py-4 text-body text-demo-description">{item.body}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
