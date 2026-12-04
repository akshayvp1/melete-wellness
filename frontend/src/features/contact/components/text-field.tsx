import { fieldClassName } from "../lib/field-class-name";
import { FormField, errorAriaProps } from "./form-field";

interface TextFieldProps
  extends Omit<React.ComponentProps<"input">, "id" | "onChange" | "value"> {
  id: string;
  label: string;
  value: string;
  error?: string;
  onValueChange: (value: string) => void;
}

/** Labelled single-line input with an accessible error message. */
export function TextField({ id, label, value, error, onValueChange, className, ...props }: TextFieldProps) {
  return (
    <FormField id={id} label={label} error={error}>
      <input
        id={id}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        {...errorAriaProps(id, error)}
        className={fieldClassName(Boolean(error), className)}
        {...props}
      />
    </FormField>
  );
}
