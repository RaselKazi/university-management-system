export const notificationLogger = {
  info(message: string): void {
    console.info("[Notification]", message);
  },

  error(message: string): void {
    console.error("[Notification]", message);
  },
};
