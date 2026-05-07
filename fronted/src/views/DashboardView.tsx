import React from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis, Pie, PieChart } from 'recharts';
import { AlertCircle, ArrowUpRight, BarChart3, Download, Factory, Network, Search, Ship, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';
import GlobalAlertMap from '../components/GlobalAlertMap';
import AnimatedPageVisual from '../components/AnimatedPageVisual';

const riskTrend = [
  { name: '周一', value: 5.2 },
  { name: '周二', value: 5.6 },
  { name: '周三', value: 6.1 },
  { name: '周四', value: 6.8 },
  { name: '周五', value: 6.4 },
  { name: '周六', value: 6.9 },
  { name: '周日', value: 6.6 },
];

const riskMix = [
  { name: '运输中断', value: 32, color: '#ef4444' },
  { name: '政策变动', value: 24, color: '#f59e0b' },
  { name: '原材料短缺', value: 18, color: '#38bdf8' },
  { name: '供应稳定', value: 26, color: '#22c55e' },
];

const regionBars = [
  { region: '亚太', score: 7.9 },
  { region: '欧非中东', score: 6.1 },
  { region: '美洲', score: 5.4 },
  { region: '南亚', score: 6.7 },
  { region: '拉美', score: 5.9 },
];

const kpis = [
  { label: '全球风险指数', value: '6.8', delta: '+1.2%', tone: 'text-red-400' },
  { label: '活跃风险事件', value: '32', delta: '+6', tone: 'text-amber-400' },
  { label: '受影响设施', value: '118', delta: '+14', tone: 'text-rose-400' },
  { label: '缓解动作执行率', value: '86%', delta: '+3%', tone: 'text-emerald-400' },
];

const alerts = [
  { title: '南海航线拥堵', desc: '航道排队延长，预计影响 18 条航线', level: '高' },
  { title: '越南制造集群延迟', desc: '关键零部件到港延后 12 小时', level: '中' },
  { title: '欧洲政策变动', desc: '合规规则更新，风险等级上调', level: '中' },
];

const operations = [
  { name: '已监控节点', value: '68' },
  { name: '今日新增告警', value: '17' },
  { name: '处置完成率', value: '91%' },
  { name: '平均响应时间', value: '14 分钟' },
];

const supplierTree = [
  { tier: 'Tier 1', name: '深圳制造集群', risk: '普通', children: ['华南 PCB 工厂', '珠三角注塑中心'] },
  { tier: 'Tier 2', name: '孟买工业带', risk: '中度', children: ['电池模组供应商', '铝合金结构件'] },
  { tier: 'Tier 3', name: '鹿特丹港分拨', risk: '普通', children: ['欧盟清关代理', '西欧仓配网络'] },
];

const transportRows = [
  { route: '东亚-欧洲海运主线', mode: '海运', eta: '18 天', state: '中断风险' },
  { route: '亚太-北美跨太平洋航线', mode: '海运', eta: '13 天', state: '高拥堵' },
  { route: '南亚-中欧陆运联络', mode: '铁路', eta: '9 天', state: '观察' },
];

export const DashboardView: React.FC = () => {
  return (
    <div className="min-h-full bg-[#0a0e18] px-4 py-4 lg:px-5 lg:py-5 overflow-visible overflow-x-hidden">
      <div className="mx-auto max-w-[1600px] space-y-5 pb-6">
        <section className="rounded-[28px] border border-[#242c3d] bg-[radial-gradient(circle_at_20%_0%,rgba(46,124,219,0.12),transparent_28%),linear-gradient(180deg,#07101d_0%,#0a0e18_100%)] px-5 py-5 lg:px-6 lg:py-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="text-[10px] uppercase tracking-[0.34em] text-slate-500">供应链全域可视化</div>
              <div className="mt-1 text-xl lg:text-2xl font-semibold text-white">全球网络地图与供应商层级视图</div>
              <div className="mt-2 text-sm text-slate-400 max-w-4xl">集中展示全球设施、运输链路、货运轨迹、风险区域和供应商层级，支持筛选、定位和导出。</div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-[10px] uppercase font-black tracking-[0.18em] text-slate-400">
              <button className="inline-flex items-center gap-1.5 rounded-full border border-[#2a4d77]/20 bg-[#0b1d33] px-3 py-1.5 text-sky-200">
                <Download className="h-3.5 w-3.5" />
                导出快照
              </button>
              <span className="rounded-full border border-[#2a4d77]/20 bg-[#0b1d33] px-3 py-1.5">Global Live</span>
            </div>
          </div>
        </section>

        <AnimatedPageVisual
          title="全球供应网络动态态势"
          subtitle="以港口、制造集群、仓储与运输链路为核心，实时展示全球供应链运行状态和风险传播路径。"
          image="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=85"
          tone="blue"
          stats={[
            { label: '设施', value: '68' },
            { label: '链路', value: '24' },
            { label: '风险区', value: '7' },
          ]}
        />

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {kpis.map((card) => (
            <div key={card.label} className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/72 px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{card.label}</div>
              <div className="mt-1 flex items-end justify-between gap-3">
                <div className="text-2xl font-bold text-white">{card.value}</div>
                <div className={cn('text-[10px] font-black', card.tone)}>{card.delta}</div>
              </div>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 rounded-[26px] border border-[#242c3d] bg-[#0b0f19] overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[#242c3d]/70 px-4 py-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">全球网络地图</div>
                <div className="mt-1 text-sm font-semibold text-white">设施、链路、轨迹与风险区域</div>
              </div>
              <Ship className="h-4 w-4 text-sky-400" />
            </div>
            <div className="h-[56vh] min-h-[480px] max-h-[640px] p-3">
              <GlobalAlertMap compact />
            </div>
          </div>

          <div className="xl:col-span-4 grid gap-4">
            <div className="rounded-[26px] border border-[#242c3d] bg-[#161b26] p-4 lg:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">供应商层级树</div>
                  <div className="mt-1 text-sm font-semibold text-white">Tier1-TierN 关联实体</div>
                </div>
                <Network className="h-4 w-4 text-blue-400" />
              </div>
              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input className="w-full rounded-xl border border-[#242c3d] bg-[#0b0f19] py-2 pl-9 pr-3 text-xs text-slate-200 outline-none focus:border-blue-500/50" placeholder="搜索供应商、区域、物料" />
              </div>
              <div className="mt-4 space-y-3">
                {supplierTree.map((node) => (
                  <details key={node.name} open className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/55 p-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-semibold text-slate-100">
                      <span>{node.tier} · {node.name}</span>
                      <span className={cn('text-[10px] font-black', node.risk === '中度' ? 'text-amber-400' : 'text-sky-400')}>{node.risk}</span>
                    </summary>
                    <div className="mt-2 space-y-1.5 border-l border-[#2a4d77]/50 pl-3">
                      {node.children.map((child) => (
                        <button key={child} className="block w-full rounded-lg px-2 py-1.5 text-left text-[11px] text-slate-400 hover:bg-[#111827] hover:text-slate-100">
                          {child}
                        </button>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <div className="rounded-[26px] border border-[#242c3d] bg-[#161b26] p-4 lg:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">运输链路</div>
                  <div className="mt-1 text-sm font-semibold text-white">货运轨迹与风险状态</div>
                </div>
                <Factory className="h-4 w-4 text-amber-400" />
              </div>
              <div className="mt-4 space-y-2">
                {transportRows.map((row) => (
                  <div key={row.route} className="rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 px-3 py-2">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-semibold text-slate-100">{row.route}</span>
                      <span className={cn('text-[10px] font-black', row.state === '高拥堵' ? 'text-red-400' : row.state === '中断风险' ? 'text-amber-400' : 'text-sky-400')}>{row.state}</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                      <span>{row.mode}</span>
                      <span>ETA {row.eta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 rounded-[26px] border border-[#242c3d] bg-[#0b0f19] p-4 lg:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">风险走势</div>
                <div className="mt-1 text-sm font-semibold text-white">近 7 日风险指数</div>
              </div>
              <TrendingUp className="w-4 h-4 text-sky-400" />
            </div>
            <div className="mt-4 h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskTrend}>
                  <defs>
                    <linearGradient id="riskFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: 'rgba(148,163,184,0.12)' }} tickLine={false} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: 'rgba(148,163,184,0.12)' }} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: '#0b0f19',
                      border: '1px solid rgba(148,163,184,0.15)',
                      borderRadius: 12,
                      color: '#e2e8f0',
                    }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#60a5fa" fill="url(#riskFill)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="xl:col-span-4 rounded-[26px] border border-[#242c3d] bg-[#161b26] p-4 lg:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">风险结构</div>
                <div className="mt-1 text-sm font-semibold text-white">告警来源分布</div>
              </div>
              <BarChart3 className="w-4 h-4 text-amber-400" />
            </div>
            <div className="mt-4 h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskMix} dataKey="value" nameKey="name" innerRadius={70} outerRadius={105} paddingAngle={3}>
                    {riskMix.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: '#0b0f19',
                      border: '1px solid rgba(148,163,184,0.15)',
                      borderRadius: 12,
                      color: '#e2e8f0',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-7 rounded-[26px] border border-[#242c3d] bg-[#161b26] p-4 lg:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">区域对比</div>
                <div className="mt-1 text-sm font-semibold text-white">各区域风险评分</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-4 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionBars}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="region" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: 'rgba(148,163,184,0.12)' }} tickLine={false} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: 'rgba(148,163,184,0.12)' }} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: '#0b0f19',
                      border: '1px solid rgba(148,163,184,0.15)',
                      borderRadius: 12,
                      color: '#e2e8f0',
                    }}
                  />
                  <Bar dataKey="score" radius={[10, 10, 0, 0]} fill="#60a5fa" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="xl:col-span-5 rounded-[26px] border border-[#242c3d] bg-[#161b26] p-4 lg:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">告警摘要</div>
                <div className="mt-1 text-sm font-semibold text-white">最近事件</div>
              </div>
              <AlertCircle className="w-4 h-4 text-amber-400" />
            </div>
            <div className="mt-4 space-y-3">
              {alerts.map((item) => (
                <div key={item.title} className="rounded-xl border border-[#242c3d] bg-[#0b0f19]/55 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-slate-100 text-sm">{item.title}</div>
                    <span className={cn('text-[10px] font-black uppercase', item.level === '高' ? 'text-red-400' : 'text-amber-400')}>{item.level}</span>
                  </div>
                  <div className="mt-1 text-[10px] text-slate-500 leading-5">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-4 gap-3 pb-6">
          {operations.map((item) => (
            <div key={item.name} className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/72 px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{item.name}</div>
              <div className="mt-1 text-xl font-bold text-white">{item.value}</div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
