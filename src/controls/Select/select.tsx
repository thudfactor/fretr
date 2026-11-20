interface SelectProps {
  value: string;
  label: string;
  name: string;
  options: { name: string; slug: string }[];
  onChange: React.ChangeEventHandler<HTMLSelectElement>;
}

export function Select({ value, options, label, name, onChange }: SelectProps) {
  return (
    <label className="mr-6">
      <span className="text-white">{label}</span>
      <select
        name={name}
        value={value}
        className="border border-gray-600 mr-2 text-base p-2 mx-4"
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
