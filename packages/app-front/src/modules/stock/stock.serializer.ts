export const serializeStock = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
