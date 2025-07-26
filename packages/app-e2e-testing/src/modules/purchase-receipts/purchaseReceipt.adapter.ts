export interface PurchaseReceiptAdapter {
  execute(): Promise<void>;
}
