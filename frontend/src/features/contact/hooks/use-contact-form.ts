"use client";

import { useCallback, useState, type FormEvent } from "react";
import { validateContact } from "../lib/validate-contact";
import {
  EMPTY_CONTACT_FORM,
  type ContactFormErrors,
  type ContactFormValues,
} from "../types";

/** Form state + validation. A valid submit opens the "choose how to send" options. */
export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [showOptions, setShowOptions] = useState(false);

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) setShowOptions(true);
  };

  const closeOptions = useCallback(() => setShowOptions(false), []);

  return { values, errors, showOptions, updateField, handleSubmit, closeOptions };
}
