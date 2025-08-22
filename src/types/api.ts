/**
 * Represents a generic API response.
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

/**
 * Represents pagination details for API responses.
 */
export interface Pagination {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
}