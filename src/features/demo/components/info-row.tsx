interface InfoRowProps {
  label: string;
  value: string;
  strong?: boolean;
}

export function InfoRow({ label, value, strong = false }: InfoRowProps) {
  return (
    <div className="flex justify-between gap-4 text-body">
      <dt className="shrink-0 text-demo-caption">{label}</dt>
      <dd className={`text-right ${strong ? "text-title" : "font-medium"}`}>{value}</dd>
    </div>
  );
}
