export const analyticLogger = {
  info(message: string): void {
    console.info("[Analytics]", message);
  },

  error(message: string): void {
    console.error("[Analytics]", message);
  },
};
