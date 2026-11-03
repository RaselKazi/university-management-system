export const storageService = {
  get: (key: string): string | null =>
    typeof localStorage === "undefined"
      ? null
      : localStorage.getItem(key),

  set: (key: string, value: string): void => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, value);
    }
  },

  remove: (key: string): void => {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(key);
    }
  },
};
