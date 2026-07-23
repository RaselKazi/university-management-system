export class ReportException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ReportException";
  }
}
