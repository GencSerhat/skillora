import { useState } from 'react';
import styles from './CoverImage.module.css';

export default function CoverImage({ src, className = '', fallback }) {
  const [failedSrc, setFailedSrc] = useState(null);
  return (
    <div className={`${styles.cover} ${className}`}>
      {src && failedSrc !== src
        ? <img src={`${import.meta.env.BASE_URL}${src}`} alt="" onError={() => { console.error(`Görsel yüklenemedi: ${src}`); setFailedSrc(src); }} />
        : <span className={styles.error}>{fallback || 'Görsel yüklenemedi'}</span>}
    </div>
  );
}
