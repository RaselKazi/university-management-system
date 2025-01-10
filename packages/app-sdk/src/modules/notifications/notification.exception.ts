export class NotificationException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotificationException";
  }
}
