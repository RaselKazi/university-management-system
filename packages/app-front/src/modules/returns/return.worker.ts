export const returnWorker = {
  async process(payload: unknown): Promise<void> {
    // Process background job.
    void payload;
  },
};
