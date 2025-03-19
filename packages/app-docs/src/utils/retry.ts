export interface RetryOptions {
  attempts?: number;
  delay?: number;
}

export const retry = async <T>(
  operation: () => Promise<T>,
  { attempts = 3, delay = 1000 }: RetryOptions = {},
): Promise<T> => {
  let lastError: unknown;

  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (attempt < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
};
