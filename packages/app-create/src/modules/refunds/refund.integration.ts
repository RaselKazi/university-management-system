export interface RefundIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
