import { useState } from 'react';
import { getShortUrl } from '../api/urlApi';

export default function CreateShortUrl() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    setShortUrl('');

    if (!longUrl) {
      setError('Please enter a URL');
      return;
    }

    try {
      const response = await getShortUrl({ longUrl });
      console.log('Short Url Resp: ', response);
      setShortUrl(response.shortUrl);
    } catch (err) {
      setError('Failed to shorten URL' + (err as Error).message);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>URL Shortener</h2>

      <input
        type='text'
        placeholder='Enter long URL'
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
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
