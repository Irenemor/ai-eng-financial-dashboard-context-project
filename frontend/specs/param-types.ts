import type {
  BusinessType,
  OperationType,
} from '../src/lib/financial-types'

/**
 * Query parameters for filtering financial data by date range.
 * Both parameters are optional; omit when not in use to avoid filtering limits.
 * Used as a base for `AlertsParams` and `TopCategoriesParams`.
 */
export interface DateRangeFilter {
  /**
   * Start date for the range filter (inclusive boundary).
   * Format: ISO 8601 date string `YYYY-MM-DD`.
   * Optional; omit to include all data from the beginning of the available range.
   * Must not be greater than `end_date` if both are specified.
   * @example '2025-11-01'
   */
  start_date?: string

  /**
   * End date for the range filter (inclusive boundary).
   * Format: ISO 8601 date string `YYYY-MM-DD`.
   * Optional; omit to include all data until the latest date in the dataset.
   * Must not be less than `start_date` if both are specified.
   * @example '2026-10-28'
   */
  end_date?: string
}

/**
 * Query parameters for requesting anomaly alerts from `/api/metrics/alerts`.
 * Extends `DateRangeFilter` to include threshold and grouping options.
 */
export interface AlertsParams extends DateRangeFilter {
  /**
   * Threshold ratio for anomaly detection.
   * Values outside the range 0.01–1.0 (inclusive) are rejected by the UI validation.
   * Default: 0.3 if not provided.
   * Ratio values, not percentages: 0.3 represents 30% deviation.
   * @default 0.3
   * @example 0.3
   */
  threshold?: number

  /**
   * Granularity for grouping anomalies into periods.
   * - `'day'`: Group by individual dates; `period` will be ISO 8601 date `YYYY-MM-DD`.
   * - `'week'`: Group by ISO week; `period` will be ISO week notation.
   * - `'month'`: Group by month; `period` will be `YYYY-MM`.
   * Default: `'month'` if not provided.
   * @default 'month'
   * @example 'month'
   */
  group_by?: 'day' | 'week' | 'month'

  /**
   * Optional filter to show alerts only for a specific business type.
   * Omit to show alerts across all business types.
   * Valid values: `'B2B'` or `'B2C'`.
   * @example 'B2B'
   */
  business_type?: BusinessType
}

/**
 * Query parameters for requesting top categories from `/api/metrics/categories/top`.
 * Extends `DateRangeFilter` to include category and business filtering options.
 */
export interface TopCategoriesParams extends DateRangeFilter {
  /**
   * Operation type to filter the results.
   * - `'income'`: Show only income-related categories.
   * - `'outcome'`: Show only expense-related categories.
   * Default: `'outcome'` if not provided. The comparison view sends `'income'` explicitly.
   * @default 'outcome'
   * @example 'income'
   */
  operation_type?: OperationType

  /**
   * Maximum number of category entries to return.
   * Valid range: 1 to 20 (inclusive).
   * Default: 5 if not provided.
   * Returns the top N categories ordered by `total_amount` descending.
   * @default 5
   * @example 5
   */
  limit?: number

  /**
   * Business type to filter the results.
   * - `'B2B'`: Show categories for B2B operations.
   * - `'B2C'`: Show categories for B2C operations.
   * Optional; when specified, the endpoint returns categories only for that business type.
   * The comparison view makes two separate calls, one per business type.
   * @example 'B2B'
   */
  business_type?: BusinessType
}