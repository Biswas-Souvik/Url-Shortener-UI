import { useState } from 'react';
import { getShortUrl } from '../api/urlApi';
import { extractShortId } from '../api/utils';

export default function CreateShortUrl() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    setShortUrl('');

    if (!url) {
      setError('Please enter a URL');
      return;
    }

    try {
      const response = await getShortUrl({ url });
      console.log('Short Url Resp: ', response);

      const shortId = extractShortId(response.shortUrl);

      const frontendShortUrl = `${window.location.origin}/short/${shortId}`;

      setShortUrl(frontendShortUrl);
    } catch (err) {
      setError('Failed to shorten URL. \t' + (err as Error).message);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>URL Shortener</h2>

      <input
        type='text'
        placeholder='Enter long URL'
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: '400px' }}
      />

      <br />
      <br />

      <button onClick={handleSubmit}>Shorten URL</button>

      <br />
      <br />

      {shortUrl && (
        <div>
          <strong>Short URL:</strong>{' '}
          <a href={shortUrl} target='_blank'>
            {shortUrl}
          </a>
        </div>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
