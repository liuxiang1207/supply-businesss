import React from 'react';
import { motion } from 'motion/react';

type AnimatedPageVisualProps = {
  title: string;
  subtitle: string;
  image: string;
  tone?: 'blue' | 'amber' | 'emerald' | 'rose';
  stats?: Array<{ label: string; value: string }>;
};

const toneMap = {
  blue: {
    line: '#38bdf8',
    pulse: 'bg-sky-300',
    badge: 'text-sky-100 border-sky-300/25 bg-sky-400/10',
  },
  amber: {
    line: '#f59e0b',
    pulse: 'bg-amber-300',
    badge: 'text-amber-100 border-amber-300/25 bg-amber-400/10',
  },
  emerald: {
    line: '#34d399',
    pulse: 'bg-emerald-300',
    badge: 'text-emerald-100 border-emerald-300/25 bg-emerald-400/10',
  },
  rose: {
    line: '#fb7185',
    pulse: 'bg-rose-300',
    badge: 'text-rose-100 border-rose-300/25 bg-rose-400/10',
  },
};

export default function AnimatedPageVisual({ title, subtitle, image, tone = 'blue', stats = [] }: AnimatedPageVisualProps) {
  const colors = toneMap[tone];

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-[28px] border border-[#242c3d] bg-[#071426] min-h-[220px]"
    >
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-48 transition-transform duration-700 hover:scale-105" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,11,22,0.92)_0%,rgba(7,20,38,0.76)_48%,rgba(7,20,38,0.28)_100%)]" />
      <div className="absolute inset-0 page-visual-grid opacity-30" />
      <svg className="absolute inset-0 h-full w-full opacity-80" viewBox="0 0 1200 360" preserveAspectRatio="none">
        <g className="page-visual-routes" fill="none" strokeLinecap="round">
          <path d="M80 250 C280 95, 430 275, 610 145 S920 72, 1110 180" stroke={colors.line} strokeWidth="3" />
          <path d="M120 125 C320 220, 515 85, 700 205 S975 260, 1140 95" stroke={colors.line} strokeWidth="1.6" opacity="0.55" />
        </g>
      </svg>

      <div className="relative z-10 grid min-h-[220px] grid-cols-1 gap-6 p-5 lg:grid-cols-12 lg:p-6">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className={`inline-flex w-fit items-center rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] ${colors.badge}`}>
            Dynamic Visual Layer
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-white">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">{subtitle}</p>
        </div>

        <div className="lg:col-span-5 flex items-end justify-start lg:justify-end">
          <div className="grid w-full max-w-md grid-cols-3 gap-2">
            {(stats.length ? stats : [
              { label: '在线节点', value: '68' },
              { label: '预警中', value: '17' },
              { label: '命中率', value: '93%' },
            ]).map((item, index) => (
              <motion.div
                key={item.label}
                animate={{ y: [0, -4, 0], opacity: [0.78, 1, 0.78] }}
                transition={{ duration: 3.4, delay: index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-2xl border border-white/10 bg-slate-950/45 p-3 backdrop-blur-md"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${colors.pulse} animate-pulse`} />
                  <span className="text-[10px] uppercase tracking-[0.14em] text-slate-400">{item.label}</span>
                </div>
                <div className="mt-2 text-xl font-semibold text-white">{item.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
