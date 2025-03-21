export interface TaxOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
