export interface AuthOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
