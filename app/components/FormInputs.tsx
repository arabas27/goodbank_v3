const baseInputClass =
  "w-full rounded-md border border-blue-200 px-3 py-2 text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400";

export function TextInput({
  value,
  defaultValue,
  onChange,
  placeholder,
  className,
  inputMode,
  ariaLabel,
  name,
  type = "text",
  required,
}: {
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  className?: string;
  inputMode?: string;
  ariaLabel?: string;
  name?: string;
  type?: string;
  required?: boolean;
}) {
  const cls = className ? `${baseInputClass} ${className}` : baseInputClass;

  // support controlled or uncontrolled usage
  if (value !== undefined) {
    return (
      <input
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        placeholder={placeholder}
        className={cls}
        inputMode={inputMode as any}
        aria-label={ariaLabel}
        required={required}
      />
    );
  }
  return (
    <input
      name={name}
      type={type}
      defaultValue={defaultValue}
      onChange={(e) => onChange && onChange(e.target.value)}
      placeholder={placeholder}
      className={cls}
      inputMode={inputMode as any}
      aria-label={ariaLabel}
      required={required}
    />
  );
}

export function NumberInput({
  value,
  onChange,
  placeholder,
  className,
  name,
  ariaInvalid,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  name?: string;
  ariaInvalid?: boolean | "true" | "false" | "grammar" | "spelling";
}) {
  const cls = className ? `${baseInputClass} ${className}` : baseInputClass;
  return (
    <input
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      inputMode="numeric"
      pattern="[0-9]*"
      className={cls}
      aria-invalid={ariaInvalid}
    />
  );
}

export function SelectInput({
  value,
  onChange,
  options,
  className,
  ariaLabel,
}: {
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string }>;
  className?: string;
  ariaLabel?: string;
}) {
  const cls =
    className ||
    "w-full rounded-md border border-blue-200 px-3 py-2 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none";
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cls}
      aria-label={ariaLabel}
    >
      <option value="">All classes</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function TextAreaInput({
  value,
  onChange,
  placeholder,
  className,
  rows = 4,
  name,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  rows?: number;
  name?: string;
}) {
  const cls = className
    ? `${baseInputClass} ${className}`
    : `${baseInputClass} resize-y`;
  return (
    <textarea
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={cls}
    />
  );
}
