export const ledgerPublisher = {
  async publish(event: string, payload: unknown): Promise<void> {
    // Publish domain event.
    void event;
    void payload;
  },
};
