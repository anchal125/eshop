import { useEffect } from "react";

export const useLocalStorageSync = (key, value) => {
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // console.error(`Failed to sync "${key}" to localStorage:`, error);
    }
  }, [key, value]);
};
