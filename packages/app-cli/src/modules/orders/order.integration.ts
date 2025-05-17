export interface OrderIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
