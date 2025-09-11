import type { Report } from "./report.interface.js";

export const reportRepository = {
  findAll: async (): Promise<Report[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Report | null> => {
    if (!id.trim()) {
      throw new Error("Report ID is required.");
    }

    return null;
  },

  create: async (): Promise<Report | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Report | null> => {
    if (!id.trim()) {
      throw new Error("Report ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Report ID is required.");
    }

    return false;
  },
};
