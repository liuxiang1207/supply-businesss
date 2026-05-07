import React from 'react';
import { ArrowUpRight, BarChart3, MapPinned, Radar, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import GlobalAlertMap from '../components/GlobalAlertMap';
import AnimatedPageVisual from '../components/AnimatedPageVisual';

type UnifiedRiskConsoleViewProps = {
  title: string;
  subtitle: string;
  accentLabel: string;
  hideHeader?: boolean;
};

const statusCards = [
  { label: '高风险', value: '12', tone: 'text-red-400' },
  { label: '中风险', value: '26', tone: 'text-amber-400' },
  { label: '低风险', value: '41', tone: 'text-emerald-400' },
  { label: '活跃节点', value: '68', tone: 'text-sky-400' },
];

const signalRows = [
  { name: '南海航线', note: '风暴 / 拥堵叠加', level: '高' },
  { name: '中欧干线', note: '铁路检修', level: '中' },
  { name: '美西港口群', note: '劳资谈判', level: '中' },
];

const forecastRows = [
  { label: '24h', value: '6.9', trend: '+0.6' },
  { label: '48h', value: '6.3', trend: '+0.2' },
  { label: '72h', value: '5.8', trend: '-0.3' },
];

const actionRows = [
  { title: '高危航线自动升级', state: '启用' },
  { title: '港口拥堵超阈值', state: '启用' },
  { title: '供应商异常触发', state: '待确认' },
];

export default function UnifiedRiskConsoleView({ title, subtitle, accentLabel, hideHeader = false }: UnifiedRiskConsoleViewProps) {
  return (
    <div className="min-h-full bg-[#0a0e18] px-4 py-4 lg:px-5 lg:py-5">
      <div className="mx-auto max-w-[1600px] space-y-5">
        {!hideHeader && (
          <header className="rounded-[28px] border border-[#242c3d] bg-[radial-gradient(circle_at_20%_0%,rgba(46,124,219,0.12),transparent_28%),linear-gradient(180deg,#07101d_0%,#0a0e18_100%)] px-5 py-4 lg:px-6 lg:py-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-[10px] uppercase tracking-[0.34em] text-slate-500">{accentLabel}</div>
                <div className="mt-1 text-xl lg:text-2xl font-semibold text-white">{title}</div>
                <div className="mt-2 text-sm text-slate-400 max-w-4xl">{subtitle}</div>
              </div>
              <div className="hidden md:flex items-center gap-2 text-[10px] uppercase font-black tracking-[0.18em] text-slate-400">
                <span className="rounded-full border border-[#2a4d77]/20 bg-[#0b1d33] px-3 py-1.5">Global Live</span>
                <span className="rounded-full border border-[#2a4d77]/20 bg-[#0b1d33] px-3 py-1.5">24/7</span>
              </div>
            </div>
          </header>
        )}

        <AnimatedPageVisual
          title="全球监测与实时预警"
          subtitle="汇聚港口、天气、航线、政策与供应商事件，持续扫描异常信号并推送分级预警。"
          image="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1800&q=85"
          tone="rose"
          stats={[
            { label: '事件', value: '32' },
            { label: '高危', value: '12' },
            { label: '刷新', value: '5m' },
          ]}
        />

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {statusCards.map((card) => (
            <div key={card.label} className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/72 px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{card.label}</div>
              <div className="mt-1 flex items-end justify-between gap-3">
                <div className={cn('text-2xl font-bold', card.tone)}>{card.value}</div>
                <div className="text-[10px] text-slate-500">节点</div>
              </div>
            </div>
          ))}
        </section>

        <section className="rounded-[28px] border border-[#242c3d] bg-[#0b0f19] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#242c3d]/70 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[10px] uppercase font-black tracking-[0.18em] text-slate-500">
              <MapPinned className="w-3.5 h-3.5 text-sky-400" />
              全球单屏地图
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400">
              <span className="rounded-full bg-red-500/10 text-red-300 border border-red-500/20 px-2 py-1">高风险</span>
              <span className="rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-1">中风险</span>
              <span className="rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2 py-1">低风险</span>
            </div>
          </div>
          <div className="p-3 h-[56vh] min-h-[420px] max-h-[520px]">
            <GlobalAlertMap compact />
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 pb-6">
          <div className="xl:col-span-4 rounded-[22px] border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">主要信号</div>
                <div className="mt-1 text-sm font-semibold text-white">核心风险点</div>
              </div>
              <Radar className="w-4 h-4 text-sky-400" />
            </div>
            <div className="mt-3 space-y-2.5">
              {signalRows.map((row) => (
                <div key={row.name} className="flex items-center justify-between rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 px-3 py-2 text-xs">
                  <div>
                    <div className="font-semibold text-slate-200">{row.name}</div>
                    <div className="text-[10px] text-slate-500">{row.note}</div>
                  </div>
                  <span className={cn('text-[10px] font-black uppercase', row.level === '高' ? 'text-red-400' : 'text-amber-400')}>{row.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-4 rounded-[22px] border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">未来窗口</div>
                <div className="mt-1 text-sm font-semibold text-white">72小时风险预测</div>
              </div>
              <BarChart3 className="w-4 h-4 text-amber-400" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {forecastRows.map((item) => (
                <div key={item.label} className="rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 p-3 text-center">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{item.label}</div>
                  <div className="mt-1 text-lg font-bold text-white">{item.value}</div>
                  <div className="text-[10px] font-black text-sky-400">{item.trend}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-4 rounded-[22px] border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">处置进度</div>
                <div className="mt-1 text-sm font-semibold text-white">联动状态</div>
              </div>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="mt-3 grid gap-2 text-xs text-slate-300">
              <div className="flex items-center justify-between rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 px-3 py-2"><span>已处置</span><span className="font-black text-emerald-400">68%</span></div>
              <div className="flex items-center justify-between rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 px-3 py-2"><span>响应时间</span><span className="font-black text-slate-100">14 分钟</span></div>
              <div className="flex items-center justify-between rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 px-3 py-2"><span>联动命中</span><span className="font-black text-sky-400">93%</span></div>
            </div>
          </div>

          <div className="xl:col-span-7 rounded-[22px] border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">告警汇总</div>
                <div className="mt-1 text-sm font-semibold text-white">当前事件</div>
              </div>
              <Zap className="w-4 h-4 text-blue-400" />
            </div>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {actionRows.map((row) => (
                <div key={row.title} className="rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 p-3 text-xs flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-slate-200">{row.title}</div>
                    <div className="text-[10px] text-slate-500">联动处置规则</div>
                  </div>
                  <span className={cn('text-[10px] font-black uppercase', row.state === '启用' ? 'text-emerald-400' : 'text-amber-400')}>{row.state}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-5 rounded-[22px] border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">流程入口</div>
                <div className="mt-1 text-sm font-semibold text-white">下一步操作</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-3 grid gap-2">
              {[
                '查看热区明细',
                '进入行动中心',
                '导出当前快照',
              ].map((item) => (
                <button key={item} className="w-full rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 px-3 py-2 text-left text-xs text-slate-200 hover:bg-[#111827] transition-colors">
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
