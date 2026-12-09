import CategoryPage from '../../components/CategoryPage/CategoryPage.jsx';
import { codingCategory } from './data.js';
import styles from './Coding.module.css';

export default function Coding() {
  return <div className={styles.feature}><CategoryPage category={codingCategory} /></div>;
}
