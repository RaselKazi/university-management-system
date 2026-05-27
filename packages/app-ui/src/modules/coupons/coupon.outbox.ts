export interface CouponOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
