import { useCallback, useState } from "react";

export const useLocalStorage = <T>(
  key: string,
  initialValue: T,
) => {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;

    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const updateValue = useCallback((nextValue: T) => {
    setValue(nextValue);

    try {
      window.localStorage.setItem(key, JSON.stringify(nextValue));
    } catch {
      // Storage may be unavailable.
    }
  }, [key]);

  return [value, updateValue] as const;
};
