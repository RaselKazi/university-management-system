export const serializeStockTransfer = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
