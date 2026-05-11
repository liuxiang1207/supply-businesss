import React from 'react';
import { motion } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis 
} from 'recharts';
import { TrendingUp, AlertCircle, Shield, Globe, Activity, Terminal, Calculator, FileDown, SlidersHorizontal, Gauge, Package } from 'lucide-react';
import { cn } from '../lib/utils';
import AnimatedPageVisual from '../components/AnimatedPageVisual';

const trendData = [
  { name: '1月', score: 45 },
  { name: '2月', score: 52 },
  { name: '3月', score: 48 },
  { name: '4月', score: 61 },
  { name: '5月', score: 55 },
  { name: '6月', score: 68 },
];

const radarData = [
  { subject: '财务风险', A: 120, fullMark: 150 },
  { subject: '运营风险', A: 98, fullMark: 150 },
  { subject: '地缘政治', A: 142, fullMark: 150 },
  { subject: '监管合规', A: 85, fullMark: 150 },
  { subject: '环境安全', A: 110, fullMark: 150 },
  { subject: '网络安全', A: 130, fullMark: 150 },
];

const facilityScorecard = [
  { label: '交付稳定性', value: '82', trend: '+4' },
  { label: '库存周转', value: '64', trend: '-2' },
  { label: '供应替代性', value: '48', trend: '+6' },
  { label: '合规风险', value: '71', trend: '+1' },
];

const assessmentHistory = [
  { id: 'RA-2026-0412', date: '2026-04-12', scope: '亚太电子', status: '已完成' },
  { id: 'RA-2026-0327', date: '2026-03-27', scope: '欧非中东航线', status: '已完成' },
  { id: 'RA-2026-0315', date: '2026-03-15', scope: '北美关键仓', status: '进行中' },
];

const configRows = [
  { name: '地缘政治权重', value: '0.18', note: '高敏感区域上调' },
  { name: '自然灾害权重', value: '0.14', note: '气候高峰期' },
  { name: '财务风险阈值', value: '65', note: '触发黄灯预警' },
];

const modelSteps = [
  { label: '数据清洗', value: '完成', tone: 'text-emerald-400' },
  { label: '权重校准', value: '进行中', tone: 'text-amber-400' },
  { label: '压力测试', value: '12 组', tone: 'text-sky-400' },
  { label: '报告生成', value: '待导出', tone: 'text-slate-300' },
];

const weightMix = [
  { label: '地缘政治', value: 28, color: 'bg-red-500' },
  { label: '运营交付', value: 22, color: 'bg-amber-500' },
  { label: '财务韧性', value: 18, color: 'bg-sky-500' },
  { label: '合规环境', value: 17, color: 'bg-emerald-500' },
  { label: '网络安全', value: 15, color: 'bg-violet-500' },
];

const explainRows = [
  { title: '苏伊士通行压力', desc: '航线排队时长和保险费率同步抬升，是本轮评分上行的主因。', score: '+14.2' },
  { title: '关键供应商交付波动', desc: '华南制造集群排产恢复，但替代料认证仍存在 3 天窗口。', score: '+5.1' },
  { title: '库存缓冲改善', desc: '欧洲仓安全库存补足，抵消部分运输风险。', score: '-2.4' },
];

const productScoreRows = [
  { name: '动力电池模组', code: 'HS 8507', score: 82, supply: 74, logistics: 88, inventory: 62, price: 55, factor: '港口拥堵 + 电芯供应波动' },
  { name: '车规级芯片', code: 'HS 8542', score: 76, supply: 91, logistics: 54, inventory: 70, price: 64, factor: '核心供应商交付延迟' },
  { name: '铜精矿', code: 'HS 2603', score: 64, supply: 58, logistics: 69, inventory: 52, price: 81, factor: '价格波动与拉美运输扰动' },
];

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="bg-[#161b26] border border-[#242c3d] p-5 rounded-2xl">
    <div className="flex justify-between items-start mb-3">
      <div className={cn("p-2 rounded-lg bg-opacity-10", color.bg)}>
        <Icon className={cn("w-4 h-4", color.text)} />
      </div>
      <div className={cn("text-[10px] font-black uppercase", change.startsWith('+') ? 'text-red-400' : 'text-emerald-400')}>
        {change}
      </div>
    </div>
    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{title}</div>
    <div className="text-2xl font-bold text-white">{value}</div>
  </div>
);

export const RiskAnalysisView: React.FC = () => {
  return (
    <div className="flex-1 p-6 bg-[#0f131d] overflow-y-auto custom-scrollbar">
      <div className="max-w-7xl mx-auto space-y-6">
        <AnimatedPageVisual
          title="风险量化模型运行视图"
          subtitle="多维风险评分，快速定位根因。"
          image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85"
          tone="amber"
          visual="model"
          stats={[
            { label: '评分', value: '68.4' },
            { label: '模型', value: '6' },
            { label: 'TOP10', value: '高危' },
          ]}
        />

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-8 rounded-2xl border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">模型工作区</div>
                <div className="mt-1 text-sm font-semibold text-white">按区域、对象和时间窗口切换评估口径</div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {['全球', '亚太', '欧非中东', '北美'].map((item, index) => (
                  <button
                    key={item}
                    className={cn(
                      'rounded-xl border px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-colors',
                      index === 0 ? 'border-amber-400/30 bg-amber-400/10 text-amber-200' : 'border-[#242c3d] bg-[#0b0f19] text-slate-400 hover:text-slate-100'
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500">
              <a href="#analysis-overview" className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-blue-300">评估总览</a>
              <a href="#facility-detail" className="rounded-full border border-[#242c3d] bg-[#0b0f19] px-3 py-1.5 hover:text-slate-200">单设施详情</a>
              <a href="#quant-calc" className="rounded-full border border-[#242c3d] bg-[#0b0f19] px-3 py-1.5 hover:text-slate-200">量化计算</a>
              <a href="#history-config" className="rounded-full border border-[#242c3d] bg-[#0b0f19] px-3 py-1.5 hover:text-slate-200">参数配置</a>
            </div>
          </div>
          <div className="xl:col-span-4 rounded-2xl border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">快捷操作</div>
                <div className="mt-1 text-sm font-semibold text-white">评估、校准、导出</div>
              </div>
              <Gauge className="h-4 w-4 text-amber-400" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { label: '重算', icon: Calculator },
                { label: '调参', icon: SlidersHorizontal },
                { label: '报告', icon: FileDown },
              ].map((item) => (
                <button key={item.label} className="flex flex-col items-center gap-1 rounded-xl border border-[#242c3d] bg-[#0b0f19] px-3 py-3 text-[10px] font-black text-slate-300 hover:border-amber-400/30 hover:text-amber-200">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="analysis-overview" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-[#161b26] border border-[#242c3d] p-8 rounded-3xl border-l-[6px] border-amber-500 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">全球风险评分</div>
              <div className="text-6xl font-black text-white mb-4">68.4</div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold border border-amber-500/20 mb-4">
                中度风险警告
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                欧非中东航线风险上升 12%。
              </p>
            </div>
            <div className="mt-8">
              <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
                <span className="text-emerald-500">正常</span>
                <span className="text-amber-500">升高</span>
                <span className="text-red-500">关键</span>
              </div>
              <div className="h-2.5 w-full bg-[#242c3d] rounded-full overflow-hidden flex">
                <div className="h-full bg-emerald-500 w-[30%]" />
                <div className="h-full bg-amber-500 w-[38%] relative">
                   <motion.div 
                     animate={{ opacity: [0.5, 1, 0.5] }}
                     transition={{ duration: 1.5, repeat: Infinity }}
                     className="absolute right-0 top-0 bottom-0 w-1.5 bg-white shadow-[0_0_15px_#fff]" 
                   />
                </div>
                <div className="h-full bg-slate-700 w-[32%]" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-[#161b26] border border-[#242c3d] p-8 rounded-3xl grid grid-cols-2 md:grid-cols-3 gap-8">
            <StatCard title="财务能力" value="24.2" change="-2.4%" icon={TrendingUp} color={{ bg: 'bg-emerald-500', text: 'text-emerald-500' }} />
            <StatCard title="运营效能" value="48.9" change="+5.1%" icon={Activity} color={{ bg: 'bg-amber-500', text: 'text-amber-500' }} />
            <StatCard title="地缘政治" value="82.1" change="+14.2%" icon={Globe} color={{ bg: 'bg-red-500', text: 'text-red-500' }} />
            <StatCard title="法规遵从" value="31.5" change="稳定" icon={AlertCircle} color={{ bg: 'bg-slate-500', text: 'text-slate-500' }} />
            <StatCard title="环境安全" value="19.8" change="-1.1%" icon={Shield} color={{ bg: 'bg-emerald-500', text: 'text-emerald-500' }} />
            <StatCard title="网络安全" value="54.0" change="+3.0%" icon={Terminal} color={{ bg: 'bg-amber-500', text: 'text-amber-500' }} />
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8 bg-[#161b26] border border-[#242c3d] p-8 rounded-3xl">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-lg font-bold text-white">风险评分趋势</h3>
                <p className="text-xs text-slate-500">6个月历史基准对比</p>
              </div>
              <div className="flex bg-[#0b0f19] p-1 rounded-lg border border-[#242c3d]">
                <button className="px-3 py-1 rounded text-xs font-bold text-slate-500 hover:text-white transition-colors">按日</button>
                <button className="px-3 py-1 rounded bg-[#1c2433] text-xs font-bold text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5">按月</button>
              </div>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#242c3d" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                  <YAxis hide />
                  <Tooltip 
                    labelStyle={{ color: '#64748b', marginBottom: '4px', fontSize: '10px', fontWeight: 'bold' }}
                    contentStyle={{ backgroundColor: '#161b26', border: '1px solid #242c3d', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                    itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="xl:col-span-4 bg-[#161b26] border border-[#242c3d] p-8 rounded-3xl flex flex-col">
            <div className="mb-8">
              <h3 className="text-lg font-bold text-white">风险维度分布</h3>
              <p className="text-xs text-slate-500">归一化多值域风险矩阵</p>
            </div>
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#242c3d" />
                  <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 10}} />
                  <Radar name="风险" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-[#242c3d] bg-[#161b26] p-6">
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-amber-300" />
                <h3 className="text-lg font-bold text-white">产品风险评分</h3>
              </div>
              <p className="mt-1 text-xs text-slate-500">按产品拆解供应、物流、库存、价格风险</p>
            </div>
            <button data-action="产品风险评分报告已加入导出队列" className="w-fit rounded-xl border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-amber-100 hover:border-amber-300/45">
              导出产品评分
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
            {productScoreRows.map((product) => (
              <div key={product.name} className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/62 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-slate-100">{product.name}</div>
                    <div className="mt-1 text-[10px] font-mono text-slate-500">{product.code}</div>
                  </div>
                  <div className={cn('text-2xl font-black', product.score >= 80 ? 'text-rose-300' : product.score >= 70 ? 'text-amber-300' : 'text-sky-300')}>
                    {product.score}
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    ['供应', product.supply, 'bg-rose-400'],
                    ['物流', product.logistics, 'bg-amber-400'],
                    ['库存', product.inventory, 'bg-sky-400'],
                    ['价格', product.price, 'bg-emerald-400'],
                  ].map(([label, value, color]) => (
                    <div key={label as string}>
                      <div className="mb-1 flex items-center justify-between text-[10px]">
                        <span className="font-bold text-slate-300">{label}</span>
                        <span className="font-mono text-slate-500">{value}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#161b26]">
                        <div className={cn('h-full rounded-full', color as string)} style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-[#242c3d] bg-[#161b26] px-3 py-2 text-[10px] text-slate-400">
                  主因：{product.factor}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="facility-detail" className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-5 bg-[#161b26] border border-[#242c3d] p-6 rounded-3xl space-y-5">
            <div>
              <h3 className="text-lg font-bold text-white">单设施风险详情</h3>
              <p className="text-xs text-slate-500">评分卡、指标占比与事件时间线</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {facilityScorecard.map((item) => (
                <div key={item.label} className="bg-[#0b0f19]/60 border border-[#242c3d] rounded-2xl p-4">
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-2">{item.label}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white">{item.value}</span>
                    <span className="text-[10px] text-emerald-400 font-bold">{item.trend}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-[#0b0f19]/60 border border-[#242c3d] rounded-2xl p-4">
              <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-3">指标权重占比</div>
              <div className="space-y-3">
                {weightMix.map((item) => (
                  <div key={item.label}>
                    <div className="mb-1 flex items-center justify-between text-[10px]">
                      <span className="font-bold text-slate-300">{item.label}</span>
                      <span className="font-mono text-slate-500">{item.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#161b26]">
                      <div className={cn('h-full rounded-full', item.color)} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="xl:col-span-7 bg-[#161b26] border border-[#242c3d] p-6 rounded-3xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">风险事件时间线</h3>
                <p className="text-xs text-slate-500">拖拽查看关键事件与影响节点</p>
              </div>
              <button className="text-[10px] text-blue-400 uppercase font-black">查看详情</button>
            </div>
            <div className="space-y-4">
              {[
                { time: '2026-04-21', title: '供应商交付延迟', detail: '关键零部件交付延误 36 小时' },
                { time: '2026-04-18', title: '港口拥堵预警', detail: '备用航线进入排队队列' },
                { time: '2026-04-12', title: '评估更新', detail: '风险评分上调至 6.2' },
              ].map((event) => (
                <div key={event.time} className="flex items-start gap-4 p-4 rounded-2xl border border-[#242c3d] bg-[#0b0f19]/50">
                  <div className="text-[10px] font-mono text-slate-500 w-24">{event.time}</div>
                  <div>
                    <div className="text-sm font-bold text-white">{event.title}</div>
                    <div className="text-xs text-slate-400">{event.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="quant-calc" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-[#161b26] border border-[#242c3d] rounded-3xl p-6">
            <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">经济损失</div>
            <div className="mt-3 text-3xl font-bold text-white">$2.4M</div>
            <p className="mt-2 text-xs text-slate-400">基于库存缺口与替代成本估算</p>
          </div>
          <div className="bg-[#161b26] border border-[#242c3d] rounded-3xl p-6">
            <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">影响范围</div>
            <div className="mt-3 text-3xl font-bold text-white">18 站点</div>
            <p className="mt-2 text-xs text-slate-400">覆盖 5 条关键供应链通道</p>
          </div>
          <div className="bg-[#161b26] border border-[#242c3d] rounded-3xl p-6">
            <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">恢复周期</div>
            <div className="mt-3 text-3xl font-bold text-white">12 天</div>
            <p className="mt-2 text-xs text-slate-400">预计恢复至 80% 产能</p>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-4 bg-[#161b26] border border-[#242c3d] rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">模型运行编排</h3>
                <p className="text-xs text-slate-500">从数据到报告的当前链路</p>
              </div>
              <Activity className="h-4 w-4 text-amber-400" />
            </div>
            <div className="mt-5 space-y-3">
              {modelSteps.map((step, index) => (
                <div key={step.label} className="flex items-center gap-3 rounded-2xl border border-[#242c3d] bg-[#0b0f19]/60 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/20 bg-amber-400/10 text-[10px] font-black text-amber-200">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-slate-200">{step.label}</div>
                    <div className={cn('mt-0.5 text-[10px] font-black', step.tone)}>{step.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="xl:col-span-8 bg-[#161b26] border border-[#242c3d] rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">评分解释与贡献因子</h3>
                <p className="text-xs text-slate-500">把模型结果拆成可追溯的业务原因</p>
              </div>
              <button className="rounded-xl border border-[#242c3d] bg-[#0b0f19] px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-white">
                查看证据链
              </button>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              {explainRows.map((row) => (
                <div key={row.title} className="rounded-2xl border border-[#242c3d] bg-[#0b0f19]/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-bold text-white">{row.title}</div>
                    <div className={cn('font-mono text-xs font-black', row.score.startsWith('-') ? 'text-emerald-400' : 'text-red-400')}>{row.score}</div>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-slate-400">{row.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="history-config" className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7 bg-[#161b26] border border-[#242c3d] rounded-3xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">评估历史记录</h3>
                <p className="text-xs text-slate-500">支持批量操作与导出</p>
              </div>
              <button className="text-[10px] text-blue-400 uppercase font-black">导出</button>
            </div>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-500 uppercase tracking-widest text-[9px] font-black border-b border-[#242c3d]">
                  <th className="py-3">编号</th>
                  <th className="py-3">范围</th>
                  <th className="py-3">日期</th>
                  <th className="py-3 text-right">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242c3d]">
                {assessmentHistory.map((row) => (
                  <tr key={row.id} className="hover:bg-white/5">
                    <td className="py-3 font-mono text-slate-200">{row.id}</td>
                    <td className="py-3 text-slate-300">{row.scope}</td>
                    <td className="py-3 text-slate-500">{row.date}</td>
                    <td className="py-3 text-right">
                      <span className={cn('text-[10px] font-black uppercase', row.status === '进行中' ? 'text-amber-400' : 'text-emerald-400')}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="xl:col-span-5 bg-[#161b26] border border-[#242c3d] rounded-3xl p-6 space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">参数配置</h3>
              <p className="text-xs text-slate-500">指标、公式与默认值设置</p>
            </div>
            <div className="space-y-3">
              {configRows.map((row) => (
                <div key={row.name} className="flex items-center justify-between bg-[#0b0f19]/60 border border-[#242c3d] rounded-xl px-4 py-3">
                  <div>
                    <div className="text-xs font-bold text-slate-200">{row.name}</div>
                    <div className="text-[10px] text-slate-500">{row.note}</div>
                  </div>
                  <div className="text-sm font-mono text-blue-400">{row.value}</div>
                </div>
              ))}
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">保存配置</button>
          </div>
        </section>
      </div>
    </div>
  );
};
