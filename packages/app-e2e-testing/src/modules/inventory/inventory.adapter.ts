export interface InventoryAdapter {
  execute(): Promise<void>;
}
