import Button from '../../components/Button/Button.jsx';
import { brand } from '../../config/brand.js';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about}>
      <span className={styles.eyebrow}>{brand.name} hakkında</span>
      <h1>Merakla başlayan<br /><span>bir keşif yolculuğu.</span></h1>
      <p>{brand.name}, çocukların dijital becerilerini eğlenerek geliştirmesi için tasarlanmış ücretsiz bir eğitici oyun platformudur.</p>
      <p>Amacımız; oyun, keşif ve öğrenmeyi bir araya getirerek herkes için ulaşılabilir kılmak. Üyelik gerekmez, sadece merakını yanına alman yeterli.</p>
      <Button href="#/">Kategorileri keşfet <span aria-hidden="true">↗</span></Button>
    </section>
  );
}
