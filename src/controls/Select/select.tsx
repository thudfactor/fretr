import { useId } from "react";

interface SelectProps {
  value: string;
  label: string;
  name: string;
  options: { name: string; slug: string }[];
  onChange: React.ChangeEventHandler<HTMLSelectElement>;
}

export function Select({ value, options, label, name, onChange }: SelectProps) {
  const id = useId();

  return (
    <div className="thud-field">
      <label className="thud-label" htmlFor={id}>
        {label}
      </label>
      <select
        className="thud-select"
        id={id}
        name={name}
        value={value}
        onChange={onChange}
      >
        {options.map((o) => (
          <option key={`name-${o.slug}`} value={o.slug}>
            {o.name}
          </option>
        ))}
      </select>
    </div>
  );
}
