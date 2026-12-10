import type { FileTemplate } from "../types/generate-file.js";

export const STATIC_TEMPLATES: FileTemplate[] = [
  // ==========================================
  // CONFIGURATION
  // ==========================================

  {
    id: "app-config",
    scope: "package",
    directory: "src/config",
    filename: "app.config.ts",
    content: () => `
export const APP_CONFIG = {
  name: "Dev Forge",
  version: "1.0.0",
  environment: process.env.NODE_ENV ?? "development",
  generatedAt: "${new Date().toISOString()}",
} as const;
`,
  },

  {
    id: "database-config",
    scope: "package",
    directory: "src/config",
    filename: "database.config.ts",
    content: () => `
export const DATABASE_CONFIG = {
  url: process.env.DATABASE_URL ?? "",
  connectionLimit: 10,
  timeout: 5000,
} as const;
`,
  },

  {
    id: "auth-config",
    scope: "package",
    directory: "src/config",
    filename: "auth.config.ts",
    content: () => `
export const AUTH_CONFIG = {
  accessTokenExpiresIn: "15m",
  refreshTokenExpiresIn: "7d",
  issuer: "dev-forge",
} as const;
`,
  },

  {
    id: "cors-config",
    scope: "package",
    directory: "src/config",
    filename: "cors.config.ts",
    content: () => `
export const CORS_CONFIG = {
  origin: process.env.CORS_ORIGIN?.split(",") ?? [],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
} as const;
`,
  },

  {
    id: "security-config",
    scope: "package",
    directory: "src/config",
    filename: "security.config.ts",
    content: () => `
export const SECURITY_CONFIG = {
  helmet: true,
  trustProxy: false,
  rateLimit: {
    windowMs: 60_000,
    maxRequests: 100,
  },
} as const;
`,
  },

  {
    id: "cache-config",
    scope: "package",
    directory: "src/config",
    filename: "cache.config.ts",
    content: () => `
export const CACHE_CONFIG = {
  enabled: true,
  ttl: 300,
  maxItems: 1000,
} as const;
`,
  },

  {
    id: "logger-config",
    scope: "package",
    directory: "src/config",
    filename: "logger.config.ts",
    content: () => `
export const LOGGER_CONFIG = {
  level: process.env.LOG_LEVEL ?? "info",
  format: "json",
  timestamp: true,
} as const;
`,
  },

  {
    id: "pagination-config",
    scope: "package",
    directory: "src/config",
    filename: "pagination.config.ts",
    content: () => `
export const PAGINATION_CONFIG = {
  defaultPage: 1,
  defaultLimit: 10,
  maxLimit: 100,
} as const;
`,
  },

  {
    id: "upload-config",
    scope: "package",
    directory: "src/config",
    filename: "upload.config.ts",
    content: () => `
export const UPLOAD_CONFIG = {
  maxFileSize: 5 * 1024 * 1024,
  allowedMimeTypes: [
    "image/jpeg",
    "image/png",
    "image/webp",
  ],
} as const;
`,
  },

  // ==========================================
  // UTILITIES
  // ==========================================

  {
    id: "async-handler",
    scope: "package",
    directory: "src/utils",
    filename: "asyncHandler.ts",
    content: () => `
import type {
  Request,
  Response,
  NextFunction,
  RequestHandler,
} from "express";

type AsyncController = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<unknown>;

export const asyncHandler = (
  controller: AsyncController,
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(controller(req, res, next)).catch(next);
  };
};
`,
  },

  {
    id: "pagination-util",
    scope: "package",
    directory: "src/utils",
    filename: "pagination.ts",
    content: () => `
export interface PaginationOptions {
  page?: number;
  limit?: number;
}

export const getPagination = ({
  page = 1,
  limit = 10,
}: PaginationOptions = {}) => {
  const currentPage = Math.max(1, page);
  const pageSize = Math.min(100, Math.max(1, limit));

  return {
    page: currentPage,
    limit: pageSize,
    skip: (currentPage - 1) * pageSize,
  };
};
`,
  },

  {
    id: "slug-util",
    scope: "package",
    directory: "src/utils",
    filename: "slugify.ts",
    content: () => `
export const slugify = (value: string): string => {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .trim()
    .replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};
`,
  },

  {
    id: "date-util",
    scope: "package",
    directory: "src/utils",
    filename: "date.ts",
    content: () => `
export const dateUtils = {
  now: (): Date => new Date(),

  isValid: (value: Date): boolean =>
    !Number.isNaN(value.getTime()),

  toISOString: (value: Date): string =>
    value.toISOString(),

  isExpired: (value: Date): boolean =>
    value.getTime() < Date.now(),
};
`,
  },

  {
    id: "string-util",
    scope: "package",
    directory: "src/utils",
    filename: "string.ts",
    content: () => `
export const stringUtils = {
  capitalize: (value: string): string =>
    value.charAt(0).toUpperCase() + value.slice(1),

  truncate: (value: string, length: number): string =>
    value.length > length
      ? value.slice(0, length) + "..."
      : value,

  isEmpty: (value: string): boolean =>
    value.trim().length === 0,
};
`,
  },

  {
    id: "retry-util",
    scope: "package",
    directory: "src/utils",
    filename: "retry.ts",
    content: () => `
export interface RetryOptions {
  attempts?: number;
  delay?: number;
}

export const retry = async <T>(
  operation: () => Promise<T>,
  { attempts = 3, delay = 1000 }: RetryOptions = {},
): Promise<T> => {
  let lastError: unknown;

  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (attempt < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
};
`,
  },

  {
    id: "safe-json-util",
    scope: "package",
    directory: "src/utils",
    filename: "safeJsonParse.ts",
    content: () => `
export const safeJsonParse = <T>(
  value: string,
  fallback: T,
): T => {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};
`,
  },

  {
    id: "environment-util",
    scope: "package",
    directory: "src/utils",
    filename: "environment.ts",
    content: () => `
export const isDevelopment =
  process.env.NODE_ENV === "development";

export const isProduction =
  process.env.NODE_ENV === "production";

export const isTest =
  process.env.NODE_ENV === "test";
`,
  },

  // ==========================================
  // TYPES
  // ==========================================

  {
    id: "api-types",
    scope: "package",
    directory: "src/types",
    filename: "api.types.ts",
    content: () => `
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
  code?: string;
}
`,
  },

  {
    id: "pagination-types",
    scope: "package",
    directory: "src/types",
    filename: "pagination.types.ts",
    content: () => `
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationMeta;
}
`,
  },

  {
    id: "common-types",
    scope: "package",
    directory: "src/types",
    filename: "common.types.ts",
    content: () => `
export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type ID = string;

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object
    ? DeepPartial<T[K]>
    : T[K];
};

export type ValueOf<T> = T[keyof T];
`,
  },

  {
    id: "auth-types",
    scope: "package",
    directory: "src/types",
    filename: "auth.types.ts",
    content: () => `
export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}
`,
  },

  {
    id: "environment-types",
    scope: "package",
    directory: "src/types",
    filename: "environment.types.ts",
    content: () => `
export interface EnvironmentVariables {
  NODE_ENV: "development" | "production" | "test";
  PORT: number;
  DATABASE_URL: string;
}
`,
  },

  {
    id: "sort-types",
    scope: "package",
    directory: "src/types",
    filename: "sort.types.ts",
    content: () => `
export type SortDirection = "asc" | "desc";

export interface SortOptions {
  field: string;
  direction: SortDirection;
}
`,
  },

  // ==========================================
  // HOOKS
  // ==========================================

  {
    id: "use-debounce-hook",
    scope: "package",
    directory: "src/hooks",
    filename: "useDebounce.ts",
    content: () => `
import { useEffect, useState } from "react";

export const useDebounce = <T>(
  value: T,
  delay = 500,
): T => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedValue;
};
`,
  },

  {
    id: "use-toggle-hook",
    scope: "package",
    directory: "src/hooks",
    filename: "useToggle.ts",
    content: () => `
import { useCallback, useState } from "react";

export const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue((previous) => !previous);
  }, []);

  return {
    value,
    setValue,
    toggle,
  };
};
`,
  },

  {
    id: "use-local-storage-hook",
    scope: "package",
    directory: "src/hooks",
    filename: "useLocalStorage.ts",
    content: () => `
import { useCallback, useState } from "react";

export const useLocalStorage = <T>(
  key: string,
  initialValue: T,
) => {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;

    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const updateValue = useCallback((nextValue: T) => {
    setValue(nextValue);

    try {
      window.localStorage.setItem(key, JSON.stringify(nextValue));
    } catch {
      // Storage may be unavailable.
    }
  }, [key]);

  return [value, updateValue] as const;
};
`,
  },

  {
    id: "use-mounted-hook",
    scope: "package",
    directory: "src/hooks",
    filename: "useMounted.ts",
    content: () => `
import { useEffect, useState } from "react";

export const useMounted = (): boolean => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
};
`,
  },

  {
    id: "use-previous-hook",
    scope: "package",
    directory: "src/hooks",
    filename: "usePrevious.ts",
    content: () => `
import { useEffect, useRef } from "react";

export const usePrevious = <T>(value: T): T | undefined => {
  const previous = useRef<T | undefined>(undefined);

  useEffect(() => {
    previous.current = value;
  }, [value]);

  return previous.current;
};
`,
  },

  // ==========================================
  // COMPONENTS
  // ==========================================

  {
    id: "button-component",
    scope: "package",
    directory: "src/components",
    filename: "Button.tsx",
    content: () => `
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  loading?: boolean;
}

export const Button = ({
  children,
  loading = false,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};
`,
  },

  {
    id: "loading-component",
    scope: "package",
    directory: "src/components",
    filename: "Loading.tsx",
    content: () => `
export interface LoadingProps {
  label?: string;
}

export const Loading = ({
  label = "Loading...",
}: LoadingProps) => {
  return (
    <div role="status" aria-live="polite">
      <span>{label}</span>
    </div>
  );
};
`,
  },

  {
    id: "empty-state-component",
    scope: "package",
    directory: "src/components",
    filename: "EmptyState.tsx",
    content: () => `
interface EmptyStateProps {
  title?: string;
  description?: string;
}

export const EmptyState = ({
  title = "No data found",
  description = "There is nothing to display yet.",
}: EmptyStateProps) => {
  return (
    <section role="status">
      <h3>{title}</h3>
      <p>{description}</p>
    </section>
  );
};
`,
  },

  {
    id: "error-state-component",
    scope: "package",
    directory: "src/components",
    filename: "ErrorState.tsx",
    content: () => `
interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = ({
  message = "Something went wrong.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <div role="alert">
      <p>{message}</p>
      {onRetry && <button onClick={onRetry}>Try again</button>}
    </div>
  );
};
`,
  },

  {
    id: "badge-component",
    scope: "package",
    directory: "src/components",
    filename: "Badge.tsx",
    content: () => `
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
}

export const Badge = ({
  children,
  variant = "default",
}: BadgeProps) => {
  return (
    <span data-variant={variant}>
      {children}
    </span>
  );
};
`,
  },

  // ==========================================
  // SERVICES
  // ==========================================

  {
    id: "http-service",
    scope: "package",
    directory: "src/services",
    filename: "http.service.ts",
    content: () => `
export interface RequestOptions {
  headers?: Record<string, string>;
}

export const httpService = {
  get: async <T>(url: string): Promise<T> => {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(\`HTTP error: \${response.status}\`);
    }

    return response.json() as Promise<T>;
  },

  post: async <T, B>(url: string, body: B): Promise<T> => {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(\`HTTP error: \${response.status}\`);
    }

    return response.json() as Promise<T>;
  },
};
`,
  },

  {
    id: "logger-service",
    scope: "package",
    directory: "src/services",
    filename: "logger.service.ts",
    content: () => `
type LogLevel = "info" | "warn" | "error";

const log = (level: LogLevel, message: string, metadata?: unknown) => {
  console[level](message, metadata ?? "");
};

export const loggerService = {
  info: (message: string, metadata?: unknown) =>
    log("info", message, metadata),

  warn: (message: string, metadata?: unknown) =>
    log("warn", message, metadata),

  error: (message: string, metadata?: unknown) =>
    log("error", message, metadata),
};
`,
  },

  {
    id: "storage-service",
    scope: "package",
    directory: "src/services",
    filename: "storage.service.ts",
    content: () => `
export const storageService = {
  get: (key: string): string | null =>
    typeof localStorage === "undefined"
      ? null
      : localStorage.getItem(key),

  set: (key: string, value: string): void => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, value);
    }
  },

  remove: (key: string): void => {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(key);
    }
  },
};
`,
  },

  {
    id: "event-service",
    scope: "package",
    directory: "src/services",
    filename: "event.service.ts",
    content: () => `
type EventCallback<T = unknown> = (payload: T) => void;

const listeners = new Map<string, Set<EventCallback>>();

export const eventService = {
  on: <T>(event: string, callback: EventCallback<T>): (() => void) => {
    const callbacks = listeners.get(event) ?? new Set();

    callbacks.add(callback as EventCallback);
    listeners.set(event, callbacks);

    return () => {
      callbacks.delete(callback as EventCallback);
    };
  },

  emit: <T>(event: string, payload: T): void => {
    listeners.get(event)?.forEach((callback) => callback(payload));
  },
};
`,
  },

  {
    id: "cache-service",
    scope: "package",
    directory: "src/services",
    filename: "cache.service.ts",
    content: () => `
interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();

export const cacheService = {
  get: <T>(key: string): T | null => {
    const entry = cache.get(key);

    if (!entry || entry.expiresAt < Date.now()) {
      cache.delete(key);
      return null;
    }

    return entry.value as T;
  },

  set: <T>(key: string, value: T, ttl = 300_000): void => {
    cache.set(key, {
      value,
      expiresAt: Date.now() + ttl,
    });
  },

  delete: (key: string): void => {
    cache.delete(key);
  },

  clear: (): void => {
    cache.clear();
  },
};
`,
  },

  // ==========================================
  // TESTS
  // ==========================================

  {
    id: "utils-test",
    scope: "package",
    directory: "src/__tests__",
    filename: "utils.test.ts",
    content: () => `
import { describe, expect, it } from "vitest";

describe("Utility functions", () => {
  it("should trim and normalize strings", () => {
    const value = "  Hello World  ".trim();

    expect(value).toBe("Hello World");
  });

  it("should handle empty values", () => {
    expect("".length).toBe(0);
  });
});
`,
  },

  {
    id: "config-test",
    scope: "package",
    directory: "src/__tests__",
    filename: "config.test.ts",
    content: () => `
import { describe, expect, it } from "vitest";

describe("Application configuration", () => {
  it("should use valid application defaults", () => {
    const config = {
      name: "Dev Forge",
      version: "1.0.0",
    };

    expect(config.name).toBeTruthy();
    expect(config.version).toBeTruthy();
  });
});
`,
  },

  {
    id: "service-test",
    scope: "package",
    directory: "src/__tests__",
    filename: "service.test.ts",
    content: () => `
import { describe, expect, it } from "vitest";

describe("Service layer", () => {
  it("should initialize successfully", () => {
    expect(true).toBe(true);
  });
});
`,
  },

  // ==========================================
  // API
  // ==========================================

  {
    id: "api-constants",
    scope: "package",
    directory: "src/api",
    filename: "api.constants.ts",
    content: () => `
export const API_CONSTANTS = {
  VERSION: "v1",
  PREFIX: "/api/v1",
  TIMEOUT: 10_000,
} as const;
`,
  },

  {
    id: "api-endpoints",
    scope: "package",
    directory: "src/api",
    filename: "endpoints.ts",
    content: () => `
export const API_ENDPOINTS = {
  AUTH: "/auth",
  USERS: "/users",
  HEALTH: "/health",
} as const;
`,
  },

  {
    id: "api-response",
    scope: "package",
    directory: "src/api",
    filename: "api-response.ts",
    content: () => `
export const successResponse = <T>(data: T, message = "Success") => ({
  success: true,
  message,
  data,
});

export const errorResponse = (message: string, code?: string) => ({
  success: false,
  message,
  code,
});
`,
  },

  // ==========================================
  // MIDDLEWARE
  // ==========================================

  {
    id: "request-id-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "request-id.middleware.ts",
    content: () => `
import { randomUUID } from "node:crypto";
import type { RequestHandler } from "express";

export const requestIdMiddleware: RequestHandler = (
  req,
  res,
  next,
) => {
  const requestId = randomUUID();

  res.setHeader("X-Request-Id", requestId);

  Object.assign(req, { requestId });

  next();
};
`,
  },

  {
    id: "not-found-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "not-found.middleware.ts",
    content: () => `
import type { RequestHandler } from "express";

export const notFoundMiddleware: RequestHandler = (
  req,
  res,
) => {
  res.status(404).json({
    success: false,
    message: \`Route \${req.originalUrl} not found.\`,
  });
};
`,
  },

  // ==========================================
  // CONSTANTS
  // ==========================================

  {
    id: "app-constants",
    scope: "package",
    directory: "src/constants",
    filename: "app.constants.ts",
    content: () => `
export const APP_CONSTANTS = {
  NAME: "Dev Forge",
  DEFAULT_LOCALE: "en",
  DEFAULT_TIMEZONE: "UTC",
} as const;
`,
  },

  {
    id: "http-constants",
    scope: "package",
    directory: "src/constants",
    filename: "http.constants.ts",
    content: () => `
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
} as const;
`,
  },

  {
    id: "regex-constants",
    scope: "package",
    directory: "src/constants",
    filename: "regex.constants.ts",
    content: () => `
export const REGEX = {
  EMAIL: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/,
  PHONE: /^\\+?[0-9]{7,15}$/,
  UUID:
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
} as const;
`,
  },

  // ==========================================
  // LIBRARY
  // ==========================================

  {
    id: "result-lib",
    scope: "package",
    directory: "src/lib",
    filename: "result.ts",
    content: () => `
export type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

export const success = <T>(data: T): Result<T> => ({
  success: true,
  data,
});

export const failure = <E>(error: E): Result<never, E> => ({
  success: false,
  error,
});
`,
  },

  {
    id: "assert-lib",
    scope: "package",
    directory: "src/lib",
    filename: "assert.ts",
    content: () => `
export const assert = (
  condition: unknown,
  message = "Assertion failed",
): asserts condition => {
  if (!condition) {
    throw new Error(message);
  }
};
`,
  },

  {
    id: "memoize-lib",
    scope: "package",
    directory: "src/lib",
    filename: "memoize.ts",
    content: () => `
export const memoize = <T extends (...args: never[]) => unknown>(
  fn: T,
): T => {
  const cache = new Map<string, ReturnType<T>>();

  return ((...args: never[]) => {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);
    cache.set(key, result);

    return result;
  }) as T;
};
`,
  },

  {
    id: "module-readme",
    scope: "package",
    directory: "src",
    filename: "ARCHITECTURE.md",
    content: () => `
# Architecture

## Overview

This package follows a modular architecture.

## Structure

- config: Application configuration.
- constants: Shared constants.
- hooks: Reusable hooks.
- lib: Core abstractions.
- middleware: Request middleware.
- services: Application services.
- types: Shared TypeScript definitions.
- utils: Reusable utilities.

## Principles

- Separation of concerns.
- Strict TypeScript.
- Reusable abstractions.
- Explicit dependencies.
`,
  },

  // ==========================================
  // CONFIGURATION
  // ==========================================

  {
    id: "app-config",
    scope: "package",
    directory: "src/config",
    filename: "app.config.ts",
    content: () => `
export const APP_CONFIG = {
  name: "Dev Forge",
  version: "1.0.0",
  environment: process.env.NODE_ENV ?? "development",
  generatedAt: "${new Date().toISOString()}",
} as const;
`,
  },

  {
    id: "database-config",
    scope: "package",
    directory: "src/config",
    filename: "database.config.ts",
    content: () => `
export const DATABASE_CONFIG = {
  url: process.env.DATABASE_URL ?? "",
  connectionLimit: 10,
  timeout: 5000,
} as const;
`,
  },

  {
    id: "auth-config",
    scope: "package",
    directory: "src/config",
    filename: "auth.config.ts",
    content: () => `
export const AUTH_CONFIG = {
  accessTokenSecret: process.env.JWT_SECRET ?? "",
  refreshTokenSecret: process.env.JWT_REFRESH_SECRET ?? "",
  accessTokenExpiresIn: "15m",
  refreshTokenExpiresIn: "7d",
} as const;
`,
  },

  {
    id: "cors-config",
    scope: "package",
    directory: "src/config",
    filename: "cors.config.ts",
    content: () => `
export const CORS_CONFIG = {
  origin: process.env.CORS_ORIGIN?.split(",") ?? [],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
} as const;
`,
  },

  {
    id: "security-config",
    scope: "package",
    directory: "src/config",
    filename: "security.config.ts",
    content: () => `
export const SECURITY_CONFIG = {
  helmet: true,
  trustProxy: false,
  rateLimit: {
    windowMs: 60_000,
    maxRequests: 100,
  },
} as const;
`,
  },

  {
    id: "cache-config",
    scope: "package",
    directory: "src/config",
    filename: "cache.config.ts",
    content: () => `
export const CACHE_CONFIG = {
  enabled: true,
  ttl: 300,
  maxItems: 1000,
} as const;
`,
  },

  {
    id: "logger-config",
    scope: "package",
    directory: "src/config",
    filename: "logger.config.ts",
    content: () => `
export const LOGGER_CONFIG = {
  level: process.env.LOG_LEVEL ?? "info",
  format: "json",
  timestamp: true,
} as const;
`,
  },

  {
    id: "environment-config",
    scope: "package",
    directory: "src/config",
    filename: "environment.config.ts",
    content: () => `
export const ENVIRONMENT = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 5000),
  DATABASE_URL: process.env.DATABASE_URL ?? "",
} as const;
`,
  },

  // ==========================================
  // ENVIRONMENT
  // ==========================================

  {
    id: "env-example",
    scope: "package",
    directory: "",
    filename: ".env.example",
    content: () => `
NODE_ENV=development
PORT=5000

DATABASE_URL=

JWT_SECRET=
JWT_REFRESH_SECRET=

CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=info
`,
  },

  {
    id: "env-development",
    scope: "package",
    directory: "environments",
    filename: ".env.development.example",
    content: () => `
NODE_ENV=development
PORT=5000
LOG_LEVEL=debug
`,
  },

  {
    id: "env-production",
    scope: "package",
    directory: "environments",
    filename: ".env.production.example",
    content: () => `
NODE_ENV=production
PORT=5000
LOG_LEVEL=info
`,
  },

  // ==========================================
  // MIDDLEWARE
  // ==========================================

  {
    id: "auth-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "auth.middleware.ts",
    content: () => `
import type { Request, Response, NextFunction } from "express";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
`,
  },

  {
    id: "error-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "error.middleware.ts",
    content: () => `
import type { Request, Response, NextFunction } from "express";

export const errorMiddleware = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  console.error(error);

  if (res.headersSent) {
    next(error);
    return;
  }

  res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
};
`,
  },

  {
    id: "not-found-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "not-found.middleware.ts",
    content: () => `
import type { Request, Response } from "express";

export const notFoundMiddleware = (
  req: Request,
  res: Response,
): void => {
  res.status(404).json({
    success: false,
    message: "Resource not found.",
    path: req.originalUrl,
  });
};
`,
  },

  {
    id: "request-id-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "request-id.middleware.ts",
    content: () => `
import { randomUUID } from "node:crypto";
import type { Request, Response, NextFunction } from "express";

export const requestIdMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const requestId = randomUUID();

  res.setHeader("X-Request-ID", requestId);

  next();
};
`,
  },

  {
    id: "request-logger-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "request-logger.middleware.ts",
    content: () => `
import type { Request, Response, NextFunction } from "express";

export const requestLoggerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const startedAt = Date.now();

  res.on("finish", () => {
    console.info({
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      duration: Date.now() - startedAt,
    });
  });

  next();
};
`,
  },

  {
    id: "rate-limit-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "rate-limit.middleware.ts",
    content: () => `
import rateLimit from "express-rate-limit";

export const rateLimitMiddleware = rateLimit({
  windowMs: 60_000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});
`,
  },

  {
    id: "validation-middleware",
    scope: "package",
    directory: "src/middleware",
    filename: "validation.middleware.ts",
    content: () => `
import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";

export const validationMiddleware = (schema: ZodType) => (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: result.error.issues,
    });
    return;
  }

  req.body = result.data;
  next();
};
`,
  },

  // ==========================================
  // UTILITIES
  // ==========================================

  {
    id: "logger",
    scope: "package",
    directory: "src/utils",
    filename: "logger.ts",
    content: () => `
export const logger = {
  info: (message: string): void => {
    console.info("[INFO]", message);
  },

  error: (message: string): void => {
    console.error("[ERROR]", message);
  },

  warn: (message: string): void => {
    console.warn("[WARN]", message);
  },

  debug: (message: string): void => {
    if (process.env.NODE_ENV !== "production") {
      console.debug("[DEBUG]", message);
    }
  },
};
`,
  },

  {
    id: "async-handler",
    scope: "package",
    directory: "src/utils",
    filename: "async-handler.ts",
    content: () => `
import type { Request, Response, NextFunction, RequestHandler } from "express";

export const asyncHandler = (
  handler: (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => Promise<void>,
): RequestHandler => {
  return (req, res, next) => {
    void handler(req, res, next).catch(next);
  };
};
`,
  },

  {
    id: "api-response",
    scope: "package",
    directory: "src/utils",
    filename: "api-response.ts",
    content: () => `
import type { Response } from "express";

export const sendSuccess = <TData>(
  res: Response,
  data: TData,
  message = "Operation completed successfully.",
  statusCode = 200,
): void => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};
`,
  },

  {
    id: "pagination-utils",
    scope: "package",
    directory: "src/utils",
    filename: "pagination.ts",
    content: () => `
export const calculatePagination = (
  page: number,
  limit: number,
) => {
  const safePage = Math.max(1, page);
  const safeLimit = Math.max(1, Math.min(100, limit));

  return {
    page: safePage,
    limit: safeLimit,
    skip: (safePage - 1) * safeLimit,
  };
};
`,
  },

  {
    id: "date-utils",
    scope: "package",
    directory: "src/utils",
    filename: "date.ts",
    content: () => `
export const dateUtils = {
  now: (): Date => new Date(),

  isValid: (value: Date): boolean => {
    return !Number.isNaN(value.getTime());
  },

  toISOString: (value: Date): string => {
    return value.toISOString();
  },
};
`,
  },

  {
    id: "crypto-utils",
    scope: "package",
    directory: "src/utils",
    filename: "crypto.ts",
    content: () => `
import { randomUUID, randomBytes, createHash } from "node:crypto";

export const cryptoUtils = {
  generateId: (): string => randomUUID(),

  generateToken: (size = 32): string => {
    return randomBytes(size).toString("hex");
  },

  hash: (value: string): string => {
    return createHash("sha256").update(value).digest("hex");
  },
};
`,
  },

  // ==========================================
  // TYPES
  // ==========================================

  {
    id: "api-types",
    scope: "package",
    directory: "src/types",
    filename: "api.types.ts",
    content: () => `
export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ApiError = {
  success: false;
  message: string;
  errors?: unknown;
};
`,
  },

  {
    id: "express-types",
    scope: "package",
    directory: "src/types",
    filename: "express.d.ts",
    content: () => `
import type { User } from "./user.types.js";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export {};
`,
  },

  {
    id: "user-types",
    scope: "package",
    directory: "src/types",
    filename: "user.types.ts",
    content: () => `
export type User = {
  id: string;
  email: string;
  role: "admin" | "user";
};
`,
  },

  {
    id: "global-types",
    scope: "package",
    directory: "src/types",
    filename: "global.types.ts",
    content: () => `
export type Nullable<TData> = TData | null;

export type Maybe<TData> = TData | null | undefined;

export type AsyncResult<TData> = Promise<TData>;
`,
  },

  // ==========================================
  // CONSTANTS
  // ==========================================

  {
    id: "app-constants",
    scope: "package",
    directory: "src/constants",
    filename: "app.constant.ts",
    content: () => `
export const APP_CONSTANTS = {
  DEFAULT_PORT: 5000,
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;
`,
  },

  {
    id: "http-constants",
    scope: "package",
    directory: "src/constants",
    filename: "http.constant.ts",
    content: () => `
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
} as const;
`,
  },

  // ==========================================
  // ERRORS
  // ==========================================

  {
    id: "app-error",
    scope: "package",
    directory: "src/errors",
    filename: "app.error.ts",
    content: () => `
export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
  ) {
    super(message);
    this.name = "AppError";
  }
}
`,
  },

  {
    id: "error-codes",
    scope: "package",
    directory: "src/errors",
    filename: "error-codes.ts",
    content: () => `
export const ERROR_CODES = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  AUTHENTICATION_ERROR: "AUTHENTICATION_ERROR",
  AUTHORIZATION_ERROR: "AUTHORIZATION_ERROR",
  RESOURCE_NOT_FOUND: "RESOURCE_NOT_FOUND",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
} as const;
`,
  },

  // ==========================================
  // DATABASE
  // ==========================================

  {
    id: "database-connection",
    scope: "package",
    directory: "src/database",
    filename: "database.ts",
    content: () => `
export const initializeDatabase = async (): Promise<void> => {
  // Initialize the configured database adapter.
};
`,
  },

  {
    id: "database-seed",
    scope: "package",
    directory: "src/database",
    filename: "seed.ts",
    content: () => `
export const seedDatabase = async (): Promise<void> => {
  // Insert development seed data.
};
`,
  },

  {
    id: "database-transaction",
    scope: "package",
    directory: "src/database",
    filename: "transaction.ts",
    content: () => `
export const executeTransaction = async <TData>(
  callback: () => Promise<TData>,
): Promise<TData> => {
  return callback();
};
`,
  },

  // ==========================================
  // TESTING
  // ==========================================

  {
    id: "sample-test",
    scope: "package",
    directory: "tests",
    filename: "sample.test.ts",
    content: () => `
import assert from "node:assert/strict";
import test from "node:test";

test("basic application test", () => {
  assert.equal(1 + 1, 2);
});
`,
  },

  {
    id: "test-setup",
    scope: "package",
    directory: "tests",
    filename: "setup.ts",
    content: () => `
export const setupTests = async (): Promise<void> => {
  // Initialize shared test resources.
};

export const teardownTests = async (): Promise<void> => {
  // Release shared test resources.
};
`,
  },

  {
    id: "test-factory",
    scope: "package",
    directory: "tests/factories",
    filename: "user.factory.ts",
    content: () => `
export const createUserFactory = (overrides: Record<string, unknown> = {}) => ({
  id: "test-user-id",
  email: "user@example.com",
  role: "user",
  ...overrides,
});
`,
  },

  // ==========================================
  // DOCUMENTATION
  // ==========================================

  {
    id: "architecture-doc",
    scope: "package",
    directory: "docs",
    filename: "architecture.md",
    content: () => `
# Application Architecture

## Overview

Dev Forge follows a modular TypeScript architecture.

## Engineering Principles

- Separation of concerns
- Strong typing
- Reusable modules
- Predictable execution
- Maintainable code

## Generated

${new Date().toISOString()}
`,
  },

  {
    id: "api-doc",
    scope: "package",
    directory: "docs",
    filename: "api.md",
    content: () => `
# API Documentation

## Base URL

\`/api/v1\`

## Response Format

\`\`\`json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": {}
}
\`\`\`
`,
  },

  {
    id: "contributing-doc",
    scope: "package",
    directory: "",
    filename: "CONTRIBUTING.md",
    content: () => `
# Contributing

## Development

1. Install dependencies.
2. Create a feature branch.
3. Implement focused changes.
4. Run relevant tests.
5. Submit a pull request.

## Guidelines

- Follow existing conventions.
- Write maintainable TypeScript.
- Include appropriate tests.
`,
  },

  {
    id: "changelog",
    scope: "package",
    directory: "",
    filename: "CHANGELOG.md",
    content: () => `
# Changelog

All notable changes will be documented here.

## [1.0.0]

- Initial release.
`,
  },

  // ==========================================
  // DEVOPS
  // ==========================================

  {
    id: "dockerfile",
    scope: "package",
    directory: "",
    filename: "Dockerfile",
    content: () => `
FROM node:22-alpine AS base

WORKDIR /app

COPY package.json yarn.lock ./
RUN corepack enable && yarn install --immutable

COPY . .

RUN yarn build

ENV NODE_ENV=production

EXPOSE 5000

CMD ["node", "dist/server.js"]
`,
  },

  {
    id: "docker-compose",
    scope: "package",
    directory: "",
    filename: "docker-compose.yml",
    content: () => `
services:
  app:
    build: .
    ports:
      - "5000:5000"
    env_file:
      - .env
    depends_on:
      - database

  database:
    image: postgres:17-alpine
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
`,
  },

  {
    id: "dockerignore",
    scope: "package",
    directory: "",
    filename: ".dockerignore",
    content: () => `
node_modules
dist
coverage
.git
.env
.env.*
!.env.example
`,
  },

  {
    id: "github-actions-ci",
    scope: "package",
    directory: ".github/workflows",
    filename: "ci.yml",
    content: () => `
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: yarn

      - run: corepack enable
      - run: yarn install --immutable
      - run: yarn lint
      - run: yarn typecheck
      - run: yarn test
      - run: yarn build
`,
  },

  {
    id: "github-dependabot",
    scope: "package",
    directory: ".github",
    filename: "dependabot.yml",
    content: () => `
version: 2

updates:
  - package-ecosystem: npm
    directory: "/"
    schedule:
      interval: weekly
`,
  },

  // ==========================================
  // ROOT PROJECT FILES
  // ==========================================

  {
    id: "editor-config",
    scope: "package",
    directory: "",
    filename: ".editorconfig",
    content: () => `
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
indent_style = space
indent_size = 2
`,
  },

  {
    id: "prettier-config",
    scope: "package",
    directory: "",
    filename: ".prettierrc.json",
    content: () => `
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "printWidth": 80,
  "tabWidth": 2
}
`,
  },

  {
    id: "npmrc",
    scope: "package",
    directory: "",
    filename: ".npmrc",
    content: () => `
save-exact=true
engine-strict=true
`,
  },

  {
    id: "gitignore",
    scope: "package",
    directory: "",
    filename: ".gitignore",
    content: () => `
node_modules/
dist/
coverage/
.env
.env.*
!.env.example
*.log
.DS_Store
`,
  },

  {
    id: "readme",
    scope: "package",
    directory: "",
    filename: "README.md",
    content: () => `
# Dev Forge

A modular TypeScript application.

## Getting Started

\`\`\`bash
yarn install
yarn dev
\`\`\`

## Scripts

- \`yarn dev\` - Start development server.
- \`yarn build\` - Build application.
- \`yarn test\` - Run tests.
- \`yarn lint\` - Run linting.
- \`yarn typecheck\` - Check TypeScript types.

## License

MIT
`,
  },
];
