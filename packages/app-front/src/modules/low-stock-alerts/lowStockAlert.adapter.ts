export interface LowStockAlertAdapter {
  execute(): Promise<void>;
}
