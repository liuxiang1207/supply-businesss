import React, { useEffect, useState } from 'react';
import { Shield, Mail, Phone, Clock, RefreshCw, AlertCircle, UserCircle2, CalendarDays, CheckCircle2, Bookmark, Save, Bell, KeyRound } from 'lucide-react';
import { cn } from '../lib/utils';
import AnimatedPageVisual from '../components/AnimatedPageVisual';

type UserRole = 'admin' | 'operator' | 'auditor' | 'user' | string;

type UserProfile = {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  status: string;
  isVerified: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  phone?: string | null;
};

type WatchPreferences = {
  focusDomains: string[];
  focusProducts: string[];
  focusCompanies: string[];
  focusRegions: string[];
  focusKeywords: string[];
  updatedAt?: string | null;
};

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

function fmtDate(input: string | null) {
  if (!input) return '未登录';
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) return '未知';
  return date.toLocaleString('zh-CN', { hour12: false });
}

function roleLabel(role: UserRole) {
  switch (role) {
    case 'admin':
      return '超级管理员';
    case 'operator':
      return '操作员';
    case 'auditor':
      return '审计员';
    default:
      return '普通用户';
  }
}

export const SettingsView: React.FC = () => {
  const [me, setMe] = useState<UserProfile | null>(null);
  const [prefs, setPrefs] = useState<WatchPreferences>({
    focusDomains: [],
    focusProducts: [],
    focusCompanies: [],
    focusRegions: [],
    focusKeywords: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [error, setError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [profileMessage, setProfileMessage] = useState('');

  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [domainsInput, setDomainsInput] = useState('');
  const [productsInput, setProductsInput] = useState('');
  const [companiesInput, setCompaniesInput] = useState('');
  const [regionsInput, setRegionsInput] = useState('');
  const [keywordsInput, setKeywordsInput] = useState('');

  const parseInput = (input: string) =>
    input
      .split(/[\n,，;；]/)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 100);

  const loadProfile = async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setError('未检测到登录状态，请重新登录。');
      setLoading(false);
      return;
    }

    setError('');
    setSaveMessage('');
    setLoading(true);

    try {
      const [meRes, prefsRes] = await Promise.all([
        fetch(`${API_BASE}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_BASE}/users/me/preferences`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const meBody = await meRes.json();
      const prefsBody = await prefsRes.json();

      if (!meRes.ok) {
        throw new Error(meBody?.message || '获取当前用户失败');
      }
      if (!prefsRes.ok) {
        throw new Error(prefsBody?.message || '获取关注配置失败');
      }

      setMe(meBody);
      setProfileName(meBody?.username || '');
      setProfilePhone(meBody?.phone || '');
      const nextPrefs: WatchPreferences = {
        focusDomains: Array.isArray(prefsBody?.focusDomains) ? prefsBody.focusDomains : [],
        focusProducts: Array.isArray(prefsBody?.focusProducts) ? prefsBody.focusProducts : [],
        focusCompanies: Array.isArray(prefsBody?.focusCompanies) ? prefsBody.focusCompanies : [],
        focusRegions: Array.isArray(prefsBody?.focusRegions) ? prefsBody.focusRegions : [],
        focusKeywords: Array.isArray(prefsBody?.focusKeywords) ? prefsBody.focusKeywords : [],
        updatedAt: prefsBody?.updatedAt || null,
      };
      setPrefs(nextPrefs);
      setDomainsInput(nextPrefs.focusDomains.join('，'));
      setProductsInput(nextPrefs.focusProducts.join('，'));
      setCompaniesInput(nextPrefs.focusCompanies.join('，'));
      setRegionsInput(nextPrefs.focusRegions.join('，'));
      setKeywordsInput(nextPrefs.focusKeywords.join('，'));
    } catch (err) {
      const message = err instanceof Error ? err.message : '加载个人中心失败';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const saveProfile = async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setError('未检测到登录状态，请重新登录。');
      return;
    }

    if (!profileName.trim()) {
      setError('用户名不能为空');
      return;
    }

    setError('');
    setProfileMessage('');
    setSavingProfile(true);

    try {
      const res = await fetch(`${API_BASE}/users/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username: profileName, phone: profilePhone }),
      });

      const body = await res.json();
      if (!res.ok) {
        throw new Error(body?.message || '保存个人资料失败');
      }

      setMe(body);
      setProfileName(body?.username || '');
      setProfilePhone(body?.phone || '');
      setProfileMessage('个人资料已保存');
    } catch (err) {
      const message = err instanceof Error ? err.message : '保存个人资料失败';
      setError(message);
    } finally {
      setSavingProfile(false);
    }
  };

  const savePreferences = async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setError('未检测到登录状态，请重新登录。');
      return;
    }

    setError('');
    setSaveMessage('');
    setSaving(true);

    const payload = {
      focusDomains: parseInput(domainsInput),
      focusProducts: parseInput(productsInput),
      focusCompanies: parseInput(companiesInput),
      focusRegions: parseInput(regionsInput),
      focusKeywords: parseInput(keywordsInput),
    };

    try {
      const res = await fetch(`${API_BASE}/users/me/preferences`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const body = await res.json();
      if (!res.ok) {
        throw new Error(body?.message || '保存关注配置失败');
      }

      setPrefs((prev) => ({ ...prev, ...payload, updatedAt: new Date().toISOString() }));
      setSaveMessage('关注配置已保存');
    } catch (err) {
      const message = err instanceof Error ? err.message : '保存关注配置失败';
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const watchedTags = [
    ...prefs.focusDomains,
    ...prefs.focusProducts,
    ...prefs.focusCompanies,
    ...prefs.focusRegions,
    ...prefs.focusKeywords,
  ].slice(0, 12);
  const profileScore = [me?.username, me?.email, me?.phone, me?.isVerified].filter(Boolean).length * 25;

  return (
    <div className="flex-1 p-6 bg-[#0f131d] overflow-y-auto custom-scrollbar">
      <div className="max-w-[1280px] mx-auto space-y-6">
        <AnimatedPageVisual
          title="系统管理与权限治理"
          subtitle="集中管理用户、角色、权限、通知模板和系统日志，让供应链风险平台具备可审计、可配置、可追踪的治理能力。"
          image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=85"
          tone="blue"
          stats={[
            { label: '角色', value: '4' },
            { label: '权限', value: '24' },
            { label: '日志', value: '128' },
          ]}
        />

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">个人中心</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">资料、安全、关注配置与权限概览</p>
          </div>
          <button
            onClick={loadProfile}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
          >
            <RefreshCw className={cn('w-3 h-3', loading && 'animate-spin')} />
            刷新信息
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-200 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-[#161b26] border border-[#242c3d] rounded-2xl p-5 lg:col-span-2">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <UserCircle2 className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-bold text-white">基础资料</span>
              </div>
              <button
                onClick={saveProfile}
                disabled={savingProfile}
                className="rounded-xl bg-blue-600 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-white hover:bg-blue-500 disabled:opacity-60"
              >
                {savingProfile ? '保存中' : '保存资料'}
              </button>
            </div>
            {profileMessage && !error && (
              <div className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200">
                {profileMessage}
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-[#242c3d] bg-[#0f131d] p-4">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-1">用户名</div>
                <input
                  value={profileName}
                  onChange={(event) => setProfileName(event.target.value)}
                  className="w-full bg-transparent font-bold text-slate-200 outline-none placeholder:text-slate-600"
                  placeholder="请输入用户名"
                />
              </div>
              <div className="rounded-xl border border-[#242c3d] bg-[#0f131d] p-4">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-1">邮箱</div>
                <div className="font-bold text-slate-200 inline-flex items-center gap-2 break-all">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {me?.email || '-'}
                </div>
              </div>
              <div className="rounded-xl border border-[#242c3d] bg-[#0f131d] p-4">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-1">手机号</div>
                <div className="font-bold text-slate-200 inline-flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <input
                    value={profilePhone}
                    onChange={(event) => setProfilePhone(event.target.value)}
                    className="w-full bg-transparent font-bold text-slate-200 outline-none placeholder:text-slate-600"
                    placeholder="未设置"
                  />
                </div>
              </div>
              <div className="rounded-xl border border-[#242c3d] bg-[#0f131d] p-4">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black mb-1">账号创建时间</div>
                <div className="font-bold text-slate-200 inline-flex items-center gap-2">
                  <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
                  {fmtDate(me?.createdAt || null)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#161b26] border border-[#242c3d] rounded-2xl p-5">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">账号状态</div>
              <div className="text-[10px] font-black text-sky-300">{profileScore}%</div>
            </div>
            <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-[#0b0f19]">
              <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-300" style={{ width: `${profileScore}%` }} />
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">角色</span>
                <span className="px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold inline-flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  {roleLabel(me?.role || 'user')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">账号状态</span>
                <span
                  className={cn(
                    'px-2 py-1 rounded text-xs font-bold border',
                    me?.status === 'active'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-slate-500/10 border-slate-500/30 text-slate-300'
                  )}
                >
                  {me?.status === 'active' ? '启用' : me?.status || '-'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">邮箱验证</span>
                <span className={cn('inline-flex items-center gap-1 text-xs font-bold', me?.isVerified ? 'text-emerald-300' : 'text-amber-300')}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {me?.isVerified ? '已验证' : '未验证'}
                </span>
              </div>
              <div className="pt-2 border-t border-[#242c3d] text-xs text-slate-400 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                最近登录：{fmtDate(me?.lastLoginAt || null)}
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl border border-[#242c3d] bg-[#161b26] p-5">
            <div className="flex items-center gap-2 mb-4">
              <Bookmark className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-bold text-white">关注标签预览</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {watchedTags.length ? watchedTags.map((tag) => (
                <span key={tag} className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
                  {tag}
                </span>
              )) : (
                <span className="text-xs text-slate-500">尚未配置关注项，保存关注配置后会在这里显示。</span>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#242c3d] bg-[#161b26] p-5">
            <div className="flex items-center gap-2 mb-4">
              <KeyRound className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-bold text-white">安全建议</span>
            </div>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-center justify-between rounded-xl border border-[#242c3d] bg-[#0f131d] px-3 py-2">
                <span>邮箱验证</span>
                <span className={me?.isVerified ? 'text-emerald-300' : 'text-amber-300'}>{me?.isVerified ? '已完成' : '建议完成'}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#242c3d] bg-[#0f131d] px-3 py-2">
                <span>双因素认证</span>
                <span className="text-amber-300">待启用</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#242c3d] bg-[#0f131d] px-3 py-2">
                <span>登录审计</span>
                <span className="text-sky-300">已记录</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#161b26] border border-[#242c3d] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-bold text-white">我的关注配置</span>
            </div>
            <button
              onClick={savePreferences}
              disabled={saving}
              className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
            >
              <Save className={cn('w-3 h-3', saving && 'animate-pulse')} />
              {saving ? '保存中' : '保存配置'}
            </button>
          </div>

          <p className="text-xs text-slate-400">
            可配置你重点关注的领域、商品、公司、地区和关键词，系统将优先推送相关风险预警。支持用逗号、分号或换行分隔多个项。
          </p>

          {saveMessage && !error && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 px-4 py-2 rounded-xl text-xs">
              {saveMessage}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">关注领域</label>
              <textarea
                value={domainsInput}
                onChange={(e) => setDomainsInput(e.target.value)}
                placeholder="如：能源，物流，芯片"
                rows={3}
                className="w-full rounded-xl bg-[#0f131d] border border-[#242c3d] px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500/60"
              />
            </div>

            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">关注商品</label>
              <textarea
                value={productsInput}
                onChange={(e) => setProductsInput(e.target.value)}
                placeholder="如：铜，原油，小麦"
                rows={3}
                className="w-full rounded-xl bg-[#0f131d] border border-[#242c3d] px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500/60"
              />
            </div>

            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">关注公司</label>
              <textarea
                value={companiesInput}
                onChange={(e) => setCompaniesInput(e.target.value)}
                placeholder="如：某供应商A，某航运公司B"
                rows={3}
                className="w-full rounded-xl bg-[#0f131d] border border-[#242c3d] px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500/60"
              />
            </div>

            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">关注地区</label>
              <textarea
                value={regionsInput}
                onChange={(e) => setRegionsInput(e.target.value)}
                placeholder="如：华东，东南亚，中东"
                rows={3}
                className="w-full rounded-xl bg-[#0f131d] border border-[#242c3d] px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500/60"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">自定义关键词</label>
            <textarea
              value={keywordsInput}
              onChange={(e) => setKeywordsInput(e.target.value)}
              placeholder="如：港口拥堵，出口管制，汇率波动，罢工"
              rows={3}
              className="w-full rounded-xl bg-[#0f131d] border border-[#242c3d] px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500/60"
            />
          </div>

          <div className="text-xs text-slate-500">
            最近更新：{prefs.updatedAt ? fmtDate(prefs.updatedAt) : '尚未设置'}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#242c3d] bg-[#161b26] p-5 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-sky-400" />
              <span className="text-sm font-bold text-white">通知偏好</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { label: '高危事件短信', state: '开启', tone: 'text-emerald-300' },
                { label: '日报邮件摘要', state: '开启', tone: 'text-emerald-300' },
                { label: '低危事件静默', state: '开启', tone: 'text-sky-300' },
              ].map((item) => (
                <button key={item.label} className="rounded-xl border border-[#242c3d] bg-[#0f131d] px-4 py-3 text-left transition-colors hover:border-sky-500/40">
                  <div className="text-xs font-bold text-slate-200">{item.label}</div>
                  <div className={cn('mt-1 text-[10px] font-black uppercase', item.tone)}>{item.state}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#242c3d] bg-[#161b26] p-5">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black">个人工作台</div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl border border-[#242c3d] bg-[#0f131d] p-3">
                <div className="text-xl font-black text-white">12</div>
                <div className="mt-1 text-[10px] text-slate-500">待处理</div>
              </div>
              <div className="rounded-xl border border-[#242c3d] bg-[#0f131d] p-3">
                <div className="text-xl font-black text-emerald-300">86%</div>
                <div className="mt-1 text-[10px] text-slate-500">响应率</div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#161b26] border border-[#242c3d] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#242c3d] bg-white/5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">用户管理</h2>
              <p className="text-xs text-slate-500">新增、编辑、禁用与批量导入</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">
              新增用户
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-500 uppercase tracking-widest text-[9px] font-black border-b border-[#242c3d]">
                  <th className="px-6 py-4">账号</th>
                  <th className="px-6 py-4">角色</th>
                  <th className="px-6 py-4">状态</th>
                  <th className="px-6 py-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242c3d]">
                {[
                  { name: 'julia.wang', role: '管理员', status: '启用' },
                  { name: 'hugo.chan', role: '审计员', status: '启用' },
                  { name: 'sofia.kim', role: '操作员', status: '停用' },
                ].map((row) => (
                  <tr key={row.name} className="hover:bg-white/5">
                    <td className="px-6 py-4 text-slate-200 font-mono">{row.name}</td>
                    <td className="px-6 py-4 text-slate-400">{row.role}</td>
                    <td className="px-6 py-4">
                      <span className={cn('text-[10px] font-black uppercase', row.status === '启用' ? 'text-emerald-400' : 'text-slate-400')}>{row.status}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[10px] text-blue-400 font-bold uppercase">编辑</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-5 bg-[#161b26] border border-[#242c3d] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">角色管理</h2>
                <p className="text-xs text-slate-500">系统角色与权限绑定</p>
              </div>
              <button className="text-[10px] text-blue-400 uppercase font-black">新建角色</button>
            </div>
            <div className="space-y-3">
              {[
                { name: '超级管理员', desc: '全局读写、审批与策略配置' },
                { name: '操作员', desc: '事件处置、工单执行与导出' },
                { name: '审计员', desc: '只读访问与合规审计' },
              ].map((role) => (
                <div key={role.name} className="border border-[#242c3d] rounded-xl p-4 bg-[#0b0f19]/60">
                  <div className="text-sm font-bold text-slate-200">{role.name}</div>
                  <div className="text-[10px] text-slate-500 mt-1">{role.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="xl:col-span-7 bg-[#161b26] border border-[#242c3d] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">权限配置</h2>
                <p className="text-xs text-slate-500">按模块分配查看/新增/编辑/导出权限</p>
              </div>
              <button className="text-[10px] text-blue-400 uppercase font-black">保存权限</button>
            </div>
            <div className="space-y-3">
              {[
                { module: '供应链可视化', perms: ['查看', '导出'] },
                { module: '风险量化分析', perms: ['查看', '编辑', '导出'] },
                { module: '监测与预警', perms: ['查看', '编辑'] },
              ].map((row) => (
                <div key={row.module} className="flex items-center justify-between border border-[#242c3d] rounded-xl px-4 py-3 bg-[#0b0f19]/60">
                  <span className="text-xs font-bold text-slate-200">{row.module}</span>
                  <div className="flex gap-2">
                    {row.perms.map((perm) => (
                      <span key={perm} className="px-2 py-1 rounded-full text-[9px] font-black uppercase bg-blue-500/10 text-blue-300 border border-blue-500/20">
                        {perm}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7 bg-[#161b26] border border-[#242c3d] rounded-2xl p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white">系统配置</h2>
              <p className="text-xs text-slate-500">基础设置、安全策略与通知模板</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">默认评估周期</label>
                <input className="w-full rounded-xl bg-[#0f131d] border border-[#242c3d] px-3 py-2 text-sm text-slate-200" defaultValue="每 7 天" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">日志保留期限</label>
                <input className="w-full rounded-xl bg-[#0f131d] border border-[#242c3d] px-3 py-2 text-sm text-slate-200" defaultValue="180 天" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] text-slate-500 uppercase tracking-widest font-black mb-2">通知模板</label>
                <textarea className="w-full rounded-xl bg-[#0f131d] border border-[#242c3d] px-3 py-2 text-sm text-slate-200" rows={3} defaultValue="[预警] {事件} 于 {地点} 触发 {级别} 风险，请及时处置。" />
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">保存系统设置</button>
          </div>
          <div className="xl:col-span-5 bg-[#161b26] border border-[#242c3d] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">日志管理</h2>
                <p className="text-xs text-slate-500">审计与运维操作记录</p>
              </div>
              <button className="text-[10px] text-blue-400 uppercase font-black">导出日志</button>
            </div>
            <div className="space-y-3">
              {[
                { time: '2026-05-06 18:21', content: '管理员更新权限矩阵' },
                { time: '2026-05-06 16:03', content: '同步策略调整为 15 分钟' },
                { time: '2026-05-05 09:12', content: '新增角色：风险经理' },
              ].map((log) => (
                <div key={log.time} className="border border-[#242c3d] rounded-xl px-4 py-3 bg-[#0b0f19]/60">
                  <div className="text-[10px] font-mono text-slate-500">{log.time}</div>
                  <div className="text-xs text-slate-200 mt-1">{log.content}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
