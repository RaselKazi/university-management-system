export const serializeReturn = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
