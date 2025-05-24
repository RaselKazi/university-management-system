export interface RoleIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
