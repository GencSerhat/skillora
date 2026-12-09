import { useEffect, useRef, useState } from 'react';
import { categories } from '../../app/categories.js';
import styles from './GamePlayer.module.css';

export default function GamePlayer() {
  const layoutRef = useRef(null);
  const frameRef = useRef(null);
  const [fullscreenError, setFullscreenError] = useState('');
  const [, , categoryId, gameId] = window.location.hash.slice(1).split('/');
  const category = categories.find((item) => item.id === categoryId);
  const game = category?.games.find((item) => item.id === gameId);

  function focusGame() {
    frameRef.current?.focus();
    frameRef.current?.contentWindow?.focus();
  }

  useEffect(() => {
    if (categoryId !== 'keyboard') return undefined;
    function restoreFocus() {
      frameRef.current?.focus();
      frameRef.current?.contentWindow?.focus();
    }
    document.addEventListener('fullscreenchange', restoreFocus);
    return () => document.removeEventListener('fullscreenchange', restoreFocus);
  }, [categoryId]);

  async function toggleFullscreen() {
    setFullscreenError('');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await layoutRef.current.requestFullscreen();
      if (categoryId === 'keyboard') focusGame();
    } catch {
      setFullscreenError('Tam ekran açılamadı. Tarayıcı ayarlarını kontrol edip tekrar deneyin.');
    }
  }

  function restart() {
    if (frameRef.current) frameRef.current.src = frameRef.current.src;
  }

  if (!game) {
    return <main className={styles.empty}><h1>Oyun seçilmedi</h1><a href="#/mouse">Oyunlara dön</a></main>;
  }

  return (
    <main className={styles.layout} ref={layoutRef}>
      <div className={styles.toolbar}>
        <a className={styles.back} href={category.path} aria-label="Oyunlara dön">← <span>Oyunlara Dön</span></a>
        <h1 title={game.title}>{game.title}</h1>
        <div className={styles.actions}>
          <button type="button" onClick={restart} aria-label="Oyunu yeniden başlat" title="Oyunu yeniden başlat">↻ <span>Yeniden başlat</span></button>
          <button type="button" onClick={toggleFullscreen} aria-label="Tam ekran" title="Tam ekran">⛶ <span>Tam ekran</span></button>
        </div>
      </div>
      {fullscreenError && <p className={styles.error} role="alert">{fullscreenError}</p>}
      <iframe ref={frameRef} className={styles.frame} title={game.title} src={`${import.meta.env.BASE_URL}${game.file}`} allowFullScreen onLoad={categoryId === 'keyboard' ? focusGame : undefined} />
    </main>
  );
}
