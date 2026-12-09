import Button from '../Button/Button.jsx';
import GameCard from '../GameCard/GameCard.jsx';
import styles from './CategoryPage.module.css';

export default function CategoryPage({ category }) {
  return (
    <div className={styles.page}>
      <div className={styles.intro}>
          <h1>{category.title}</h1>
          <p>{category.detail}</p>
      </div>
      <section className={styles.games} aria-label={`${category.title} listesi`}>
        {category.games.length > 0 ? (
          <div className={styles.grid}>{category.games.map((game) => <GameCard key={game.id} game={game} href={game.href || `#/game/${category.id}/${game.id}`} />)}</div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">✦</span>
            <h3>Yeni oyunlar yolda!</h3>
            <p>Bu kategoride henüz oyun yok. Yeni keşifler için tekrar uğra.</p>
            <Button href="#/" variant="secondary">Kategorilere dön <span aria-hidden="true">↗</span></Button>
          </div>
        )}
      </section>
    </div>
  );
}
