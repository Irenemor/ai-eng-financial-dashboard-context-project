import type {
  BusinessType,
  Category,
  OperationType,
} from '../src/lib/financial-types'

/**
 * Response from `/api/metrics/facets` containing reference data for filters and dashboard options.
 */
export interface FacetsResponse {
  /**
   * List of valid operation types used for filtering financial movements.
   * @example ['income', 'outcome']
   */
  operation_types: OperationType[]

  /**
   * List of valid business types used for filtering financial movements.
   * @example ['B2B', 'B2C']
   */
  business_types: BusinessType[]

  /**
   * List of valid expense and income categories used for filtering and grouping.
   * @example ['administrative', 'operational', 'others', 'sales', 'suppliers']
   */
  categories: Category[]

  /**
   * The earliest date in the available financial data.
   * Format: ISO 8601 date string `YYYY-MM-DD`.
   * @example '2025-11-01'
   */
  min_date: string

  /**
   * The latest date in the available financial data.
   * Format: ISO 8601 date string `YYYY-MM-DD`.
   * @example '2026-10-28'
   */
  max_date: string
}

/**
 * A single alert entry representing a detected anomaly in a specific period.
 * Used in responses from `/api/metrics/alerts`.
 */
export interface AlertEntry {
  /**
   * The period to which this alert applies.
   * Format depends on `group_by` parameter:
   * - `'month'`: `YYYY-MM` (e.g., `'2025-12'`)
   * - `'day'`: ISO 8601 date `YYYY-MM-DD` (e.g., `'2025-12-15'`)
   * - `'week'`: ISO week notation, e.g., `'2025-W50'`
   */
  period: string

  /**
   * Total outcome amount for this period.
   * Value is a decimal number representing the sum of all expense movements.
   * @example 103378.98
   */
  outcome_total: number

  /**
   * The baseline average amount used for anomaly detection.
   * Represents the average outcome amount across reference periods.
   * @example 41404.44
   */
  baseline_average: number

  /**
   * Ratio indicating anomaly magnitude as `outcome_total / baseline_average`.
   * This is a decimal ratio, not a percentage; multiply by 100 to display as percentage.
   * Values > 1.0 indicate the period exceeds the baseline; values < 1.0 indicate below.
   * @example 1.4968 (displayed as 149.68%)
   */
  increase_ratio: number
}

/**
 * Array of alert entries from `/api/metrics/alerts`.
 * @example
 * [
 *   { period: '2025-12', outcome_total: 103378.98, baseline_average: 41404.44, increase_ratio: 1.4968 },
 *   { period: '2026-03', outcome_total: 88076.9, baseline_average: 55334.29, increase_ratio: 0.5917 }
 * ]
 */
export type AlertsResponse = AlertEntry[]

/**
 * A single category entry containing aggregated financial data for a category within a business type.
 * Used in responses from `/api/metrics/categories/top`.
 */
export interface CategoryEntry {
  /**
   * The expense or income category name.
   * Valid values are defined by the `Category` type.
   * @example 'sales'
   */
  category: Category

  /**
   * The operation type for this entry ('income' or 'outcome').
   * Filtered by the `operation_type` parameter in the request.
   * @example 'income'
   */
  operation_type: OperationType

  /**
   * Total amount aggregated for this category and operation type.
   * Represents the sum of all matching financial movements.
   * @example 557903.97
   */
  total_amount: number
}

/**
 * Array of category entries from `/api/metrics/categories/top`.
 * Sorted by `total_amount` in descending order; ties broken by category name in ascending order.
 * Maximum 5 entries by default (controlled by the `limit` parameter).
 * @example
 * [
 *   { category: 'sales', operation_type: 'income', total_amount: 557903.97 },
 *   { category: 'others', operation_type: 'income', total_amount: 57636.75 }
 * ]
 */
export type TopCategoriesResponse = CategoryEntry[]