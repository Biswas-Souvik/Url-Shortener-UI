import { getJwtToken } from '../auth/token.ts';

export async function addAuthToken<T>(
  input: RequestInfo,
  init: RequestInit = {}
): Promise<T> {
  const token = getJwtToken();
  if (!token) {
    throw new Error('Authentication Token is Required');
  }

  const headers = new Headers(init.headers);

  headers.set('Content-Type', 'application/json');
  headers.set('Authorization', `Bearer ${token}`);

  console.log(
    `Called ${input}, with ${JSON.stringify({ ...init, headers }, null, 2)}`
  );

  const response = await fetch(input, {
    ...init,
    headers,
  });
  console.log('Create URL resp: ', response);

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || response.statusText);
  }

  return response.json() as Promise<T>;
}

export function extractShortId(shortUrl: string): string {
  const url = new URL(shortUrl);
  const parts = url.pathname.split('/');
  return parts[parts.length - 1];
}
