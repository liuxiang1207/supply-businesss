import React from 'react';
import { Search, Bell, Settings, HelpCircle } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-14 border-b border-[#242c3d] bg-[#0b0f19] flex items-center justify-between px-6 shrink-0 z-30">
      <div className="flex items-center gap-6">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="搜索设施、航线、风险事件..." 
            className="bg-[#161b26] border border-[#242c3d] rounded-lg py-1.5 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-blue-500/50 w-72 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 border-r border-[#242c3d] pr-4 mr-2">
          <button className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-[#0b0f19]" />
          </button>
          <button className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors">
            <Settings className="w-4 h-4" />
          </button>
          <button className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors">
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs font-bold text-white leading-none">亚历克斯·里维拉</div>
            <div className="text-[10px] text-slate-500 mt-0.5">首席风险分析师</div>
          </div>
          <div className="w-8 h-8 rounded-full border border-blue-500/30 overflow-hidden bg-[#161b26]">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&auto=format&fit=crop" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
