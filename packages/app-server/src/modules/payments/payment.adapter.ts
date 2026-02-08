export interface PaymentAdapter {
  execute(): Promise<void>;
}
