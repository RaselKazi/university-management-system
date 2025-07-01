export interface ReportAdapter {
  execute(): Promise<void>;
}
