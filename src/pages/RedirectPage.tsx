import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { resolveShortUrl } from '../api/urlApi';

export default function RedirectPage() {
  const { shortId } = useParams<{ shortId: string }>();

  useEffect(() => {
    async function redirect() {
      if (!shortId) return;

      try {
        const response = await resolveShortUrl(shortId);
        window.location.href = response.longUrl;
      } catch {
        alert('Invalid or expired short URL');
      }
    }

    redirect();
  }, [shortId]);

  return <p>Redirecting...</p>;
}
