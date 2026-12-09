import CategoryPage from '../../components/CategoryPage/CategoryPage.jsx';
import { keyboardCategory } from './data.js';
import styles from './Keyboard.module.css';

export default function Keyboard() {
  return <div className={styles.feature}><CategoryPage category={keyboardCategory} /></div>;
}
