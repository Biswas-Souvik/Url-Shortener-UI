import { API_BASE_URL } from '../config';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function RedirectPage() {
  const { shortId } = useParams<{ shortId: string }>();

  useEffect(() => {
    if (!shortId) return;

    window.location.href = `${API_BASE_URL}/short/${shortId}`;
  }, [shortId]);

  return <p>Redirecting...</p>;
}
