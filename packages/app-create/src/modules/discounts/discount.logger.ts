export const discountLogger = {
  info(message: string): void {
    console.info("[Discount]", message);
  },

  error(message: string): void {
    console.error("[Discount]", message);
  },
};
