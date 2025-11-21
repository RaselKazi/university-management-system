export const supplierLogger = {
  info(message: string): void {
    console.info("[Supplier]", message);
  },

  error(message: string): void {
    console.error("[Supplier]", message);
  },
};
