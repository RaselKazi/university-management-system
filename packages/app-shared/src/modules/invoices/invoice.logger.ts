export const invoiceLogger = {
  info(message: string): void {
    console.info("[Invoice]", message);
  },

  error(message: string): void {
    console.error("[Invoice]", message);
  },
};
