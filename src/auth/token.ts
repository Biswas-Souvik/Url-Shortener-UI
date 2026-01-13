import { JWT_TOKEN } from '../config';

export function getJwtToken(): string | null {
  return JWT_TOKEN;
}
