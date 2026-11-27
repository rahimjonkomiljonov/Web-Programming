import { useEffect, useState } from 'react';

// A temporary address for showing a chosen image file. The effect creates it and its cleanup
// releases it, so choosing new photos does not leak memory.
export function usePhotoUrl(file) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!file || !file.type.startsWith('image/')) {
      setUrl(null);
      return;
    }
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);

  return url;
}
