import CategoryArtwork from '../CategoryArtwork/CategoryArtwork.jsx';
import styles from './CategoryCard.module.css';

export default function CategoryCard({ category }) {
  return (
    <a className={styles.card} href={category.path}>
      <CategoryArtwork image={category.image} />
      <div className={styles.content}>
        <div className={styles.heading}><h3>{category.title}</h3></div>
        <p>{category.description}</p>
        <span className={styles.action}>Keşfet <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  );
}
