export const orderItemLogger = {
  info(message: string): void {
    console.info("[Order Item]", message);
  },

  error(message: string): void {
    console.error("[Order Item]", message);
  },
};
