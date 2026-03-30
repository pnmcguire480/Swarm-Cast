import { type SelectHTMLAttributes, forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, id, required, options, className = "", ...props }, ref) => {
    const selectId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-1">
        <label htmlFor={selectId} className="block text-sm font-medium text-stone-700">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
        <select
          ref={ref}
          id={selectId}
          required={required}
          className={`block w-full rounded-lg border px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 ${error ? "border-red-500" : "border-stone-300 focus:border-amber-500"} ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";
