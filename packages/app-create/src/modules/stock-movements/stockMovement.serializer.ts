export const serializeStockMovement = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
