import { useState } from 'react';
import { navigation } from '../../app/routes.js';
import Brand from '../Brand/Brand.jsx';
import styles from './Header.module.css';

export default function Header({ route }) {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Brand />
        <button className={styles.menuButton} type="button" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="main-navigation" className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Ana gezinme">
          <ul className={styles.links}>
            {navigation.map(({ path, label }) => (
              <li key={path}>
                <a className={route === path.slice(1) ? styles.active : ''} aria-current={route === path.slice(1) ? 'page' : undefined} href={path} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
