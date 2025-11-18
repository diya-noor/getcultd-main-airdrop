import { useState, useEffect, useCallback } from "react";

export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const useDebouncedSearch = (
  initialValue: string = "",
  delay: number = 300,
) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);
  const debouncedSearchTerm = useDebounce(searchTerm, delay);

  // Derived flag: searching while input differs from debounced value
  const isSearching = searchTerm !== debouncedSearchTerm;

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
    },
    [],
  );

  return {
    searchTerm,
    debouncedSearchTerm,
    handleSearchChange,
    setSearchTerm,
    isSearching,
  };
};
