export class EmployeeException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmployeeException";
  }
}
