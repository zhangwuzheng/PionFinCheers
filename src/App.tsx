import React, { useState } from 'react';
import { 
  Zap,
  BarChart3,
  Globe,
  Activity,
  ArrowUpRight,
  LayoutDashboard, 
  Briefcase, 
  Handshake, 
  BookOpen, 
  User, 
  Plus, 
  Search, 
  TrendingUp, 
  Coins, 
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Filter,
  MessageSquare,
  FileText,
  ShieldCheck,
  CreditCard,
  History,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Tag,
  Brain,
  HelpCircle,
  Download,
  MessageCircle,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { GoogleGenAI } from "@google/genai";

import { 
  ResponsiveContainer, 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';

type View = 'home' | 'projectHall' | 'matchmaking' | 'publish' | 'membership' | 'personal' | 'resources' | 'forum';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default to logged in for demo
  const [userRole, setUserRole] = useState<'visitor' | 'user' | 'auth_user' | 'member'>('member');
  const [pionCoins, setPionCoins] = useState(1250);
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const navItems = [
    { id: 'home', label: '首页', icon: LayoutDashboard },
    { id: 'projectHall', label: '项目大厅', icon: Briefcase },
    { id: 'matchmaking', label: '撮合引擎', icon: Handshake },
    { id: 'publish', label: '发布项目', icon: Plus },
    { id: 'resources', label: '资料库', icon: BookOpen },
    { id: 'forum', label: '论坛专区', icon: MessageCircle },
    { id: 'membership', label: '会员中心', icon: Coins },
    { id: 'personal', label: '个人中心', icon: User },
  ];

  return (
    <div className="flex h-screen overflow-hidden font-mono bg-retro-bg selection:bg-retro-primary selection:text-black relative">
      {/* CRT 特效 */}
      <div className="crt-overlay pointer-events-none"></div>
      <div className="scanline pointer-events-none"></div>

      {/* 装饰性 HUD 元素 */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 border-[16px] border-slate-200/20">
        <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-retro-primary/30"></div>
        <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-retro-primary/30"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-retro-primary/30"></div>
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-retro-primary/30"></div>
      </div>

      {/* 主内容区 */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* 顶部指挥舱 (导航) */}
        <header className="h-24 border-b-4 border-retro-primary bg-white flex items-center justify-between px-12 z-20 relative shadow-[0_4px_30px_rgba(15,23,42,0.05)]">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="w-14 h-14 bg-retro-primary pixel-border-sm flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(15,23,42,0.1)] group-hover:scale-105 transition-transform">
                <TrendingUp className="text-white" size={28} />
              </div>
              <div className="flex flex-col">
                <h1 className="text-[14px] text-retro-primary font-pixel uppercase tracking-wider">投其所好</h1>
                <span className="text-[9px] text-slate-400 font-pixel">FinPionFit V4.0</span>
              </div>
            </div>

            <nav className="flex items-center gap-1 bg-slate-100 p-1 pixel-border-sm border-slate-200">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id as View)}
                  className={`flex items-center gap-3 px-6 py-4 transition-all group relative ${
                    currentView === item.id 
                      ? 'bg-retro-primary text-white' 
                      : 'text-slate-400 hover:text-retro-primary hover:bg-white'
                  } active:scale-95`}
                >
                  <item.icon size={20} className={currentView === item.id ? 'text-white' : 'group-hover:text-retro-primary'} />
                  <span className="text-[12px] font-pixel whitespace-nowrap">{item.label}</span>
                  {currentView === item.id && (
                    <div className="absolute -bottom-1 left-0 w-full h-1.5 bg-retro-accent"></div>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-10">
            <div className="hidden xl:flex flex-col gap-1 text-right border-r-2 border-slate-200 pr-8">
              <div className="flex items-center justify-end gap-2 text-[10px] font-pixel text-retro-success">
                <div className="w-2.5 h-2.5 bg-retro-success rounded-full animate-pulse"></div>
                市场活跃
              </div>
              <p className="text-[11px] text-slate-400 font-mono uppercase">
                节点: 1,024 // 延迟: 8ms
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2 text-retro-primary mb-1">
                  <Coins size={16} />
                  <span className="text-[16px] font-bold">{pionCoins}</span>
                </div>
                <p className="text-[13px] text-retro-primary font-bold uppercase tracking-widest">张武</p>
              </div>
              <div className="w-16 h-16 bg-retro-primary pixel-border-sm shadow-[6px_6px_0px_0px_rgba(15,23,42,0.1)] relative group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <User size={24} className="text-retro-primary" />
                </div>
                <div className="w-full h-full bg-retro-primary flex items-center justify-center">
                  <User size={32} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto px-8 md:px-16 py-12 custom-scrollbar bg-retro-bg relative">
          {/* 背景网格 */}
          <div className="absolute inset-0 opacity-5 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-[1920px] mx-auto relative z-10"
            >
              {/* 视图标题 HUD */}
              <div className="flex items-center gap-6 mb-16">
                <div className="h-[3px] flex-1 bg-gradient-to-r from-transparent via-retro-primary/10 to-transparent"></div>
                <div className="flex flex-col items-center">
                  <h2 className="text-[32px] font-pixel text-retro-primary uppercase tracking-[0.3em] drop-shadow-[0_0_15px_rgba(15,23,42,0.1)]">
                    {navItems.find(n => n.id === currentView)?.label}
                  </h2>
                  <div className="text-[11px] text-slate-400 font-pixel mt-3 opacity-80 flex items-center gap-3">
                    <span className="animate-pulse text-retro-success">●</span>
                    模块在线 V4.0 // {currentView.toUpperCase()}
                  </div>
                </div>
                <div className="h-[3px] flex-1 bg-gradient-to-r from-transparent via-retro-primary/10 to-transparent"></div>
              </div>

              {currentView === 'home' && <HomeView onMatchClick={() => setCurrentView('matchmaking')} favorites={favorites} toggleFavorite={toggleFavorite} />}
              {currentView === 'projectHall' && <ProjectHallView userRole={userRole} onMatchClick={() => setCurrentView('matchmaking')} favorites={favorites} toggleFavorite={toggleFavorite} />}
              {currentView === 'matchmaking' && <MatchmakingView />}
              {currentView === 'publish' && <PublishView userRole={userRole} />}
              {currentView === 'membership' && <MembershipView />}
              {currentView === 'personal' && <PersonalCenterView favorites={favorites} toggleFavorite={toggleFavorite} />}
              {currentView === 'resources' && <ResourcesView />}
              {currentView === 'forum' && <ForumView />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 全局终端页脚 */}
        <footer className="h-12 border-t border-slate-200 bg-white flex items-center justify-between px-12 z-20 relative overflow-hidden shadow-[0_-4px_20px_rgba(15,23,42,0.02)]">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-pixel text-retro-primary animate-pulse">●</span>
              <span className="text-[10px] font-pixel text-slate-400 uppercase">终端已激活</span>
            </div>
            <div className="h-4 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-4 overflow-hidden">
              <p className="text-[10px] text-retro-secondary font-mono whitespace-nowrap">
                <span className="text-retro-primary mr-2">{'>'}</span>
                {currentView === 'home' && "初始化市场核心... 成功。正在加载热力图数据... 完成。"}
                {currentView === 'projectHall' && "扫描全球资产... 发现 128 条记录。正在按协同效应过滤..."}
                {currentView === 'matchmaking' && "撮合引擎 V4 在线。等待输入参数..."}
                {currentView === 'resources' && "访问知识库... 文档已加载。"}
                {currentView === 'forum' && "连接社区中心... 论坛主题已同步。"}
                {currentView === 'personal' && "检索用户资料... 张武 已授权。"}
                {currentView === 'membership' && "检查订阅状态... 黄金会员已激活。"}
                {currentView === 'publish' && "准备资产提交表单... 加密已启用。"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-[9px] font-pixel text-slate-400">
              © 2026 FinPionFit // ALL RIGHTS RESERVED
            </div>
            <div className="text-[9px] font-pixel text-slate-400">
              北京时间: {new Date().toLocaleTimeString('zh-CN', { hour12: false })}
            </div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`w-1 h-3 ${i < 3 ? 'bg-retro-primary' : 'bg-slate-200'}`}></div>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function HomeView({ onMatchClick, favorites, toggleFavorite }: { onMatchClick: () => void, favorites: number[], toggleFavorite: (id: number) => void }) {
  const hotAssets = [
    { 
      id: 1,
      title: '智慧城市建设融资项目', 
      type: '政府平台', 
      region: '上海', 
      amount: '¥52亿', 
      heat: 'HOT', 
      match: 98,
      img: 'https://picsum.photos/seed/city/800/450',
      tags: ['高收益', '政府背书']
    },
    { 
      id: 2,
      title: '新能源产业链整合计划', 
      type: '上市公司', 
      region: '北京', 
      amount: '¥35亿', 
      heat: 'TREND', 
      match: 92,
      img: 'https://picsum.photos/seed/energy/800/450',
      tags: ['碳中和', '战略投资']
    },
    { 
      id: 3,
      title: '某科技公司B轮股权融资', 
      type: '硬科技', 
      region: '深圳', 
      amount: '¥2.4亿', 
      heat: 'NEW', 
      match: 85,
      img: 'https://picsum.photos/seed/tech/800/450',
      tags: ['AI驱动', '高成长']
    },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* 市场指挥中心 - Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 pixel-card border-retro-primary bg-slate-900 text-white p-12 flex flex-col justify-between min-h-[500px] relative overflow-hidden group">
          {/* 背景装饰 */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-retro-primary via-transparent to-transparent"></div>
            <div className="grid grid-cols-10 h-full w-full">
              {[...Array(100)].map((_, i) => (
                <div key={i} className="border-[0.5px] border-retro-primary/20"></div>
              ))}
            </div>
          </div>

          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-retro-primary/20 border border-retro-primary px-4 py-1.5">
                <Activity size={14} className="text-retro-primary animate-pulse" />
                <span className="text-[10px] font-pixel text-retro-primary uppercase tracking-widest">系统状态: 极佳 // SYSTEM_OPTIMAL</span>
              </div>
              <div className="h-4 w-[1px] bg-slate-700"></div>
              <div className="flex items-center gap-2 text-[10px] font-pixel text-slate-400">
                <Globe size={14} />
                <span>全球节点: 1,240+</span>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-[56px] font-bold leading-[0.9] tracking-tighter">
                <span className="text-retro-primary block">AI 驱动的</span>
                <span className="text-white">资本撮合引擎</span>
              </h2>
              <p className="text-[18px] text-slate-400 max-w-2xl leading-relaxed font-sans">
                FinPionFit 正在通过深度学习算法重构全球资本流动路径。
                当前全网实时撮合成功率：<span className="text-retro-success font-bold font-mono">94.2%</span>
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap gap-6 mt-12">
            <button 
              onClick={onMatchClick}
              className="pixel-button pixel-button-primary flex items-center gap-4 text-[15px] px-12 py-6 group/btn"
            >
              <Brain size={24} className="group-hover/btn:rotate-12 transition-transform" /> 
              <span>启动智能撮合</span>
              <ChevronRight size={18} className="opacity-50" />
            </button>
            <button className="pixel-button bg-transparent border-slate-700 text-white hover:border-retro-primary hover:bg-white/5 text-[15px] px-12 py-6">
              浏览资产大厅
            </button>
          </div>

          {/* 底部数据条 */}
          <div className="relative z-10 mt-12 pt-8 border-t border-slate-800 flex gap-12">
            {[
              { label: '24H 撮合额', value: '¥12.8B', trend: '+5.2%' },
              { label: '活跃机构', value: '840+', trend: '+12' },
              { label: '待撮合资产', value: '¥2,450B', trend: 'STABLE' },
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <p className="text-[10px] font-pixel text-slate-500 uppercase">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-[20px] font-bold font-mono">{stat.value}</span>
                  <span className="text-[10px] text-retro-success font-pixel">{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
          <div className="pixel-card border-slate-200 bg-white p-8 flex flex-col h-full shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[12px] font-pixel text-retro-primary uppercase tracking-widest flex items-center gap-2">
                <Zap size={14} /> 实时撮合流
              </h3>
              <span className="text-[9px] font-pixel text-slate-400">REFRESHING...</span>
            </div>
            
            <div className="flex-1 space-y-4">
              {[
                { id: '0X...F2', type: 'MATCH', amount: '¥5.2B', status: 'SUCCESS', time: '12s' },
                { id: '0X...A8', type: 'BID', amount: '¥1.2B', status: 'PENDING', time: '45s' },
                { id: '0X...C4', type: 'MATCH', amount: '¥840M', status: 'SUCCESS', time: '1m' },
                { id: '0X...E1', type: 'LIST', amount: '¥2.4B', status: 'NEW', time: '3m' },
                { id: '0X...D9', type: 'MATCH', amount: '¥3.1B', status: 'SUCCESS', time: '5m' },
              ].map((order, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 hover:border-retro-primary/30 transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${order.status === 'SUCCESS' ? 'bg-retro-success' : order.status === 'NEW' ? 'bg-retro-primary' : 'bg-retro-accent'}`}></div>
                    <div>
                      <p className="text-[12px] font-bold text-retro-primary font-mono">{order.id}</p>
                      <p className="text-[9px] text-slate-400 font-pixel uppercase">{order.type} // {order.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] font-bold text-retro-primary">{order.amount}</p>
                    <p className={`text-[9px] font-pixel ${order.status === 'SUCCESS' ? 'text-retro-success' : 'text-slate-400'}`}>{order.status}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-8 py-4 text-[11px] font-pixel text-slate-400 hover:text-retro-primary border-t border-slate-100 transition-colors">
              查看全网交易账本 {"\u003E\u003E\u003E"}
            </button>
          </div>
        </div>
      </div>

      {/* 市场脉动滚动条 */}
      <div className="bg-retro-primary text-white py-3 overflow-hidden whitespace-nowrap shadow-lg">
        <div className="inline-block animate-marquee font-pixel text-[11px] uppercase tracking-widest">
          [MARKET_PULSE] 智慧城市项目-001 与 甲级企业 成功撮合 (98%) /// 新能源板块上涨 12.5% /// 先锋创投发布了新的科技B轮项目 /// 医疗健康赛道热度上升 8% /// 累计成交额突破 ¥1,200亿 /// 系统状态: 最佳 /// 节点同步完成 /// 正在扫描新的资产包...
        </div>
      </div>

      {/* 热门项目展示 - Featured Assets */}
      <section className="space-y-10">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <h3 className="text-[28px] font-bold text-retro-primary tracking-tight">热门资产推荐</h3>
            <p className="text-slate-500 font-sans">基于您的投资偏好，AI 引擎为您筛选的优质项目</p>
          </div>
          <button className="flex items-center gap-2 text-retro-primary font-pixel text-[12px] hover:gap-4 transition-all">
            查看全部项目 <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {hotAssets.map((p, i) => (
            <div key={i} className="pixel-card bg-white border-slate-200 overflow-hidden group hover:border-retro-primary transition-all flex flex-col relative">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={p.img} 
                  alt={p.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className={`text-[10px] font-pixel px-3 py-1.5 ${p.heat === 'HOT' ? 'bg-retro-accent' : 'bg-retro-primary'} text-white shadow-lg`}>
                    {p.heat}
                  </span>
                </div>
                <button 
                  onClick={() => toggleFavorite(p.id)}
                  className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center pixel-border-sm transition-all z-20 ${
                    favorites.includes(p.id) 
                      ? 'bg-retro-accent text-white border-retro-accent' 
                      : 'bg-white/80 text-slate-400 border-slate-200 hover:text-retro-accent hover:bg-white'
                  }`}
                >
                  <Heart size={20} fill={favorites.includes(p.id) ? "currentColor" : "none"} />
                </button>
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex gap-2">
                    {p.tags.map(tag => (
                      <span key={tag} className="text-[9px] text-white/80 bg-white/10 backdrop-blur-md px-2 py-1 border border-white/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-[18px] font-bold text-retro-primary leading-tight group-hover:text-retro-secondary transition-colors">
                    {p.title}
                  </h4>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="space-y-1">
                    <p className="text-[10px] font-pixel text-slate-400 uppercase">融资金额</p>
                    <p className="text-[20px] font-bold text-retro-accent">{p.amount}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-pixel text-slate-400 uppercase">匹配度</p>
                    <p className="text-[20px] font-bold text-retro-secondary">{p.match}%</p>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[12px] text-slate-500">
                    <MapPin size={14} />
                    <span>{p.region}</span>
                  </div>
                  <button className="pixel-button pixel-button-primary text-[12px] py-2.5 px-8 flex items-center gap-2">
                    立即投标 <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 市场资讯 - News Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <div className="flex items-center justify-between">
            <h3 className="text-[24px] font-bold text-retro-primary tracking-tight">最新市场资讯</h3>
            <button className="text-[12px] font-pixel text-slate-400 hover:text-retro-primary transition-colors">
              阅读更多资讯 {"\u003E\u003E\u003E"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                title: '某省政府平台完成30亿融资，创下年度单笔撮合纪录', 
                time: '10:45', 
                tag: '融资', 
                img: 'https://picsum.photos/seed/news1/400/250',
                desc: '该项目通过 FinPionFit 智能引擎在 48 小时内完成了与三家顶级投行的初步匹配...'
              },
              { 
                title: '新能源赛道 Q1 投资额增长 45%，硬科技领域估值逻辑重塑', 
                time: '09:30', 
                tag: '报告', 
                img: 'https://picsum.photos/seed/news2/400/250',
                desc: '最新发布的行业白皮书指出，随着碳中和政策的深入，新能源产业链正迎来新一轮...'
              },
              { 
                title: '先驱投行发布年度撮合白皮书：AI 正在改变资本运作方式', 
                time: '昨天', 
                tag: '官方', 
                img: 'https://picsum.photos/seed/news3/400/250',
                desc: '报告详细分析了过去 12 个月内超过 5,000 宗成功撮合案例，揭示了 AI 算法在...'
              },
              { 
                title: '硬科技领域估值逻辑发生变化，投资者更看重底层技术突破', 
                time: '昨天', 
                tag: '深度', 
                img: 'https://picsum.photos/seed/news4/400/250',
                desc: '在最近的一次行业研讨会上，多位资深投资人表示，单纯的商业模式创新已不再...'
              },
            ].map((news, i) => (
              <div key={i} className="flex gap-6 group cursor-pointer p-4 hover:bg-white hover:shadow-md transition-all pixel-border-sm border-transparent hover:border-slate-100">
                <div className="w-32 h-32 shrink-0 overflow-hidden pixel-border-sm border-slate-200">
                  <img 
                    src={news.img} 
                    alt={news.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col justify-between py-1">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-pixel text-retro-accent bg-retro-accent/10 px-2 py-0.5">{news.tag}</span>
                      <span className="text-[9px] text-slate-400 font-pixel">{news.time}</span>
                    </div>
                    <h4 className="text-[15px] font-bold text-retro-primary leading-tight group-hover:text-retro-accent transition-colors line-clamp-2">
                      {news.title}
                    </h4>
                  </div>
                  <p className="text-[12px] text-slate-500 line-clamp-2 leading-relaxed">
                    {news.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <div className="pixel-card border-retro-secondary p-8 bg-white">
            <h3 className="text-retro-secondary text-[14px] font-pixel mb-8 flex items-center gap-2">
              <BarChart3 size={18} /> 行业热度榜单
            </h3>
            <div className="space-y-6">
              {[
                { name: '政府平台', heat: 95, color: '#0f172a' },
                { name: '新能源', heat: 88, color: '#3b82f6' },
                { name: '硬科技', heat: 75, color: '#b45309' },
                { name: '医疗健康', heat: 62, color: '#10b981' },
                { name: '消费升级', heat: 45, color: '#f59e0b' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[11px] font-pixel text-slate-500">
                    <span>{item.name}</span>
                    <span className="text-retro-primary font-bold">{item.heat}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 pixel-border-sm overflow-hidden border-slate-200">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.heat}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full" 
                      style={{ backgroundColor: item.color }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 text-[11px] font-pixel text-slate-400 hover:text-retro-secondary transition-colors border-t border-slate-100">
              查看完整行业报告 {"\u003E\u003E\u003E"}
            </button>
          </div>

          <div className="pixel-card bg-slate-900 border-retro-primary p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-retro-primary/10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-3 h-3 bg-retro-success rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
              <span className="text-[12px] font-pixel text-retro-success uppercase tracking-widest">核心引擎在线</span>
            </div>
            <div className="space-y-5 text-[12px] font-mono">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">计算节点:</span>
                <span className="text-retro-primary">ACTIVE (1,024)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">加密协议:</span>
                <span className="text-retro-success">SSL/TLS 1.3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">撮合版本:</span>
                <span className="text-white">V4.2.8-STABLE</span>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <p className="text-[10px] text-slate-500 leading-relaxed italic">
                  "资本流动的本质是信息的精确匹配。"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectHallView({ userRole, onMatchClick, favorites, toggleFavorite }: { userRole: string, onMatchClick?: () => void, favorites: number[], toggleFavorite: (id: number) => void }) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="space-y-12">
      {/* 市场动态滚动条 - Trending Ticker */}
      <div className="flex items-center gap-8 bg-slate-900 p-4 pixel-border-sm overflow-hidden shadow-xl border-retro-primary/30">
        <div className="flex items-center gap-3 shrink-0 px-4 border-r border-slate-700">
          <TrendingUp size={18} className="text-retro-primary animate-pulse" />
          <span className="text-[11px] font-pixel text-white uppercase tracking-widest">市场趋势 // TRENDING</span>
        </div>
        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <div className="inline-block animate-marquee text-[12px] text-slate-300 font-mono">
            <span className="mx-4"><span className="text-retro-success">▲</span> 智慧城市-007 (¥12.5B) +2.4%</span>
            <span className="mx-4"><span className="text-retro-accent">▼</span> 新能源-A2 (¥8.2B) -0.8%</span>
            <span className="mx-4"><span className="text-retro-success">▲</span> 医疗科技-B (¥4.1B) +5.2%</span>
            <span className="mx-4"><span className="text-slate-400">●</span> 某半导体项目 (¥15B) 正在撮合...</span>
            <span className="mx-4"><span className="text-retro-success">▲</span> 消费升级-C (¥2.1B) +1.5%</span>
            <span className="mx-4"><span className="text-retro-accent">▼</span> 房地产-D (¥45B) -3.2%</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex flex-wrap gap-6">
          <div className="relative">
            <input 
              type="text" 
              placeholder="搜索市场项目..." 
              className="pixel-input w-80 pl-12 py-3 text-[14px] bg-white border-slate-200 focus:border-retro-primary transition-all"
            />
            <Search className="absolute left-4 top-4 text-slate-400" size={20} />
          </div>
          <button className="pixel-button bg-white text-retro-primary flex items-center gap-3 px-6 py-3 text-[13px] border-slate-200 hover:bg-slate-50">
            <Filter size={20} /> 筛选条件
          </button>
        </div>
        <div className="flex gap-6 items-center">
          <button 
            onClick={onMatchClick}
            className="pixel-button pixel-button-primary font-bold flex items-center gap-3 hover:scale-105 transition-transform px-8 py-3 text-[14px] shadow-lg shadow-retro-primary/20"
          >
            <Brain size={22} /> AI 智能撮合
          </button>
          <div className="flex gap-2 bg-white p-1.5 pixel-border-sm border-slate-200">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-retro-primary text-white' : 'text-slate-400 hover:text-retro-primary'}`}
            >
              <LayoutDashboard size={22} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-retro-primary text-white' : 'text-slate-400 hover:text-retro-primary'}`}
            >
              <Filter size={22} className="rotate-90" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map(i => {
                const projectId = 1000 + i;
                const isFavorited = favorites.includes(projectId);
                return (
                  <div key={i} className="pixel-card bg-white border-slate-200 hover:border-retro-primary transition-all group relative overflow-hidden flex flex-col">
                    {/* 顶部状态栏 */}
                    <div className="flex justify-between items-center p-4 bg-slate-50 border-b border-slate-100">
                      <span className="text-[9px] font-pixel text-slate-400 uppercase">ID: {projectId}</span>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => toggleFavorite(projectId)}
                          className={`transition-colors ${isFavorited ? 'text-retro-accent' : 'text-slate-300 hover:text-retro-accent'}`}
                        >
                          <Heart size={16} fill={isFavorited ? "currentColor" : "none"} />
                        </button>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-retro-success animate-pulse"></div>
                          <span className="text-[9px] font-pixel text-retro-success uppercase">ACTIVE</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-8 flex-1 flex flex-col">
                      <div className="mb-6">
                        <h4 className="text-[17px] text-retro-primary font-bold leading-tight group-hover:text-retro-secondary transition-colors">
                          {userRole === 'visitor' ? '某融资项目 (脱敏)' : `智慧城市建设融资 - 00${i}`}
                        </h4>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-[10px] text-slate-400 font-pixel uppercase">领域: 政府平台</span>
                          <div className="h-3 w-[1px] bg-slate-200"></div>
                          <div className="flex items-center gap-1 text-[10px] text-retro-accent font-pixel">
                            <Activity size={10} />
                            <span>热度: {85 + i}%</span>
                          </div>
                        </div>
                      </div>

                      {/* 交易指标 - Bid/Ask */}
                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="p-3 bg-slate-50 border border-slate-100">
                          <p className="text-[9px] text-slate-400 font-pixel mb-1 uppercase">最高出价 (BID)</p>
                          <p className="text-[16px] text-retro-success font-bold font-mono">¥{(i * 1.2).toFixed(1)}B</p>
                        </div>
                        <div className="p-3 bg-slate-50 border border-slate-100">
                          <p className="text-[9px] text-slate-400 font-pixel mb-1 uppercase">最低要价 (ASK)</p>
                          <p className="text-[16px] text-retro-accent font-bold font-mono">¥{(i * 1.5).toFixed(1)}B</p>
                        </div>
                      </div>

                      {/* 流动性与关注度 */}
                      <div className="space-y-4 mb-8">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-pixel text-slate-400">
                            <span>市场流动性 (LIQUIDITY)</span>
                            <span className="text-retro-primary">HIGH</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 overflow-hidden">
                            <div className="h-full bg-retro-primary" style={{ width: `${70 + i * 4}%` }}></div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-[11px] text-slate-500">
                          <div className="flex items-center gap-1.5">
                            <User size={14} className="text-slate-400" />
                            <span>活跃投标: <span className="font-bold text-retro-primary">{12 + i}</span></span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Bell size={14} className="text-slate-400" />
                            <span>关注: <span className="font-bold text-retro-primary">{240 + i * 10}</span></span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 text-[11px] text-slate-500">
                            <MapPin size={12} />
                            <span>{i % 2 === 0 ? '上海' : '北京'}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-400">
                            <Clock size={12} />
                            <span>{i}小时前更新</span>
                          </div>
                        </div>
                        <button className="pixel-button pixel-button-primary text-[12px] py-2.5 px-6 flex items-center gap-2">
                          立即投标 <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="pixel-card overflow-hidden border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-100 bg-slate-50/50">
                    <th className="p-6 text-[11px] text-slate-400 font-pixel uppercase tracking-widest">资产项目</th>
                    <th className="p-6 text-[11px] text-slate-400 font-pixel uppercase tracking-widest">出价/要价 (BID/ASK)</th>
                    <th className="p-6 text-[11px] text-slate-400 font-pixel uppercase tracking-widest">流动性</th>
                    <th className="p-6 text-[11px] text-slate-400 font-pixel uppercase tracking-widest">活跃度</th>
                    <th className="p-6 text-[11px] text-slate-400 font-pixel uppercase tracking-widest text-center">收藏</th>
                    <th className="p-6 text-[11px] text-slate-400 font-pixel uppercase tracking-widest">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => {
                    const projectId = 1000 + i;
                    const isFavorited = favorites.includes(projectId);
                    return (
                      <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                        <td className="p-6">
                          <div className="flex flex-col">
                            <p className="text-[15px] text-retro-primary font-bold mb-1 group-hover:text-retro-secondary transition-colors">项目_阿尔法_{i}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] text-slate-400 font-pixel uppercase">科技 // 上海</span>
                              <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                              <span className="text-[9px] text-retro-success font-pixel uppercase">匹配度: 9{i}%</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-6">
                          <div className="flex flex-col gap-1 font-mono">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] text-slate-400 font-pixel w-8">BID:</span>
                              <span className="text-[14px] text-retro-success font-bold">¥{(i * 1.2).toFixed(1)}B</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] text-slate-400 font-pixel w-8">ASK:</span>
                              <span className="text-[14px] text-retro-accent font-bold">¥{(i * 1.5).toFixed(1)}B</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-6">
                          <div className="w-24 space-y-1">
                            <div className="h-1.5 bg-slate-100 overflow-hidden">
                              <div className="h-full bg-retro-primary" style={{ width: `${60 + i * 5}%` }}></div>
                            </div>
                            <p className="text-[9px] font-pixel text-slate-400 text-right uppercase">HIGH</p>
                          </div>
                        </td>
                        <td className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                              <span className="text-[14px] text-retro-primary font-bold">{12 + i}</span>
                              <span className="text-[9px] text-slate-400 font-pixel uppercase">投标</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[14px] text-retro-primary font-bold">{240 + i * 10}</span>
                              <span className="text-[9px] text-slate-400 font-pixel uppercase">关注</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-6 text-center">
                          <button 
                            onClick={() => toggleFavorite(projectId)}
                            className={`transition-colors ${isFavorited ? 'text-retro-accent' : 'text-slate-300 hover:text-retro-accent'}`}
                          >
                            <Heart size={18} fill={isFavorited ? "currentColor" : "none"} />
                          </button>
                        </td>
                        <td className="p-6">
                          <button className="pixel-button pixel-button-primary text-[11px] py-2 px-6 shadow-sm">详情</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 市场侧边栏 */}
        <div className="space-y-10">
          <div className="pixel-card border-retro-secondary p-8 bg-white shadow-sm">
            <h3 className="text-retro-secondary text-[12px] font-pixel mb-8 uppercase tracking-widest flex items-center gap-2">
              <BarChart3 size={16} /> 市场深度 (DEPTH)
            </h3>
            <div className="space-y-6">
              {[
                { label: '政府平台', val: 85, color: '#0f172a', count: 42 },
                { label: '新能源', val: 65, color: '#3b82f6', count: 28 },
                { label: '硬科技', val: 55, color: '#b45309', count: 19 },
                { label: '医疗健康', val: 40, color: '#10b981', count: 15 },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[11px] font-pixel text-slate-500">
                    <span>{item.label}</span>
                    <span className="text-retro-primary font-bold">{item.count} 项目</span>
                  </div>
                  <div className="h-2 bg-slate-100 pixel-border-sm overflow-hidden border-slate-200">
                    <div className="h-full transition-all duration-1000" style={{ width: `${item.val}%`, backgroundColor: item.color }}></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 text-[10px] font-pixel text-slate-400 hover:text-retro-secondary transition-colors border-t border-slate-100">
              查看详细板块分析 {"\u003E\u003E\u003E"}
            </button>
          </div>

          <div className="pixel-card border-retro-accent p-8 bg-white shadow-sm">
            <h3 className="text-retro-accent text-[12px] font-pixel mb-8 uppercase tracking-widest flex items-center gap-2">
              <Activity size={16} /> 最近大宗交易
            </h3>
            <div className="space-y-6">
              {[
                { p: '科技B轮融资', a: '¥2.4亿', t: '2分钟前', status: 'MATCHED' },
                { p: '智慧城市-007', a: '¥12亿', t: '15分钟前', status: 'MATCHED' },
                { p: '新能源整合A', a: '¥8.5亿', t: '28分钟前', status: 'MATCHED' },
                { p: '医疗器械并购', a: '¥4.2亿', t: '45分钟前', status: 'MATCHED' },
              ].map((deal, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-retro-primary font-bold text-[14px] group-hover:text-retro-accent transition-colors">{deal.p}</p>
                    <span className="text-[9px] font-pixel text-retro-success bg-retro-success/10 px-1.5 py-0.5">{deal.status}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span className="text-[13px] font-bold text-retro-accent">{deal.a}</span>
                    <span className="text-[10px] font-pixel uppercase">{deal.t}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pixel-card bg-slate-900 border-retro-primary p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-retro-primary/10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
            <h3 className="text-[12px] font-pixel text-retro-primary mb-6 uppercase tracking-widest">市场情绪 (SENTIMENT)</h3>
            <div className="flex items-center gap-6">
              <div className="flex-1">
                <div className="flex justify-between text-[10px] font-pixel text-slate-500 mb-2">
                  <span>看空</span>
                  <span>看多</span>
                </div>
                <div className="h-3 bg-slate-800 flex overflow-hidden">
                  <div className="h-full bg-retro-accent" style={{ width: '30%' }}></div>
                  <div className="h-full bg-retro-success" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-[24px] font-bold text-retro-success">70%</p>
                <p className="text-[9px] font-pixel text-slate-500 uppercase">BULLISH</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MatchmakingView() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [matchResult, setMatchResult] = useState<any>(null);
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [isConsulting, setIsConsulting] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [matchMode, setMatchMode] = useState<'ai' | 'direct'>('ai');

  const logs = [
    "正在初始化神经网络...",
    "正在检索投资者画像: 用户_张武",
    "正在扫描全球项目数据库...",
    "正在分析行业协同效应...",
    "正在计算风险系数...",
    "正在优化匹配矩阵...",
    "正在生成最终报告..."
  ];

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setMatchResult(null);
    setScanLogs([]);
    setAiAdvice(null);
    
    let logIndex = 0;
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev % 15 === 0 && logIndex < logs.length) {
          setScanLogs(l => [...l, logs[logIndex]]);
          logIndex++;
        }
        
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setMatchResult({
            score: 94,
            synergy: [
              { subject: '行业契合', A: 98, full: 100 },
              { subject: '地域协同', A: 85, full: 100 },
              { subject: '资金匹配', A: 92, full: 100 },
              { subject: '风险偏好', A: 88, full: 100 },
              { subject: '期限对等', A: 95, full: 100 },
            ],
            recommendations: [
              { title: '智慧城市建设融资项目 - 001', reason: '符合您的政府平台投资偏好', score: '98%' },
              { title: '新能源产业链整合计划', reason: '与您关注的绿色能源赛道高度重合', score: '95%' }
            ]
          });
          return 100;
        }
        return prev + 1;
      });
    }, 30);
  };

  const consultAI = async () => {
    setIsConsulting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `作为一名投行撮合专家，请针对以下撮合结果提供专业建议：
        匹配得分：94%
        行业契合：98%
        推荐项目：智慧城市建设融资项目
        建议包含：对接策略、风险提示、下一步行动建议。
        请使用专业、干练的语气，字数控制在200字以内。`,
      });
      setAiAdvice(response.text || "无法获取AI建议，请稍后再试。");
    } catch (error) {
      console.error("AI Consulting Error:", error);
      setAiAdvice("AI引擎连接超时，请检查网络连接。");
    } finally {
      setIsConsulting(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-12">
      {/* 模式切换 */}
      <div className="flex justify-center">
        <div className="bg-white p-1.5 pixel-border-sm border-slate-200 flex gap-3 shadow-[0_0_20px_rgba(15,23,42,0.05)]">
          <button 
            onClick={() => setMatchMode('ai')}
            className={`px-12 py-4 text-[14px] font-pixel transition-all ${matchMode === 'ai' ? 'bg-retro-primary text-white' : 'text-slate-400 hover:text-retro-primary'}`}
          >
            AI 智能撮合
          </button>
          <button 
            onClick={() => setMatchMode('direct')}
            className={`px-12 py-4 text-[14px] font-pixel transition-all ${matchMode === 'direct' ? 'bg-retro-accent text-white' : 'text-slate-400 hover:text-retro-accent'}`}
          >
            临时对接沟通
          </button>
        </div>
      </div>

      {matchMode === 'ai' ? (
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 pixel-card border-retro-primary relative overflow-hidden min-h-[450px] flex flex-col items-center justify-center bg-gradient-to-br from-retro-primary/5 to-transparent">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-retro-primary/10">
                <motion.div 
                  className="h-full bg-retro-primary shadow-[0_0_15px_rgba(15,23,42,0.2)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${scanProgress}%` }}
                />
              </div>
              
              <div className="flex flex-col items-center space-y-10 z-10">
                <div className="relative">
                  <div className={`w-40 h-40 rounded-full border-4 border-retro-primary flex items-center justify-center ${isScanning ? 'animate-spin-slow' : ''}`}>
                    <Brain size={64} className="text-retro-primary" />
                  </div>
                  {isScanning && (
                    <motion.div 
                      className="absolute inset-0 border-4 border-retro-accent rounded-full"
                      animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </div>
                
                <div className="text-center space-y-6">
                  <h3 className="text-[32px] font-pixel text-retro-primary uppercase tracking-widest drop-shadow-[0_0_10px_rgba(15,23,42,0.1)]">撮合引擎 V4.2</h3>
                  <p className="text-slate-500 max-w-lg mx-auto text-[14px] leading-relaxed">
                    基于多维数据矩阵与AI算法，为您精准锁定最具价值的投融资机会。
                    当前系统负载: <span className="text-retro-success">正常</span>
                  </p>
                </div>

                {!isScanning && !matchResult && (
                  <button 
                    onClick={startScan}
                    className="pixel-button pixel-button-primary font-bold px-16 py-5 text-[16px] hover:scale-105 transition-transform group"
                  >
                    <span className="flex items-center gap-3">
                      <TrendingUp size={24} /> 初始化全域扫描
                    </span>
                  </button>
                )}

                {isScanning && (
                  <div className="w-64 space-y-2">
                    <div className="flex justify-between text-[10px] font-pixel text-retro-primary">
                      <span>正在扫描数据库...</span>
                      <span>{scanProgress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 pixel-border-sm overflow-hidden border-slate-200">
                      <motion.div 
                        className="h-full bg-retro-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${scanProgress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-1 pixel-card border-retro-secondary bg-slate-50">
              <h4 className="text-retro-secondary text-[12px] font-pixel mb-6">引擎日志</h4>
              <div className="space-y-3 font-mono text-[11px] h-[300px] overflow-y-auto custom-scrollbar pr-2">
                {scanLogs.length === 0 && <p className="text-slate-400 italic">等待初始化...</p>}
                {scanLogs.map((log, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-3"
                  >
                    <span className="text-retro-secondary">[{new Date().toLocaleTimeString()}]</span>
                    <span className="text-slate-600">{log}</span>
                  </motion.div>
                ))}
                {isScanning && (
                  <div className="flex gap-2 text-retro-primary animate-pulse">
                    <span>_</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {matchResult && (
            <div className="space-y-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-10"
              >
                <div className="lg:col-span-1 pixel-card border-retro-accent flex flex-col items-center justify-center p-10 space-y-8 min-h-[400px] bg-white">
                  <p className="text-[12px] font-pixel text-retro-accent uppercase">协同雷达图</p>
                  <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={matchResult.synergy}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10 }} />
                        <Radar
                          name="匹配度"
                          dataKey="A"
                          stroke="#3b82f6"
                          fill="#3b82f6"
                          fillOpacity={0.6}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-center">
                    <p className="text-[32px] font-bold text-retro-primary">{matchResult.score}%</p>
                    <p className="text-[10px] text-retro-accent font-pixel">综合契合度</p>
                  </div>
                </div>

                <div className="lg:col-span-2 pixel-card border-retro-primary p-10 bg-white">
                  <h4 className="text-retro-primary text-[12px] font-pixel mb-8 uppercase">撮合报告</h4>
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {matchResult.synergy.map((s: any) => (
                        <div key={s.subject} className="space-y-2">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-slate-600">{s.subject}</span>
                            <span className="text-retro-secondary font-bold">{s.A}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 pixel-border-sm border-slate-200">
                            <motion.div 
                              className="h-full bg-retro-secondary"
                              initial={{ width: 0 }}
                              animate={{ width: `${s.A}%` }}
                              transition={{ duration: 1, delay: 0.5 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="pt-10 border-t border-slate-100 space-y-6">
                      <div className="flex justify-between items-center">
                        <h4 className="text-retro-accent text-[12px] font-pixel uppercase">核心推荐</h4>
                        <button 
                          onClick={consultAI}
                          disabled={isConsulting}
                          className="pixel-button bg-retro-secondary text-white text-[10px] py-1 px-4 flex items-center gap-2 border-none shadow-sm"
                        >
                          {isConsulting ? <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Brain size={14} />}
                          咨询 AI 顾问
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {matchResult.recommendations.map((r: any, i: number) => (
                          <div key={i} className="flex flex-col justify-between p-6 bg-slate-50 pixel-border-sm border-l-4 border-retro-accent group hover:border-retro-primary transition-colors border-slate-200">
                            <div className="space-y-3">
                              <div className="flex justify-between items-start">
                                <p className="text-[14px] text-retro-primary font-bold leading-tight group-hover:text-retro-secondary transition-colors">{r.title}</p>
                                <span className="text-retro-accent font-bold text-[12px]">{r.score}</span>
                              </div>
                              <p className="text-[11px] text-slate-500 leading-relaxed">{r.reason}</p>
                            </div>
                            <button className="pixel-button bg-retro-accent text-white text-[10px] py-2 px-4 mt-6 w-full group-hover:bg-retro-primary transition-colors border-none">
                              查看匹配详情
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {aiAdvice && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="pixel-card border-retro-secondary bg-slate-50 p-8 relative border-slate-200"
                >
                  <div className="absolute -top-4 left-8 bg-retro-secondary text-white px-4 py-1 text-[10px] font-pixel">
                    AI 战略顾问
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white pixel-border-sm flex items-center justify-center shrink-0 border-slate-200">
                      <Brain size={24} className="text-retro-secondary" />
                    </div>
                    <div className="space-y-4">
                      <p className="text-slate-600 text-[14px] leading-relaxed font-mono">
                        {aiAdvice}
                      </p>
                      <div className="flex gap-4">
                        <button className="text-[10px] text-retro-secondary hover:underline font-pixel">生成详细 PDF 报告</button>
                        <button className="text-[10px] text-retro-secondary hover:underline font-pixel">预约专家通话</button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1 space-y-6">
            <div className="pixel-card border-retro-accent bg-white p-6 border-slate-200">
              <h4 className="text-retro-accent text-[12px] font-pixel mb-6">在线对接人</h4>
              <div className="space-y-4">
                {[
                  { name: '李经理', role: '政府平台负责人', status: 'online' },
                  { name: '王总', role: '资深投资人', status: 'online' },
                  { name: '陈顾问', role: '法务专家', status: 'busy' },
                  { name: '赵女士', role: '项目审核员', status: 'offline' },
                ].map((person, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 pixel-border-sm hover:border-retro-accent cursor-pointer transition-colors border-slate-100">
                    <div className="relative">
                      <div className="w-10 h-10 bg-white flex items-center justify-center border border-slate-200">
                        <User size={20} className="text-retro-accent" />
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                        person.status === 'online' ? 'bg-retro-success' : 
                        person.status === 'busy' ? 'bg-retro-accent' : 'bg-slate-300'
                      }`}></div>
                    </div>
                    <div>
                      <p className="text-[12px] text-retro-primary font-bold">{person.name}</p>
                      <p className="text-[9px] text-slate-400">{person.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pixel-card border-retro-primary bg-white p-6 border-slate-200">
              <h4 className="text-retro-primary text-[12px] font-pixel mb-4">对接说明</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                临时对接模式允许您直接与项目负责人或投资顾问进行即时沟通。请注意保护个人隐私及商业机密。
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 pixel-card border-retro-primary flex flex-col h-[600px] bg-white border-slate-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white flex items-center justify-center border border-slate-200">
                  <User size={20} className="text-retro-primary" />
                </div>
                <div>
                  <p className="text-[14px] text-retro-primary font-bold">李经理</p>
                  <p className="text-[10px] text-retro-success font-pixel">正在输入...</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="text-slate-400 hover:text-retro-primary"><Settings size={18} /></button>
                <button className="text-slate-400 hover:text-retro-primary"><LogOut size={18} /></button>
              </div>
            </div>
            
            <div className="flex-1 p-8 overflow-y-auto custom-scrollbar space-y-6 bg-slate-50/30">
              <div className="flex justify-center">
                <span className="text-[9px] font-pixel text-slate-400 bg-white px-3 py-1 border border-slate-100">2026-04-06 18:30</span>
              </div>
              
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-white flex items-center justify-center shrink-0 border border-slate-200">
                  <User size={16} className="text-retro-primary" />
                </div>
                <div className="bg-white p-4 pixel-border-sm max-w-[70%] border-slate-200">
                  <p className="text-[13px] text-slate-600">您好，我是李经理。看到您对智慧城市项目感兴趣，有什么可以帮您的吗？</p>
                </div>
              </div>

              <div className="flex gap-4 flex-row-reverse">
                <div className="w-8 h-8 bg-white flex items-center justify-center shrink-0 border border-slate-200">
                  <User size={16} className="text-retro-accent" />
                </div>
                <div className="bg-slate-50 p-4 pixel-border-sm max-w-[70%] border-r-4 border-retro-accent border-slate-200">
                  <p className="text-[13px] text-slate-600">您好，我想了解一下该项目的具体融资期限和还款来源。</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-white flex items-center justify-center shrink-0 border border-slate-200">
                  <User size={16} className="text-retro-primary" />
                </div>
                <div className="bg-white p-4 pixel-border-sm max-w-[70%] border-slate-200">
                  <p className="text-[13px] text-slate-600">该项目期限为24个月，还款来源主要为政府购买服务资金及项目运营收益。稍后我可以把详细的尽调报告发给您。</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border-t border-slate-100">
              <div className="flex gap-4">
                <input 
                  type="text" 
                  placeholder="输入消息..." 
                  className="pixel-input flex-1 py-3 bg-slate-50 border-slate-200"
                />
                <button className="pixel-button pixel-button-primary px-8 py-3">发送</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PublishView({ userRole }: { userRole: string }) {
  if (userRole === 'visitor' || userRole === 'user') {
    return (
      <div className="pixel-card border-retro-accent p-20 text-center space-y-8 bg-white border-slate-200">
        <AlertCircle size={64} className="mx-auto text-retro-accent animate-bounce" />
        <h2 className="text-[20px] font-pixel text-retro-primary">访问被拒绝 // 权限不足</h2>
        <p className="text-slate-500 max-w-md mx-auto">
          仅完成企业实名认证的用户可提交项目。请先前往个人中心完成认证。
        </p>
        <button className="pixel-button pixel-button-primary">前往实名认证</button>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto space-y-10">
      <div className="pixel-card border-retro-accent bg-white border-slate-200">
        <h3 className="text-retro-accent text-[16px] font-pixel mb-10">发布新项目</h3>
        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[12px] text-retro-secondary font-pixel">项目类型 *</label>
              <select className="pixel-input w-full bg-slate-50 border-slate-200">
                <option>政府平台</option>
                <option>上市公司</option>
                <option>房地产</option>
                <option>股权投资</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[12px] text-retro-secondary font-pixel">地区 *</label>
              <input type="text" placeholder="例如：上海市" className="pixel-input w-full bg-slate-50 border-slate-200" />
            </div>
            <div className="space-y-3">
              <label className="text-[12px] text-retro-secondary font-pixel">融资范围 (万元) *</label>
              <div className="flex items-center gap-4">
                <input type="number" placeholder="最小" className="pixel-input w-full bg-slate-50 border-slate-200" />
                <span className="text-slate-400">-</span>
                <input type="number" placeholder="最大" className="pixel-input w-full bg-slate-50 border-slate-200" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[12px] text-retro-secondary font-pixel">融资期限 *</label>
              <select className="pixel-input w-full bg-slate-50 border-slate-200">
                <option>12个月</option>
                <option>24个月</option>
                <option>36个月</option>
                <option>其他</option>
              </select>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[12px] text-retro-secondary font-pixel">资金用途 *</label>
            <textarea rows={4} className="pixel-input w-full bg-slate-50 border-slate-200 resize-none" placeholder="请简述资金用途..."></textarea>
          </div>
          <div className="space-y-3">
            <label className="text-[12px] text-retro-secondary font-pixel">商业计划书 (BP) *</label>
            <div className="pixel-border-sm border-dashed border-2 border-slate-200 p-10 text-center hover:border-retro-accent transition-colors cursor-pointer bg-slate-50">
              <FileText size={32} className="mx-auto text-slate-400 mb-4" />
              <p className="text-[12px] text-slate-500">点击或拖拽上传 PDF 文件 (最大 20MB)</p>
            </div>
          </div>
          <div className="flex gap-6 pt-6">
            <button type="button" className="pixel-button bg-slate-200 text-slate-600 flex-1">保存草稿</button>
            <button type="submit" className="pixel-button pixel-button-primary flex-1">提交审核</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function MembershipView() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-12">
      <div className="pixel-card border-retro-success bg-retro-success/5 flex flex-col md:flex-row justify-between items-center p-10 gap-8 border-slate-200">
        <div className="space-y-3 text-center md:text-left">
          <h3 className="text-[20px] text-retro-primary font-bold">当前状态</h3>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <span className="text-[14px] font-pixel text-retro-success">黄金会员</span>
            <span className="text-[12px] text-slate-400">到期时间: 2027.04.06</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10">
          <div className="text-center">
            <p className="text-[10px] text-slate-400 font-pixel mb-2">剩余查看次数</p>
            <p className="text-[24px] text-retro-primary font-bold">45 / 100</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-slate-400 font-pixel mb-2">先锋币余额</p>
            <p className="text-[24px] text-retro-accent font-bold">1,250</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { name: '基础版', price: '¥0', features: ['浏览项目列表', '查看脱敏详情', '每日3次查看'], color: 'retro-secondary' },
          { name: '专业版', price: '¥299/月', features: ['无限查看详情', '获取联系方式 (10次)', 'BP下载 (5次)', '优先推荐'], color: 'retro-primary' },
          { name: '企业版', price: '¥999/月', features: ['所有高级权益', '无限获取联系方式', '无限BP下载', '专属投行顾问'], color: 'retro-accent' },
        ].map((tier, i) => (
          <div key={tier.name} className={`pixel-card border-${tier.color} flex flex-col h-full hover:-translate-y-2 transition-transform bg-white border-slate-200`}>
            <div className="text-center mb-8">
              <h4 className={`text-[18px] font-pixel text-${tier.color} mb-4`}>{tier.name}</h4>
              <p className="text-[28px] text-retro-primary font-bold">{tier.price}</p>
            </div>
            <ul className="space-y-4 flex-1 mb-10">
              {tier.features.map(f => (
                <li key={f} className="flex items-center gap-3 text-[13px] text-slate-600">
                  <CheckCircle2 size={16} className={`text-${tier.color}`} /> {f}
                </li>
              ))}
            </ul>
            <button className={`w-full pixel-button bg-${tier.color} text-white font-bold py-4 border-none`}>立即升级</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PersonalCenterView({ favorites, toggleFavorite }: { favorites: number[], toggleFavorite: (id: number) => void }) {
  const myProjects = [
    { 
      title: '智慧城市建设融资', 
      status: '审核中', 
      time: '2026-04-05',
      stages: [
        { name: '提交', date: '04-01', status: 'completed', icon: Plus },
        { name: '审核', date: '04-05', status: 'current', icon: ShieldCheck },
        { name: '发布', date: '-', status: 'pending', icon: Globe },
        { name: '撮合', date: '-', status: 'pending', icon: Handshake },
        { name: '归档', date: '-', status: 'pending', icon: History },
      ]
    },
    { 
      title: '某科技公司B轮融资', 
      status: '已发布', 
      time: '2026-04-02',
      stages: [
        { name: '提交', date: '03-20', status: 'completed', icon: Plus },
        { name: '审核', date: '03-25', status: 'completed', icon: ShieldCheck },
        { name: '发布', date: '04-02', status: 'completed', icon: Globe },
        { name: '撮合', date: '进行中', status: 'current', icon: Handshake },
        { name: '归档', date: '-', status: 'pending', icon: History },
      ]
    },
  ];

  // 模拟所有可能的项目数据，用于展示收藏夹
  const allProjects = [
    { id: 1, title: '智慧城市建设融资项目', amount: '¥52亿', match: 98, region: '上海' },
    { id: 2, title: '新能源产业链整合计划', amount: '¥35亿', match: 92, region: '北京' },
    { id: 3, title: '某科技公司B轮股权融资', amount: '¥2.4亿', match: 85, region: '深圳' },
    ...[1, 2, 3, 4, 5, 6].map(i => ({
      id: 1000 + i,
      title: `智慧城市建设融资 - 00${i}`,
      amount: `¥${(i * 1.5).toFixed(1)}B`,
      match: 90 + i,
      region: i % 2 === 0 ? '上海' : '北京'
    }))
  ];

  const favoritedProjects = allProjects.filter(p => favorites.includes(p.id));

  return (
    <div className="max-w-[1600px] mx-auto space-y-12">
      <div className="pixel-card bg-white border-slate-200 flex flex-col md:flex-row gap-12 items-center p-12">
        <div className="relative group">
          <div className="w-48 h-48 bg-retro-accent pixel-border-md shadow-[8px_8px_0px_0px_rgba(15,23,42,0.1)]"></div>
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
            <span className="text-[10px] font-pixel text-white">更换头像</span>
          </div>
        </div>
        <div className="flex-1 text-center md:text-left space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <h3 className="text-[28px] text-retro-primary font-bold">用户_张武</h3>
            <div className="flex gap-3">
              <span className="text-[10px] font-pixel bg-retro-primary text-white px-4 py-1.5 flex items-center gap-2">
                <ShieldCheck size={14} /> 已实名企业
              </span>
              <span className="text-[10px] font-pixel bg-retro-success text-white px-4 py-1.5">黄金会员</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 text-[13px]">
            <p className="text-slate-400">UID: <span className="text-retro-primary font-mono">8888-6666-2026</span></p>
            <p className="text-slate-400">手机号: <span className="text-retro-primary">138****8888</span></p>
            <p className="text-slate-400">所属机构: <span className="text-retro-primary">先驱投资银行 (HK)</span></p>
            <p className="text-slate-400">加入时间: <span className="text-retro-primary">2026.01.01</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: '我的发布', value: '05', icon: Briefcase, color: 'retro-primary' },
          { label: '已解锁项目', value: '28', icon: History, color: 'retro-secondary' },
          { label: '钱包余额', value: '1,250', icon: CreditCard, color: 'retro-accent' },
          { label: '我的收藏', value: favorites.length.toString().padStart(2, '0'), icon: Heart, color: 'retro-accent' },
        ].map((item, i) => (
          <div key={i} className="pixel-card bg-white border-slate-200 p-8 text-center hover:border-retro-primary transition-all cursor-pointer">
            <item.icon size={24} className={`mx-auto mb-4 text-${item.color}`} />
            <p className="text-[10px] text-slate-400 font-pixel mb-2">{item.label}</p>
            <p className={`text-[20px] font-bold text-${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="pixel-card border-retro-primary bg-white border-slate-200">
          <h4 className="text-retro-primary text-[12px] font-pixel mb-8">我的发布 (项目生命周期)</h4>
          <div className="space-y-8">
            {myProjects.map((p, i) => (
              <div key={i} className="p-6 bg-slate-50 pixel-border-sm group hover:border-retro-primary transition-all border-slate-100 space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[15px] text-retro-primary font-bold group-hover:text-retro-secondary transition-colors">{p.title}</p>
                    <p className="text-[10px] text-slate-400 mt-1">创建日期: {p.time}</p>
                  </div>
                  <span className={`text-[10px] font-pixel px-3 py-1 border ${
                    p.status === '已发布' 
                      ? 'text-retro-success border-retro-success/30 bg-retro-success/5' 
                      : 'text-retro-accent border-retro-accent/30 bg-retro-accent/5'
                  }`}>
                    {p.status}
                  </span>
                </div>

                {/* 生命周期时间轴 */}
                <div className="relative px-2">
                  {/* 背景连线 */}
                  <div className="absolute top-[18px] left-8 right-8 h-[2px] bg-slate-200"></div>
                  
                  <div className="flex justify-between relative z-10">
                    {p.stages.map((stage, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-3 w-16">
                        <div className={`w-9 h-9 flex items-center justify-center pixel-border-sm transition-all ${
                          stage.status === 'completed' 
                            ? 'bg-retro-primary text-white border-retro-primary' 
                            : stage.status === 'current'
                            ? 'bg-white text-retro-primary border-retro-primary animate-pulse shadow-lg shadow-retro-primary/20'
                            : 'bg-white text-slate-300 border-slate-200'
                        }`}>
                          <stage.icon size={18} />
                        </div>
                        <div className="text-center">
                          <p className={`text-[10px] font-pixel whitespace-nowrap ${
                            stage.status === 'completed' || stage.status === 'current' ? 'text-retro-primary' : 'text-slate-400'
                          }`}>
                            {stage.name}
                          </p>
                          <p className="text-[8px] text-slate-400 font-mono mt-0.5">{stage.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button className="text-[10px] font-pixel text-retro-primary hover:underline flex items-center gap-2">
                    管理项目详情 <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
            <button className="w-full py-4 border-2 border-dashed border-slate-200 text-slate-400 text-[11px] font-pixel hover:border-retro-primary hover:text-retro-primary transition-all bg-slate-50/50">
              + 发布新项目 (开启新生命周期)
            </button>
          </div>
        </div>

        <div className="space-y-10">
          <div className="pixel-card border-retro-accent bg-white border-slate-200">
            <h4 className="text-retro-accent text-[12px] font-pixel mb-8">我的收藏 (FAVORITES)</h4>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {favoritedProjects.length > 0 ? (
                favoritedProjects.map((p, i) => (
                  <div key={i} className="p-6 bg-slate-50 pixel-border-sm flex justify-between items-center group hover:border-retro-accent transition-colors border-slate-100">
                    <div className="space-y-2">
                      <p className="text-[15px] text-retro-primary font-bold group-hover:text-retro-accent transition-colors">{p.title}</p>
                      <div className="flex gap-4 text-[10px] text-slate-400 font-pixel">
                        <span className="text-retro-accent">金额: {p.amount}</span>
                        <span className="text-retro-secondary">匹配度: {p.match}%</span>
                        <span>地区: {p.region}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleFavorite(p.id)}
                      className="text-retro-accent hover:scale-110 transition-transform"
                    >
                      <Heart size={20} fill="currentColor" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="py-20 text-center space-y-4">
                  <Heart size={48} className="mx-auto text-slate-200" />
                  <p className="text-[12px] text-slate-400 font-pixel">暂无收藏项目</p>
                  <button className="text-[10px] text-retro-primary font-pixel hover:underline">去项目大厅看看 {"\u003E\u003E\u003E"}</button>
                </div>
              )}
            </div>
          </div>

          <div className="pixel-card border-retro-secondary bg-white border-slate-200">
            <h4 className="text-retro-secondary text-[12px] font-pixel mb-8">撮合历史</h4>
            <div className="space-y-4">
              {[
                { title: '新能源产业链整合计划', score: '95%', time: '2小时前' },
                { title: '某科技公司B轮股权融资', score: '92%', time: '1天前' },
                { title: '地产重组专项资金', score: '88%', time: '3天前' },
              ].map((h, i) => (
                <div key={i} className="p-4 bg-slate-50 pixel-border-sm flex justify-between items-center group hover:border-retro-secondary transition-colors border-slate-100">
                  <div className="space-y-1">
                    <p className="text-[14px] text-retro-primary font-bold">{h.title}</p>
                    <div className="flex gap-3 text-[10px] text-slate-400">
                      <span className="text-retro-secondary font-pixel">匹配度: {h.score}</span>
                      <span>{h.time}</span>
                    </div>
                  </div>
                  <button className="pixel-button bg-retro-secondary text-white text-[9px] py-1.5 px-4 border-none">重新扫描</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResourcesView() {
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const categories = ['全部', '商业计划', '法律法务', '财务模型', '行业报告', '政策文件'];

  const resources = [
    { title: '商业计划书(BP)标准模板', type: 'PDF', size: '2.4MB', downloads: 1240, category: '商业计划' },
    { title: '投融资意向书(LOI)范本', type: 'DOCX', size: '1.1MB', downloads: 850, category: '法律法务' },
    { title: '企业估值计算模型(Excel)', type: 'XLSX', size: '4.5MB', downloads: 2100, category: '财务模型' },
    { title: '尽职调查(DD)清单', type: 'PDF', size: '1.8MB', downloads: 1560, category: '法律法务' },
    { title: '2024新能源产业深度研究报告', type: 'PDF', size: '8.2MB', downloads: 3200, category: '行业报告' },
    { title: '政府引导基金管理办法汇编', type: 'PDF', size: '3.5MB', downloads: 980, category: '政策文件' },
  ];

  const filteredResources = selectedCategory === '全部' 
    ? resources 
    : resources.filter(r => r.category === selectedCategory);

  return (
    <div className="max-w-[1600px] mx-auto space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-wrap gap-3">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-[10px] font-pixel px-4 py-2 transition-all ${
                selectedCategory === cat 
                  ? 'bg-retro-primary text-white' 
                  : 'bg-white text-slate-400 hover:text-retro-primary border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="搜索资源..." 
            className="pixel-input w-64 pl-10 bg-white border-slate-200"
          />
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredResources.map((res, i) => (
          <div key={i} className="pixel-card bg-white border-slate-200 hover:border-retro-primary transition-all group">
            <div className="flex gap-6 items-start">
              <div className="w-16 h-16 bg-slate-50 pixel-border-sm flex items-center justify-center shrink-0 group-hover:bg-retro-primary/10 transition-colors border-slate-100">
                <FileText size={32} className="text-retro-primary" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-start">
                  <h4 className="text-[14px] text-retro-primary font-bold group-hover:text-retro-primary transition-colors leading-tight">{res.title}</h4>
                </div>
                <span className="text-[8px] font-pixel text-retro-accent px-2 py-0.5 bg-retro-accent/5 border border-retro-accent/20 inline-block">
                  {res.category}
                </span>
                <div className="flex gap-4 text-[10px] text-slate-400 font-pixel">
                  <span>{res.type}</span>
                  <span>{res.size}</span>
                  <span>{res.downloads} 次下载</span>
                </div>
                <button className="pixel-button pixel-button-primary text-[10px] py-1.5 px-4 flex items-center gap-2 mt-2 w-full justify-center">
                  <Download size={14} /> 立即下载
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ForumView() {
  const [selectedThread, setSelectedThread] = useState<number | null>(null);

  const forumThreads = [
    { id: 1, title: '【经验分享】如何在一周内完成千万级融资撮合？', author: '撮合达人_99', replies: 45, views: 1200, category: '经验交流', time: '2小时前', content: '撮合的核心在于对双方底层需求的深度挖掘，而不仅仅是表面数据的匹配...' },
    { id: 2, title: '关于新能源赛道最新的政策解读，大家怎么看？', author: '绿能创投', replies: 89, views: 3400, category: '政策研讨', time: '5小时前', content: '最近发布的《关于进一步加强新能源产业发展的指导意见》中提到...' },
    { id: 3, title: '求助：政府平台类项目在尽调时需要注意哪些红线？', author: '风控专家_X', replies: 12, views: 560, category: '技术求助', time: '1天前', content: '在处理政府平台项目时，合规性是第一位的。我们需要重点关注...' },
    { id: 4, title: '投其所好 V4.0 版本新功能吐槽/建议收集贴', author: '管理员_先锋', replies: 156, views: 8900, category: '官方公告', time: '2天前', content: '欢迎各位先驱者对新版本提出宝贵意见，我们将认真对待每一条反馈...' },
  ];

  const threadReplies = [
    { author: '投资专业户', content: '非常赞同楼主的观点，尤其是关于非对称信息处理的那部分。', time: '1小时前' },
    { author: '市场观察员', content: '我们公司最近也在尝试这种模式，效率确实提升了不少。', time: '30分钟前' },
    { author: '撮合达人_99', content: '感谢支持！后续我会分享更多实战案例。', time: '10分钟前' },
  ];

  if (selectedThread !== null) {
    const thread = forumThreads.find(t => t.id === selectedThread);
    return (
      <div className="max-w-[1400px] mx-auto space-y-8">
        <button 
          onClick={() => setSelectedThread(null)}
          className="text-[10px] font-pixel text-retro-primary hover:underline flex items-center gap-2"
        >
          <ChevronRight size={16} className="rotate-180" /> 返回论坛
        </button>

        <div className="pixel-card border-retro-accent bg-white p-10 border-slate-200">
          <div className="flex justify-between items-start mb-8">
            <div className="space-y-3">
              <span className="text-[9px] font-pixel bg-retro-accent/5 text-retro-accent px-2 py-0.5 border border-retro-accent/20 uppercase">
                {thread?.category}
              </span>
              <h3 className="text-[20px] text-retro-primary font-bold leading-tight">{thread?.title}</h3>
              <div className="flex gap-6 text-[11px] text-slate-400">
                <span>发布者: <span className="text-retro-secondary">{thread?.author}</span></span>
                <span>{thread?.time}</span>
                <span>{thread?.views} 次浏览</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-slate-50 pixel-border-sm flex items-center justify-center border-slate-100">
              <User size={32} className="text-retro-accent" />
            </div>
          </div>
          <p className="text-[14px] text-slate-600 leading-relaxed border-t border-slate-100 pt-8">
            {thread?.content}
          </p>
        </div>

        <div className="space-y-6">
          <h4 className="text-[12px] font-pixel text-retro-primary uppercase">回复 ({thread?.replies})</h4>
          {threadReplies.map((reply, i) => (
            <div key={i} className="pixel-card bg-white border-slate-200 p-8 flex gap-6">
              <div className="w-12 h-12 bg-slate-50 pixel-border-sm flex items-center justify-center shrink-0 border-slate-100">
                <User size={24} className="text-slate-400" />
              </div>
              <div className="space-y-3 flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-[12px] text-retro-secondary font-bold">{reply.author}</span>
                  <span className="text-[10px] text-slate-400 font-pixel">{reply.time}</span>
                </div>
                <p className="text-[13px] text-slate-600">{reply.content}</p>
                <div className="flex gap-4 pt-2">
                  <button className="text-[10px] text-retro-primary hover:underline font-pixel">点赞</button>
                  <button className="text-[10px] text-slate-400 hover:underline font-pixel">回复</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pixel-card border-retro-primary bg-white p-8 border-slate-200">
          <textarea 
            rows={4} 
            className="pixel-input w-full bg-slate-50 border-slate-200 resize-none mb-6" 
            placeholder="写下你的回复..."
          ></textarea>
          <div className="flex justify-end">
            <button className="pixel-button pixel-button-primary font-bold px-10 py-3">发表回复</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto space-y-10">
      <div className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-4">
            {['全部', '经验交流', '政策研讨', '技术求助', '官方公告'].map(cat => (
              <button key={cat} className="text-[10px] font-pixel px-3 py-1 bg-white text-slate-400 hover:text-retro-accent border border-slate-200">
                {cat}
              </button>
            ))}
          </div>
          <button className="pixel-button pixel-button-accent text-[10px] py-2 px-6 flex items-center gap-2">
            <Plus size={16} /> 发表主题
          </button>
        </div>

        <div className="pixel-card border-slate-200 bg-white overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-100 bg-slate-50">
                <th className="p-6 text-[10px] text-retro-secondary font-pixel">主题标题</th>
                <th className="p-6 text-[10px] text-retro-secondary font-pixel text-center">回复</th>
                <th className="p-6 text-[10px] text-retro-secondary font-pixel text-center">浏览</th>
                <th className="p-6 text-[10px] text-retro-secondary font-pixel text-right">最后活动</th>
              </tr>
            </thead>
            <tbody>
              {forumThreads.map((thread) => (
                <tr 
                  key={thread.id} 
                  onClick={() => setSelectedThread(thread.id)}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors group cursor-pointer"
                >
                  <td className="p-6">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[9px] font-pixel text-retro-accent px-2 py-0.5 bg-retro-accent/5 border border-retro-accent/20">
                        {thread.category}
                      </span>
                      <p className="text-[14px] text-retro-primary font-bold group-hover:text-retro-accent transition-colors">
                        {thread.title}
                      </p>
                    </div>
                    <p className="text-[10px] text-slate-400">发布者: <span className="text-retro-secondary">{thread.author}</span></p>
                  </td>
                  <td className="p-6 text-center text-[12px] text-retro-primary font-bold">{thread.replies}</td>
                  <td className="p-6 text-center text-[12px] text-slate-400">{thread.views}</td>
                  <td className="p-6 text-right">
                    <p className="text-[11px] text-retro-primary font-pixel">{thread.time}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center gap-4 pt-6">
          <button className="pixel-button bg-white text-slate-400 px-4 py-2 text-[10px] border-slate-200">上一页</button>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(p => (
              <button key={p} className={`w-8 h-8 flex items-center justify-center text-[10px] font-pixel border ${p === 1 ? 'bg-retro-accent text-white border-retro-accent' : 'bg-white text-slate-400 border-slate-200'}`}>
                {p}
              </button>
            ))}
          </div>
          <button className="pixel-button bg-white text-slate-400 px-4 py-2 text-[10px] border-slate-200">下一页</button>
        </div>
      </div>
    </div>
  );
}
