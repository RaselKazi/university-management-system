export const serializeReport = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
