import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Film, Image as ImageIcon, Play } from 'lucide-react';
import { multimediaItems, videosCurtos } from '../data/portalData';

export default function MultimidiaPage({ onBack, onOpenArticle, onOpenVideo }) {
  const [tab, setTab] = useState('todos'); // 'todos' | 'videos' | 'galeria'

  return (
    <main className="w-full page-gutter py-7">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-200/90">
        <nav aria-label="Navegação estrutural" className="flex items-center gap-2 text-xs text-gray-500">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-cut-red font-semibold hover:underline cursor-pointer"
          >
            <ArrowLeft size={14} /> Início
          </button>
          <ChevronRight size={13} className="text-gray-400" />
          <span className="uppercase tracking-wider font-semibold text-gray-700">Multimídia</span>
        </nav>
        <span className="text-xs text-gray-500 font-medium">
          {videosCurtos.length} vídeos curtos • {multimediaItems.length} registros em galeria
        </span>
      </div>

      {/* Cabeçalho + Abas */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <div className="flex items-center gap-2 text-cut-red text-xs font-semibold uppercase tracking-wider mb-1">
            <Film size={15} /> Vídeos &amp; Galeria
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
            Multimídia CUT
          </h1>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-white p-1 rounded-full border border-gray-200 shadow-sm w-fit">
          {[
            { id: 'todos', label: 'Tudo' },
            { id: 'videos', label: 'Vídeos curtos' },
            { id: 'galeria', label: 'Galeria & Registros' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                tab === t.id ? 'bg-cut-red text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Seção Vídeos Curtos */}
      {(tab === 'todos' || tab === 'videos') && (
        <section className="mb-10">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-1.5 h-5 bg-cut-red rounded-full" />
            <h2 className="font-display font-bold text-xl text-gray-900 flex items-center gap-2">
              <Film size={18} className="text-cut-red" /> Vídeos curtos (Shorts da CUT)
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {videosCurtos.map((v, idx) => (
              <button
                key={v.id}
                onClick={() => onOpenVideo(idx)}
                className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-gray-900 ring-2 ring-transparent hover:ring-cut-red/70 shadow-md hover:shadow-xl transition-all text-left cursor-pointer"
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
                  <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/60 flex items-center justify-center group-hover:scale-110 group-hover:bg-cut-red group-hover:border-cut-red transition-all shadow-md">
                    <Play size={19} fill="#fff" className="ml-0.5 text-white" />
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
      )}

      {/* Seção Galeria & Registros */}
      {(tab === 'todos' || tab === 'galeria') && (
        <section>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-1.5 h-5 bg-cut-red rounded-full" />
            <h2 className="font-display font-bold text-xl text-gray-900 flex items-center gap-2">
              <ImageIcon size={18} className="text-cut-red" /> Galeria &amp; Registros
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {multimediaItems.map((item) => (
              <article
                key={item.id}
                onClick={() => onOpenArticle(item)}
                className="group relative h-[320px] sm:h-[360px] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl ring-2 ring-transparent hover:ring-cut-red/60 transition-all duration-300 cursor-pointer flex flex-col justify-end"
              >
                <div className="img-hover absolute inset-0 w-full h-full">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 via-black/20 to-transparent z-[5] pointer-events-none" />

                <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                  <span className="bg-white text-gray-900 text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full shadow">
                    {item.category}
                  </span>
                  <span className="bg-black/60 backdrop-blur-sm text-white text-xs font-mono px-2.5 py-0.5 rounded-full">
                    {item.year}
                  </span>
                </div>

                <div className="p-5 relative z-10 photo-headline-overlay">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug photo-text-shadow">
                    {item.title}
                  </h3>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <span className="photo-accent-bar" />
                    <span className="photo-read-cta inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-white photo-text-shadow">
                      Ver conteúdo <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
