import { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft, Clock, Share2, Check, ChevronRight, TrendingUp, ExternalLink, Newspaper, Quote
} from 'lucide-react';
import { ultimasNoticias, indicadoresEconomicos, relacionadas, findArticleById } from '../data/portalData';

export default function ArticlePage({ article, onBack, onOpenArticle }) {
  const [copied, setCopied] = useState(false);
  const asideRef = useRef(null);
  const [asideStickyTop, setAsideStickyTop] = useState(null);

  useEffect(() => {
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
  }, [article.slug]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* fallback silencioso */
    }
  };

  const explicitRelated = (article.relatedIds || [])
    .map((id) => findArticleById(id))
    .filter((r) => r && r.slug !== article.slug);
  const relatedList =
    explicitRelated.length > 0
      ? explicitRelated.slice(0, 3)
      : relacionadas.filter((r) => r.slug !== article.slug).slice(0, 3);

  return (
    <main className="w-full page-gutter py-7">
      {/* Breadcrumb + Botão Voltar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-200/90 dark:border-zinc-800">
        <nav aria-label="Navegação estrutural" className="flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-400">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-cut-red dark:text-red-400 font-semibold hover:underline cursor-pointer"
          >
            <ArrowLeft size={14} /> Início
          </button>
          <ChevronRight size={13} className="text-gray-400" />
          <span className="uppercase tracking-wider font-semibold text-gray-700 dark:text-zinc-300">{article.category}</span>
        </nav>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* COLUNA DA MATÉRIA COMPLETA */}
        <article className="xl:col-span-8 bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-6 sm:p-8 lg:p-10 transition-colors">
          {/* Categoria & Etiqueta */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="bg-cut-red text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
              {article.category}
            </span>
            {article.isOpinion && (
              <span className="bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 border border-red-200 dark:border-red-900/60 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                Artigos
              </span>
            )}
          </div>

          {/* Manchete Principal */}
          <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.35rem] text-gray-900 dark:text-white leading-[1.2] tracking-tight mb-5">
            {article.title}
          </h1>

          {/* Box de Colunista (se for Artigo) ou Metadados da Redação */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-6 border-y border-gray-100 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              {article.isOpinion ? (
                <div
                  className={`w-11 h-11 rounded-full ${article.avatarColor || 'bg-cut-red'} text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-sm`}
                >
                  {article.initials || 'CUT'}
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-950/50 text-cut-red dark:text-red-400 font-display font-bold text-xs flex items-center justify-center shrink-0 border border-red-100 dark:border-red-900/50">
                  CUT
                </div>
              )}
              <div>
                <div className="text-sm font-semibold text-gray-900 dark:text-zinc-100">{article.author}</div>
                <div className="text-xs text-gray-500 dark:text-zinc-400 flex flex-wrap items-center gap-2">
                  <span>{article.authorRole}</span>
                  <span>•</span>
                  <span>{article.publishedAt}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-zinc-300 bg-gray-50 dark:bg-[#20232B] px-3 py-1.5 rounded-full border border-gray-200/70 dark:border-zinc-700">
                <Clock size={13} /> {article.readTime}
              </span>
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-gray-100 dark:bg-[#20232B] hover:bg-cut-red hover:text-white text-gray-700 dark:text-zinc-200 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                {copied ? <Check size={13} /> : <Share2 size={13} />}
                <span>{copied ? 'Link copiado' : 'Compartilhar'}</span>
              </button>
            </div>
          </div>

          {/* Foto Principal (16:9 padronizada) */}
          {article.image && (
            <figure className="mb-7">
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-zinc-900 shadow-sm">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-gray-500 dark:text-zinc-400 flex items-center justify-between gap-2">
                <span>{article.title}</span>
                <span className="shrink-0 font-medium text-gray-400 dark:text-zinc-500">{article.photoCredit}</span>
              </figcaption>
            </figure>
          )}

          {/* Corpo Editorial da Matéria */}
          <div className="space-y-5 text-gray-700 dark:text-zinc-300 text-[15px] sm:text-base leading-[1.85] font-normal">
            {article.paragraphs.map((p, idx) => (
              <div key={idx}>
                <p className={idx === 0 ? 'text-gray-900 dark:text-white font-medium text-base sm:text-[17px]' : ''}>
                  {p}
                </p>
                {idx === 1 && article.pullQuote && (
                  <blockquote className="my-7 pl-5 pr-4 py-4 border-l-4 border-cut-red bg-red-50/50 dark:bg-red-950/30 rounded-r-2xl">
                    <Quote size={20} className="text-cut-red/40 mb-1.5" />
                    <p className="font-serif italic text-lg sm:text-xl text-gray-900 dark:text-zinc-100 leading-relaxed">
                      {article.pullQuote}
                    </p>
                  </blockquote>
                )}
              </div>
            ))}
          </div>

          {/* Tags da Matéria */}
          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-zinc-800 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mr-1">Temas:</span>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium bg-gray-100 dark:bg-[#20232B] text-gray-700 dark:text-zinc-300 px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Matérias Relacionadas ao final do artigo (16:9) */}
          <div className="mt-10 pt-8 border-t border-gray-200 dark:border-zinc-800">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-1.5 h-5 bg-cut-red rounded-full" />
              <h2 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100">Veja Também</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedList.map((rel) => (
                <article
                  key={rel.id}
                  onClick={() => onOpenArticle(rel)}
                  className="group cursor-pointer rounded-2xl overflow-hidden border border-gray-200/80 dark:border-zinc-800 bg-[#FAFAFC] dark:bg-[#20232B] hover:border-cut-red hover:shadow-md transition-all flex flex-col"
                >
                  <div className="aspect-video w-full overflow-hidden relative bg-gray-100 dark:bg-zinc-900">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5 flex-1">
                    <span className="text-[10px] font-bold uppercase text-cut-red dark:text-red-400 tracking-wider block mb-1">
                      {rel.category}
                    </span>
                    <h3 className="font-display font-semibold text-sm text-gray-900 dark:text-zinc-100 group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors leading-snug">
                      {rel.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Botão Voltar no rodapé da matéria */}
          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-zinc-800">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 bg-cut-red hover:bg-cut-red-dark text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} /> Voltar para a capa do Portal CUT
            </button>
          </div>
        </article>

        {/* SIDEBAR DA PÁGINA DE MATÉRIA (sticky pelo final no desktop) */}
        <aside
          ref={asideRef}
          style={asideStickyTop !== null ? { top: `${asideStickyTop}px` } : undefined}
          className="xl:col-span-4 space-y-6 xl:sticky xl:self-start"
        >
          {/* Últimas Notícias (sem horário/tempo de postagem) */}
          <div className="bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-6 transition-colors">
            <div className="flex items-center gap-2 mb-4 text-cut-red">
              <Newspaper size={18} />
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100">Últimas notícias</h3>
            </div>
            <ul className="divide-y divide-gray-100 dark:divide-zinc-800">
              {ultimasNoticias.slice(0, 5).map((u) => (
                <li key={u.id} className="py-3 first:pt-0 last:pb-0">
                  <button
                    onClick={() => onOpenArticle(u)}
                    className="group text-left w-full cursor-pointer"
                  >
                    <div className="text-[11px] mb-1">
                      <span className="text-cut-red dark:text-red-400 font-bold uppercase tracking-wider">{u.category}</span>
                    </div>
                    <h4 className="font-display font-semibold text-sm text-gray-800 dark:text-zinc-200 group-hover:text-cut-red dark:group-hover:text-red-400 transition-colors leading-snug">
                      {u.title}
                    </h4>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Indicadores Econômicos (oculto no celular/mobile para leitura mais limpa — cor igual à v1) */}
          <div className="hidden lg:block bg-cut-dark dark:bg-[#181A20] text-white rounded-3xl shadow-sm p-6 border border-transparent dark:border-zinc-800">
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
        </aside>
      </div>
    </main>
  );
}
