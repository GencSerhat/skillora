import CategoryPage from '../../components/CategoryPage/CategoryPage.jsx';
import { mouseCategory } from './data.js';
import styles from './Mouse.module.css';

export default function Mouse() {
  return <div className={styles.feature}><CategoryPage category={mouseCategory} /></div>;
}
