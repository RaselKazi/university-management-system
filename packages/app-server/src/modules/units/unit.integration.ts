export interface UnitIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
