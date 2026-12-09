import CoverImage from '../CoverImage/CoverImage.jsx';
import styles from './CategoryArtwork.module.css';

export default function CategoryArtwork({ image }) {
  return (
    <CoverImage src={image} className={styles.artwork} />
  );
}
