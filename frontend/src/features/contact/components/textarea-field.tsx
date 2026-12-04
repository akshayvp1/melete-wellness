import { fieldClassName } from "../lib/field-class-name";
import { FormField, errorAriaProps } from "./form-field";

interface TextAreaFieldProps
  extends Omit<React.ComponentProps<"textarea">, "id" | "onChange" | "value"> {
  id: string;
  label: string;
  value: string;
  error?: string;
  onValueChange: (value: string) => void;
}

/** Labelled multi-line input with an accessible error message. */
export function TextAreaField({
  id,
  label,
  value,
  error,
  onValueChange,
  className,
  ...props
}: TextAreaFieldProps) {
  return (
    <FormField id={id} label={label} error={error}>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        {...errorAriaProps(id, error)}
        className={fieldClassName(Boolean(error), className ?? "resize-y")}
        {...props}
      />
    </FormField>
  );
}
