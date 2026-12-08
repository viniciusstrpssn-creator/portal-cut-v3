import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Search, Newspaper } from 'lucide-react';
import {
  destaquesSlider,
  secundarias,
  relacionadas,
  maisLidas,
  ultimasNoticias,
  gradeMateriasPool,
} from '../data/portalData';

export default function NoticiasPage({ onBack, onOpenArticle }) {
  const [selectedCat, setSelectedCat] = useState('Todas');
  const [query, setQuery] = useState('');

  // Consolida todas as notícias reais já existentes no portal sem duplicatas de título
  const allNews = useMemo(() => {
    const raw = [
      ...destaquesSlider,
      ...secundarias,
      ...relacionadas,
      ...ultimasNoticias,
      ...gradeMateriasPool,
      ...maisLidas,
    ];
    const seen = new Set();
    return raw.filter((item) => {
      const key = item.title.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(allNews.map((n) => n.category)));
    return ['Todas', ...cats];
  }, [allNews]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allNews.filter((item) => {
      const matchCat = selectedCat === 'Todas' || item.category === selectedCat;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.text && item.text.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [allNews, selectedCat, query]);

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
          <span className="uppercase tracking-wider font-semibold text-gray-700">Notícias</span>
        </nav>
        <span className="text-xs text-gray-500 font-medium">
          {filtered.length} {filtered.length === 1 ? 'matéria encontrada' : 'matérias encontradas'}
        </span>
      </div>

      {/* Cabeçalho + Busca interna */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-cut-red text-xs font-semibold uppercase tracking-wider mb-1">
            <Newspaper size={15} /> Cobertura Nacional
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900">
            Todas as Notícias
          </h1>
        </div>

        <div className="relative w-full md:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar matérias por tema..."
            aria-label="Filtrar matérias"
            className="w-full bg-white border border-gray-200 rounded-full pl-9 pr-4 py-2 text-xs font-medium text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-cut-red/30 focus:border-cut-red"
          />
        </div>
      </div>

      {/* Filtros por Categoria */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
              selectedCat === cat
                ? 'bg-cut-red text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-cut-red hover:text-cut-red'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grade de Matérias */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <article
              key={item.slug}
              onClick={() => onOpenArticle(item)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-cut-red/50 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <div className="img-hover w-full h-full">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <span className="absolute top-3 left-3 z-10 bg-cut-red text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full photo-tag-shadow">
                  {item.category}
                </span>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-cut-red transition-all duration-500 z-10" />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-gray-400 block mb-1.5">
                    {item.hora ? `${item.hora} • ` : ''}
                    {item.readTime}
                  </span>
                  <h2 className="font-display font-semibold text-[15px] md:text-[16px] text-gray-900 leading-snug group-hover:text-cut-red transition-colors">
                    {item.title}
                  </h2>
                </div>
                <div className="mt-4 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px] font-medium text-cut-red">
                  <span>Ler matéria</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-gray-200 p-10 text-center">
          <p className="text-sm text-gray-600 mb-3">
            Nenhuma matéria encontrada para esse filtro.
          </p>
          <button
            onClick={() => {
              setSelectedCat('Todas');
              setQuery('');
            }}
            className="bg-cut-red text-white px-5 py-2 rounded-full text-xs font-semibold cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </main>
  );
}
