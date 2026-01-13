import { API_BASE_URL } from '../config';
import { addAuthToken } from './utils';

export interface ShortenUrlRequest {
  url: string;
}

export interface ShortenUrlResponse {
  shortUrl: string;
  shortId: string;
}

export async function getShortUrl(
  payload: ShortenUrlRequest
): Promise<ShortenUrlResponse> {
  return addAuthToken<ShortenUrlResponse>(`${API_BASE_URL}/get-url-shortner`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function resolveShortUrl(
  shortId: string
): Promise<{ longUrl: string }> {
  return addAuthToken<{ longUrl: string }>(`${API_BASE_URL}/short/${shortId}`, {
    method: 'GET',
  });
}
