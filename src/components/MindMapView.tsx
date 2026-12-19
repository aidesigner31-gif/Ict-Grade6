import React, { useEffect, useRef, useState } from 'react';
import { Download, Maximize2, Minimize2, Network } from 'lucide-react';
import { Language, Lesson } from '../types/academy';
import { UI_COPY, t } from '../data/translations';

interface MindMapViewProps {
  lesson: Lesson;
  lang: Language;
  onInteract: () => void;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

export const MindMapView: React.FC<MindMapViewProps> = ({ lesson, lang, onInteract, onSfx }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [full, setFull] = useState(false);
  const [activeNode, setActiveNode] = useState<{ label: string; info: string }>({
    label: t(lesson.mindMap.center, lang),
    info: t(lesson.summary, lang).slice(0, 180) + '…',
  });

  useEffect(() => {
    const initial: Record<number, boolean> = {};
    lesson.mindMap.branches.forEach((_, idx) => {
      initial[idx] = true;
    });
    setExpanded(initial);
    setActiveNode({
      label: t(lesson.mindMap.center, lang),
      info: t(lesson.summary, lang).slice(0, 180) + '…',
    });
  }, [lesson, lang]);

  const W = 780;
  const H = full ? 480 : 370;
  const cx = W / 2;
  const cy = H / 2;
  const angles = [-Math.PI * 0.78, 0, Math.PI * 0.78];

  const toggleAll = () => {
    const anyClosed = lesson.mindMap.branches.some((_, i) => !expanded[i]);
    const next: Record<number, boolean> = {};
    lesson.mindMap.branches.forEach((_, i) => {
      next[i] = anyClosed;
    });
    setExpanded(next);
    onSfx('click');
  };

  const exportPng = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const xml = new XMLSerializer().serializeToString(svgEl);
    const img = new Image();
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1400;
      canvas.height = 700;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const link = document.createElement('a');
        link.download = `mindmap-u${lesson.unit}-l${lesson.num}-${lang}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
      URL.revokeObjectURL(url);
      onSfx('win');
    };
    img.src = url;
  };

  return (
    <div className="sticker-card p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-[#7c52aa]" />
            <h3 className="text-lg font-extrabold text-[#2e1a28] m-0">{t(UI_COPY.lesson.mindMapTitle, lang)}</h3>
          </div>
          <p className="text-sm text-[#604868] m-0 mt-1">{t(UI_COPY.lesson.mindMapSub, lang)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={toggleAll}
            className="px-3.5 py-2 rounded-full bg-[#f8eef8] text-[#2e1a28] text-xs font-bold hover:bg-[#ebd8ee] transition cursor-pointer whitespace-nowrap"
          >
            {t(UI_COPY.lesson.toggleBranches, lang)}
          </button>
          <button
            type="button"
            onClick={() => setFull((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#7c52aa] text-white text-xs font-bold hover:opacity-90 transition cursor-pointer whitespace-nowrap"
          >
            {full ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{full ? t(UI_COPY.lesson.normalView, lang) : t(UI_COPY.lesson.expandView, lang)}</span>
          </button>
          <button
            type="button"
            onClick={exportPng}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0096cc] text-white text-xs font-bold hover:opacity-90 transition cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t(UI_COPY.lesson.exportPng, lang)}</span>
          </button>
        </div>
      </div>

      <div className="bg-[#f8eef8] rounded-2xl p-3 space-y-3">
        <div className="bg-white rounded-xl overflow-auto shadow-sm">
          <svg
            ref={svgRef}
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            style={{ minHeight: `${H}px` }}
          >
            <rect width={W} height={H} fill="#ffffff" />
            {lesson.mindMap.branches.map((br, bIdx) => {
              const ang = angles[bIdx] ?? bIdx * 2.1;
              const bx = cx + Math.cos(ang) * 180;
              const by = cy + Math.sin(ang) * 105;
              const isOpen = !!expanded[bIdx];
              const count = br.children.length;

              return (
                <g key={bIdx}>
                  <path
                    d={`M ${cx} ${cy} Q ${(cx + bx) / 2} ${cy} ${bx} ${by}`}
                    stroke={br.color}
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {isOpen &&
                    br.children.map((ch, cIdx) => {
                      const spread = count === 1 ? 0 : (cIdx - (count - 1) / 2) * 0.56;
                      const subAng = ang + spread;
                      const sx = Math.max(85, Math.min(W - 85, bx + Math.cos(subAng) * 145));
                      const sy = Math.max(32, Math.min(H - 32, by + Math.sin(subAng) * 80));
                      return (
                        <g key={cIdx}>
                          <path
                            d={`M ${bx} ${by} Q ${(bx + sx) / 2} ${by} ${sx} ${sy}`}
                            stroke={br.color}
                            strokeWidth="2.5"
                            strokeDasharray="6 4"
                            fill="none"
                          />
                          <g
                            className="cursor-pointer"
                            onClick={() => {
                              setActiveNode({ label: t(ch.label, lang), info: t(ch.info, lang) });
                              onInteract();
                              onSfx('ok');
                            }}
                          >
                            <rect
                              x={sx - 76}
                              y={sy - 20}
                              width={152}
                              height={40}
                              rx={20}
                              fill="#ffffff"
                              stroke={br.color}
                              strokeWidth="2.5"
                            />
                            <text
                              x={sx}
                              y={sy + 5}
                              textAnchor="middle"
                              fill="#2e1a28"
                              fontFamily="Cairo, DM Sans, sans-serif"
                              fontSize="12.5"
                              fontWeight="700"
                            >
                              {t(ch.label, lang)}
                            </text>
                          </g>
                        </g>
                      );
                    })}

                  <g
                    className="cursor-pointer"
                    onClick={() => {
                      setExpanded((prev) => ({ ...prev, [bIdx]: !prev[bIdx] }));
                      setActiveNode({
                        label: t(br.title, lang),
                        info: br.children.map((c) => t(c.label, lang)).join(lang === 'ar' ? ' · ' : ' · '),
                      });
                      onInteract();
                      onSfx('click');
                    }}
                  >
                    <rect x={bx - 80} y={by - 22} width={160} height={44} rx={22} fill={br.color} />
                    <text
                      x={bx}
                      y={by + 5}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontFamily="Cairo, DM Sans, sans-serif"
                      fontSize="13.5"
                      fontWeight="800"
                    >
                      {t(br.title, lang)} {isOpen ? '−' : '+'}
                    </text>
                  </g>
                </g>
              );
            })}

            <g
              className="cursor-pointer"
              onClick={() => {
                setActiveNode({
                  label: t(lesson.mindMap.center, lang),
                  info: t(lesson.summary, lang),
                });
                onSfx('click');
              }}
            >
              <rect x={cx - 102} y={cy - 28} width={204} height={56} rx={28} fill="#2e1a28" />
              <text
                x={cx}
                y={cy + 6}
                textAnchor="middle"
                fill="#ffffff"
                fontFamily="Cairo, DM Sans, sans-serif"
                fontSize="14.5"
                fontWeight="900"
              >
                {t(lesson.mindMap.center, lang)}
              </text>
            </g>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="text-sm font-extrabold text-[#c2207f]">{activeNode.label}</div>
          <p className="text-sm text-[#2e1a28] m-0 mt-1 leading-relaxed">{activeNode.info}</p>
        </div>
      </div>
    </div>
  );
};
