import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  children: ReactNode;
  error?: string;
  helperText?: string;
  optional?: boolean;
};

export function FormField({
  id,
  label,
  children,
  error,
  helperText,
  optional = false,
}: FormFieldProps) {
  const message = error ?? helperText;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <label className="text-[13px] leading-5 font-medium" htmlFor={id}>
          {label}
        </label>
        {optional ? (
          <span className="text-xs text-fg-tertiary">Opsional</span>
        ) : null}
      </div>
      {children}
      {message ? (
        <p
          className={`text-xs leading-4 ${error ? "text-danger" : "text-fg-tertiary"}`}
          id={`${id}-message`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
