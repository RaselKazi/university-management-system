export const serializeLedger = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
