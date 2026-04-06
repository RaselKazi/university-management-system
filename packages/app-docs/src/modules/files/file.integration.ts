export interface FileIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
