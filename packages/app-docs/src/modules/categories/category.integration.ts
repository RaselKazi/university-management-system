export interface CategoryIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
