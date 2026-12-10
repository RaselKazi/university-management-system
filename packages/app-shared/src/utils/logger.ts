type LogLevel = "INFO" | "WARN" | "ERROR" | "SUCCESS";

interface LogEntry {
  level: LogLevel;
  message: string;
  context?: unknown;
}

const log = (level: LogLevel, message: string, context?: unknown): void => {
  const entry: LogEntry = {
    level,
    message,
    ...(context !== undefined && { context }),
  };

  const output = JSON.stringify(entry);

  switch (level) {
    case "ERROR":
      console.error(output);
      break;

    case "WARN":
      console.warn(output);
      break;

    case "SUCCESS":
      console.info(output);
      break;

    default:
      console.log(output);
  }
};

export const logger = {
  info: (message: string, context?: unknown): void =>
    log("INFO", message, context),

  warn: (message: string, context?: unknown): void =>
    log("WARN", message, context),

  error: (message: string, context?: unknown): void =>
    log("ERROR", message, context),

  success: (message: string, context?: unknown): void =>
    log("SUCCESS", message, context),
};
