export const serializeSupplierPayment = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
