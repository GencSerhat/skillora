import { categories } from '../../app/categories.js';
import { brand } from '../../config/brand.js';
import Brand from '../Brand/Brand.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.intro}>
            <Brand />
            <p>Merakını takip et, oyunlarla keşfet.<br />Öğrenmenin en eğlenceli hali burada.</p>
          </div>
          <div>
            <h2>Keşfet</h2>
            <ul>{categories.map(({ path, title }) => <li key={path}><a href={path}>{title}</a></li>)}</ul>
          </div>
          <div>
            <h2>{brand.name}</h2>
            <ul><li><a href="#/about">Hakkımızda</a></li><li><a href="#/">Anasayfa</a></li></ul>
          </div>
        </div>
        <div className={styles.bottom}><span>© {new Date().getFullYear()} {brand.name}</span><span>Eğitime yönelik ücretsiz oyun platformu.</span></div>
      </div>
    </footer>
  );
}
