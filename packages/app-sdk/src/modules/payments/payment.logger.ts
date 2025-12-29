export const paymentLogger = {
  info(message: string): void {
    console.info("[Payment]", message);
  },

  error(message: string): void {
    console.error("[Payment]", message);
  },
};
