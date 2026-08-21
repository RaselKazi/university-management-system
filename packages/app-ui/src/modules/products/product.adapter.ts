export interface ProductAdapter {
  execute(): Promise<void>;
}
