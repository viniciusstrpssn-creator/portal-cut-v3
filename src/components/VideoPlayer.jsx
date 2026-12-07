import { useEffect, useState } from 'react';
import {
  X, ChevronUp, ChevronDown, Volume2, VolumeX, Play, Heart, MessageCircle, Share2, Pause
} from 'lucide-react';

const VIDEO_DURATION_MS = 15000;

export default function VideoPlayer({ videos, index, onChange, onClose }) {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setProgress(0);
    setLiked(false);
    setPlaying(true);
  }, [index]);

  useEffect(() => {
    if (!playing) return undefined;
    const t = setInterval(() => {
      setProgress((p) => {
        const next = p + 100 / (VIDEO_DURATION_MS / 100);
        if (next >= 100) {
          if (index < videos.length - 1) onChange(index + 1);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(t);
  }, [playing, index, videos.length, onChange]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown' && index < videos.length - 1) onChange(index + 1);
      if (e.key === 'ArrowUp' && index > 0) onChange(index - 1);
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, videos.length, onChange, onClose]);

  const secs = Math.round((progress / 100) * (VIDEO_DURATION_MS / 1000));
  const total = VIDEO_DURATION_MS / 1000;
  const fmt = (s) => `0:${String(s).padStart(2, '0')}`;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-xl flex items-center justify-center p-0 sm:p-3"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Fechar vídeo"
        className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-cut-red text-white flex items-center justify-center transition-colors"
      >
        <X size={22} />
      </button>

      <div
        className="hidden sm:flex absolute right-4 lg:right-[calc(50%-18rem)] top-1/2 -translate-y-1/2 z-20 flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => onChange(index - 1)}
          disabled={index === 0}
          aria-label="Vídeo anterior"
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 disabled:opacity-30 text-white flex items-center justify-center"
        >
          <ChevronUp size={22} />
        </button>
        <button
          onClick={() => onChange(index + 1)}
          disabled={index === videos.length - 1}
          aria-label="Próximo vídeo"
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 disabled:opacity-30 text-white flex items-center justify-center"
        >
          <ChevronDown size={22} />
        </button>
      </div>

      <div
        className="relative w-full h-full sm:w-auto sm:h-[min(92vh,820px)] sm:aspect-[9/16] sm:max-w-full sm:rounded-[2rem] overflow-hidden touch-pan-x shadow-2xl bg-black border border-white/10"
        onClick={(e) => {
          e.stopPropagation();
          setPlaying((p) => !p);
        }}
        onTouchStart={(e) => {
          e.currentTarget.dataset.y = e.touches[0].clientY;
        }}
        onTouchEnd={(e) => {
          const dy = e.changedTouches[0].clientY - Number(e.currentTarget.dataset.y);
          if (dy < -60 && index < videos.length - 1) onChange(index + 1);
          if (dy > 60 && index > 0) onChange(index - 1);
        }}
      >
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translateY(-${index * 100}%)`,
            transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {videos.map((x, i) => (
            <div key={x.id} className="absolute inset-x-0 h-full overflow-hidden" style={{ top: `${i * 100}%` }}>
              <img
                src={x.image}
                alt={x.title}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  transform: `scale(${i === index ? 1.04 + progress / 1000 : 1.04})`,
                  transition: 'transform 0.1s linear',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/50" />

              <div className="absolute top-8 left-4 z-10 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-cut-red border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">
                  CUT
                </div>
                <div>
                  <div className="text-white text-sm font-bold leading-none">@cutbrasil</div>
                  <div className="text-white/75 text-[11px]">{x.tag}</div>
                </div>
              </div>

              <div className="absolute bottom-[7.5rem] inset-x-0 px-5 pr-20 z-10">
                <h3 className="text-white font-display font-bold text-xl leading-snug mb-2 photo-text-shadow">
                  {x.title}
                </h3>
                <p className="text-white/85 text-xs leading-relaxed line-clamp-2">{x.caption}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute top-3 inset-x-3 flex gap-1 z-10">
          {videos.map((x, i) => (
            <div key={x.id} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
              <div
                className="h-full bg-white"
                style={{ width: i < index ? '100%' : i === index ? `${progress}%` : '0%' }}
              />
            </div>
          ))}
        </div>

        <div className="absolute top-8 inset-x-4 z-10 flex items-center justify-between">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMuted((m) => !m);
            }}
            aria-label={muted ? 'Ativar som' : 'Silenciar'}
            className="ml-auto w-9 h-9 mr-11 sm:mr-0 rounded-full bg-black/40 text-white flex items-center justify-center"
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>

        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="w-20 h-20 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center">
              <Play size={34} fill="#fff" className="ml-1.5 text-white" />
            </div>
          </div>
        )}

        <div
          className="absolute right-3 bottom-28 z-10 flex flex-col items-center gap-5 text-white"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => setLiked((l) => !l)} className="flex flex-col items-center gap-1" aria-label="Curtir">
            <span className={`w-11 h-11 rounded-full flex items-center justify-center ${liked ? 'bg-cut-red' : 'bg-black/40'}`}>
              <Heart size={20} fill={liked ? '#fff' : 'none'} />
            </span>
            <span className="text-[11px] font-semibold">{liked ? '12,4 mil' : '12,3 mil'}</span>
          </button>
          <button className="flex flex-col items-center gap-1" aria-label="Comentários">
            <span className="w-11 h-11 rounded-full bg-black/40 flex items-center justify-center">
              <MessageCircle size={20} />
            </span>
            <span className="text-[11px] font-semibold">348</span>
          </button>
          <button className="flex flex-col items-center gap-1" aria-label="Compartilhar">
            <span className="w-11 h-11 rounded-full bg-black/40 flex items-center justify-center">
              <Share2 size={20} />
            </span>
            <span className="text-[11px] font-semibold">Enviar</span>
          </button>
        </div>

        <div className="absolute bottom-0 inset-x-0 p-5 pr-20 z-10">
          <div className="flex items-center justify-between text-[11px] text-white/75 font-mono mb-1">
            <span>{fmt(secs)}</span>
            <span>{fmt(total)}</span>
          </div>
          <div className="h-1 rounded-full bg-white/30 overflow-hidden">
            <div className="h-full bg-cut-red" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-white/65">
            <Pause size={11} /> Toque para pausar • deslize para trocar
          </div>
        </div>
      </div>
    </div>
  );
}
