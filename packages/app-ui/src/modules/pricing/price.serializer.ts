export const serializePrice = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
