/**
 * Shared TypeScript types for Todo CRUD API
 *
 * These types are derived from the OpenAPI specification and should be kept in sync.
 * They are used by the frontend to ensure type safety when interacting with the API.
 */

/**
 * Todo entity - represents a complete todo item as returned by the API
 */
export interface Todo {
  /** Unique identifier (UUID) */
  id: string;

  /** Todo title/description (1-500 characters) */
  title: string;

  /** Completion status */
  completed: boolean;

  /** Creation timestamp (ISO 8601 format, UTC) */
  created_at: string;

  /** Last update timestamp (ISO 8601 format, UTC) */
  updated_at: string;
}

/**
 * Request payload for creating a new todo
 */
export interface TodoCreate {
  /** Todo title/description (1-500 characters, required) */
  title: string;

  /** Initial completion status (optional, defaults to false) */
  completed?: boolean;
}

/**
 * Request payload for updating an existing todo
 * At least one field must be provided
 */
export interface TodoUpdate {
  /** Updated todo title (optional, 1-500 characters) */
  title?: string;

  /** Updated completion status (optional) */
  completed?: boolean;
}

/**
 * Standard error response from the API
 */
export interface ApiError {
  /** Human-readable error message */
  detail: string;
}

/**
 * Validation error response with field-level details
 */
export interface ValidationError {
  detail: Array<{
    /** Location of the error (e.g., ["body", "title"]) */
    loc: string[];

    /** Error message */
    msg: string;

    /** Error type identifier */
    type: string;
  }>;
}

/**
 * API response wrapper for error handling
 */
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError | ValidationError };

/**
 * Type guard to check if a response is an error
 */
export function isApiError(response: ApiResponse<unknown>): response is { success: false; error: ApiError | ValidationError } {
  return !response.success;
}

/**
 * Type guard to check if an error is a validation error
 */
export function isValidationError(error: ApiError | ValidationError): error is ValidationError {
  return 'detail' in error && Array.isArray(error.detail);
}

/**
 * Helper type for todo list sorting options
 */
export type TodoSortOrder = 'newest' | 'oldest' | 'title-asc' | 'title-desc';

/**
 * Helper type for todo filtering options
 */
export type TodoFilter = 'all' | 'active' | 'completed';

/**
 * Client-side todo state (extends Todo with UI-specific fields)
 */
export interface TodoWithUIState extends Todo {
  /** Whether this todo is currently being edited */
  isEditing?: boolean;

  /** Whether this todo is currently being deleted */
  isDeleting?: boolean;

  /** Whether this todo is currently being updated */
  isUpdating?: boolean;
}
