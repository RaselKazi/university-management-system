export interface StockAdjustmentAdapter {
  execute(): Promise<void>;
}
