import { brand } from '../../config/brand.js';
import styles from './Brand.module.css';

export default function Brand() {
  const name = brand.name.toLocaleLowerCase('en-US');
  return (
    <a className={styles.brand} href="#/" aria-label={`${brand.name} anasayfa`}>
      <span className={styles.mark} aria-hidden="true"><span /></span>
      <span>{name.slice(0, brand.logoAccentStart)}<span className={styles.nova}>{name.slice(brand.logoAccentStart)}</span><span className={styles.dot}>.</span></span>
    </a>
  );
}
