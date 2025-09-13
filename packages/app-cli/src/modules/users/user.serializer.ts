export const serializeUser = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
