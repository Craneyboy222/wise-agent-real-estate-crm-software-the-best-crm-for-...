/**
 * Represents the payload of a JSON Web Token.
 */
export interface JWTPayload {
  userId: number;
  email: string;
  iat: number;
  exp: number;
}

/**
 * Represents authentication credentials.
 */
export interface AuthCredentials {
  email: string;
  password: string;
}