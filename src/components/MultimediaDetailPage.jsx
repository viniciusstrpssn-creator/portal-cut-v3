import { useState, useEffect } from 'react';
import {
  ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Share2, Check,
  Maximize2, X, Film, Play, Calendar, Image as ImageIcon
} from 'lucide-react';
import { multimediaItems, videosCurtos } from '../data/portalData';

export default function MultimediaDetailPage({
  item,
  onBackHome,
  onBackMultimidia,
  onOpenMultimedia,
  onOpenVideo,
}) {
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentIndex = multimediaItems.findIndex((m) => m.id === item.id);
  const prevItem =
    currentIndex >= 0
      ? multimediaItems[(currentIndex - 1 + multimediaItems.length) % multimediaItems.length]
      : null;
  const nextItem =
    currentIndex >= 0
      ? multimediaItems[(currentIndex + 1) % multimediaItems.length]
      : null;
  const otherItems = multimediaItems.filter((m) => m.id !== item.id);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* fallback silencioso */
    }
  };

  return (
    <main className="w-full page-gutter py-7">
      {/* Breadcrumb exclusivo de Multimídia */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-200/90 dark:border-zinc-800">
        <nav aria-label="Navegação estrutural" className="flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-400">
          <button
            onClick={onBackHome}
            className="hover:text-cut-red dark:hover:text-red-400 transition-colors cursor-pointer font-medium"
          >
            Início
          </button>
          <ChevronRight size={13} className="text-gray-400" />
          <button
            onClick={onBackMultimidia}
            className="text-cut-red dark:text-red-400 font-semibold hover:underline cursor-pointer"
          >
            Multimídia
          </button>
          <ChevronRight size={13} className="text-gray-400" />
          <span className="uppercase tracking-wider font-semibold text-gray-700 dark:text-zinc-300">{item.category}</span>
        </nav>

        <button
          onClick={onBackMultimidia}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:text-cut-red dark:hover:text-red-400 transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} /> Ver toda a galeria Multimídia
        </button>
      </div>

      {/* PALCO PRINCIPAL FULL-WIDTH — 16:9 */}
      <section className="bg-white dark:bg-[#181A20] rounded-3xl border border-gray-200/80 dark:border-zinc-800 shadow-sm overflow-hidden mb-10 transition-colors">
        {/* Visualizador da Mídia em proporção 16:9 */}
        <div className="relative bg-[#141416] aspect-video w-full max-h-[72vh] overflow-hidden group">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover select-none"
          />

          {/* Selos no topo esquerdo */}
          <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
            <span className="bg-cut-red text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
              {item.category}
            </span>
            {item.year && (
              <span className="bg-black/65 backdrop-blur-md text-white text-xs font-mono px-3 py-1 rounded-full border border-white/15 inline-flex items-center gap-1.5">
                <Calendar size={12} /> {item.year}
              </span>
            )}
          </div>

          {/* Botão Ampliar em Tela Cheia */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Ampliar mídia em tela cheia"
            className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 bg-black/65 hover:bg-cut-red backdrop-blur-md text-white text-xs font-semibold px-3.5 py-2 rounded-full border border-white/15 transition-colors cursor-pointer"
          >
            <Maximize2 size={14} />
            <span className="hidden sm:inline">Tela cheia</span>
          </button>

          {/* Navegação Anterior / Próximo item da galeria */}
          {prevItem && (
            <button
              type="button"
              onClick={() => onOpenMultimedia(prevItem)}
              aria-label="Item multimídia anterior"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-cut-red text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {nextItem && (
            <button
              type="button"
              onClick={() => onOpenMultimedia(nextItem)}
              aria-label="Próximo item multimídia"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-cut-red text-white border border-white/20 flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        {/* Ficha de Informações da Mídia (enxuta e focada) */}
        <div className="p-6 sm:p-8 lg:p-9">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-gray-500 dark:text-zinc-400 font-medium">
                <span className="inline-flex items-center gap-1 text-cut-red dark:text-red-400 font-semibold">
                  <ImageIcon size={14} /> {item.duration || 'Multimídia CUT'}
                </span>
                <span>•</span>
                <span>{item.photoCredit}</span>
              </div>

              <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-gray-900 dark:text-white leading-tight">
                {item.title}
              </h1>

              <p className="text-gray-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
                {item.text}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 bg-cut-red hover:bg-cut-red-dark text-white px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
              >
                <Maximize2 size={14} /> Ampliar mídia
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 bg-gray-100 dark:bg-[#20232B] hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-800 dark:text-zinc-200 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
              >
                {copied ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
                <span>{copied ? 'Link copiado' : 'Compartilhar'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIS EM MULTIMÍDIA (16:9 + TÍTULO FORA DA FOTO) */}
      <section className="mb-10">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-display font-bold text-xl text-gray-900 dark:text-zinc-100 flex items-center gap-2.5">
            <span className="w-1.5 h-6 bg-cut-red rounded-full" />
            Mais em Multimídia
          </h2>
          <button
            onClick={onBackMultimidia}
            className="text-xs font-semibold text-cut-red dark:text-red-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Ver galeria completa <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {otherItems.map((m) => (
            <article
              key={m.id}
              onClick={() => onOpenMultimedia(m)}
              className="group bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-cut-red/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-zinc-900">
                <div className="img-hover w-full h-full">
                  <img src={m.image} alt={m.title} className="w-full h-full object-cover" />
                </div>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-cut-red transition-all duration-500 z-10" />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cut-red dark:text-red-400">
                      {m.category}
                    </span>
                    <span className="text-xs font-mono text-gray-400 dark:text-zinc-500">
                      {m.year}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-zinc-100 group-hover:text-cut-red dark:group-hover:text-red-400 leading-snug transition-colors">
                    {m.title}
                  </h3>
                </div>
                <div className="mt-4 pt-2.5 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-cut-red dark:text-red-400">
                  <span>Abrir mídia</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SHORTS DA CUT (VÍDEOS CURTOS DENTRO DA EXPERIÊNCIA MULTIMÍDIA) */}
      <section className="rounded-[1.75rem] bg-gradient-to-br from-[#7A1116] via-[#590C10] to-[#3B070A] text-white p-6 md:p-8 shadow-lg">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 text-red-200 text-[11px] font-semibold uppercase tracking-widest mb-1">
              <Film size={14} /> Shorts da CUT
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl">Vídeos curtos</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {videosCurtos.map((v, idx) => (
            <button
              key={v.id}
              onClick={() => onOpenVideo(idx)}
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-black ring-1 ring-white/20 hover:ring-white shadow-lg transition-all text-left cursor-pointer"
            >
              <div className="img-hover absolute inset-0 w-full h-full">
                {v.video ? (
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
                ) : (
                  <img src={v.image} alt={v.title} className="w-full h-full object-cover" />
                )}
              </div>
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
                <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/60 flex items-center justify-center group-hover:scale-110 group-hover:bg-cut-red group-hover:border-cut-red transition-all shadow-md">
                  <Play size={18} fill="#fff" className="ml-0.5 text-white" />
                </div>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-3.5 z-10 photo-headline-overlay">
                <div className="text-white font-display font-semibold text-sm leading-snug photo-text-shadow">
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

      {/* LIGHTBOX TELA CHEIA */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Fechar tela cheia"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-cut-red text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={22} />
          </button>

          <img
            src={item.image}
            alt={item.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-[94vw] object-contain rounded-xl shadow-2xl"
          />

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-4 text-center max-w-2xl text-white"
          >
            <div className="font-display font-bold text-base sm:text-lg">{item.title}</div>
            <div className="text-xs text-gray-300 mt-1">
              {item.category} • {item.year} • {item.photoCredit}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
