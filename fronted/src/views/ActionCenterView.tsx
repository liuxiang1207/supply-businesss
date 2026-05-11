import React from 'react';
import { motion } from 'motion/react';
import { Share2, PlaneTakeoff, Train, Hourglass, Plus, Filter, CheckCircle2, AlertCircle, Clock, Timer } from 'lucide-react';
import { cn } from '../lib/utils';
import AnimatedPageVisual from '../components/AnimatedPageVisual';

const responseStages = [
  { label: '发现', value: '00:04', tone: 'text-sky-300' },
  { label: '研判', value: '00:18', tone: 'text-amber-300' },
  { label: '决策', value: '00:42', tone: 'text-blue-300' },
  { label: '执行', value: '进行中', tone: 'text-emerald-300' },
];

const actionMetrics = [
  { label: '平均响应', value: '14 分钟', icon: Timer },
  { label: '高危待办', value: '2 项', icon: AlertCircle },
  { label: '今日完成', value: '9 项', icon: CheckCircle2 },
];

export const ActionCenterView: React.FC = () => {
  return (
    <div className="flex-1 p-6 bg-[#0f131d] overflow-y-auto custom-scrollbar">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <AnimatedPageVisual
          title="风险处置中心动态指挥"
          subtitle="事件研判、方案推荐、工单执行闭环。"
          image="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1800&q=85"
          tone="blue"
          visual="workflow"
          stats={[
            { label: '方案', value: '3' },
            { label: '工单', value: '6' },
            { label: '逾期', value: '1' },
          ]}
        />

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-7 rounded-2xl border border-[#242c3d] bg-[#161b26] p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500">处置流程</div>
                <div className="mt-1 text-sm font-semibold text-white">从发现到执行的闭环进度</div>
              </div>
              <button className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-blue-200">
                启动联动
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {responseStages.map((stage, index) => (
                <div key={stage.label} className="relative rounded-2xl border border-[#242c3d] bg-[#0b0f19]/70 p-4">
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">0{index + 1}</div>
                  <div className="mt-2 text-sm font-bold text-white">{stage.label}</div>
                  <div className={cn('mt-1 text-xs font-black', stage.tone)}>{stage.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="xl:col-span-5 grid grid-cols-1 gap-3 sm:grid-cols-3 xl:grid-cols-1">
            {actionMetrics.map((item) => (
              <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-[#242c3d] bg-[#161b26] p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10">
                  <item.icon className="h-4 w-4 text-blue-300" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{item.label}</div>
                  <div className="mt-1 text-lg font-bold text-white">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Incident Summary Card */}
        <section className="bg-[#161b26] border border-[#242c3d] rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-[#242c3d] flex justify-between items-center bg-white/5">
            <div className="flex items-center gap-4">
              <span className="bg-red-500/20 text-red-500 border border-red-500/30 px-3 py-1 rounded-full text-[10px] font-black uppercase">关键事件</span>
              <h2 className="text-xl font-bold text-white">苏伊士运河拥堵: MV-ORION-24</h2>
            </div>
            <div className="flex items-center gap-6">
               <span className="text-[10px] font-mono text-slate-500">事件ID: #RD-99042</span>
               <button className="bg-[#1c2433] hover:bg-slate-700 p-2 rounded-lg transition-all text-white"><Share2 className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            <div className="p-8 border-r border-[#242c3d] flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">影响分析</h4>
                <div className="space-y-6">
                   <div className="flex justify-between items-baseline">
                     <span className="text-slate-400 text-sm">涉及营收额</span>
                     <span className="text-2xl font-black text-red-500 font-mono">$1.42M</span>
                   </div>
                   <div className="flex justify-between items-baseline">
                     <span className="text-slate-400 text-sm">下游受影响设施</span>
                     <span className="text-lg font-bold text-white">14 个站点</span>
                   </div>
                   <div className="w-full bg-[#0b0f19] h-1.5 rounded-full mt-2">
                     <div className="bg-red-500 h-full w-[85%] shadow-[0_0_10px_#ef4444]" />
                   </div>
                   <p className="text-xs text-slate-500 leading-relaxed">
                     高优延误，预计 72 小时恢复。
                   </p>
                </div>
              </div>
            </div>
            <div className="col-span-2 relative h-[280px] bg-[#0b0f19]">
              <div className="absolute inset-0 map-mesh opacity-20" />
              <img 
                src="https://images.unsplash.com/photo-1544411047-c49158422e3b?q=80&w=2670&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale brightness-50 opacity-40"
                alt="Tactical Map"
              />
              <div className="absolute top-6 left-6 flex gap-4">
                 <div className="flex items-center gap-2 px-3 py-1.5 bg-[#161b26]/90 border border-[#242c3d] rounded-lg backdrop-blur-md">
                   <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                   <span className="text-[10px] font-black text-white uppercase">实时地理空间视图</span>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Recommendations */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">AI 智能行动推荐</h2>
              <p className="text-xs text-slate-500">基于历史绩效驱动的 AI 补救策略</p>
            </div>
            <div className="flex bg-[#161b26] p-1 rounded-xl border border-[#242c3d]">
              <button className="px-4 py-1.5 text-[10px] font-black uppercase rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-600/20">策略视图</button>
              <button className="px-4 py-1.5 text-[10px] font-black uppercase rounded-lg text-slate-500 hover:text-white transition-colors">对比矩阵</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: '空运分流策略', icon: PlaneTakeoff, tag: '速度最优', color: 'text-blue-400', bg: 'bg-blue-400', desc: '关键库存空运补位。', impact: '增加 $240,000', recovery: '12 小时', type: 'primary' },
              { title: '多式联运铁路切换', icon: Train, tag: '均衡方案', color: 'text-secondary', bg: 'bg-secondary', desc: '备用泊位 + 铁路走廊。', impact: '增加 $45,000', recovery: '48 小时', type: 'featured' },
              { title: '缓冲等待策略', icon: Hourglass, tag: '成本最低', color: 'text-slate-500', bg: 'bg-slate-500', desc: '维持路径，消耗安全库存。', impact: '$0', recovery: '96+ 小时', type: 'secondary' },
            ].map((card, i) => (
              <div 
                key={i} 
                className={cn(
                  "bg-[#161b26] border rounded-3xl p-8 relative transition-all group cursor-pointer hover:translate-y-[-4px]",
                  card.type === 'featured' ? "border-blue-500/50 ring-1 ring-blue-500/20" : "border-[#242c3d] hover:border-blue-500/30"
                )}
              >
                {card.type === 'featured' && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[9px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-xl">推荐方案</div>
                )}
                <div className="flex justify-between items-start mb-6">
                  <div className={cn("p-3 rounded-2xl bg-opacity-10", card.bg)}>
                    <card.icon className={cn("w-6 h-6", card.color)} />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{card.tag}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{card.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-10">{card.desc}</p>
                
                <div className="space-y-3 pt-6 border-t border-[#242c3d]">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-500">成本影响</span>
                    <span className={cn("font-bold font-mono", card.impact.includes('增加') ? 'text-red-400' : 'text-emerald-400')}>{card.impact}</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-500">恢复预计耗时 (ETA)</span>
                    <span className="font-bold font-mono text-blue-400">{card.recovery}</span>
                  </div>
                </div>
                
                <button className={cn(
                  "w-full mt-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all",
                  card.type === 'secondary' ? "bg-[#1c2433] text-slate-300 hover:text-white border border-[#242c3d]" : "bg-blue-600 hover:bg-blue-500 text-white"
                )}>
                  执行行动
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Kanban Section */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white">行动执行追踪</h2>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 text-slate-500 hover:text-white text-xs transition-colors"><Filter className="w-4 h-4" /> 按负责人筛选</button>
              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/10">
                <Plus className="w-4 h-4" /> 新建任务
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { id: 'pending', label: '待处理 (2)', color: 'border-red-500', items: [
                { title: '验证空运方案的海关结关限制', deadline: '2小时', owner: 'JD' },
                { title: '起草客户告知通知书', deadline: '8小时', owner: 'AR' },
              ]},
              { id: 'progress', label: '进行中 (1)', color: 'border-blue-500', items: [
                { title: '锁定空运包机位', deadline: '4小时', owner: 'SK', progress: 65 },
              ]},
              { id: 'verify', label: '待验证 (1)', color: 'border-amber-500', items: [
                { title: '保险风险重新评估', deadline: '等待中', owner: 'ML' },
              ]},
              { id: 'resolved', label: '已完成 (0)', color: 'border-emerald-500', empty: true },
            ].map(col => (
              <div key={col.id} className="space-y-4">
                <div className="flex items-center justify-between px-2">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{col.label}</span>
                </div>
                {col.empty ? (
                  <div className="border border-dashed border-[#242c3d] rounded-2xl p-10 flex flex-col items-center justify-center text-slate-700">
                    <CheckCircle2 className="w-8 h-8 mb-2 opacity-20" />
                    <span className="text-[10px] font-black uppercase tracking-widest">暂无记录</span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {col.items?.map((item, idx) => (
                      <div key={idx} className={cn("bg-[#161b26] border-l-4 rounded-xl p-5 border border-[#242c3d] shadow-sm hover:border-blue-500/20 transition-all cursor-pointer", col.color)}>
                        <h4 className="text-xs font-bold text-slate-200 mb-4">{item.title}</h4>
                        {item.progress && (
                          <div className="w-full bg-[#0b0f19] h-1 rounded-full mb-4">
                            <div className="bg-blue-500 h-full" style={{ width: `${item.progress}%` }} />
                          </div>
                        )}
                        <div className="flex justify-between items-center">
                           <div className="flex -space-x-2">
                              <div className="w-6 h-6 rounded-full bg-slate-700 border border-[#161b26] flex items-center justify-center text-[8px] font-black text-white">{item.owner}</div>
                           </div>
                           <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[9px] uppercase font-bold">
                             <Clock className="w-3 h-3" /> {item.deadline}
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Work Order Tracking */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">工单处置跟踪</h2>
              <p className="text-xs text-slate-500">状态流转节点与处置进度概览</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/10">
              新建工单
            </button>
          </div>

          <div className="bg-[#161b26] border border-[#242c3d] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#242c3d] bg-white/5 flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">工单列表</span>
              <div className="text-[10px] text-slate-500">共 6 条</div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-500 uppercase tracking-widest text-[9px] font-black border-b border-[#242c3d]">
                    <th className="px-6 py-4">工单</th>
                    <th className="px-6 py-4">负责人</th>
                    <th className="px-6 py-4">当前节点</th>
                    <th className="px-6 py-4 text-right">状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242c3d]">
                  {[
                    { id: 'WO-8821', owner: 'Sharon', node: '方案执行', status: '进行中' },
                    { id: 'WO-8790', owner: 'Jin', node: '验收确认', status: '待验收' },
                    { id: 'WO-8764', owner: 'Ravi', node: '风险复核', status: '逾期' },
                  ].map((row) => (
                    <tr key={row.id} className="hover:bg-white/5">
                      <td className="px-6 py-4 font-mono text-slate-200">{row.id}</td>
                      <td className="px-6 py-4 text-slate-300">{row.owner}</td>
                      <td className="px-6 py-4 text-slate-400">{row.node}</td>
                      <td className="px-6 py-4 text-right">
                        <span className={cn(
                          'text-[10px] font-black uppercase',
                          row.status === '逾期' ? 'text-red-400' : row.status === '待验收' ? 'text-amber-400' : 'text-emerald-400'
                        )}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
