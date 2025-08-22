/**
 * Represents a database configuration.
 */
export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  databaseName: string;
}

/**
 * Represents a database query result.
 */
export interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}