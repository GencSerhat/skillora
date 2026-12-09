import { useEffect, useState } from 'react';
import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import Home from '../../features/Home/Home.jsx';
import Mouse from '../../features/Mouse/Mouse.jsx';
import Keyboard from '../../features/Keyboard/Keyboard.jsx';
import Coding from '../../features/Coding/Coding.jsx';
import GamePlayer from '../../features/GamePlayer/GamePlayer.jsx';
import About from '../../features/About/About.jsx';
import CategoryPage from '../../components/CategoryPage/CategoryPage.jsx';
import { categories } from '../categories.js';
import { getRoute } from '../routes.js';
import styles from './App.module.css';

const pages = {
  '/': Home,
  '/mouse': Mouse,
  '/keyboard': Keyboard,
  '/coding': Coding,
  '/game': GamePlayer,
  '/about': About,
};

export default function App() {
  const [route, setRoute] = useState(() => getRoute(window.location.hash));

  useEffect(() => {
    function updateRoute() {
      setRoute(getRoute(window.location.hash));
      window.scrollTo(0, 0);
    }

    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  const Page = route === null ? null : pages[route] || (route.startsWith('/game/') ? GamePlayer : null);
  const category = categories.find((item) => item.path === `#${route}`);

  if (route === '/game' || route?.startsWith('/game/')) {
    return <GamePlayer key={route} />;
  }

  return (
    <div className={styles.app}>
      <Header route={route} />
      <main className={styles.main}>
        {Page ? <Page /> : category ? <CategoryPage category={category} /> : <div className={styles.notFound}><h1>Sayfa bulunamadı</h1><p>Aradığın sayfa burada değil. <a href="#/">Anasayfaya dön</a>.</p></div>}
      </main>
      <Footer />
    </div>
  );
}
