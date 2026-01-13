import { API_BASE_URL } from '../config';

export interface ShortenUrlRequest {
  longUrl: string;
}

export interface ShortenUrlResponse {
  shortUrl: string;
  shortId: string;
}

export async function getShortUrl(
  payload: ShortenUrlRequest
): Promise<ShortenUrlResponse> {
  const response = await fetch(`${API_BASE_URL}/get-url-shortner`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Failed to create short URL');
  }

  return response.json();
}

export async function resolveShortUrl(
  shortId: string
): Promise<{ longUrl: string }> {
  const response = await fetch(`${API_BASE_URL}/short/${shortId}`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Invalid short URL');
  }

  return response.json();
}
