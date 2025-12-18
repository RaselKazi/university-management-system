import { randomUUID, randomBytes, createHash } from "node:crypto";

export const cryptoUtils = {
  generateId: (): string => randomUUID(),

  generateToken: (size = 32): string => {
    return randomBytes(size).toString("hex");
  },

  hash: (value: string): string => {
    return createHash("sha256").update(value).digest("hex");
  },
};
