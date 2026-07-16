export interface PaymentIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
