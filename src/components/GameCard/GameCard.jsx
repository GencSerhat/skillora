import CoverImage from '../CoverImage/CoverImage.jsx';
import styles from './GameCard.module.css';

export default function GameCard({ game, href }) {
  return (
    <article>
    <a className={styles.card} href={href || game.href}>
      <CoverImage src={game.image} className={styles.cover} fallback={game.imageFallback} />
      <div className={styles.content}>
        <h3>{game.title}</h3>
        <p>{game.description}</p>
        <div className={styles.details}>
          {game.age && <span>{game.age}</span>}
          {game.level && <span>{game.level}</span>}
        </div>
        <span className={styles.play}>Oyna <span aria-hidden="true">→</span></span>
      </div>
    </a>
    </article>
  );
}
