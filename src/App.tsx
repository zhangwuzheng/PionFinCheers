import React, { useState } from 'react';
import { 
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
  MessageCircle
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
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 border-[16px] border-black/20">
        <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-retro-primary"></div>
        <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-retro-primary"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-retro-primary"></div>
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-retro-primary"></div>
      </div>

      {/* 主内容区 */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* 顶部指挥舱 (导航) */}
        <header className="h-24 border-b-4 border-black bg-[#0d0f1a] flex items-center justify-between px-12 z-20 relative shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="w-14 h-14 bg-retro-primary pixel-border-sm flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] group-hover:scale-105 transition-transform">
                <TrendingUp className="text-black" size={28} />
              </div>
              <div className="flex flex-col">
                <h1 className="text-[14px] text-retro-primary font-pixel uppercase tracking-wider">先投为敬</h1>
                <span className="text-[9px] text-[#565f89] font-pixel">PION_CAPITAL V4.0</span>
              </div>
            </div>

            <nav className="flex items-center gap-1 bg-black/60 p-1 pixel-border-sm">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id as View)}
                  className={`flex items-center gap-3 px-6 py-4 transition-all group relative ${
                    currentView === item.id 
                      ? 'bg-retro-primary text-black' 
                      : 'text-[#565f89] hover:text-white hover:bg-[#1e2235]'
                  } active:scale-95`}
                >
                  <item.icon size={20} className={currentView === item.id ? 'text-black' : 'group-hover:text-retro-primary'} />
                  <span className="text-[12px] font-pixel whitespace-nowrap">{item.label}</span>
                  {currentView === item.id && (
                    <div className="absolute -bottom-1 left-0 w-full h-1.5 bg-retro-accent"></div>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-10">
            <div className="hidden xl:flex flex-col gap-1 text-right border-r-2 border-black/50 pr-8">
              <div className="flex items-center justify-end gap-2 text-[10px] font-pixel text-retro-success">
                <div className="w-2.5 h-2.5 bg-retro-success rounded-full animate-pulse"></div>
                市场活跃
              </div>
              <p className="text-[11px] text-[#565f89] font-mono uppercase">
                节点: 1,024 // 延迟: 8ms
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2 text-retro-primary mb-1">
                  <Coins size={16} />
                  <span className="text-[16px] font-bold">{pionCoins}</span>
                </div>
                <p className="text-[13px] text-white font-bold uppercase tracking-widest">张武</p>
              </div>
              <div className="w-16 h-16 bg-retro-primary pixel-border-sm shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <User size={24} className="text-white" />
                </div>
                <div className="w-full h-full bg-retro-primary flex items-center justify-center">
                  <User size={32} className="text-black" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto px-8 md:px-16 py-12 custom-scrollbar bg-[#080911] relative">
          {/* 背景网格 */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#f0b429 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
          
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
                <div className="h-[3px] flex-1 bg-gradient-to-r from-transparent via-retro-primary/40 to-transparent"></div>
                <div className="flex flex-col items-center">
                  <h2 className="text-[32px] font-pixel text-white uppercase tracking-[0.3em] drop-shadow-[0_0_15px_rgba(240,180,41,0.6)]">
                    {navItems.find(n => n.id === currentView)?.label}
                  </h2>
                  <div className="text-[11px] text-retro-primary font-pixel mt-3 opacity-80 flex items-center gap-3">
                    <span className="animate-pulse">●</span>
                    模块在线 V4.0 // {currentView.toUpperCase()}
                  </div>
                </div>
                <div className="h-[3px] flex-1 bg-gradient-to-r from-transparent via-retro-primary/40 to-transparent"></div>
              </div>

              {currentView === 'home' && <HomeView onMatchClick={() => setCurrentView('matchmaking')} />}
              {currentView === 'projectHall' && <ProjectHallView userRole={userRole} onMatchClick={() => setCurrentView('matchmaking')} />}
              {currentView === 'matchmaking' && <MatchmakingView />}
              {currentView === 'publish' && <PublishView userRole={userRole} />}
              {currentView === 'membership' && <MembershipView />}
              {currentView === 'personal' && <PersonalCenterView />}
              {currentView === 'resources' && <ResourcesView />}
              {currentView === 'forum' && <ForumView />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 全局终端页脚 */}
        <footer className="h-12 border-t-2 border-black bg-[#1a1b26] flex items-center justify-between px-12 z-20 relative overflow-hidden">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-pixel text-retro-primary animate-pulse">●</span>
              <span className="text-[10px] font-pixel text-white/60 uppercase">终端已激活</span>
            </div>
            <div className="h-4 w-[1px] bg-black/50"></div>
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
            <div className="text-[9px] font-pixel text-[#565f89]">
              北京时间: {new Date().toLocaleTimeString('zh-CN', { hour12: false })}
            </div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`w-1 h-3 ${i < 3 ? 'bg-retro-primary' : 'bg-black/40'}`}></div>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function HomeView({ onMatchClick }: { onMatchClick: () => void }) {
  return (
    <div className="space-y-12">
      {/* 市场核心 Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 pixel-card border-retro-primary bg-gradient-to-br from-retro-primary/10 to-transparent p-12 flex flex-col justify-between min-h-[450px]">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-[12px] font-pixel bg-retro-primary text-black px-4 py-1.5">市场情报 // MARKET_INTEL</span>
              <span className="text-[12px] font-pixel text-retro-success animate-pulse">LIVE_FEED</span>
            </div>
            <h2 className="text-[42px] text-white font-bold leading-tight">
              发现下一个<br/>
              <span className="text-retro-primary">独角兽撮合机会</span>
            </h2>
            <p className="text-[16px] text-[#a9b1d6] max-w-xl leading-relaxed">
              先投为敬 AI 撮合引擎已扫描全球 1,240+ 活跃项目，实时匹配最优投资路径。
              当前市场热度：<span className="text-retro-success font-bold">高涨 (88%)</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-6 mt-10">
            <button 
              onClick={onMatchClick}
              className="pixel-button pixel-button-primary flex items-center gap-3 text-[14px] px-10 py-5"
            >
              <Brain size={24} /> 立即启动 AI 撮合
            </button>
            <button className="pixel-button bg-transparent border-retro-primary text-retro-primary hover:bg-retro-primary/10 text-[14px] px-10 py-5">
              浏览交易市场
            </button>
          </div>
        </div>

        <div className="pixel-card border-retro-accent p-10 flex flex-col justify-between">
          <div className="space-y-8">
            <h3 className="text-retro-accent text-[14px] font-pixel">实时交易动态</h3>
            <div className="space-y-6">
              {[
                { type: 'SUCCESS', msg: '智慧城市-001 撮合成功', val: '¥52亿', time: '2分钟前' },
                { type: 'NEW', msg: '新能源产业链项目上架', val: '¥35亿', time: '15分钟前' },
                { type: 'MATCH', msg: '先锋创投 匹配 科技-B轮', val: '98%', time: '28分钟前' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center border-b border-black/30 pb-4 last:border-0">
                  <div className="space-y-1">
                    <p className="text-[14px] text-white font-bold">{item.msg}</p>
                    <p className="text-[11px] text-[#565f89] font-pixel uppercase">{item.type} // {item.time}</p>
                  </div>
                  <span className={`text-[14px] font-bold ${item.type === 'MATCH' ? 'text-retro-primary' : 'text-retro-accent'}`}>
                    {item.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full text-center text-[11px] font-pixel text-[#565f89] hover:text-retro-accent transition-colors mt-6">
            查看所有历史记录 {"\u003E\u003E\u003E"}
          </button>
        </div>
      </div>

      {/* 市场脉动滚动条 */}
      <div className="bg-[#111420] border-y-4 border-black py-4 overflow-hidden whitespace-nowrap shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
        <div className="inline-block animate-marquee font-pixel text-[12px] text-retro-primary">
          [市场脉动] 智慧城市项目-001 与 甲级企业 成功撮合 (98%) /// 新能源板块上涨 12.5% /// 先锋创投发布了新的科技B轮项目 /// 医疗健康赛道热度上升 8% /// 累计成交额突破 ¥1,200亿 /// 系统状态: 最佳 /// 
        </div>
      </div>

      {/* 核心指标与热门项目 Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-3 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: '活跃项目', value: '128', color: 'retro-primary', trend: '+12%', icon: Briefcase },
              { label: '累计撮合', value: '1,240', color: 'retro-secondary', trend: '+5.4%', icon: Handshake },
              { label: '市场估值', value: '¥842万', color: 'retro-accent', trend: '+2.1%', icon: TrendingUp },
            ].map((stat, i) => (
              <div key={i} className="pixel-card bg-[#111420] border-black p-10 group hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 bg-${stat.color}/10 pixel-border-sm`}>
                    <stat.icon size={24} className={`text-${stat.color}`} />
                  </div>
                  <span className="text-[12px] text-retro-success font-bold font-pixel">{stat.trend}</span>
                </div>
                <p className="text-[11px] font-pixel text-[#565f89] mb-2 uppercase tracking-widest">{stat.label}</p>
                <p className={`text-[36px] font-bold text-${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="pixel-card border-retro-secondary p-10">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-retro-secondary text-[14px] font-pixel">行业热度分析</h3>
                <div className="flex gap-6 text-[11px] text-[#565f89] font-pixel">
                  <span className="flex items-center gap-2"><div className="w-3 h-3 bg-retro-primary"></div> 高</span>
                  <span className="flex items-center gap-2"><div className="w-3 h-3 bg-retro-accent"></div> 中</span>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: '政府平台', heat: 95 },
                    { name: '新能源', heat: 88 },
                    { name: '硬科技', heat: 75 },
                    { name: '医疗健康', heat: 62 },
                    { name: '消费升级', heat: 45 },
                  ]}>
                    <XAxis dataKey="name" tick={{ fill: '#565f89', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111420', border: '2px solid #f0b429', borderRadius: '0' }}
                      itemStyle={{ color: '#f0b429' }}
                    />
                    <Bar dataKey="heat" radius={[4, 4, 0, 0]}>
                      {[0, 1, 2, 3, 4].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index < 2 ? '#f0b429' : index < 4 ? '#2680eb' : '#ff4d4d'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="pixel-card border-retro-primary p-10">
              <h3 className="text-retro-primary text-[14px] font-pixel mb-10">热门项目推荐</h3>
              <div className="space-y-6">
                {[
                  { title: '智慧城市建设融资项目', type: '政府平台', region: '上海', amount: '¥52亿', heat: 'HOT' },
                  { title: '新能源产业链整合计划', type: '上市公司', region: '北京', amount: '¥35亿', heat: 'TREND' },
                  { title: '某科技公司B轮股权融资', type: '硬科技', region: '深圳', amount: '¥2.4亿', heat: 'NEW' },
                ].map((p, i) => (
                  <div key={i} className="p-5 bg-black/30 pixel-border-sm hover:border-retro-primary transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`text-[9px] font-pixel px-2 py-1 ${p.heat === 'HOT' ? 'bg-retro-accent text-black' : 'bg-retro-primary text-black'}`}>
                        {p.heat}
                      </span>
                      <span className="text-retro-accent font-bold text-[16px]">{p.amount}</span>
                    </div>
                    <h4 className="text-[15px] text-white font-bold group-hover:text-retro-primary transition-colors mb-2">{p.title}</h4>
                    <div className="flex justify-between items-center text-[11px] text-[#565f89]">
                      <span>{p.region} // {p.type}</span>
                      <ChevronRight size={18} className="text-retro-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="pixel-card border-retro-accent p-8">
            <h3 className="text-retro-accent text-[12px] font-pixel mb-8">最新市场资讯</h3>
            <div className="space-y-8">
              {[
                { title: '某省政府平台完成30亿融资', time: '10:45', tag: '融资' },
                { title: '新能源赛道Q1投资额增长45%', time: '09:30', tag: '报告' },
                { title: '先驱投行发布年度撮合白皮书', time: '昨天', tag: '官方' },
                { title: '硬科技领域估值逻辑发生变化', time: '昨天', tag: '深度' },
              ].map((news, i) => (
                <div key={i} className="space-y-2 group cursor-pointer">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-pixel text-retro-accent/60">{news.tag}</span>
                    <span className="text-[9px] text-[#565f89] font-pixel">{news.time}</span>
                  </div>
                  <p className="text-[14px] text-white leading-relaxed group-hover:text-retro-accent transition-colors">{news.title}</p>
                </div>
              ))}
            </div>
            <button className="w-full pixel-button bg-transparent border-retro-accent text-retro-accent text-[10px] mt-8">
              进入资讯中心
            </button>
          </div>

          <div className="pixel-card bg-retro-primary/5 border-retro-primary p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-3 h-3 bg-retro-success rounded-full animate-pulse"></div>
              <span className="text-[12px] font-pixel text-retro-success uppercase tracking-widest">系统状态</span>
            </div>
            <div className="space-y-4 text-[12px] font-mono">
              <div className="flex justify-between">
                <span className="text-[#565f89]">节点状态:</span>
                <span className="text-white">已连接 (1,024)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#565f89]">撮合引擎:</span>
                <span className="text-retro-primary">运行中 V4.2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#565f89]">数据加密:</span>
                <span className="text-retro-success">AES-256</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectHallView({ userRole, onMatchClick }: { userRole: string, onMatchClick?: () => void }) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="space-y-12">
      {/* 市场滚动条 */}
      <div className="flex items-center gap-8 bg-[#111420] p-6 pixel-border-sm overflow-hidden shadow-[inset_0_0_15px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-3 h-3 bg-retro-primary rounded-full animate-pulse"></div>
          <span className="text-[12px] font-pixel text-retro-primary uppercase tracking-widest">市场直播</span>
        </div>
        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <div className="inline-block animate-marquee text-[13px] text-white/90 font-medium">
            [新项目上架] 智慧城市建设融资项目 - 007 (¥12亿) /// [价格更新] 先锋币/USDT: 1.25 (+2.4%) /// [撮合预警] 先锋创投与科技公司B成功匹配 /// [新资讯] 新能源赛道热度持续上升 /// 
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex flex-wrap gap-6">
          <div className="relative">
            <input 
              type="text" 
              placeholder="搜索市场项目..." 
              className="pixel-input w-80 pl-12 py-3 text-[14px]"
            />
            <Search className="absolute left-4 top-4 text-[#565f89]" size={20} />
          </div>
          <button className="pixel-button bg-[#1e2235] text-retro-primary flex items-center gap-3 px-6 py-3 text-[13px]">
            <Filter size={20} /> 筛选条件
          </button>
        </div>
        <div className="flex gap-6 items-center">
          <button 
            onClick={onMatchClick}
            className="pixel-button pixel-button-primary font-bold flex items-center gap-3 hover:scale-105 transition-transform px-8 py-3 text-[14px]"
          >
            <Brain size={22} /> AI 智能撮合
          </button>
          <div className="flex gap-2 bg-[#111420] p-1.5 pixel-border-sm">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-retro-primary text-black' : 'text-[#565f89] hover:text-white'}`}
            >
              <LayoutDashboard size={22} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-retro-primary text-black' : 'text-[#565f89] hover:text-white'}`}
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
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="pixel-card bg-[#111420] border-black hover:border-retro-primary transition-all group relative overflow-hidden p-8">
                  <div className="absolute top-0 right-0 p-3">
                    <span className="text-[10px] font-pixel bg-retro-primary/10 text-retro-primary px-3 py-1 border border-retro-primary/30">
                      ID: {1000 + i}
                    </span>
                  </div>
                  
                  <div className="mb-8">
                    <h4 className="text-[16px] text-white font-bold truncate pr-16 leading-tight">
                      {userRole === 'visitor' ? '某融资项目 (脱敏)' : `智慧城市建设融资 - 00${i}`}
                    </h4>
                    <p className="text-[12px] text-[#565f89] mt-2 font-pixel uppercase tracking-wider">领域: 政府平台</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-10">
                    <div className="p-4 bg-black/40 pixel-border-sm">
                      <p className="text-[10px] text-[#565f89] font-pixel mb-2 uppercase">目标金额</p>
                      <p className="text-[18px] text-retro-accent font-bold">¥{i % 2 === 0 ? '52亿' : '8亿'}</p>
                    </div>
                    <div className="p-4 bg-black/40 pixel-border-sm">
                      <p className="text-[10px] text-[#565f89] font-pixel mb-2 uppercase">匹配得分</p>
                      <p className="text-[18px] text-retro-primary font-bold">9{i}%</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-8 border-t border-black/30">
                    <div className="flex gap-6 text-[12px] text-[#565f89]">
                      <span className="flex items-center gap-2"><MapPin size={14} /> {i % 2 === 0 ? '上海' : '北京'}</span>
                      <span className="flex items-center gap-2"><Clock size={14} /> {i}小时前</span>
                    </div>
                    <button className="pixel-button pixel-button-primary text-[11px] py-2 px-6">立即投标</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="pixel-card overflow-hidden border-black">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-4 border-black bg-[#111420]">
                    <th className="p-8 text-[12px] text-retro-primary font-pixel uppercase tracking-widest">资产名称</th>
                    <th className="p-8 text-[12px] text-retro-primary font-pixel uppercase tracking-widest">地区</th>
                    <th className="p-8 text-[12px] text-retro-primary font-pixel uppercase tracking-widest">估值</th>
                    <th className="p-8 text-[12px] text-retro-primary font-pixel uppercase tracking-widest">状态</th>
                    <th className="p-8 text-[12px] text-retro-primary font-pixel uppercase tracking-widest">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map(i => (
                    <tr key={i} className="border-b border-black/50 hover:bg-[#111420] transition-colors group">
                      <td className="p-8">
                        <p className="text-[15px] text-white font-bold mb-1">项目_阿尔法_{i}</p>
                        <p className="text-[11px] text-[#565f89] font-pixel uppercase">领域: 科技</p>
                      </td>
                      <td className="p-8 text-[14px] text-gray-400">上海</td>
                      <td className="p-8 text-[16px] text-retro-accent font-bold">¥52亿</td>
                      <td className="p-8">
                        <span className="text-[11px] font-pixel text-retro-success bg-retro-success/10 px-3 py-1 border border-retro-success/30">开放中</span>
                      </td>
                      <td className="p-8">
                        <button className="pixel-button pixel-button-primary text-[11px] py-2 px-6">详情</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 市场侧边栏 */}
        <div className="space-y-10">
          <div className="pixel-card border-retro-secondary p-8">
            <h3 className="text-retro-secondary text-[12px] font-pixel mb-8 uppercase tracking-widest">市场深度</h3>
            <div className="space-y-6">
              {[
                { label: '政府平台', val: 85, color: '#f0b429' },
                { label: '新能源', val: 65, color: '#2680eb' },
                { label: '房地产', val: 30, color: '#ff4d4d' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[11px] font-pixel text-[#565f89]">
                    <span>{item.label}</span>
                    <span>{item.val}%</span>
                  </div>
                  <div className="h-2 bg-black/40 pixel-border-sm overflow-hidden">
                    <div className="h-full" style={{ width: `${item.val}%`, backgroundColor: item.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pixel-card border-retro-accent p-8">
            <h3 className="text-retro-accent text-[12px] font-pixel mb-8 uppercase tracking-widest">最近成交</h3>
            <div className="space-y-6">
              {[
                { p: '科技B轮', a: '¥2.4亿', t: '2分钟前' },
                { p: '智慧城市A', a: '¥12亿', t: '15分钟前' },
              ].map((deal, i) => (
                <div key={i} className="text-[12px] border-l-4 border-retro-accent pl-4 py-1">
                  <p className="text-white font-bold text-[14px]">{deal.p}</p>
                  <div className="flex justify-between text-[#565f89] mt-2">
                    <span>{deal.a}</span>
                    <span className="text-[10px] font-pixel uppercase">{deal.t}</span>
                  </div>
                </div>
              ))}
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
        <div className="bg-[#111420] p-1.5 pixel-border-sm flex gap-3 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <button 
            onClick={() => setMatchMode('ai')}
            className={`px-12 py-4 text-[14px] font-pixel transition-all ${matchMode === 'ai' ? 'bg-retro-primary text-black' : 'text-[#565f89] hover:text-white'}`}
          >
            AI 智能撮合
          </button>
          <button 
            onClick={() => setMatchMode('direct')}
            className={`px-12 py-4 text-[14px] font-pixel transition-all ${matchMode === 'direct' ? 'bg-retro-accent text-black' : 'text-[#565f89] hover:text-white'}`}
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
                  className="h-full bg-retro-primary shadow-[0_0_15px_#f0b429]"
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
                  <h3 className="text-[32px] font-pixel text-white uppercase tracking-widest drop-shadow-[0_0_10px_rgba(240,180,41,0.4)]">撮合引擎 V4.2</h3>
                  <p className="text-[#a9b1d6] max-w-lg mx-auto text-[14px] leading-relaxed">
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
                    <div className="h-2 bg-[#1a1b26] pixel-border-sm overflow-hidden">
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

            <div className="lg:col-span-1 pixel-card border-retro-secondary bg-[#1a1b26]/50">
              <h4 className="text-retro-secondary text-[12px] font-pixel mb-6">引擎日志</h4>
              <div className="space-y-3 font-mono text-[11px] h-[300px] overflow-y-auto custom-scrollbar pr-2">
                {scanLogs.length === 0 && <p className="text-[#565f89] italic">等待初始化...</p>}
                {scanLogs.map((log, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-3"
                  >
                    <span className="text-retro-secondary">[{new Date().toLocaleTimeString()}]</span>
                    <span className="text-white/80">{log}</span>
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
                <div className="lg:col-span-1 pixel-card border-retro-accent flex flex-col items-center justify-center p-10 space-y-8 min-h-[400px]">
                  <p className="text-[12px] font-pixel text-retro-accent uppercase">协同雷达图</p>
                  <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={matchResult.synergy}>
                        <PolarGrid stroke="#414868" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#565f89', fontSize: 10 }} />
                        <Radar
                          name="匹配度"
                          dataKey="A"
                          stroke="#bb9af7"
                          fill="#bb9af7"
                          fillOpacity={0.6}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-center">
                    <p className="text-[32px] font-bold text-white">{matchResult.score}%</p>
                    <p className="text-[10px] text-retro-accent font-pixel">综合契合度</p>
                  </div>
                </div>

                <div className="lg:col-span-2 pixel-card border-retro-primary p-10">
                  <h4 className="text-retro-primary text-[12px] font-pixel mb-8 uppercase">撮合报告</h4>
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {matchResult.synergy.map((s: any) => (
                        <div key={s.subject} className="space-y-2">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-white">{s.subject}</span>
                            <span className="text-retro-primary">{s.A}%</span>
                          </div>
                          <div className="h-1.5 bg-[#1a1b26] pixel-border-sm">
                            <motion.div 
                              className="h-full bg-retro-primary"
                              initial={{ width: 0 }}
                              animate={{ width: `${s.A}%` }}
                              transition={{ duration: 1, delay: 0.5 }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="pt-10 border-t border-black/30 space-y-6">
                      <div className="flex justify-between items-center">
                        <h4 className="text-retro-accent text-[12px] font-pixel uppercase">核心推荐</h4>
                        <button 
                          onClick={consultAI}
                          disabled={isConsulting}
                          className="pixel-button bg-retro-secondary text-black text-[10px] py-1 px-4 flex items-center gap-2"
                        >
                          {isConsulting ? <div className="w-3 h-3 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : <Brain size={14} />}
                          咨询 AI 顾问
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {matchResult.recommendations.map((r: any, i: number) => (
                          <div key={i} className="flex flex-col justify-between p-6 bg-[#1a1b26] pixel-border-sm border-l-4 border-retro-accent group hover:border-retro-primary transition-colors">
                            <div className="space-y-3">
                              <div className="flex justify-between items-start">
                                <p className="text-[14px] text-white font-bold leading-tight group-hover:text-retro-primary transition-colors">{r.title}</p>
                                <span className="text-retro-accent font-bold text-[12px]">{r.score}</span>
                              </div>
                              <p className="text-[11px] text-[#565f89] leading-relaxed">{r.reason}</p>
                            </div>
                            <button className="pixel-button bg-retro-accent text-black text-[10px] py-2 px-4 mt-6 w-full group-hover:bg-retro-primary transition-colors">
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
                  className="pixel-card border-retro-secondary bg-[#1a1b26] p-8 relative"
                >
                  <div className="absolute -top-4 left-8 bg-retro-secondary text-black px-4 py-1 text-[10px] font-pixel">
                    AI 战略顾问
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-retro-secondary/20 pixel-border-sm flex items-center justify-center shrink-0">
                      <Brain size={24} className="text-retro-secondary" />
                    </div>
                    <div className="space-y-4">
                      <p className="text-white text-[14px] leading-relaxed font-mono">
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
            <div className="pixel-card border-retro-accent bg-[#1a1b26] p-6">
              <h4 className="text-retro-accent text-[12px] font-pixel mb-6">在线对接人</h4>
              <div className="space-y-4">
                {[
                  { name: '李经理', role: '政府平台负责人', status: 'online' },
                  { name: '王总', role: '资深投资人', status: 'online' },
                  { name: '陈顾问', role: '法务专家', status: 'busy' },
                  { name: '赵女士', role: '项目审核员', status: 'offline' },
                ].map((person, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-black/20 pixel-border-sm hover:border-retro-accent cursor-pointer transition-colors">
                    <div className="relative">
                      <div className="w-10 h-10 bg-retro-accent/20 flex items-center justify-center">
                        <User size={20} className="text-retro-accent" />
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-black ${
                        person.status === 'online' ? 'bg-retro-success' : 
                        person.status === 'busy' ? 'bg-retro-accent' : 'bg-gray-600'
                      }`}></div>
                    </div>
                    <div>
                      <p className="text-[12px] text-white font-bold">{person.name}</p>
                      <p className="text-[9px] text-[#565f89]">{person.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pixel-card border-retro-primary bg-[#1a1b26] p-6">
              <h4 className="text-retro-primary text-[12px] font-pixel mb-4">对接说明</h4>
              <p className="text-[11px] text-[#565f89] leading-relaxed">
                临时对接模式允许您直接与项目负责人或投资顾问进行即时沟通。请注意保护个人隐私及商业机密。
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 pixel-card border-retro-primary flex flex-col h-[600px]">
            <div className="p-6 border-b border-black/30 flex justify-between items-center bg-[#1a1b26]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-retro-primary/20 flex items-center justify-center">
                  <User size={20} className="text-retro-primary" />
                </div>
                <div>
                  <p className="text-[14px] text-white font-bold">李经理</p>
                  <p className="text-[10px] text-retro-success font-pixel">正在输入...</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="text-[#565f89] hover:text-white"><Settings size={18} /></button>
                <button className="text-[#565f89] hover:text-white"><LogOut size={18} /></button>
              </div>
            </div>
            
            <div className="flex-1 p-8 overflow-y-auto custom-scrollbar space-y-6 bg-black/20">
              <div className="flex justify-center">
                <span className="text-[9px] font-pixel text-[#565f89] bg-black/40 px-3 py-1">2026-04-06 18:30</span>
              </div>
              
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-retro-primary/20 flex items-center justify-center shrink-0">
                  <User size={16} className="text-retro-primary" />
                </div>
                <div className="bg-[#1a1b26] p-4 pixel-border-sm max-w-[70%]">
                  <p className="text-[13px] text-white">您好，我是李经理。看到您对智慧城市项目感兴趣，有什么可以帮您的吗？</p>
                </div>
              </div>

              <div className="flex gap-4 flex-row-reverse">
                <div className="w-8 h-8 bg-retro-accent/20 flex items-center justify-center shrink-0">
                  <User size={16} className="text-retro-accent" />
                </div>
                <div className="bg-retro-accent/10 p-4 pixel-border-sm max-w-[70%] border-r-4 border-retro-accent">
                  <p className="text-[13px] text-white">您好，我想了解一下该项目的具体融资期限和还款来源。</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-retro-primary/20 flex items-center justify-center shrink-0">
                  <User size={16} className="text-retro-primary" />
                </div>
                <div className="bg-[#1a1b26] p-4 pixel-border-sm max-w-[70%]">
                  <p className="text-[13px] text-white">该项目期限为24个月，还款来源主要为政府购买服务资金及项目运营收益。稍后我可以把详细的尽调报告发给您。</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#1a1b26] border-t border-black/30">
              <div className="flex gap-4">
                <input 
                  type="text" 
                  placeholder="输入消息..." 
                  className="pixel-input flex-1 bg-black/40"
                />
                <button className="pixel-button bg-retro-primary text-black font-bold px-8">发送</button>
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
      <div className="pixel-card border-retro-accent p-20 text-center space-y-8">
        <AlertCircle size={64} className="mx-auto text-retro-accent animate-bounce" />
        <h2 className="text-[20px] font-pixel text-white">访问被拒绝 // 权限不足</h2>
        <p className="text-gray-400 max-w-md mx-auto">
          仅完成企业实名认证的用户可提交项目。请先前往个人中心完成认证。
        </p>
        <button className="pixel-button pixel-button-primary">前往实名认证</button>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto space-y-10">
      <div className="pixel-card border-retro-accent">
        <h3 className="text-retro-accent text-[16px] font-pixel mb-10">发布新项目</h3>
        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[12px] text-retro-secondary font-pixel">项目类型 *</label>
              <select className="pixel-input w-full bg-[#1a1b26]">
                <option>政府平台</option>
                <option>上市公司</option>
                <option>房地产</option>
                <option>股权投资</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[12px] text-retro-secondary font-pixel">地区 *</label>
              <input type="text" placeholder="例如：上海市" className="pixel-input w-full bg-[#1a1b26]" />
            </div>
            <div className="space-y-3">
              <label className="text-[12px] text-retro-secondary font-pixel">融资范围 (万元) *</label>
              <div className="flex items-center gap-4">
                <input type="number" placeholder="最小" className="pixel-input w-full bg-[#1a1b26]" />
                <span className="text-white">-</span>
                <input type="number" placeholder="最大" className="pixel-input w-full bg-[#1a1b26]" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[12px] text-retro-secondary font-pixel">融资期限 *</label>
              <select className="pixel-input w-full bg-[#1a1b26]">
                <option>12个月</option>
                <option>24个月</option>
                <option>36个月</option>
                <option>其他</option>
              </select>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[12px] text-retro-secondary font-pixel">资金用途 *</label>
            <textarea rows={4} className="pixel-input w-full bg-[#1a1b26] resize-none" placeholder="请简述资金用途..."></textarea>
          </div>
          <div className="space-y-3">
            <label className="text-[12px] text-retro-secondary font-pixel">商业计划书 (BP) *</label>
            <div className="pixel-border-sm border-dashed border-2 border-[#414868] p-10 text-center hover:border-retro-accent transition-colors cursor-pointer">
              <FileText size={32} className="mx-auto text-[#565f89] mb-4" />
              <p className="text-[12px] text-gray-400">点击或拖拽上传 PDF 文件 (最大 20MB)</p>
            </div>
          </div>
          <div className="flex gap-6 pt-6">
            <button type="button" className="pixel-button bg-[#414868] flex-1">保存草稿</button>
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
      <div className="pixel-card border-retro-success bg-retro-success/5 flex flex-col md:flex-row justify-between items-center p-10 gap-8">
        <div className="space-y-3 text-center md:text-left">
          <h3 className="text-[20px] text-white font-bold">当前状态</h3>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <span className="text-[14px] font-pixel text-retro-success">黄金会员</span>
            <span className="text-[12px] text-[#565f89]">到期时间: 2027.04.06</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10">
          <div className="text-center">
            <p className="text-[10px] text-[#565f89] font-pixel mb-2">剩余查看次数</p>
            <p className="text-[24px] text-white font-bold">45 / 100</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-[#565f89] font-pixel mb-2">先锋币余额</p>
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
          <div key={tier.name} className={`pixel-card border-${tier.color} flex flex-col h-full hover:-translate-y-2 transition-transform`}>
            <div className="text-center mb-8">
              <h4 className={`text-[18px] font-pixel text-${tier.color} mb-4`}>{tier.name}</h4>
              <p className="text-[28px] text-white font-bold">{tier.price}</p>
            </div>
            <ul className="space-y-4 flex-1 mb-10">
              {tier.features.map(f => (
                <li key={f} className="flex items-center gap-3 text-[13px] text-gray-300">
                  <CheckCircle2 size={16} className={`text-${tier.color}`} /> {f}
                </li>
              ))}
            </ul>
            <button className={`w-full pixel-button bg-${tier.color} text-black font-bold py-4`}>立即升级</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PersonalCenterView() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-12">
      <div className="pixel-card bg-[#1a1b26] flex flex-col md:flex-row gap-12 items-center p-12">
        <div className="relative group">
          <div className="w-48 h-48 bg-retro-accent pixel-border-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"></div>
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
            <span className="text-[10px] font-pixel text-white">更换头像</span>
          </div>
        </div>
        <div className="flex-1 text-center md:text-left space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <h3 className="text-[28px] text-white font-bold">用户_张武</h3>
            <div className="flex gap-3">
              <span className="text-[10px] font-pixel bg-retro-primary text-black px-4 py-1.5 flex items-center gap-2">
                <ShieldCheck size={14} /> 已实名企业
              </span>
              <span className="text-[10px] font-pixel bg-retro-success text-black px-4 py-1.5">黄金会员</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 text-[13px]">
            <p className="text-[#565f89]">UID: <span className="text-white font-mono">8888-6666-2026</span></p>
            <p className="text-[#565f89]">手机号: <span className="text-white">138****8888</span></p>
            <p className="text-[#565f89]">所属机构: <span className="text-white">先驱投资银行 (HK)</span></p>
            <p className="text-[#565f89]">加入时间: <span className="text-white">2026.01.01</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: '我的发布', value: '05', icon: Briefcase, color: 'retro-primary' },
          { label: '已解锁项目', value: '28', icon: History, color: 'retro-secondary' },
          { label: '钱包余额', value: '1,250', icon: CreditCard, color: 'retro-accent' },
          { label: '系统通知', value: '12', icon: Bell, color: 'retro-success' },
        ].map((item, i) => (
          <div key={i} className="pixel-card bg-[#1a1b26] p-8 text-center hover:border-retro-primary transition-all cursor-pointer">
            <item.icon size={24} className={`mx-auto mb-4 text-${item.color}`} />
            <p className="text-[10px] text-[#565f89] font-pixel mb-2">{item.label}</p>
            <p className={`text-[20px] font-bold text-${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="pixel-card border-retro-primary">
          <h4 className="text-retro-primary text-[12px] font-pixel mb-8">我的发布</h4>
          <div className="space-y-4">
            {[
              { title: '智慧城市建设融资', status: '审核中', time: '2026-04-05' },
              { title: '某科技公司B轮融资', status: '已发布', time: '2026-04-02' },
            ].map((p, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-[#1a1b26] pixel-border-sm group hover:border-retro-primary transition-colors">
                <div>
                  <p className="text-[14px] text-white font-bold">{p.title}</p>
                  <p className="text-[10px] text-[#565f89] mt-1">{p.time}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-[10px] font-pixel ${p.status === '已发布' ? 'text-retro-success' : 'text-retro-accent'}`}>
                    {p.status}
                  </span>
                  <ChevronRight size={18} className="text-[#565f89] group-hover:text-retro-primary transition-colors" />
                </div>
              </div>
            ))}
            <button className="w-full py-3 border-2 border-dashed border-[#24283b] text-[#565f89] text-[11px] font-pixel hover:border-retro-primary hover:text-retro-primary transition-colors">
              + 发布新项目
            </button>
          </div>
        </div>

        <div className="pixel-card border-retro-accent">
          <h4 className="text-retro-accent text-[12px] font-pixel mb-8">撮合历史</h4>
          <div className="space-y-4">
            {[
              { title: '新能源产业链整合计划', score: '95%', time: '2小时前' },
              { title: '某科技公司B轮股权融资', score: '92%', time: '1天前' },
              { title: '地产重组专项资金', score: '88%', time: '3天前' },
            ].map((h, i) => (
              <div key={i} className="p-4 bg-[#1a1b26] pixel-border-sm flex justify-between items-center group hover:border-retro-accent transition-colors">
                <div className="space-y-1">
                  <p className="text-[14px] text-white font-bold">{h.title}</p>
                  <div className="flex gap-3 text-[10px] text-[#565f89]">
                    <span className="text-retro-accent font-pixel">匹配度: {h.score}</span>
                    <span>{h.time}</span>
                  </div>
                </div>
                <button className="pixel-button bg-retro-accent text-black text-[9px] py-1 px-3">重新扫描</button>
              </div>
            ))}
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
                  ? 'bg-retro-primary text-black' 
                  : 'bg-[#1a1b26] text-[#565f89] hover:text-white border border-black'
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
            className="pixel-input w-64 pl-10"
          />
          <Search className="absolute left-3 top-3 text-[#565f89]" size={18} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredResources.map((res, i) => (
          <div key={i} className="pixel-card bg-[#1a1b26] border-black hover:border-retro-primary transition-all group">
            <div className="flex gap-6 items-start">
              <div className="w-16 h-16 bg-[#24283b] pixel-border-sm flex items-center justify-center shrink-0 group-hover:bg-retro-primary/20 transition-colors">
                <FileText size={32} className="text-retro-primary" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-start">
                  <h4 className="text-[14px] text-white font-bold group-hover:text-retro-primary transition-colors leading-tight">{res.title}</h4>
                </div>
                <span className="text-[8px] font-pixel text-retro-accent px-2 py-0.5 bg-retro-accent/10 border border-retro-accent/30 inline-block">
                  {res.category}
                </span>
                <div className="flex gap-4 text-[10px] text-[#565f89] font-pixel">
                  <span>{res.type}</span>
                  <span>{res.size}</span>
                  <span>{res.downloads} 次下载</span>
                </div>
                <button className="pixel-button bg-retro-primary text-black text-[10px] py-1.5 px-4 flex items-center gap-2 mt-2 w-full justify-center">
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
    { id: 4, title: '先投为敬 V4.0 版本新功能吐槽/建议收集贴', author: '管理员_先锋', replies: 156, views: 8900, category: '官方公告', time: '2天前', content: '欢迎各位先驱者对新版本提出宝贵意见，我们将认真对待每一条反馈...' },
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

        <div className="pixel-card border-retro-accent bg-[#1a1b26] p-10">
          <div className="flex justify-between items-start mb-8">
            <div className="space-y-3">
              <span className="text-[9px] font-pixel bg-retro-accent/10 text-retro-accent px-2 py-0.5 border border-retro-accent/30 uppercase">
                {thread?.category}
              </span>
              <h3 className="text-[20px] text-white font-bold leading-tight">{thread?.title}</h3>
              <div className="flex gap-6 text-[11px] text-[#565f89]">
                <span>发布者: <span className="text-retro-secondary">{thread?.author}</span></span>
                <span>{thread?.time}</span>
                <span>{thread?.views} 次浏览</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-retro-accent/20 pixel-border-sm flex items-center justify-center">
              <User size={32} className="text-retro-accent" />
            </div>
          </div>
          <p className="text-[14px] text-[#a9b1d6] leading-relaxed border-t border-black/30 pt-8">
            {thread?.content}
          </p>
        </div>

        <div className="space-y-6">
          <h4 className="text-[12px] font-pixel text-white uppercase">回复 ({thread?.replies})</h4>
          {threadReplies.map((reply, i) => (
            <div key={i} className="pixel-card bg-[#1a1b26] border-black p-8 flex gap-6">
              <div className="w-12 h-12 bg-[#24283b] pixel-border-sm flex items-center justify-center shrink-0">
                <User size={24} className="text-[#565f89]" />
              </div>
              <div className="space-y-3 flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-[12px] text-retro-secondary font-bold">{reply.author}</span>
                  <span className="text-[10px] text-[#565f89] font-pixel">{reply.time}</span>
                </div>
                <p className="text-[13px] text-[#a9b1d6]">{reply.content}</p>
                <div className="flex gap-4 pt-2">
                  <button className="text-[10px] text-retro-primary hover:underline font-pixel">点赞</button>
                  <button className="text-[10px] text-[#565f89] hover:underline font-pixel">回复</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pixel-card border-retro-primary bg-[#1a1b26] p-8">
          <textarea 
            rows={4} 
            className="pixel-input w-full bg-black/40 resize-none mb-6" 
            placeholder="写下你的回复..."
          ></textarea>
          <div className="flex justify-end">
            <button className="pixel-button bg-retro-primary text-black font-bold px-10 py-3">发表回复</button>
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
              <button key={cat} className="text-[10px] font-pixel px-3 py-1 bg-[#1a1b26] text-[#565f89] hover:text-retro-accent border border-black">
                {cat}
              </button>
            ))}
          </div>
          <button className="pixel-button bg-retro-accent text-black text-[10px] py-2 px-6 flex items-center gap-2">
            <Plus size={16} /> 发表主题
          </button>
        </div>

        <div className="pixel-card border-black overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-black bg-[#1a1b26]">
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
                  className="border-b border-black/50 hover:bg-[#1a1b26] transition-colors group cursor-pointer"
                >
                  <td className="p-6">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[9px] font-pixel text-retro-accent px-2 py-0.5 bg-retro-accent/10 border border-retro-accent/30">
                        {thread.category}
                      </span>
                      <p className="text-[14px] text-white font-bold group-hover:text-retro-accent transition-colors">
                        {thread.title}
                      </p>
                    </div>
                    <p className="text-[10px] text-[#565f89]">发布者: <span className="text-retro-secondary">{thread.author}</span></p>
                  </td>
                  <td className="p-6 text-center text-[12px] text-white font-bold">{thread.replies}</td>
                  <td className="p-6 text-center text-[12px] text-[#565f89]">{thread.views}</td>
                  <td className="p-6 text-right">
                    <p className="text-[11px] text-white font-pixel">{thread.time}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center gap-4 pt-6">
          <button className="pixel-button bg-[#1a1b26] text-[#565f89] px-4 py-2 text-[10px]">上一页</button>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(p => (
              <button key={p} className={`w-8 h-8 flex items-center justify-center text-[10px] font-pixel ${p === 1 ? 'bg-retro-accent text-black' : 'bg-[#1a1b26] text-[#565f89]'}`}>
                {p}
              </button>
            ))}
          </div>
          <button className="pixel-button bg-[#1a1b26] text-[#565f89] px-4 py-2 text-[10px]">下一页</button>
        </div>
      </div>
    </div>
  );
}
