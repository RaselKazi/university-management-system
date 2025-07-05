export const dateUtils = {
  now: (): Date => new Date(),

  isValid: (value: Date): boolean => {
    return !Number.isNaN(value.getTime());
  },

  toISOString: (value: Date): string => {
    return value.toISOString();
  },
};
