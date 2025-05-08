export interface StockIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
