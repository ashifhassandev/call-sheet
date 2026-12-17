import { useState, useEffect } from "react";

export const useLocalStorage = <T>(storageKey: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const savedText = localStorage.getItem(storageKey);
      return savedText ? (JSON.parse(savedText) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Could not save "${storageKey}" to localStorage`, error);
    }
  }, [storageKey, storedValue]);

  return [storedValue, setStoredValue] as const;
};