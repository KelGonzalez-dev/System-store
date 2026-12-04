import { useState } from 'react';
import { photo, sized } from '../data/content';

export default function Photo({ k, src, srcSet, sizes, w = 900, alt = '', className = '', pos = '50% 50%', eager = false }) {
  const [bad, setBad] = useState(false);
  if (bad) return <div className={`${className} bg-gradient-to-br from-brand-deep via-leaf to-ink`} role="img" aria-label={alt} />;
  return (
    <img
      src={src ? sized(src, w) : photo(k, w)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      onError={() => setBad(true)}
      className={`${className} object-cover`}
      style={{ objectPosition: pos }}
    />
  );
}
