import Button from '../../../../components/Button/Button.jsx';
import CoverImage from '../../../../components/CoverImage/CoverImage.jsx';
import { heroImage } from '../../data.js';
import styles from './Hero.module.css';

export default function Hero() {
  function showCategories() {
    document.getElementById('categories')?.scrollIntoView();
  }

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.copy}>
        <h1 id="hero-heading">Oyna, Keşfet, <span>Öğren!</span></h1>
        <p>Eğlenceli oyunlarla dijital becerilerini geliştir, yeni dünyalar keşfet.</p>
        <div className={styles.actions}><Button onClick={showCategories}>Oyunları Keşfet <span aria-hidden="true">↗</span></Button></div>
        <div className={styles.free}>Ücretsiz · Üyelik gerektirmez</div>
      </div>
      <div className={styles.visual}>
        <CoverImage src={heroImage} className={styles.image} />
      </div>
    </section>
  );
}
