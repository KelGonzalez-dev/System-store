import { useCallback, useEffect, useRef, useState } from 'react';
import Loader from './loader/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';
import CartDrawer from './components/CartDrawer';
import { Mark } from './components/Logo';
import { CartProvider } from './hooks/useCart';
import { StoreProvider, useStore } from './hooks/useStore';
import { toUrl } from './router';
import { useSeo } from './seo';
import { I18nProvider, useAdminScope, useI18n } from './i18n';
import Hero from './sections/Hero';
import Ticker from './sections/Ticker';
import Sedes from './sections/Sedes';
import Favoritos from './sections/Favoritos';
import Resenas from './sections/Resenas';
import Steps from './sections/Steps';
import Galeria from './sections/Galeria';
import Menu from './pages/Menu';
import ScrollFx from './components/ScrollFx';
import MenuZoom from './components/Zoom';
import Snow from './seasons/Snow';
import { applySeason } from './seasons/season';
import Admin from './pages/Admin';

const fromTarget = (h) => {
  const t = h.startsWith('/') ? '#' + h : h; // '/menu/x' = '#/menu/x'
  if (t.startsWith('#/admin')) return { page: 'admin', sede: null };
  if (t.startsWith('#/menu')) return { page: 'menu', sede: t.split('/')[2] || null };
  return { page: 'home', sede: null };
};

// Enlaces antiguos con # (#/menu/boscan) se convierten a URL normal
try {
  const h = window.location.hash;
  if (h.startsWith('#/')) window.history.replaceState(null, '', toUrl(h));
} catch (e) { /* ignorar */ }

const parse = () => fromTarget(window.location.pathname);

function Shell() {
  const store = useStore();
  const { t } = useI18n();
  const [route, setRoute] = useState(parse);
  const [curtain, setCurtain] = useState('idle');
  const pending = useRef(null);
  const [season, setSeason] = useState(() => document.documentElement.dataset.season || '');
  const tema = store.config?.raw?.tema;
  useEffect(() => { setSeason(applySeason(tema)); }, [tema]);
  const onLeave = useCallback(() => document.documentElement.classList.add('ready'), []);

  useEffect(() => {
    const onPop = () => setRoute(parse());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onGo = (e) => {
      const target = e.detail;
      const next = fromTarget(target);
      const now = parse();
      if (next.page === 'home' && now.page === 'home') {
        document.getElementById(target.slice(1))?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (next.page === now.page && next.sede === now.sede) return;
      pending.current = next.page === 'home' ? target.slice(1) : null;
      setCurtain('in');
      setTimeout(() => {
        window.history.pushState(null, '', toUrl(target));
        setRoute(next);
        window.scrollTo(0, 0);
        setCurtain('out');
        setTimeout(() => setCurtain('idle'), 750);
      }, 600);
    };
    window.addEventListener('jb:go', onGo);
    return () => window.removeEventListener('jb:go', onGo);
  }, []);

  useEffect(() => {
    if (route.page !== 'home' || !pending.current) return;
    const id = pending.current;
    pending.current = null;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' }), 60);
    return () => clearTimeout(t);
  }, [route]);

  const admin = route.page === 'admin';
  useAdminScope(admin);
  useSeo(route, store);

  // Al salir del panel se vuelve a cargar el sitio público (el store queda en modo 'admin').
  useEffect(() => {
    if (!admin && store.mode === 'admin') store.loadPublic();
  }, [admin, store.mode]);

  const blocked = !admin && store.status !== 'ready';

  return (
      <CartProvider>
        <Loader onLeave={onLeave} />
        {admin ? (
          <Admin />
        ) : blocked ? (
          <div className="grid min-h-screen place-items-center bg-ink px-6 text-center text-white">
            {store.status === 'error' ? (
              <div>
                <p className="font-display text-4xl font-extrabold uppercase">{t('app.errTitle')}</p>
                <p className="mt-3 text-white/70">{t('app.errText')}</p>
                <button type="button" onClick={() => store.loadPublic()} className="btn btn-green mt-6">{t('app.retry')}</button>
              </div>
            ) : <Mark tone="white" className="animate-floaty h-24 w-auto" />}
          </div>
        ) : (
          <>
            <ScrollFx />
            <MenuZoom />
            <Snow on={season === 'navidad'} />
            <Navbar page={route.page} />
            {route.page === 'home' ? (
              <main>
                <Hero />
                <Ticker />
                <Sedes />
                <Favoritos />
                <Resenas />
                <Steps />
                <Galeria />
              </main>
            ) : (
              <Menu sedeId={route.sede} />
            )}
            <Footer />
            {route.page === 'home' && <WhatsAppFab />}
            <CartDrawer />
          </>
        )}
        {curtain !== 'idle' && (
          <div className={`curtain ${curtain === 'in' ? 'cv-in' : 'cv-out'}`} aria-hidden="true" style={{ '--knock': '#85c223' }}>
            <Mark tone="white" className="animate-floaty h-32 w-auto" />
          </div>
        )}
      </CartProvider>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </I18nProvider>
  );
}
