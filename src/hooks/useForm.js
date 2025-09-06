import { useState } from "react";

/**
 * Generic form hook
 * - values: object state
 * - handleChange: supports inputs, radios, checkboxes
 * - setValues, reset for manual control (used for answers & login)
 */
export default function useForm(initial = {}) {
  const [values, setValues] = useState(initial);

  const handleChange = (e) => {
    const { name, type } = e.target;
    const value = type === "checkbox" ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const reset = (next = initial) => setValues(next);

  return { values, setValues, handleChange, reset };
}
