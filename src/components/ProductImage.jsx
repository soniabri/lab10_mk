import { useState } from 'react';
import styles from './ProductImage.module.css';

export default function ProductImage({ title, image, imageTile, eager = false }) {
  const [failedImage, setFailedImage] = useState(null);
  const useFallback = !image || image === failedImage;
  const source = useFallback ? 'placeholder.svg' : image;
  const isTile = !useFallback && Number.isInteger(imageTile);
  const position = isTile ? {
    '--tile-x': `${(imageTile % 3) * -100}%`,
    '--tile-y': `${Math.floor(imageTile / 3) * -100}%`,
  } : undefined;

  return (
    <div className={styles.frame} style={position}>
      <img
        className={isTile ? styles.sprite : styles.image}
        src={`${import.meta.env.BASE_URL}${source}`}
        alt={title}
        loading={eager ? 'eager' : 'lazy'}
        onError={useFallback ? undefined : () => setFailedImage(image)}
      />
    </div>
  );
}
