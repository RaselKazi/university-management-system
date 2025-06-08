export interface OrderItemOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
