interface SelectProps {
  value: string;
  label: string;
  name: string;
  options: { name: string; slug: string }[];
  onChange: React.ChangeEventHandler<HTMLSelectElement>;
}

export function Select({ value, options, label, name, onChange }: SelectProps) {
  return (
    <label className="mr-thud-xs text-thud-sm">
      <span>{label}</span>
      <select
        name={name}
        value={value}
        className="border border-control bg-page text-ink text-thud-sm p-thud-2xs mx-thud-2xs"
        onChange={onChange}
      >
        {options.map((o) => (
          <option key={`name-${o.slug}`} value={o.slug}>
            {o.name}
          </option>
        ))}
      </select>
    </label>
  );
}
