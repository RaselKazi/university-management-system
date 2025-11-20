export interface CustomerOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
