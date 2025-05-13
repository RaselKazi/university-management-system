export interface ExpenseOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
