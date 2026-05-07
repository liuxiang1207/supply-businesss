import React from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Search, 
  BarChart2, 
  BookOpen, 
  History, 
  CheckCircle2, 
  ExternalLink, 
  Eye, 
  Navigation,
  Globe,
  Briefcase
} from 'lucide-react';
import { cn } from '../lib/utils';
import AnimatedPageVisual from '../components/AnimatedPageVisual';

export const KnowledgeBaseView: React.FC = () => {
  return (
    <div className="flex-1 p-6 bg-[#0f131d] overflow-y-auto custom-scrollbar">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <AnimatedPageVisual
          title="复盘知识库动态沉淀"
          subtitle="把处置记录、SOP、专家共识和事件复盘沉淀为可搜索、可复用、可导出的知识资产。"
          image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=85"
          tone="emerald"
          stats={[
            { label: '报告', value: '1284' },
            { label: '知识', value: '4510' },
            { label: '完成', value: '94%' },
          ]}
        />

        {/* Statistics Header */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#161b26] p-6 rounded-2xl border border-[#242c3d] relative overflow-hidden group">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-500/5 rounded-full transition-transform group-hover:scale-150 duration-500" />
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">事后总结报告总数</p>
            <h3 className="text-3xl font-black text-blue-500">1,284</h3>
            <div className="mt-4 flex items-center text-[10px] text-emerald-400 font-bold uppercase">
              <span className="mr-1">▲</span> 较上月增长 12%
            </div>
          </div>
          <div className="bg-[#161b26] p-6 rounded-2xl border border-[#242c3d]">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">报告完成率</p>
            <h3 className="text-3xl font-black text-secondary">94.2%</h3>
            <div className="w-full bg-[#0b0f19] h-1.5 rounded-full mt-5 overflow-hidden">
               <motion.div initial={{ width: 0 }} animate={{ width: '94.2%' }} className="bg-secondary h-full" />
            </div>
          </div>
          <div className="bg-[#161b26] p-6 rounded-2xl border border-[#242c3d]">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">知识条目数</p>
            <h3 className="text-3xl font-black text-tertiary">4,510</h3>
            <p className="mt-4 text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
              本周新增 42 条专家共识条目
            </p>
          </div>
        </section>

        {/* Post-Mortem Management Table */}
        <section className="bg-[#161b26] border border-[#242c3d] rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-[#242c3d] flex justify-between items-center bg-white/5">
             <div>
               <h3 className="text-lg font-bold text-white">事后总结报告管理</h3>
               <p className="text-xs text-slate-500">对所有已识别风险事件的综合审计与质量评分</p>
             </div>
             <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-blue-600/10 transition-all active:scale-95">
               <Plus className="w-3 h-3" /> 新建事后总结
             </button>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-left text-xs">
                <thead>
                   <tr className="bg-[#0b0f19] text-slate-500 uppercase tracking-widest text-[9px] font-black border-b border-[#242c3d]">
                      <th className="px-6 py-4">事件 ID</th>
                      <th className="px-6 py-4">类型</th>
                      <th className="px-6 py-4">事件日期</th>
                      <th className="px-6 py-4">负责人</th>
                      <th className="px-6 py-4 text-center">状态</th>
                      <th className="px-6 py-4 text-right">操作</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-[#242c3d]">
                   {[
                     { id: '#EV-2023-0982', type: '海运风险', date: '2023-11-24', owner: '张利', status: '已完成', color: 'text-emerald-400' },
                     { id: '#EV-2023-1004', type: '地缘政治', date: '2023-12-01', owner: '马库斯·苏', status: '进行中', color: 'text-blue-400' },
                     { id: '#EV-2023-1021', type: '供应商违约', date: '2023-12-05', owner: '埃琳娜·K', status: '已完成', color: 'text-emerald-400' },
                   ].map((row, i) => (
                     <tr key={i} className="hover:bg-white/5 transition-colors group cursor-pointer border-l-2 border-transparent hover:border-blue-500">
                        <td className="px-6 py-5 font-mono text-slate-300 font-bold">{row.id}</td>
                        <td className="px-6 py-5 uppercase text-[9px] font-black tracking-widest text-slate-400">{row.type}</td>
                        <td className="px-6 py-5 text-slate-500">{row.date}</td>
                        <td className="px-6 py-5">
                           <div className="flex items-center gap-2">
                             <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[8px] font-black uppercase">{row.owner[0]}</div>
                             <span className="text-slate-200">{row.owner}</span>
                           </div>
                        </td>
                        <td className="px-6 py-5 text-center">
                           <span className={cn("px-3 py-1 rounded-full text-[9px] font-black uppercase bg-opacity-10 shadow-sm border border-opacity-20", row.color, row.color === 'text-emerald-400' ? 'bg-emerald-400 border-emerald-400' : 'bg-blue-400 border-blue-400')}>
                             {row.status}
                           </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                           <Eye title="查看" className="w-4 h-4 text-slate-500 hover:text-blue-400 transition-colors inline-block" />
                        </td>
                     </tr>
                   ))}
                </tbody>
             </table>
          </div>
        </section>

        {/* Knowledge & SOPs */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-8">
           <div className="xl:col-span-4 space-y-6">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">知识库分类</h3>
              <div className="grid gap-3">
                 {[
                   { label: '物流 SOP', docs: '128 条目', updated: '昨天', icon: Navigation, color: 'text-blue-400' },
                   { label: '地缘政治报告', docs: '45 条目', updated: '实时', icon: Globe, color: 'text-emerald-400' },
                   { label: '替代货源方案', docs: '82 条目', updated: '每周', icon: Briefcase, color: 'text-amber-400' },
                 ].map((cat, i) => (
                   <div key={i} className="bg-[#161b26] border border-[#242c3d] p-5 rounded-2xl flex items-center gap-5 hover:border-blue-500/30 transition-all cursor-pointer group">
                      <div className={cn("p-2.5 rounded-xl bg-opacity-10", cat.color.replace('text', 'bg'))}>
                        <cat.icon className={cn("w-5 h-5", cat.color)} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{cat.label}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{cat.docs} · 更新于 {cat.updated}</div>
                      </div>
                      <Plus className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
                   </div>
                 ))}
              </div>
           </div>

           <div className="xl:col-span-8 bg-[#161b26]/50 border border-[#242c3d] p-8 rounded-3xl backdrop-blur-xl">
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">最近 SOP 更新</h3>
                <div className="flex gap-2">
                   <span className="text-[9px] font-black uppercase text-slate-400 bg-[#0b0f19] px-2 py-1 rounded">全部</span>
                   <span className="text-[9px] font-black uppercase text-blue-400 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">高优先级</span>
                </div>
             </div>
             <div className="space-y-4">
                {[1, 2].map(i => (
                   <div key={i} className="group p-5 bg-[#0b0f19]/40 border border-transparent hover:border-blue-500/20 rounded-2xl transition-all cursor-pointer">
                    <div className="flex justify-between items-start mb-3">
                       <h4 className="text-sm font-bold text-white group-hover:text-blue-400">东南亚港口拥堵响应指南 V2.1</h4>
                       <span className="text-[9px] font-mono text-slate-500 uppercase">3 小时前</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 italic">
                       针对新加坡或巴生港枢纽超过 48 小时拥堵的详细应急路线。包含经由春武里的陆运接驳协议...
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-[#242c3d]/50 pt-4">
                      <div className="flex items-center gap-6 text-[10px] text-slate-500 font-bold uppercase">
                        <span className="flex items-center gap-1.5"><Eye className="w-3 h-3" /> 1,024</span>
                        <span className="flex items-center gap-1.5">共识度: 高</span>
                      </div>
                      <span className="text-[9px] font-black text-blue-500 uppercase hover:underline">阅读全文 →</span>
                    </div>
                  </div>
                ))}
             </div>
           </div>
        </section>
      </div>
    </div>
  );
};
