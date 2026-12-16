import { useEffect, useState, useRef, useCallback } from 'react';
import gsap from 'gsap';
import {
  Menu, X, Play, ChevronRight, ChevronLeft, MapPin, Layers,
  CreditCard, Mail, Globe, ExternalLink, ArrowRight,
  Search, Sparkles, Accessibility, Share2, Phone, TrendingUp,
  Flame, Send, Plus, Minus, Contrast, RotateCcw, Film,
  Newspaper, PenTool, LayoutGrid, Home, Megaphone, Building2,
  Sun, Moon
} from 'lucide-react';
import {
  destaquesSlider,
  secundarias,
  relacionadas,
  maisLidas,
  ultimasNoticias,
  gradeMateriasPool,
  artigosOpiniao,
  indicadoresEconomicos,
  videosCurtos,
  multimediaItems,
  estaduais,
  ramos,
  parceiros,
  redesSociais,
  idiomas,
  findArticleBySlug,
  findArticleById,
} from './data/portalData';
import ArticlePage from './components/ArticlePage';
import VideoPlayer from './components/VideoPlayer';
import NoticiasPage from './components/NoticiasPage';
import OpiniaoPage from './components/OpiniaoPage';
import MultimidiaPage from './components/MultimidiaPage';
import MultimediaDetailPage from './components/MultimediaDetailPage';
import BuscaPage from './components/BuscaPage';

/* ------------------------------------------------------------------ */
/* COMPONENTES DE UI                                                   */
/* ------------------------------------------------------------------ */

const SocialGlyph = ({ id }) => {
  const paths = {
    instagram: 'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.9a5.9 5.9 0 100 11.8 5.9 5.9 0 000-11.8zm0 9.7a3.8 3.8 0 110-7.6 3.8 3.8 0 010 7.6zm6.1-10a1.4 1.4 0 11-2.8 0 1.4 1.4 0 012.8 0z',
    facebook: 'M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z',
    x: 'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z',
    youtube: 'M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z',
    tiktok: 'M19.6 6.7a4.8 4.8 0 01-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 11-2.9-2.9c.3 0 .6 0 .8.1V9.2a6.3 6.3 0 00-.8-.1 6.3 6.3 0 106.3 6.3V8.6a8.2 8.2 0 004.8 1.5V6.8c-.4 0-.7 0-1-.1z',
    whatsapp: 'M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 01-5-1.4l-3.6.9 1-3.5A9.8 9.8 0 1112 21.8zM12 0A12 12 0 001.6 18L0 24l6.2-1.6A12 12 0 1012 0z',
    telegram: 'M23.9 3.6l-3.6 17c-.3 1.2-1 1.5-2 .9l-5.5-4-2.6 2.5c-.3.3-.5.5-1.1.5l.4-5.600 10.200-9.200c.4-.4-.1-.6-.7-.2L6.400 13.400.9 11.700c-1.200-.4-1.200-1.200.3-1.800l21.400-8.200c1-.4 1.900.2 1.300 1.900z',
  };
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d={paths[id]} />
    </svg>
  );
};

const HoverImg = ({ src, alt = '', className = '' }) => (
  <div className={`img-hover ${className}`}>
    <img src={src} alt={alt} className="w-full h-full object-cover" />
  </div>
);

const SectionTitle = ({ children, action, subtitle }) => (
  <div className="flex flex-wrap items-end justify-between mb-4 gap-3">
    <div>
      <h2 className="font-display font-bold text-xl md:text-[1.45rem] text-gray-900 dark:text-zinc-100 flex items-center gap-2.5 tracking-tight">
        <span className="w-1.5 h-6 bg-cut-red rounded-full shrink-0" />
        {children}
      </h2>
      {subtitle && <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 ml-4">{subtitle}</p>}
    </div>
    {action}
  </div>
);

/* Card de Notícia limpo: Imagem 16:9 sem texto sobreposto + Categoria e Manchete do lado de fora */
const NewsCard = ({ item, onOpen, className = '' }) => (
  <article
    onClick={() => onOpen(item)}
    className={`group cursor-pointer bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-cut-red/50 dark:hover:border-cut-red/60 hover:-translate-y-1 transition-all duration-300 flex flex-col ${className}`}
  >
    <div className="relative shrink-0 overflow-hidden aspect-video w-full bg-gray-100 dark:bg-zinc-900">
      <HoverImg src={item.image} alt={item.title} className="w-full h-full" />
      <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-cut-red transition-all duration-500 z-10" />
    </div>
    <div className="p-4 flex-1 flex flex-col justify-between">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-cut-red block mb-1.5">
          {item.category}
        </span>
        <h3 className="font-display font-semibold text-[15px] md:text-[16px] text-gray-900 dark:text-zinc-100 leading-snug group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors">
          {item.title}
        </h3>
      </div>
      <div className="mt-3 pt-2 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[11px] font-medium text-cut-red dark:text-red-400">
        <span>Ler matéria</span>
        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </article>
);

/*
 * Card de Destaque Secundário (estilo Agência Brasil abaixo da principal):
 * - Foto 16:9 limpa, SEM texto sobre a foto
 * - Categoria e Título fora da foto (abaixo)
 */
const SecondaryHighlightCard = ({ item, onOpen, className = '' }) => (
  <article
    onClick={() => onOpen(item)}
    className={`group cursor-pointer flex flex-col ${className}`}
  >
    <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-gray-100 dark:bg-zinc-900 shadow-sm group-hover:shadow-md transition-shadow">
      <HoverImg src={item.image} alt={item.title} className="w-full h-full" />
      <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-cut-red transition-all duration-500 z-10" />
    </div>
    <div className="pt-2.5 flex-1 flex flex-col">
      <span className="text-[10px] font-bold uppercase tracking-wider text-cut-red mb-1">
        {item.category}
      </span>
      <h3 className="font-display font-bold text-[14.5px] sm:text-[15px] text-gray-900 dark:text-zinc-100 leading-snug group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors">
        {item.title}
      </h3>
    </div>
  </article>
);

/* ------------------------------------------------------------------ */
/* APP PRINCIPAL — PORTAL CUT v3.0 (UNIFICADO)                        */
/* ------------------------------------------------------------------ */

export default function App() {
  /* Roteamento real via URL (/materia/:slug, /multimidia/:slug, /noticias, /opiniao, /multimidia, /busca?q=...) */
  const resolveRouteFromLocation = () => {
    const path = window.location.pathname;
    const matchMulti = path.match(/^\/multimidia\/([^/]+)/);
    if (matchMulti) {
      const found = findArticleBySlug(matchMulti[1]);
      if (found) return { view: 'multimediaDetail', article: found, query: '' };
    }
    const matchMateria = path.match(/^\/materia\/([^/]+)/);
    if (matchMateria) {
      const found = findArticleBySlug(matchMateria[1]);
      if (found) {
        return {
          view: found.isMultimedia ? 'multimediaDetail' : 'article',
          article: found,
          query: '',
        };
      }
    }
    if (path === '/noticias') return { view: 'noticias', article: null, query: '' };
    if (path === '/artigos' || path === '/opiniao') return { view: 'opiniao', article: null, query: '' };
    if (path === '/multimidia') return { view: 'multimidia', article: null, query: '' };
    if (path === '/busca') {
      const params = new URLSearchParams(window.location.search);
      return { view: 'busca', article: null, query: params.get('q') || '' };
    }
    return { view: 'home', article: null, query: '' };
  };

  const [route, setRoute] = useState(resolveRouteFromLocation);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  /* Slider do Destaque Principal (Hero) */
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  /* Mobilidade de Layout: 15, 17 ou 19 matérias em destaque na capa (Item 9) */
  const [layoutCount, setLayoutCount] = useState(17);

  /* Displays simétricos de Estaduais e Ramos (Item 8) */
  const [selectedEstado, setSelectedEstado] = useState('SP');
  const [searchEstado, setSearchEstado] = useState('');
  const [selectedRamo, setSelectedRamo] = useState('CNTE');
  const [searchRamo, setSearchRamo] = useState('');

  /* Busca, idioma, acessibilidade, tema claro/escuro, vídeos, contato */
  const [iaQuery, setIaQuery] = useState(route.query || '');
  const [idioma, setIdioma] = useState('pt');
  const [a11yOpen, setA11yOpen] = useState(false);
  const [fontScale, setFontScale] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('portal-cut-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [videoIdx, setVideoIdx] = useState(null);
  const [indicado, setIndicado] = useState(false);
  const [contato, setContato] = useState({ nome: '', email: '', mensagem: '' });
  const [contatoEnviado, setContatoEnviado] = useState(false);

  const gridRef = useRef(null);
  const asideRef = useRef(null);
  const maisLidasRef = useRef(null);
  const videosRef = useRef(null);
  const parceirosRef = useRef(null);
  const [asideStickyTop, setAsideStickyTop] = useState(null);

  const isHome = route.view === 'home';

  /* Navegação para rotas próprias */
  const openPage = useCallback((view, url, extra = {}) => {
    setRoute({ view, article: extra.article || null, query: extra.query || '' });
    if (`${window.location.pathname}${window.location.search}` !== url) {
      window.history.pushState({ view }, '', url);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openArticle = useCallback(
    (item) => {
      const resolved = findArticleBySlug(item.slug) || item;
      if (resolved.isMultimedia) {
        openPage('multimediaDetail', `/multimidia/${resolved.slug}`, { article: resolved });
      } else {
        openPage('article', `/materia/${resolved.slug}`, { article: resolved });
      }
    },
    [openPage]
  );

  const openSearch = useCallback(
    (q) => {
      const clean = q.trim();
      setIaQuery(clean);
      const url = clean ? `/busca?q=${encodeURIComponent(clean)}` : '/busca';
      openPage('busca', url, { query: clean });
    },
    [openPage]
  );

  const goHome = useCallback((hash) => {
    setRoute({ view: 'home', article: null, query: '' });
    if (window.location.pathname !== '/' || window.location.search) {
      window.history.pushState({}, '', '/');
    }
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  /* Suporte ao botão Voltar/Avançar do navegador */
  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromLocation();
      setRoute(next);
      if (next.view === 'busca') setIaQuery(next.query);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  /* Auto-rotação suave do Slider Hero */
  useEffect(() => {
    if (heroPaused || !isHome) return undefined;
    const t = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % destaquesSlider.length);
    }, 6500);
    return () => clearInterval(t);
  }, [heroPaused, isHome]);

  /* Animação de entrada na capa */
  useEffect(() => {
    if (!isHome || !gridRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.bento-item', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
      });
    }, gridRef);
    return () => ctx.revert();
  }, [isHome]);

  /* Sidebar Bottom-Sticky inteligente no desktop (>= 1280px): trava no final evitando área em branco */
  useEffect(() => {
    if (!isHome) return undefined;
    const updateSticky = () => {
      const el = asideRef.current;
      if (!el || window.innerWidth < 1280) {
        setAsideStickyTop(null);
        return;
      }
      const headerOffset = 132;
      const bottomGap = 24;
      const asideHeight = el.offsetHeight;
      const available = window.innerHeight - headerOffset - bottomGap;
      if (asideHeight <= available) {
        setAsideStickyTop(headerOffset);
      } else {
        setAsideStickyTop(window.innerHeight - asideHeight - bottomGap);
      }
    };

    updateSticky();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSticky) : null;
    if (ro && asideRef.current) ro.observe(asideRef.current);
    window.addEventListener('resize', updateSticky);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateSticky);
    };
  }, [isHome]);

  /* Acessibilidade & Tema Claro/Escuro */
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('portal-cut-theme', darkMode ? 'dark' : 'light');
    } catch {
      /* storage indisponível */
    }
  }, [darkMode]);

  /* Burger Menu Drawer: trava scroll do body, fecha com ESC e fecha ao atingir desktop (>=1280px) */
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMenuOpen(false);
        setMobileSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [isMenuOpen]);

  const scrollRef = (ref, direction, amount = 340) => {
    if (ref.current) {
      ref.current.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
    }
  };

  const handleIaSearch = (e) => {
    e.preventDefault();
    const q = iaQuery.trim();
    if (!q) return;
    openSearch(q);
  };

  const handleIndicar = async () => {
    const url = window.location.href;
    const data = { title: 'Portal CUT', text: 'Conheça o novo portal da CUT', url };
    try {
      if (navigator.share) await navigator.share(data);
      else await navigator.clipboard.writeText(url);
      setIndicado(true);
      setTimeout(() => setIndicado(false), 3000);
    } catch {
      /* cancelado */
    }
  };

  const handleContato = (e) => {
    e.preventDefault();
    setContatoEnviado(true);
    setContato({ nome: '', email: '', mensagem: '' });
    setTimeout(() => setContatoEnviado(false), 4000);
  };

  const dataHoje = (() => {
    const s = new Date().toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    return s.charAt(0).toUpperCase() + s.slice(1);
  })();

  /* Cálculo da mobilidade de layout (Item 9): 15, 17 ou 19 matérias em destaque na capa */
  const flexibleCount = Math.max(4, layoutCount - 11); // 15->4, 17->6, 19->8
  const flexibleItems = gradeMateriasPool.slice(0, flexibleCount);
  const flexibleGridClass =
    flexibleCount === 6
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4';

  const estadoSel = estaduais.find((e) => e.uf === selectedEstado);
  const ramoSel = ramos.find((r) => r.sigla === selectedRamo);
  const currentHero = destaquesSlider[heroIdx];
  const heroVejaTambem = (currentHero.relatedIds || [])
    .map((id) => findArticleById(id))
    .filter(Boolean);
  const vejaTambemList = heroVejaTambem.length > 0 ? heroVejaTambem : relacionadas;

  return (
    <div className="relative min-h-screen bg-[#F7F7F9] dark:bg-[#0F1115] font-sans overflow-x-clip text-cut-dark dark:text-zinc-100 selection:bg-cut-red selection:text-white transition-colors duration-300">
      {/* ============================================================== */}
      {/* BARRA UTILITÁRIA SUPERIOR — sincronizada no mesmo breakpoint   */}
      {/* do menu principal (xl >= 1280px). Some quando vira burger menu */}
      {/* ============================================================== */}
      <div className="hidden xl:block bg-cut-red-deep text-white/90 text-xs py-2 page-gutter border-b border-white/10">
        <div className="w-full flex justify-between items-center font-normal gap-4 whitespace-nowrap">
          <span className="text-red-100/80 truncate">{dataHoje}</span>
          <div className="flex items-center gap-4 2xl:gap-5 text-red-100/90 shrink-0">
            <button onClick={() => goHome('#estaduais')} className="hover:text-white transition-colors cursor-pointer">
              Estaduais
            </button>
            <button onClick={() => goHome('#ramos')} className="hover:text-white transition-colors cursor-pointer">
              Ramos
            </button>
            <button
              onClick={() => alert('Abrindo portal de Emissão de Boletos da CUT...')}
              className="hover:text-white transition-colors inline-flex items-center gap-1 font-medium cursor-pointer"
            >
              <CreditCard size={12} /> Boletos
            </button>
            <button
              onClick={() => alert('Redirecionando para o Webmail Institucional da CUT...')}
              className="hover:text-white transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <Mail size={12} /> Webmail
            </button>
            <button onClick={() => openPage('multimidia', '/multimidia')} className="hover:text-white transition-colors cursor-pointer">
              Multimídia
            </button>

            <span className="w-px h-3.5 bg-white/20" />

            <button
              onClick={handleIndicar}
              className="hover:text-white transition-colors inline-flex items-center gap-1.5 font-medium cursor-pointer"
            >
              <Share2 size={12} /> {indicado ? 'Link copiado!' : 'Indique este site'}
            </button>

            <label className="inline-flex items-center gap-1.5">
              <Globe size={12} />
              <select
                value={idioma}
                onChange={(e) => setIdioma(e.target.value)}
                aria-label="Selecionar idioma"
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
              >
                {idiomas.map((i) => (
                  <option key={i.code} value={i.code} className="text-black">
                    {i.label}
                  </option>
                ))}
              </select>
            </label>

            <span className="w-px h-3.5 bg-white/20" />

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-pressed={darkMode}
              title={darkMode ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-medium transition-colors cursor-pointer"
            >
              {darkMode ? <Sun size={12} /> : <Moon size={12} />}
              <span>{darkMode ? 'Claro' : 'Escuro'}</span>
            </button>

            <span className="w-px h-3.5 bg-white/20" />

            <div className="flex items-center gap-1.5" aria-label="Redes sociais da CUT">
              {redesSociais.map((r) => (
                <a
                  key={r.id}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`CUT no ${r.nome}`}
                  title={r.nome}
                  className={`w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-all hover:scale-110 ${r.cor}`}
                >
                  <SocialGlyph id={r.id} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* HEADER PRINCIPAL VERMELHO CUT — RESPONSIVIDADE ZERO BUGS       */}
      {/* Breakpoint unificado: >= xl (1280px) desktop | < xl burger     */}
      {/* ============================================================== */}
      <header className="sticky top-0 z-40 bg-cut-red text-white border-b border-red-800/40 shadow-lg">
        <div className="w-full page-gutter py-2.5 sm:py-3 flex items-center justify-between gap-3 sm:gap-5">
          {/* ESQUERDA: Botão Burger (< xl) + Logo CUT imponente */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <button
              type="button"
              className="xl:hidden w-10 h-10 rounded-xl bg-black/15 hover:bg-black/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-drawer"
            >
              <Menu size={22} />
            </button>

            <button
              type="button"
              onClick={() => goHome()}
              className="flex items-center shrink-0 group cursor-pointer focus:outline-none"
              aria-label="Voltar à capa do Portal CUT"
            >
              <img
                src="/images/logo-cut-oficial.svg"
                alt="CUT Brasil - Central Única dos Trabalhadores"
                className="h-[48px] sm:h-[58px] md:h-[68px] xl:h-[78px] 2xl:h-[88px] w-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.18)] group-hover:scale-[1.03] transition-transform duration-300"
              />
            </button>
          </div>

          {/* CENTRO: Navegação Principal (visível apenas em >= xl, junto com a Top Bar) */}
          <nav
            aria-label="Navegação principal"
            className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[13px] font-semibold tracking-wide whitespace-nowrap"
          >
            {[
              { label: 'Notícias', active: route.view === 'noticias', action: () => openPage('noticias', '/noticias') },
              { label: 'Artigos', active: route.view === 'opiniao', action: () => openPage('opiniao', '/artigos') },
              { label: 'Campanhas', active: false, action: () => goHome('#campanhas') },
              { label: 'Multimídia', active: route.view === 'multimidia', action: () => openPage('multimidia', '/multimidia') },
              { label: 'Estaduais', active: false, action: () => goHome('#estaduais') },
              { label: 'Ramos', active: false, action: () => goHome('#ramos') },
              { label: 'Institucional', active: false, action: () => goHome('#institucional') },
            ].map((nav) => (
              <button
                key={nav.label}
                type="button"
                onClick={nav.action}
                className={`text-white/95 hover:text-white transition-colors py-1 border-b-2 cursor-pointer ${
                  nav.active ? 'border-white text-white' : 'border-transparent hover:border-white'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          {/* DIREITA: Busca inline (>= sm) + botão de busca compacto (< sm) */}
          <div className="flex items-center gap-2 ml-auto sm:ml-0 sm:flex-1 sm:max-w-xs xl:max-w-[260px] 2xl:max-w-xs justify-end">
            <form onSubmit={handleIaSearch} className="hidden sm:block w-full relative" role="search">
              <Sparkles size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cut-red pointer-events-none" />
              <input
                type="text"
                value={iaQuery}
                onChange={(e) => setIaQuery(e.target.value)}
                placeholder="Buscar no Portal CUT..."
                aria-label="Busca no Portal CUT"
                className="w-full bg-white text-gray-900 placeholder-gray-500 pl-9 pr-20 py-2.5 rounded-full text-xs font-medium shadow-md focus:outline-none focus:ring-2 focus:ring-white/80"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-cut-red hover:bg-cut-red-dark text-white px-3 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Search size={12} /> Buscar
              </button>
            </form>

            {/* Botão lupa para celular muito estreito (< 640px) — evita esmagar o logo */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label={mobileSearchOpen ? 'Fechar busca' : 'Abrir busca'}
              aria-expanded={mobileSearchOpen}
              className="sm:hidden w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              {mobileSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
          </div>
        </div>

        {/* Barra de busca expansível no celular (< 640px) */}
        {mobileSearchOpen && (
          <div className="sm:hidden bg-cut-red-dark/95 border-t border-white/15 page-gutter py-3">
            <form
              onSubmit={(e) => {
                handleIaSearch(e);
                setMobileSearchOpen(false);
              }}
              className="relative w-full"
              role="search"
            >
              <Sparkles size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cut-red" />
              <input
                type="text"
                autoFocus
                value={iaQuery}
                onChange={(e) => setIaQuery(e.target.value)}
                placeholder="Buscar no Portal CUT..."
                aria-label="Busca no Portal CUT"
                className="w-full bg-white text-gray-900 placeholder-gray-500 pl-9 pr-20 py-2.5 rounded-full text-xs font-medium shadow focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-cut-red text-white px-3.5 py-1.5 rounded-full text-[11px] font-semibold"
              >
                Buscar
              </button>
            </form>
          </div>
        )}
      </header>

      {/* ============================================================== */}
      {/* DRAWER LATERAL DO BURGER MENU (< xl) — REPENSADO DO ZERO       */}
      {/* ============================================================== */}
      <div
        id="mobile-drawer"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-[90] xl:hidden transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop escuro com blur (fecha ao clicar fora) */}
        <div
          onClick={() => setIsMenuOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Painel deslizante à esquerda */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação do Portal CUT"
          className={`relative w-[88vw] max-w-[360px] h-full bg-[#F7F7F9] dark:bg-[#13151B] text-gray-900 dark:text-zinc-100 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Topo do Drawer em Vermelho CUT Oficial */}
          <div className="bg-cut-red text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0 shadow-md">
            <div>
              <img
                src="/images/logo-cut-oficial.svg"
                alt="CUT Brasil - Central Única dos Trabalhadores"
                className="h-[54px] w-auto drop-shadow-sm"
              />
              <div className="text-[11px] text-red-100/90 mt-1.5">{dataHoje}</div>
            </div>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Fechar menu"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X size={20} />
            </button>
          </div>

          {/* Conteúdo rolável interno */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
            {/* Busca rápida dentro do Drawer */}
            <form
              onSubmit={(e) => {
                handleIaSearch(e);
                setIsMenuOpen(false);
              }}
              className="relative"
              role="search"
            >
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={iaQuery}
                onChange={(e) => setIaQuery(e.target.value)}
                placeholder="Buscar notícias, temas, UFs..."
                className="w-full bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-zinc-700 rounded-xl pl-10 pr-16 py-2.5 text-xs font-medium text-gray-800 dark:text-zinc-100 shadow-sm focus:outline-none focus:border-cut-red"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-cut-red text-white px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer"
              >
                Ir
              </button>
            </form>

            {/* Tema Claro / Escuro rápido no Drawer */}
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-pressed={darkMode}
              className="w-full bg-white dark:bg-[#1C1F26] border border-gray-200/80 dark:border-zinc-700 hover:border-cut-red rounded-xl px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-gray-800 dark:text-zinc-100 shadow-sm transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                {darkMode ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-cut-red" />}
                <span>Aparência: {darkMode ? 'Modo escuro' : 'Modo claro'}</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider text-cut-red dark:text-red-400">
                Alternar
              </span>
            </button>

            {/* Bloco 1: Navegação Principal */}
            <div>
              <div className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Navegação
              </div>
              <nav className="bg-white dark:bg-[#181A20] rounded-2xl border border-gray-200/80 dark:border-zinc-800 divide-y divide-gray-100 dark:divide-zinc-800 overflow-hidden shadow-sm">
                {[
                  { label: 'Início', icon: Home, active: route.view === 'home', action: () => goHome() },
                  { label: 'Notícias', icon: Newspaper, active: route.view === 'noticias', action: () => openPage('noticias', '/noticias') },
                  { label: 'Artigos', icon: PenTool, active: route.view === 'opiniao', action: () => openPage('opiniao', '/artigos') },
                  { label: 'Campanhas', icon: Megaphone, active: false, action: () => goHome('#campanhas') },
                  { label: 'Multimídia', icon: Film, active: route.view === 'multimidia', action: () => openPage('multimidia', '/multimidia') },
                  { label: 'Estaduais', icon: MapPin, active: false, action: () => goHome('#estaduais') },
                  { label: 'Ramos', icon: Layers, active: false, action: () => goHome('#ramos') },
                  { label: 'Institucional', icon: Building2, active: false, action: () => goHome('#institucional') },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setIsMenuOpen(false);
                        item.action();
                      }}
                      className={`w-full px-4 py-3 flex items-center justify-between text-left text-sm font-display font-semibold transition-colors cursor-pointer ${
                        item.active
                          ? 'bg-red-50 dark:bg-red-950/40 text-cut-red dark:text-red-400'
                          : 'text-gray-800 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-zinc-800/60 hover:text-cut-red dark:hover:text-red-400'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={16} className={item.active ? 'text-cut-red dark:text-red-400' : 'text-gray-400'} />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight size={15} className="text-gray-300 dark:text-zinc-600" />
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bloco 2: Serviços & Utilidades (todos os itens da Top Bar / anexo) */}
            <div>
              <div className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Serviços &amp; Utilidades
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    alert('Abrindo portal de Emissão de Boletos da CUT...');
                  }}
                  className="bg-white dark:bg-[#181A20] border border-gray-200/80 dark:border-zinc-800 hover:border-cut-red rounded-2xl p-3.5 text-left shadow-sm transition-all cursor-pointer group"
                >
                  <CreditCard size={18} className="text-cut-red mb-1.5" />
                  <div className="font-display font-semibold text-xs text-gray-900 dark:text-zinc-100 group-hover:text-cut-red">
                    Boletos
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">Emissão de guias</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    alert('Redirecionando para o Webmail Institucional da CUT...');
                  }}
                  className="bg-white dark:bg-[#181A20] border border-gray-200/80 dark:border-zinc-800 hover:border-cut-red rounded-2xl p-3.5 text-left shadow-sm transition-all cursor-pointer group"
                >
                  <Mail size={18} className="text-cut-red mb-1.5" />
                  <div className="font-display font-semibold text-xs text-gray-900 dark:text-zinc-100 group-hover:text-cut-red">
                    Webmail
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5">E-mail institucional</div>
                </button>
              </div>

              <button
                type="button"
                onClick={handleIndicar}
                className="mt-2.5 w-full bg-white dark:bg-[#181A20] border border-gray-200/80 dark:border-zinc-800 hover:border-cut-red rounded-xl px-4 py-2.5 flex items-center justify-center gap-2 text-xs font-semibold text-gray-700 dark:text-zinc-200 hover:text-cut-red shadow-sm transition-colors cursor-pointer"
              >
                <Share2 size={14} className="text-cut-red" />
                <span>{indicado ? 'Link copiado para compartilhar!' : 'Indique este site'}</span>
              </button>
            </div>

            {/* Bloco 3: Seletor de Idioma */}
            <div>
              <div className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
                <Globe size={12} className="text-cut-red" /> Idioma
              </div>
              <div className="bg-white dark:bg-[#181A20] rounded-xl border border-gray-200/80 dark:border-zinc-800 p-1 grid grid-cols-3 gap-1 shadow-sm">
                {idiomas.map((i) => (
                  <button
                    key={i.code}
                    type="button"
                    onClick={() => setIdioma(i.code)}
                    aria-pressed={idioma === i.code}
                    className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      idioma === i.code
                        ? 'bg-cut-red text-white shadow-sm'
                        : 'text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {i.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bloco 4: Redes Sociais da CUT */}
            <div className="pb-4">
              <div className="px-2 mb-2.5 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Redes Sociais da CUT
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {redesSociais.map((r) => (
                  <a
                    key={r.id}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`CUT no ${r.nome}`}
                    title={r.nome}
                    className={`w-10 h-10 rounded-full bg-cut-red-dark text-white flex items-center justify-center shadow-sm transition-all hover:scale-110 ${r.cor}`}
                  >
                    <SocialGlyph id={r.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* ============================================================== */}
      {/* ROTEAMENTO DE PÁGINAS PRÓPRIAS                                 */}
      {/* ============================================================== */}
      {route.view === 'multimediaDetail' && route.article ? (
        <MultimediaDetailPage
          item={route.article}
          onBackHome={() => goHome()}
          onBackMultimidia={() => openPage('multimidia', '/multimidia')}
          onOpenMultimedia={openArticle}
          onOpenVideo={(idx) => setVideoIdx(idx)}
        />
      ) : route.view === 'article' && route.article ? (
        <ArticlePage
          article={route.article}
          onBack={() => goHome()}
          onOpenArticle={openArticle}
        />
      ) : route.view === 'noticias' ? (
        <NoticiasPage onBack={() => goHome()} onOpenArticle={openArticle} />
      ) : route.view === 'opiniao' ? (
        <OpiniaoPage onBack={() => goHome()} onOpenArticle={openArticle} />
      ) : route.view === 'multimidia' ? (
        <MultimidiaPage
          onBack={() => goHome()}
          onOpenArticle={openArticle}
          onOpenVideo={(idx) => setVideoIdx(idx)}
        />
      ) : route.view === 'busca' ? (
        <BuscaPage
          initialQuery={route.query}
          onSearchChange={openSearch}
          onBack={() => goHome()}
          onOpenArticle={openArticle}
          onOpenVideo={(idx) => setVideoIdx(idx)}
          onSelectEstado={(uf) => {
            setSelectedEstado(uf);
            goHome('#estaduais');
          }}
          onSelectRamo={(sigla) => {
            setSelectedRamo(sigla);
            goHome('#ramos');
          }}
        />
      ) : (
        <>
          {/* Ticker claro & editorial — títulos clicáveis das últimas matérias */}
          <div className="bg-white dark:bg-[#16181E] text-gray-800 dark:text-zinc-200 text-xs py-2.5 page-gutter overflow-hidden border-b border-gray-200/90 dark:border-zinc-800 transition-colors">
            <div className="w-full flex items-center gap-4">
              <span className="bg-cut-red text-white font-semibold px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider shrink-0">
                Últimas
              </span>
              <div className="overflow-hidden whitespace-nowrap text-gray-700 dark:text-zinc-300 font-medium w-full">
                <div className="animate-marquee flex items-center">
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
                      {ultimasNoticias.map((item) => (
                        <span key={`${dup}-${item.id}`} className="inline-flex items-center">
                          <button
                            type="button"
                            onClick={() => openArticle(item)}
                            className="hover:text-cut-red dark:hover:text-red-400 hover:underline transition-colors cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-cut-red dark:text-red-400">
                              {item.category}
                            </span>
                            <span>{item.title}</span>
                          </button>
                          <span className="mx-5 text-cut-red/40 select-none">•</span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Banner de Campanha no topo */}
          <section id="campanhas" className="w-full page-gutter pt-5">
            <div
              onClick={() => openArticle(destaquesSlider[0])}
              className="w-full bg-gradient-to-r from-[#99040D] via-[#C90511] to-[#640208] rounded-2xl border border-red-900/20 px-5 py-3.5 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 group cursor-pointer shadow-md hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3.5 z-10">
                <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center text-xl shrink-0">
                  ✊
                </div>
                <div>
                  <span className="text-[10px] font-medium text-red-100 uppercase tracking-widest block">
                    Campanha Nacional CUT 2026
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold tracking-tight">
                    Nenhum direito a menos: fim da escala 6x1 e valorização do trabalho!
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  alert('Baixando material oficial da Campanha CUT 2026...');
                }}
                className="bg-white text-cut-red hover:bg-red-50 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm transition-all shrink-0 z-10 cursor-pointer"
              >
                Baixar material de redes
              </button>
            </div>
          </section>

          {/* CONTEÚDO PRINCIPAL — PORTAL CUT v3.2 */}
          <main ref={gridRef} className="w-full page-gutter py-7">
            {/* ============ NOTÍCIAS + SIDEBAR ============ */}
            <section id="noticias" className="grid grid-cols-1 xl:grid-cols-12 gap-7 mb-12">
              {/* COLUNA PRINCIPAL (9 colunas) */}
              <div className="xl:col-span-9 space-y-10">
                {/* 1. DESTAQUE PRINCIPAL ESTILO AGÊNCIA BRASIL (FOTO 16:9 À ESQUERDA + MANCHETE/LINHA FINA/VEJA TAMBÉM À DIREITA) + 4 DESTAQUES ABAIXO */}
                <div>
                  <SectionTitle
                    action={
                      /* Controle de Mobilidade de Layout: 15, 17 ou 19 matérias na capa */
                      <div
                        className="inline-flex items-center gap-1.5 bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-800 rounded-full px-2.5 py-1 shadow-sm"
                        title="Alternar quantidade de matérias em destaque na capa (mobilidade de layout)"
                      >
                        <LayoutGrid size={13} className="text-cut-red ml-1" />
                        <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 hidden sm:inline mr-1">
                          Capa:
                        </span>
                        {[15, 17, 19].map((qty) => (
                          <button
                            key={qty}
                            onClick={() => setLayoutCount(qty)}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                              layoutCount === qty
                                ? 'bg-cut-red text-white shadow-sm'
                                : 'text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
                            }`}
                          >
                            {qty}
                          </button>
                        ))}
                      </div>
                    }
                  >
                    Matérias em destaque
                  </SectionTitle>

                  <div className="bento-item bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 p-5 sm:p-6 shadow-sm transition-colors">
                    {/* BLOCO PRINCIPAL: FOTO 16:9 À ESQUERDA + TEXTO FORA DA FOTO À DIREITA */}
                    <div
                      onMouseEnter={() => setHeroPaused(true)}
                      onMouseLeave={() => setHeroPaused(false)}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                    >
                      {/* Foto 16:9 limpa à esquerda com barra vermelha CUT na base */}
                      <div className="lg:col-span-7">
                        <div
                          onClick={() => openArticle(currentHero)}
                          className="group relative aspect-video w-full rounded-xl overflow-hidden bg-gray-900 shadow-sm cursor-pointer"
                        >
                          <HoverImg
                            src={currentHero.image}
                            alt={currentHero.title}
                            className="w-full h-full"
                          />
                          {/* Gradiente mínimo apenas na borda inferior para legibilidade do crédito */}
                          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 via-black/20 to-transparent pointer-events-none z-[5]" />

                          {/* Setas sutis do slider no hover */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setHeroIdx((p) => (p - 1 + destaquesSlider.length) % destaquesSlider.length);
                            }}
                            aria-label="Destaque anterior"
                            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-cut-red text-gray-900 hover:text-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setHeroIdx((p) => (p + 1) % destaquesSlider.length);
                            }}
                            aria-label="Próximo destaque"
                            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-cut-red text-gray-900 hover:text-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                          >
                            <ChevronRight size={18} />
                          </button>

                          {/* Crédito da foto no canto inferior direito (estilo Agência Brasil) */}
                          <span className="absolute bottom-2.5 right-3 z-10 text-[10px] font-semibold uppercase tracking-wider text-white/90 drop-shadow">
                            {currentHero.photoCredit}
                          </span>

                          {/* Indicadores discretos do slider no canto inferior esquerdo */}
                          <div
                            className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {destaquesSlider.map((d, idx) => (
                              <button
                                key={d.id}
                                type="button"
                                onClick={() => setHeroIdx(idx)}
                                aria-label={`Ir para destaque ${idx + 1}`}
                                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                  idx === heroIdx ? 'w-6 bg-cut-red' : 'w-2 bg-white/75 hover:bg-white'
                                }`}
                              />
                            ))}
                          </div>

                          {/* Barra de identidade CUT na base da foto */}
                          <div className="absolute bottom-0 inset-x-0 h-[5px] bg-cut-red z-10" />
                        </div>
                      </div>

                      {/* Coluna Direita: Categoria + Manchete + Linha Fina + Veja Também */}
                      <div className="lg:col-span-5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="inline-block bg-cut-red text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md">
                              {currentHero.category}
                            </span>
                            <span className="text-[11px] font-medium text-gray-400 dark:text-zinc-500">
                              {heroIdx + 1} / {destaquesSlider.length}
                            </span>
                          </div>

                          <h1
                            onClick={() => openArticle(currentHero)}
                            className="font-display font-extrabold text-2xl sm:text-[1.8rem] xl:text-[1.95rem] text-gray-900 dark:text-white leading-[1.16] tracking-tight cursor-pointer hover:text-cut-red dark:hover:text-red-400 transition-colors"
                          >
                            {currentHero.title}
                          </h1>

                          {/* Linha fina */}
                          <p className="mt-3 text-sm sm:text-[15px] text-gray-600 dark:text-zinc-300 leading-relaxed">
                            {currentHero.text}
                          </p>
                        </div>

                        {/* Bloco "Veja Também" — somente as manchetes relacionadas */}
                        <div className="mt-5 pt-4 border-t border-gray-100 dark:border-zinc-800">
                          <div className="flex items-center gap-2 mb-2.5">
                            <span className="w-1.5 h-4 bg-cut-red rounded-sm shrink-0" />
                            <span className="font-display font-bold text-xs sm:text-[13px] text-gray-900 dark:text-zinc-100">
                              Veja Também
                            </span>
                          </div>
                          <ul className="space-y-2">
                            {vejaTambemList.map((rel) => (
                              <li key={rel.id}>
                                <button
                                  type="button"
                                  onClick={() => openArticle(rel)}
                                  className="group/rel flex items-start gap-2 text-left w-full cursor-pointer"
                                >
                                  <span className="text-cut-red font-bold text-sm leading-snug shrink-0 select-none">
                                    +
                                  </span>
                                  <span className="text-[13.5px] font-medium text-gray-800 dark:text-zinc-200 group-hover/rel:text-cut-red dark:group-hover/rel:text-red-400 transition-colors leading-snug">
                                    {rel.title}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Divisória horizontal sutil (estilo Agência Brasil) */}
                    <hr className="my-6 border-gray-200/90 dark:border-zinc-800" />

                    {/* OUTRAS MATÉRIAS EM DESTAQUE ABAIXO (4 CARDS EM 16:9 COM TÍTULOS FORA DA FOTO) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {secundarias.map((s) => (
                        <SecondaryHighlightCard key={s.id} item={s} onOpen={openArticle} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. MAIS MATÉRIAS (INVERTIDO PARA VIR ANTES DE MAIS LIDAS — PRIVILEGIANDO MATÉRIAS RECENTES) */}
                <div className="bento-item">
                  <SectionTitle
                    action={
                      <div className="flex items-center gap-2">
                        {[15, 17, 19].map((qty) => (
                          <button
                            key={qty}
                            onClick={() => setLayoutCount(qty)}
                            className={`text-xs px-3 py-1 rounded-full font-semibold border transition-colors cursor-pointer ${
                              layoutCount === qty
                                ? 'bg-cut-red text-white border-cut-red'
                                : 'bg-white dark:bg-[#181A20] text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-700 hover:border-cut-red hover:text-cut-red dark:hover:text-red-400'
                            }`}
                          >
                            {qty} matérias
                          </button>
                        ))}
                      </div>
                    }
                  >
                    Mais matérias
                  </SectionTitle>

                  <div className={`grid ${flexibleGridClass} gap-4`}>
                    {flexibleItems.map((m) => (
                      <NewsCard key={m.id} item={m} onOpen={openArticle} />
                    ))}
                  </div>
                </div>

                {/* 3. MAIS LIDAS DA SEMANA (AGORA ABAIXO DE MAIS MATÉRIAS, IMAGENS 16:9 E TÍTULO FORA DA FOTO) */}
                <div className="bento-item">
                  <SectionTitle
                    action={
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => scrollRef(maisLidasRef, 'left')}
                          aria-label="Mais lidas anteriores"
                          className="w-9 h-9 rounded-full bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:bg-cut-red hover:text-white hover:border-cut-red flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          onClick={() => scrollRef(maisLidasRef, 'right')}
                          aria-label="Próximas mais lidas"
                          className="w-9 h-9 rounded-full bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:bg-cut-red hover:text-white hover:border-cut-red flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    }
                  >
                    <Flame size={20} className="text-cut-red -ml-1" />
                    Mais lidas da semana
                  </SectionTitle>

                  <div
                    ref={maisLidasRef}
                    className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-3 pt-1 no-scrollbar scroll-smooth"
                  >
                    {maisLidas.map((m) => (
                      <article
                        key={m.id}
                        onClick={() => openArticle(m)}
                        className="group shrink-0 snap-start cursor-pointer bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-cut-red/50 hover:-translate-y-1 transition-all duration-300 flex flex-col w-[78vw] xs:w-[64vw] sm:w-[290px] md:w-[300px]"
                      >
                        {/* Foto 16:9 limpa, sem título por cima */}
                        <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-zinc-900">
                          <HoverImg src={m.image} alt={m.title} className="w-full h-full" />
                          <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-cut-red transition-all duration-500 z-10" />
                        </div>

                        {/* Ranking + Categoria + Título do lado de fora da foto */}
                        <div className="p-4 flex-1 flex items-start gap-3">
                          <span className="top5-rank-num text-4xl sm:text-[2.6rem] shrink-0 select-none transition-transform duration-300 group-hover:scale-110 pt-0.5">
                            {m.n}
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-cut-red block mb-1">
                              {m.category}
                            </span>
                            <h3 className="font-display font-bold text-[14.5px] sm:text-[15px] text-gray-900 dark:text-zinc-100 leading-snug line-clamp-3 group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors">
                              {m.title}
                            </h3>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* 4. ÁREA DE ARTIGOS */}
                <div id="opiniao" className="bento-item pt-2">
                  <SectionTitle
                    subtitle="Análises, colunas e pontos de vista de lideranças sindicais e especialistas"
                    action={
                      <button
                        onClick={() => openPage('opiniao', '/artigos')}
                        className="text-cut-red dark:text-red-400 text-xs font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        Todos os artigos <ChevronRight size={14} />
                      </button>
                    }
                  >
                    <PenTool size={19} className="text-cut-red -ml-1" />
                    Artigos
                  </SectionTitle>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {artigosOpiniao.map((art) => (
                      <article
                        key={art.id}
                        onClick={() => openArticle(art)}
                        className="group cursor-pointer bg-white dark:bg-[#181A20] rounded-2xl border border-gray-200/80 dark:border-zinc-800 hover:border-cut-red/50 p-5 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3.5">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-10 h-10 rounded-full ${art.avatarColor} text-white font-display font-bold text-xs flex items-center justify-center shrink-0 shadow-sm`}
                              >
                                {art.initials}
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-gray-900 dark:text-zinc-100 leading-tight">
                                  {art.author}
                                </div>
                                <div className="text-[11px] text-gray-500 dark:text-zinc-400 leading-tight mt-0.5">
                                  {art.authorRole}
                                </div>
                              </div>
                            </div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 border border-red-100 dark:border-red-900/50 shrink-0">
                              {art.category}
                            </span>
                          </div>

                          <h3 className="font-serif font-semibold text-lg text-gray-900 dark:text-zinc-100 group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors leading-snug">
                            “{art.title}”
                          </h3>
                        </div>

                        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-xs font-medium text-cut-red dark:text-red-400">
                          <span className="text-gray-400 dark:text-zinc-500 text-[11px]">{art.readTime}</span>
                          <span className="inline-flex items-center gap-1">
                            Ler artigo <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              {/* ============================================================ */}
              {/* SIDEBAR DIREITA (3 colunas — sticky pelo final no desktop)   */}
              {/* ============================================================ */}
              <aside
                ref={asideRef}
                style={asideStickyTop !== null ? { top: `${asideStickyTop}px` } : undefined}
                className="xl:col-span-3 space-y-6 xl:mt-[3.1rem] xl:sticky xl:self-start"
              >
                {/* ÚLTIMAS NOTÍCIAS NA SIDEBAR DIREITA (SEM HORÁRIO/TEMPO DE POSTAGEM) */}
                <div className="bento-item bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-5 transition-colors">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100 dark:border-zinc-800 text-cut-red">
                    <Newspaper size={18} />
                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100">Últimas notícias</h3>
                  </div>
                  <ul className="divide-y divide-gray-100 dark:divide-zinc-800">
                    {ultimasNoticias.map((u) => (
                      <li key={u.id} className="py-3 first:pt-0 last:pb-0">
                        <button
                          onClick={() => openArticle(u)}
                          className="group text-left w-full cursor-pointer"
                        >
                          <div className="text-[10px] mb-1">
                            <span className="font-bold uppercase tracking-wider text-cut-red dark:text-red-400">
                              {u.category}
                            </span>
                          </div>
                          <span className="font-display font-semibold text-[13.5px] text-gray-800 dark:text-zinc-200 leading-snug group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors block">
                            {u.title}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* INDICADORES ECONÔMICOS (Estilo e cor da v1 — bg-cut-dark) */}
                <div className="bento-item bg-cut-dark dark:bg-[#181A20] text-white rounded-3xl p-5 shadow-sm border border-transparent dark:border-zinc-800">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp size={18} className="text-cut-red" />
                    <h3 className="font-display font-bold text-lg text-white">Indicadores Econômicos</h3>
                  </div>
                  <p className="text-[10px] text-gray-400 mb-4 uppercase tracking-wider">Fonte: DIEESE / IBGE</p>
                  <ul className="divide-y divide-white/10">
                    {indicadoresEconomicos.map((i) => (
                      <li key={i.label} className="py-2.5 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs text-gray-300 font-medium">{i.label}</div>
                          <div className="text-[10px] text-gray-500">{i.var}</div>
                        </div>
                        <div className="font-display font-bold text-lg text-white">{i.valor}</div>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://www.dieese.org.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-xs font-semibold text-cut-red hover:underline flex items-center gap-1"
                  >
                    Ver todos os indicadores <ExternalLink size={12} />
                  </a>
                </div>

                {/* Indique este site */}
                <div className="bento-item bg-cut-red text-white rounded-3xl p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Share2 size={17} />
                    <h3 className="font-display font-bold text-lg">Indique este site</h3>
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed mb-4">
                    Compartilhe o portal da CUT com companheiros e companheiras.
                  </p>
                  <button
                    onClick={handleIndicar}
                    className="w-full bg-white text-cut-red hover:bg-cut-red-deep hover:text-white py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {indicado ? 'Link copiado!' : 'Indicar agora'}
                  </button>
                </div>

                {/* Fale com a secretaria */}
                <div id="institucional" className="bento-item bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-5 transition-colors">
                  <div className="flex items-center gap-2 mb-1 text-cut-red">
                    <Phone size={17} />
                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100">Fale com a secretaria</h3>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 mb-4">Dúvidas, sugestões ou demandas para a direção nacional.</p>
                  <form onSubmit={handleContato} className="space-y-2.5">
                    <input
                      required
                      value={contato.nome}
                      onChange={(e) => setContato({ ...contato, nome: e.target.value })}
                      placeholder="Seu nome"
                      aria-label="Seu nome"
                      className="w-full bg-gray-50 dark:bg-[#20232B] border border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-cut-red/30 focus:border-cut-red"
                    />
                    <input
                      required
                      type="email"
                      value={contato.email}
                      onChange={(e) => setContato({ ...contato, email: e.target.value })}
                      placeholder="Seu e-mail"
                      aria-label="Seu e-mail"
                      className="w-full bg-gray-50 dark:bg-[#20232B] border border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-cut-red/30 focus:border-cut-red"
                    />
                    <textarea
                      required
                      rows={3}
                      value={contato.mensagem}
                      onChange={(e) => setContato({ ...contato, mensagem: e.target.value })}
                      placeholder="Mensagem"
                      aria-label="Mensagem"
                      className="w-full bg-gray-50 dark:bg-[#20232B] border border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-cut-red/30 focus:border-cut-red resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full bg-cut-red hover:bg-cut-red-dark text-white py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Send size={12} /> {contatoEnviado ? 'Mensagem enviada!' : 'Enviar'}
                    </button>
                  </form>
                  <div className="mt-3 text-[11px] text-gray-500 dark:text-zinc-400 space-y-0.5">
                    <div>secretaria@cut.org.br</div>
                    <div>(11) 2108-9200</div>
                  </div>
                </div>

                {/* Siga a CUT */}
                <div className="bento-item bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-5 transition-colors">
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100 mb-3">Siga a CUT</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {redesSociais.map((r) => (
                      <a
                        key={r.id}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 bg-gray-100 dark:bg-[#20232B] text-gray-700 dark:text-zinc-200 hover:text-white px-3 py-2 rounded-xl text-xs font-medium transition-colors ${r.cor}`}
                      >
                        <SocialGlyph id={r.id} /> {r.nome}
                      </a>
                    ))}
                  </div>
                </div>
              </aside>
            </section>

            {/* ============ VÍDEOS CURTOS (SHORTS DA CUT) ============ */}
            <section
              id="videos"
              className="mb-12 rounded-[1.75rem] bg-gradient-to-br from-[#7A1116] via-[#590C10] to-[#3B070A] text-white py-7 md:py-9 shadow-lg overflow-hidden relative"
            >
              <div className="relative flex items-end justify-between gap-4 px-5 md:px-9 mb-5">
                <div>
                  <div className="flex items-center gap-2 text-red-200 text-[11px] font-semibold uppercase tracking-widest mb-1">
                    <Film size={14} /> Shorts da CUT
                  </div>
                  <h2 className="font-display font-bold text-2xl md:text-3xl leading-tight">Vídeos curtos</h2>
                </div>
                <div className="hidden md:flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => scrollRef(videosRef, 'left')}
                    aria-label="Vídeos anteriores"
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white hover:text-cut-red flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <button
                    onClick={() => scrollRef(videosRef, 'right')}
                    aria-label="Próximos vídeos"
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white hover:text-cut-red flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>

              <div
                ref={videosRef}
                className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth px-5 md:px-9 pb-1"
              >
                {videosCurtos.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => setVideoIdx(i)}
                    aria-label={`Assistir: ${v.title}`}
                    className="group relative shrink-0 snap-start aspect-[9/16] w-[58%] xs:w-[44%] sm:w-[32%] md:w-[25%] lg:w-[20%] xl:w-0 xl:flex-1 xl:min-w-[195px] rounded-2xl overflow-hidden ring-1 ring-white/20 hover:ring-white shadow-lg transition-all duration-300 text-left cursor-pointer"
                  >
                    {v.video ? (
                      <div className="img-hover absolute inset-0 w-full h-full">
                        <video
                          src={v.video}
                          poster={v.image}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          aria-label={v.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <HoverImg src={v.image} alt={v.title} className="absolute inset-0 w-full h-full" />
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 via-black/25 to-transparent z-[5] pointer-events-none" />

                    <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between">
                      <span className="bg-cut-red text-white text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full shadow-sm">
                        {v.tag}
                      </span>
                      <span className="bg-black/60 backdrop-blur-sm text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
                        {v.duration}
                      </span>
                    </div>

                    <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/60 flex items-center justify-center group-hover:scale-110 group-hover:bg-cut-red group-hover:border-cut-red transition-all shadow-md">
                        <Play size={19} fill="#fff" className="ml-0.5 text-white" />
                      </div>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-3.5 z-10 photo-headline-overlay">
                      <div className="text-white font-display font-semibold text-sm leading-snug line-clamp-3 photo-text-shadow">
                        {v.title}
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="photo-accent-bar" />
                        <span className="photo-read-cta text-[10px] font-semibold uppercase tracking-wider text-white photo-text-shadow">
                          Assistir
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* ============ MULTIMÍDIA ============ */}
            <section
              id="multimidia"
              className="mb-12 rounded-[1.75rem] multimidia-red-bg text-white p-6 md:p-9 shadow-lg relative border border-red-900/40"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 relative z-10">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white flex items-center gap-2.5">
                  <span className="w-1.5 h-7 bg-white rounded-full" />
                  Multimídia
                </h2>
                <button
                  onClick={() => openPage('multimidia', '/multimidia')}
                  className="bg-white text-cut-red-dark hover:bg-red-50 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md flex items-center gap-1.5 transition-all shrink-0 cursor-pointer"
                >
                  Acessar Multimídia <ChevronRight size={15} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
                {multimediaItems.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => openArticle(item)}
                    className="group rounded-2xl overflow-hidden bg-black/25 hover:bg-black/35 backdrop-blur-sm border border-white/20 hover:border-white/70 shadow-lg transition-all duration-300 cursor-pointer flex flex-col"
                  >
                    {/* Foto 16:9 limpa sem texto por cima */}
                    <div className="relative aspect-video w-full overflow-hidden bg-black/30">
                      <HoverImg src={item.image} alt={item.title} className="w-full h-full" />
                      <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-white transition-all duration-500 z-10" />
                    </div>

                    {/* Categoria, ano e título fora da foto */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="bg-white text-cut-red-deep text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                            {item.category}
                          </span>
                          <span className="text-red-100/90 text-xs font-mono">
                            {item.year}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                          {item.title}
                        </h3>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-red-100 group-hover:text-white">
                        <span>Ver conteúdo</span>
                        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* ============================================================ */}
            {/* ESTADUAIS & RAMOS COM O MESMO DISPLAY SIMÉTRICO              */}
            {/* ============================================================ */}
            <section id="estaduais" className="py-8 border-t border-gray-200/90 dark:border-zinc-800">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* DISPLAY 1: CUT ESTADUAIS (6 colunas) */}
                <div className="lg:col-span-6 bg-white dark:bg-[#181A20] rounded-3xl p-6 md:p-7 border border-gray-200/80 dark:border-zinc-800 shadow-sm flex flex-col justify-between transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                      <div>
                        <div className="flex items-center gap-1.5 text-cut-red font-semibold text-xs uppercase tracking-wider mb-1">
                          <MapPin size={15} /> Rede Federativa
                        </div>
                        <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-zinc-100">
                          CUT <span className="text-cut-red">Estaduais</span>
                        </h2>
                      </div>
                      <div className="relative w-40 sm:w-44">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Buscar UF..."
                          value={searchEstado}
                          onChange={(e) => setSearchEstado(e.target.value)}
                          className="w-full bg-gray-100 dark:bg-[#20232B] pl-8 pr-3 py-1.5 rounded-full text-xs font-medium text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cut-red/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5 mb-5">
                      {estaduais
                        .filter(
                          (e) =>
                            e.nome.toLowerCase().includes(searchEstado.toLowerCase()) ||
                            e.uf.toLowerCase().includes(searchEstado.toLowerCase())
                        )
                        .map((e) => (
                          <button
                            key={e.uf}
                            onClick={() => setSelectedEstado(e.uf)}
                            className={`py-2 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
                              selectedEstado === e.uf
                                ? 'bg-cut-red text-white shadow-md scale-[1.03]'
                                : 'bg-gray-100 dark:bg-[#20232B] text-gray-700 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-700'
                            }`}
                          >
                            {e.uf}
                          </button>
                        ))}
                    </div>
                  </div>

                  {estadoSel && (
                    <div className="bg-[#F8F8FA] dark:bg-[#20232B] rounded-2xl p-5 border border-gray-200/70 dark:border-zinc-700/80">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <div className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100">
                          CUT {estadoSel.nome} ({estadoSel.uf})
                        </div>
                        <span className="bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 border border-red-100 dark:border-red-900/50 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                          {estadoSel.sindicatos} sindicatos filiados
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-zinc-400 mb-4">
                        Presidente estadual: <strong className="text-gray-900 dark:text-zinc-100 font-semibold">{estadoSel.presidente}</strong> • Região {estadoSel.regiao}
                      </div>
                      <button
                        onClick={() => alert(`Acessando portal regional CUT-${estadoSel.uf}...`)}
                        className="text-cut-red dark:text-red-400 text-xs font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        Acessar portal CUT-{estadoSel.uf} <ExternalLink size={12} />
                      </button>
                    </div>
                  )}
                </div>

                {/* DISPLAY 2: RAMOS DE ATUAÇÃO — EXATAMENTE O MESMO PADRÃO INTERATIVO DAS ESTADUAIS (6 colunas) */}
                <div
                  id="ramos"
                  className="lg:col-span-6 bg-white dark:bg-[#181A20] rounded-3xl p-6 md:p-7 border border-gray-200/80 dark:border-zinc-800 shadow-sm flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                      <div>
                        <div className="flex items-center gap-1.5 text-cut-red font-semibold text-xs uppercase tracking-wider mb-1">
                          <Layers size={15} /> Organização por categorias
                        </div>
                        <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 dark:text-zinc-100">
                          Ramos de <span className="text-cut-red">Atuação</span>
                        </h2>
                      </div>
                      <div className="relative w-40 sm:w-44">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Buscar ramo..."
                          value={searchRamo}
                          onChange={(e) => setSearchRamo(e.target.value)}
                          className="w-full bg-gray-100 dark:bg-[#20232B] pl-8 pr-3 py-1.5 rounded-full text-xs font-medium text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-cut-red/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-5">
                      {ramos
                        .filter(
                          (r) =>
                            r.sigla.toLowerCase().includes(searchRamo.toLowerCase()) ||
                            r.setor.toLowerCase().includes(searchRamo.toLowerCase()) ||
                            r.nome.toLowerCase().includes(searchRamo.toLowerCase())
                        )
                        .map((r) => (
                          <button
                            key={r.sigla}
                            onClick={() => setSelectedRamo(r.sigla)}
                            className={`py-2 px-2 rounded-xl font-semibold text-xs transition-all truncate cursor-pointer ${
                              selectedRamo === r.sigla
                                ? 'bg-cut-red text-white shadow-md scale-[1.03]'
                                : 'bg-gray-100 dark:bg-[#20232B] text-gray-700 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-700'
                            }`}
                          >
                            {r.sigla}
                          </button>
                        ))}
                    </div>
                  </div>

                  {ramoSel && (
                    <div className="bg-[#F8F8FA] dark:bg-[#20232B] rounded-2xl p-5 border border-gray-200/70 dark:border-zinc-700/80">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <div className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100">
                          {ramoSel.sigla} • {ramoSel.setor}
                        </div>
                        <span className="bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 border border-red-100 dark:border-red-900/50 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                          {ramoSel.entidades} entidades filiadas
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-zinc-400 mb-1 line-clamp-1">{ramoSel.nome}</div>
                      <div className="text-xs text-gray-600 dark:text-zinc-400 mb-4">
                        Presidência: <strong className="text-gray-900 dark:text-zinc-100 font-semibold">{ramoSel.presidente}</strong>
                      </div>
                      <button
                        onClick={() => alert(`Acessando portal do ramo ${ramoSel.sigla}...`)}
                        className="text-cut-red dark:text-red-400 text-xs font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        Acessar portal {ramoSel.sigla} <ExternalLink size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* ============================================================ */}
            {/* PARCEIROS COMPACTO (SÓ LOGOS) EM FORMATO SLIDER              */}
            {/* ============================================================ */}
            <section id="parceiros" className="py-6 border-t border-gray-200/90 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-4 gap-4">
                <h2 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100 flex items-center gap-2.5">
                  <span className="w-1.5 h-5 bg-cut-red rounded-full" />
                  Parceiros
                </h2>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => scrollRef(parceirosRef, 'left', 260)}
                    aria-label="Parceiros anteriores"
                    className="w-8 h-8 rounded-full bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:bg-cut-red hover:text-white hover:border-cut-red flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => scrollRef(parceirosRef, 'right', 260)}
                    aria-label="Próximos parceiros"
                    className="w-8 h-8 rounded-full bg-white dark:bg-[#181A20] border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 hover:bg-cut-red hover:text-white hover:border-cut-red flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div
                ref={parceirosRef}
                className="flex items-center gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar scroll-smooth"
              >
                {parceiros.map((p) => (
                  <a
                    key={p.sigla}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={p.nome}
                    aria-label={p.nome}
                    className="group shrink-0 snap-start w-40 sm:w-44 h-16 sm:h-[72px] bg-white rounded-xl border border-gray-200/80 dark:border-zinc-700 hover:border-cut-red/60 hover:shadow-md px-3.5 py-2.5 flex items-center justify-center transition-all duration-300"
                  >
                    <img
                      src={p.logo}
                      alt={p.sigla}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 select-none"
                    />
                  </a>
                ))}
              </div>
            </section>
          </main>
        </>
      )}

      {/* PLAYER DE VÍDEO CURTO */}
      {videoIdx !== null && (
        <VideoPlayer
          videos={videosCurtos}
          index={videoIdx}
          onChange={setVideoIdx}
          onClose={() => setVideoIdx(null)}
        />
      )}

      {/* ============================================================== */}
      {/* RODAPÉ EM VERMELHO ESCURO                                      */}
      {/* ============================================================== */}
      <footer className="bg-gradient-to-b from-cut-red-dark to-cut-red-deep text-white pt-14 pb-10 page-gutter border-t border-red-900/50">
        <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-sm">
          <div>
            <button onClick={() => goHome()} className="inline-block mb-3.5 cursor-pointer">
              <img
                src="/images/logo-cut-oficial.svg"
                alt="CUT Brasil - Central Única dos Trabalhadores"
                className="h-14 w-auto drop-shadow-sm"
              />
            </button>
            <p className="text-red-100/80 text-xs leading-relaxed">
              Central Única dos Trabalhadores. A maior central sindical da América Latina e a quinta maior do mundo.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-3 text-xs uppercase tracking-widest text-red-200">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-red-100/80">
              <li><button onClick={() => openPage('noticias', '/noticias')} className="hover:text-white cursor-pointer">Notícias</button></li>
              <li><button onClick={() => openPage('opiniao', '/artigos')} className="hover:text-white cursor-pointer">Artigos</button></li>
              <li><button onClick={() => goHome('#campanhas')} className="hover:text-white cursor-pointer">Campanhas</button></li>
              <li><button onClick={() => openPage('multimidia', '/multimidia')} className="hover:text-white cursor-pointer">Multimídia</button></li>
              <li><button onClick={() => goHome('#estaduais')} className="hover:text-white cursor-pointer">Estaduais</button></li>
              <li><button onClick={() => goHome('#ramos')} className="hover:text-white cursor-pointer">Ramos</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-3 text-xs uppercase tracking-widest text-red-200">
              Institucional
            </h4>
            <ul className="space-y-2 text-xs text-red-100/80">
              <li><button onClick={() => alert('Abrindo portal de Emissão de Boletos...')} className="hover:text-white cursor-pointer">Emissão de Boletos</button></li>
              <li><button onClick={() => alert('Redirecionando para o Webmail...')} className="hover:text-white cursor-pointer">Webmail Institucional</button></li>
              <li><button onClick={() => goHome('#institucional')} className="hover:text-white cursor-pointer">Fale com a Secretaria</button></li>
              <li><button onClick={() => goHome('#parceiros')} className="hover:text-white cursor-pointer">Parceiros</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-3 text-xs uppercase tracking-widest text-red-200">
              Redes Sociais
            </h4>
            <div className="flex flex-wrap items-center gap-2.5">
              {redesSociais.map((r) => (
                <a
                  key={r.id}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`CUT no ${r.nome}`}
                  title={r.nome}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/15 text-white border border-white/15 hover:bg-white hover:text-cut-red-dark hover:scale-110 transition-all"
                >
                  <SocialGlyph id={r.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full pt-6 border-t border-white/15 text-center text-xs text-red-200/75">
          © 2026 Central Única dos Trabalhadores (CUT Brasil). Todos os direitos reservados.
        </div>
      </footer>

      {/* ÍCONE FLUTUANTE DE ACESSIBILIDADE (COM MODO CLARO x ESCURO) */}
      <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3">
        {a11yOpen && (
          <div
            role="dialog"
            aria-label="Opções de acessibilidade"
            className="bg-white dark:bg-[#181A20] text-gray-900 dark:text-zinc-100 rounded-2xl shadow-2xl border border-gray-200 dark:border-zinc-700 p-4 w-64"
          >
            <div className="font-display font-bold text-sm mb-3">Acessibilidade</div>

            {/* Alternador Claro x Escuro */}
            <div className="mb-3">
              <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block mb-1.5">
                Tema de leitura
              </span>
              <div className="grid grid-cols-2 gap-1.5 bg-gray-100 dark:bg-[#20232B] p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setDarkMode(false)}
                  aria-pressed={!darkMode}
                  className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    !darkMode
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Sun size={13} className={!darkMode ? 'text-amber-500' : ''} /> Claro
                </button>
                <button
                  type="button"
                  onClick={() => setDarkMode(true)}
                  aria-pressed={darkMode}
                  className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    darkMode
                      ? 'bg-cut-red text-white shadow-sm'
                      : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900'
                  }`}
                >
                  <Moon size={13} /> Escuro
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium">Tamanho do texto</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setFontScale((s) => Math.max(85, s - 10))}
                  aria-label="Diminuir texto"
                  className="w-8 h-8 rounded-full bg-gray-100 dark:bg-[#20232B] hover:bg-cut-red hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <Minus size={14} />
                </button>
                <span className="text-xs font-semibold w-10 text-center">{fontScale}%</span>
                <button
                  onClick={() => setFontScale((s) => Math.min(140, s + 10))}
                  aria-label="Aumentar texto"
                  className="w-8 h-8 rounded-full bg-gray-100 dark:bg-[#20232B] hover:bg-cut-red hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <button
              onClick={() => setHighContrast((v) => !v)}
              aria-pressed={highContrast}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold mb-2 transition-colors cursor-pointer ${
                highContrast
                  ? 'bg-cut-red-deep text-white'
                  : 'bg-gray-100 dark:bg-[#20232B] hover:bg-gray-200 dark:hover:bg-zinc-700'
              }`}
            >
              <Contrast size={14} /> Alto contraste
            </button>
            <button
              onClick={() => {
                setFontScale(100);
                setHighContrast(false);
                setDarkMode(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-gray-100 dark:bg-[#20232B] hover:bg-gray-200 dark:hover:bg-zinc-700 cursor-pointer"
            >
              <RotateCcw size={14} /> Restaurar padrão
            </button>
          </div>
        )}
        <button
          onClick={() => setA11yOpen((v) => !v)}
          aria-label="Abrir opções de acessibilidade"
          aria-expanded={a11yOpen}
          className="w-13 h-13 p-3.5 rounded-full bg-blue-700 hover:bg-blue-800 text-white shadow-xl flex items-center justify-center border-2 border-white transition-transform hover:scale-110 cursor-pointer"
        >
          <Accessibility size={24} />
        </button>
      </div>
    </div>
  );
}
