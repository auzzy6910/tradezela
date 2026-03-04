/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart3, 
  Notebook, 
  FileText, 
  PlayCircle, 
  TrendingUp, 
  History, 
  HelpCircle, 
  Plus, 
  ChevronDown, 
  Filter, 
  Calendar, 
  User, 
  Moon, 
  Sun,
  Cloud,
  Search,
  SkipBack,
  SkipForward,
  Play,
  Pause
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  SignInButton, 
  SignUpButton, 
  SignedIn, 
  SignedOut, 
  UserButton, 
  useUser 
} from '@insforge/react';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Data
const cumulativePnLData = [
  { date: '05/01/23', value: 0 },
  { date: '06/15/23', value: 2000 },
  { date: '08/01/23', value: 9000 },
  { date: '09/15/23', value: 9200 },
  { date: '11/01/23', value: 9100 },
  { date: '12/15/23', value: 9500 },
  { date: '02/01/24', value: 10000 },
  { date: '03/15/24', value: 12000 },
  { date: '05/01/24', value: 13000 },
  { date: '06/15/24', value: 14742 },
];

const dailyPnLData = [
  { day: 'Mon', value: 1200 },
  { day: 'Tue', value: -400 },
  { day: 'Wed', value: 800 },
  { day: 'Thu', value: 1500 },
  { day: 'Fri', value: -200 },
  { day: 'Mon', value: 3000 },
  { day: 'Tue', value: 500 },
];

const zellaScoreData = [
  { subject: 'Consistency', A: 85, fullMark: 100 },
  { subject: 'Win %', A: 70, fullMark: 100 },
  { subject: 'Profit factor', A: 90, fullMark: 100 },
  { subject: 'Avg win/loss', A: 65, fullMark: 100 },
  { subject: 'Recovery factor', A: 80, fullMark: 100 },
  { subject: 'Max drawdown', A: 75, fullMark: 100 },
];

const recentTrades = [
  { date: '06/28/2024', symbol: 'AAPL', pnl: -7.89 },
  { date: '06/28/2024', symbol: 'NFLX', pnl: 193.36 },
  { date: '06/28/2024', symbol: 'MSFT', pnl: -200.00 },
];

// Components
const SidebarItem = ({ icon: Icon, label, active = false, badge = "" }: { icon: any, label: string, active?: boolean, badge?: string }) => (
  <div className={cn(
    "flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-all duration-200 group",
    active ? "bg-indigo-600/10 text-indigo-400 border-r-2 border-indigo-500" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
  )}>
    <Icon size={18} className={cn(active ? "text-indigo-400" : "group-hover:text-slate-200")} />
    <span className="text-[13px] font-medium flex-1">{label}</span>
    {badge && <span className="bg-indigo-600 text-[10px] px-1.5 py-0.5 rounded font-bold text-white">{badge}</span>}
  </div>
);

const StatCard = ({ title, value, subValue, children, icon: Icon }: { title: string, value: string, subValue?: string, children?: React.ReactNode, icon?: any }) => (
  <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex flex-col gap-2">
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
        {title}
        <HelpCircle size={12} className="opacity-50" />
      </div>
      {Icon && <Icon size={16} className="text-slate-300" />}
    </div>
    <div className="flex items-end gap-3">
      <span className={cn("text-2xl font-bold tracking-tight", value.startsWith('$') ? "text-emerald-500" : "text-slate-800")}>
        {value}
      </span>
      {subValue && <span className="text-slate-400 text-sm mb-1">{subValue}</span>}
    </div>
    <div className="h-16 w-full mt-2">
      {children}
    </div>
  </div>
);

const GaugeChart = ({ value, color = "#10b981" }: { value: number, color?: string }) => {
  const data = [
    { name: 'value', value: value },
    { name: 'remaining', value: 100 - value },
  ];
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="100%"
          startAngle={180}
          endAngle={0}
          innerRadius={40}
          outerRadius={55}
          paddingAngle={0}
          dataKey="value"
          stroke="none"
        >
          <Cell fill={color} />
          <Cell fill="#f1f5f9" />
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
};

export default function App() {
  const { user } = useUser();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentSection, setCurrentSection] = useState<'dashboard' | 'journal' | 'trades' | 'notebook' | 'reports' | 'playbooks' | 'progress' | 'replay' | 'resources' | 'settings'>('dashboard');

  const [selectedDate, setSelectedDate] = useState('2024-06-28');
  const [selectedTrade, setSelectedTrade] = useState<any>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const journalEntries: Record<string, { notes: string, checklist: string[] }> = {
    '2024-06-28': {
      notes: "Today was a solid day. Focused on high-probability setups. AAPL trade was a bit early but managed risk well. NFLX was a perfect breakout play.",
      checklist: ["Pre-market prep", "Risk defined", "No revenge trading", "Journaled all trades"]
    }
  };

  const renderDashboard = () => (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Top Row Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard title="Net P&L" value="$14,742" subValue="USD">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cumulativePnLData.slice(-5)}>
              <Area type="monotone" dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </StatCard>
        
        <StatCard title="Trade win %" value="31.78%">
          <GaugeChart value={31.78} color="#f43f5e" />
        </StatCard>

        <StatCard title="Profit factor" value="1.82">
          <div className="flex items-center justify-center h-full">
            <div className="relative w-12 h-12">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path className="text-slate-100" strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                <path className="text-emerald-500" strokeDasharray="65, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </StatCard>

        <StatCard title="Day win %" value="57.58%">
          <GaugeChart value={57.58} color="#10b981" />
        </StatCard>

        <StatCard title="Avg win/loss trade" value="3.90">
          <div className="flex flex-col justify-center h-full gap-2">
            <div className="flex justify-between text-[10px] font-bold">
              <span className="text-emerald-500">$964</span>
              <span className="text-rose-500">-$247</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full flex overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: '80%' }} />
              <div className="h-full bg-rose-500" style={{ width: '20%' }} />
            </div>
          </div>
        </StatCard>
      </div>

      {/* Middle Row Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Zella Score Radar */}
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm col-span-1">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              Zella score
              <HelpCircle size={12} className="opacity-50" />
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={zellaScoreData}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Radar name="Score" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4">
            <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Your Zella Score</div>
            <div className="text-3xl font-bold text-slate-800">80.67</div>
            <div className="h-1.5 w-full bg-gradient-to-r from-rose-500 via-yellow-400 to-emerald-500 rounded-full mt-2 relative">
              <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-slate-800 rounded-full shadow-sm" style={{ left: '80%' }} />
            </div>
          </div>
        </div>

        {/* Progress Tracker Heatmap */}
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm col-span-1">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              Progress tracker
              <HelpCircle size={12} className="opacity-50" />
            </div>
            <button className="text-indigo-600 text-xs font-semibold hover:underline">View more</button>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {['Jun', 'Jul'].map((month, i) => (
              <div key={month} className={cn("text-[10px] font-bold text-slate-400 mb-1", i === 1 ? "col-start-5" : "")}>{month}</div>
            ))}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <React.Fragment key={day}>
                <div className="text-[10px] text-slate-400 font-medium h-4 flex items-center">{day}</div>
                {Array.from({ length: 12 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "h-4 rounded-sm transition-colors",
                      Math.random() > 0.8 ? "bg-indigo-500" : Math.random() > 0.6 ? "bg-indigo-200" : "bg-slate-50"
                    )} 
                  />
                ))}
              </React.Fragment>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex flex-col">
              <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Today's score</div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-slate-800">1/5</span>
                <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500" style={{ width: '20%' }} />
                </div>
              </div>
            </div>
            <button className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50">
              Daily checklist
            </button>
          </div>
        </div>

        {/* Cumulative P&L Area Chart */}
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm col-span-1">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              Daily net cumulative P&L
              <HelpCircle size={12} className="opacity-50" />
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cumulativePnLData}>
                <defs>
                  <linearGradient id="colorPnL" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fill: '#94a3b8' }} 
                  interval={2}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fill: '#94a3b8' }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: any) => [`$${value}`, 'P&L']}
                />
                <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorPnL)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily P&L Bar Chart */}
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm col-span-1">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              Net daily P&L
              <HelpCircle size={12} className="opacity-50" />
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyPnLData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip cursor={{ fill: '#f8fafc' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {dailyPnLData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.value > 0 ? '#10b981' : '#f43f5e'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Trades Table */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm col-span-1 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-50">
            <div className="flex gap-6">
              <button className="text-xs font-bold text-indigo-600 border-b-2 border-indigo-600 pb-1">Recent trades</button>
              <button className="text-xs font-bold text-slate-400 hover:text-slate-600 pb-1">Open positions</button>
            </div>
          </div>
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-[10px] uppercase font-bold text-slate-400">
                <tr>
                  <th className="px-6 py-3">Close Date</th>
                  <th className="px-6 py-3">Symbol</th>
                  <th className="px-6 py-3 text-right">Net P&L</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentTrades.map((trade, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors cursor-pointer">
                    <td className="px-6 py-4 text-xs font-medium text-slate-600">{trade.date}</td>
                    <td className="px-6 py-4 text-xs font-bold text-slate-800">{trade.symbol}</td>
                    <td className={cn("px-6 py-4 text-xs font-bold text-right", trade.pnl > 0 ? "text-emerald-500" : "text-rose-500")}>
                      {trade.pnl > 0 ? `+$${trade.pnl}` : `-$${Math.abs(trade.pnl)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Account Balance Empty State */}
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm col-span-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              Account balance
              <HelpCircle size={12} className="opacity-50" />
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <Cloud size={32} className="text-slate-300" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 mb-1">No balance data</h3>
            <p className="text-xs text-slate-400 max-w-[200px]">Connect your broker to see your account balance history.</p>
            <button className="mt-4 text-xs font-bold text-indigo-600 hover:underline">Connect broker</button>
          </div>
        </div>
      </div>
    </div>
  );

  const allTrades = [
    { id: 1, symbol: 'AAPL', side: 'Long', status: 'Win', entryDate: '06/28/2024', exitDate: '06/28/2024', entryPrice: 189.45, exitPrice: 192.10, pnl: 14742.00, returnPct: 1.4, volume: 500 },
    { id: 2, symbol: 'NFLX', side: 'Long', status: 'Win', entryDate: '06/28/2024', exitDate: '06/28/2024', entryPrice: 645.20, exitPrice: 652.80, pnl: 193.36, returnPct: 1.2, volume: 25 },
    { id: 3, symbol: 'MSFT', side: 'Short', status: 'Loss', entryDate: '06/28/2024', exitDate: '06/28/2024', entryPrice: 450.10, exitPrice: 452.30, pnl: -200.00, returnPct: -0.5, volume: 100 },
    { id: 4, symbol: 'TSLA', side: 'Long', status: 'Loss', entryDate: '06/27/2024', exitDate: '06/27/2024', entryPrice: 182.50, exitPrice: 180.10, pnl: -1200.00, returnPct: -1.3, volume: 500 },
    { id: 5, symbol: 'NVDA', side: 'Long', status: 'Win', entryDate: '06/26/2024', exitDate: '06/26/2024', entryPrice: 124.10, exitPrice: 128.50, pnl: 4400.00, returnPct: 3.5, volume: 1000 },
  ];

  const [selectedNoteId, setSelectedNoteId] = useState(1);
  const notebookNotes = [
    { id: 1, title: 'Trading Strategy: Breakout Plays', date: '06/25/2024', content: 'Focus on high volume breakouts at key resistance levels. Look for consolidation periods of at least 3 days before the move.', tags: ['Strategy', 'Breakouts'] },
    { id: 2, title: 'Psychology: Managing FOMO', date: '06/20/2024', content: 'If I miss the initial move, wait for the first pullback. Do not chase extended candles. Better to miss a trade than to take a bad entry.', tags: ['Psychology', 'Mindset'] },
    { id: 3, title: 'Risk Management Rules', date: '06/15/2024', content: '1. Max risk per trade: 1% of account.\n2. Max daily loss: 3%.\n3. Stop trading after 3 consecutive losses.', tags: ['Risk', 'Rules'] },
  ];

  const renderNotebook = () => (
    <div className="max-w-[1600px] mx-auto h-full flex gap-6">
      {/* Notes List */}
      <div className="w-80 flex flex-col gap-4">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col overflow-hidden h-full">
          <div className="p-4 border-b border-slate-50 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">My Notes</h3>
            <button className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors">
              <Plus size={16} />
            </button>
          </div>
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="Search notes..." 
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {notebookNotes.map(note => (
              <div 
                key={note.id}
                onClick={() => setSelectedNoteId(note.id)}
                className={cn(
                  "p-4 cursor-pointer transition-colors border-l-2",
                  selectedNoteId === note.id ? "bg-indigo-50/50 border-indigo-500" : "hover:bg-slate-50 border-transparent"
                )}
              >
                <div className="text-xs font-bold text-slate-800 mb-1 truncate">{note.title}</div>
                <div className="text-[10px] text-slate-400 mb-2">{note.date}</div>
                <div className="flex gap-1">
                  {note.tags.map(tag => (
                    <span key={tag} className="text-[9px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded font-medium">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Note Editor */}
      <div className="flex-1">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm h-full flex flex-col">
          {selectedNoteId ? (
            <>
              <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                <div>
                  <input 
                    type="text" 
                    className="text-xl font-bold text-slate-800 focus:outline-none w-full"
                    defaultValue={notebookNotes.find(n => n.id === selectedNoteId)?.title}
                  />
                  <div className="text-xs text-slate-400 mt-1">Last edited on {notebookNotes.find(n => n.id === selectedNoteId)?.date}</div>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 text-xs font-bold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">Delete</button>
                  <button className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">Save Changes</button>
                </div>
              </div>
              <div className="flex-1 p-6">
                <textarea 
                  className="w-full h-full text-slate-600 text-sm leading-relaxed focus:outline-none resize-none"
                  placeholder="Start writing your thoughts..."
                  defaultValue={notebookNotes.find(n => n.id === selectedNoteId)?.content}
                />
              </div>
              <div className="p-4 border-t border-slate-50 flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Tags:</span>
                {notebookNotes.find(n => n.id === selectedNoteId)?.tags.map(tag => (
                  <div key={tag} className="flex items-center gap-1 px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold">
                    {tag}
                    <button className="hover:text-indigo-800"><Plus size={10} className="rotate-45" /></button>
                  </div>
                ))}
                <button className="p-1 rounded border border-dashed border-slate-300 text-slate-400 hover:text-slate-600 hover:border-slate-400">
                  <Plus size={12} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Notebook size={32} className="text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Select a note to read</h3>
              <p className="text-sm text-slate-400 max-w-xs">Choose a note from the left sidebar or create a new one to start journaling your strategies.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const reportsData = {
    dayOfWeek: [
      { day: 'Mon', win: 12, loss: 8 },
      { day: 'Tue', win: 15, loss: 5 },
      { day: 'Wed', win: 10, loss: 10 },
      { day: 'Thu', win: 18, loss: 4 },
      { day: 'Fri', win: 8, loss: 12 },
    ],
    symbolPerformance: [
      { symbol: 'NVDA', pnl: 4400 },
      { symbol: 'AAPL', pnl: 2800 },
      { symbol: 'TSLA', pnl: -1200 },
      { symbol: 'MSFT', pnl: 1500 },
      { symbol: 'NFLX', pnl: 800 },
    ]
  };

  const playbooks = [
    { 
      id: 1, 
      name: 'Bullish Flag Breakout', 
      description: 'Trading strong momentum stocks after a brief consolidation period on the 5-minute chart.',
      winRate: 68,
      profitFactor: 2.4,
      totalTrades: 45,
      avgRR: '1:3',
      status: 'Active'
    },
    { 
      id: 2, 
      name: 'Mean Reversion (RSI)', 
      description: 'Fading extreme moves when RSI is above 80 or below 20 on the 15-minute timeframe.',
      winRate: 52,
      profitFactor: 1.8,
      totalTrades: 32,
      avgRR: '1:2',
      status: 'Testing'
    },
    { 
      id: 3, 
      name: 'VWAP Bounce', 
      description: 'Entering long positions when price tests and holds the VWAP during an uptrend.',
      winRate: 75,
      profitFactor: 3.1,
      totalTrades: 28,
      avgRR: '1:2.5',
      status: 'Active'
    }
  ];

  const progressMilestones = [
    { id: 1, title: 'First $10k Month', target: 10000, current: 8450, status: 'In Progress' },
    { id: 2, title: '20 Trade Win Streak', target: 20, current: 12, status: 'In Progress' },
    { id: 3, title: 'Risk Management Mastery', target: 100, current: 100, status: 'Completed' },
  ];

  const [replayStep, setReplayStep] = useState(0);
  const [isReplaying, setIsReplaying] = useState(false);
  const replayData = [
    { time: '09:30', price: 189.45, event: 'Market Open' },
    { time: '09:35', price: 189.80, event: '' },
    { time: '09:40', price: 190.20, event: 'Entry: Long @ 190.20' },
    { time: '09:45', price: 190.10, event: '' },
    { time: '09:50', price: 190.50, event: '' },
    { time: '09:55', price: 191.20, event: '' },
    { time: '10:00', price: 191.80, event: '' },
    { time: '10:05', price: 192.10, environmental: 'Exit: Profit Target @ 192.10' },
    { time: '10:10', price: 191.90, event: '' },
  ];

  const resources = [
    { 
      id: 1, 
      title: 'Mastering Risk Management', 
      category: 'Education', 
      type: 'Video', 
      duration: '12 min',
      thumbnail: 'https://picsum.photos/seed/trading1/400/225'
    },
    { 
      id: 2, 
      title: 'The Psychology of Trading', 
      category: 'Mindset', 
      type: 'Article', 
      duration: '8 min read',
      thumbnail: 'https://picsum.photos/seed/trading2/400/225'
    },
    { 
      id: 3, 
      title: 'Advanced Technical Analysis', 
      category: 'Strategy', 
      type: 'Course', 
      duration: '4 hours',
      thumbnail: 'https://picsum.photos/seed/trading3/400/225'
    },
    { 
      id: 4, 
      title: 'Journaling for Success', 
      category: 'Discipline', 
      type: 'Video', 
      duration: '15 min',
      thumbnail: 'https://picsum.photos/seed/trading4/400/225'
    }
  ];

  const notifications = [
    { id: 1, title: 'Trade Imported', message: 'Your trades from Interactive Brokers have been imported.', time: '2m ago', type: 'success' },
    { id: 2, title: 'New Milestone', message: 'You reached your goal: Risk Management Mastery!', time: '1h ago', type: 'milestone' },
    { id: 3, title: 'Weekly Report', message: 'Your weekly performance report is ready.', time: '5h ago', type: 'info' },
  ];

  const renderTradeDetail = (trade: any) => (
    <div className="max-w-[1200px] mx-auto space-y-6 pb-12">
      <button 
        onClick={() => setSelectedTrade(null)}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors mb-4"
      >
        <SkipBack size={16} className="rotate-180" />
        <span className="text-xs font-bold uppercase">Back to {currentSection === 'trades' ? 'Trades' : 'Dashboard'}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-slate-50 flex items-center justify-center text-xl font-bold text-slate-400 border border-slate-100">
                  {trade.symbol[0]}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">{trade.symbol}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded uppercase",
                      trade.side === 'Long' ? "bg-indigo-50 text-indigo-600" : "bg-amber-50 text-amber-600"
                    )}>{trade.side}</span>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded uppercase",
                      trade.status === 'Win' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                    )}>{trade.status}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={cn("text-3xl font-bold", trade.pnl > 0 ? "text-emerald-500" : "text-rose-500")}>
                  {trade.pnl > 0 ? `+$${trade.pnl.toLocaleString()}` : `-$${Math.abs(trade.pnl).toLocaleString()}`}
                </div>
                <div className="text-xs text-slate-400 mt-1">{trade.returnPct}% Return</div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-slate-50">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Entry Price</div>
                <div className="text-lg font-bold text-slate-800">${trade.entryPrice.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Exit Price</div>
                <div className="text-lg font-bold text-slate-800">${trade.exitPrice.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Volume</div>
                <div className="text-lg font-bold text-slate-800">{trade.volume}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Duration</div>
                <div className="text-lg font-bold text-slate-800">45m</div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Trade Notes</h3>
              <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                "Entered on a 5-minute breakout of the pre-market high. Volume was increasing. Held through a minor pullback to the 9 EMA. Exited at the daily resistance level."
              </p>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm h-96 flex flex-col">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6">Trade Execution Chart</h3>
            <div className="flex-1 bg-slate-50 rounded-xl border border-dashed border-slate-200 flex items-center justify-center">
              <div className="text-center">
                <TrendingUp size={48} className="text-slate-200 mx-auto mb-4" />
                <p className="text-sm text-slate-400">Interactive chart visualization would load here.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Side Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6">Trade Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="text-xs text-slate-400 font-bold uppercase">Setup</span>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">Bullish Flag</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="text-xs text-slate-400 font-bold uppercase">Mistakes</span>
                <span className="text-xs font-bold text-slate-400">None</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="text-xs text-slate-400 font-bold uppercase">Account</span>
                <span className="text-xs font-bold text-slate-800">Main Account</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="text-xs text-slate-400 font-bold uppercase">Commission</span>
                <span className="text-xs font-bold text-slate-800">$2.50</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-200">
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 opacity-70">Zella Score</h3>
            <div className="flex flex-col items-center">
              <div className="text-5xl font-bold mb-2">92</div>
              <div className="text-[10px] font-bold uppercase text-emerald-400">Excellent Execution</div>
              <p className="text-xs text-slate-400 text-center mt-4 leading-relaxed">
                You followed your plan perfectly. Risk was managed and entry was precise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="max-w-[1000px] mx-auto space-y-8 pb-12">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Settings</h2>
        <p className="text-sm text-slate-400">Manage your account preferences and integrations.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="p-6 border-r border-slate-50 bg-slate-50/30 space-y-1">
            {['Profile', 'Account', 'Integrations', 'Billing', 'Security', 'Notifications'].map((item) => (
              <div 
                key={item} 
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-bold cursor-pointer transition-colors",
                  item === 'Profile' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:bg-white/50 hover:text-slate-800"
                )}
              >
                {item}
              </div>
            ))}
          </div>
          <div className="md:col-span-3 p-8 space-y-8">
            <section className="space-y-6">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Public Profile</h3>
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-bold text-slate-400 border-2 border-white shadow-sm">
                  JD
                </div>
                <div className="flex flex-col gap-2">
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700">Change Avatar</button>
                  <button className="px-4 py-2 text-slate-600 border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-50">Remove</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">First Name</label>
                  <input type="text" defaultValue="John" className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Last Name</label>
                  <input type="text" defaultValue="Doe" className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Email Address</label>
                  <input type="email" defaultValue="john.doe@example.com" className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Bio</label>
                  <textarea className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 h-24 resize-none" placeholder="Tell us about your trading journey..." />
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-slate-50 flex justify-end gap-3">
              <button className="px-6 py-2 text-sm font-bold text-slate-600 hover:text-slate-800 transition-colors">Cancel</button>
              <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="max-w-[1600px] mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Resource Center</h2>
          <p className="text-sm text-slate-400">Level up your trading with our curated educational content.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search resources..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-64"
            />
          </div>
        </div>
      </div>

      {/* Featured Resource */}
      <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer shadow-xl shadow-indigo-100/50">
        <img 
          src="https://picsum.photos/seed/trading-hero/1200/400" 
          alt="Featured" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 w-full md:w-2/3">
          <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wider mb-4 inline-block">Featured Course</span>
          <h3 className="text-3xl font-bold text-white mb-4">Trading Foundations: From Zero to Consistent Profits</h3>
          <p className="text-slate-200 text-sm mb-6 line-clamp-2">Learn the core principles of price action, risk management, and trading psychology in this comprehensive 10-part series.</p>
          <button className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors flex items-center gap-2">
            <PlayCircle size={18} />
            Start Learning
          </button>
        </div>
      </div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {resources.map((resource) => (
          <div key={resource.id} className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden group cursor-pointer hover:border-indigo-200 transition-all">
            <div className="relative h-40 overflow-hidden">
              <img 
                src={resource.thumbnail} 
                alt={resource.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded text-[9px] font-bold text-slate-800 uppercase">
                {resource.type}
              </div>
            </div>
            <div className="p-4">
              <div className="text-[10px] font-bold text-indigo-600 uppercase mb-1">{resource.category}</div>
              <h4 className="text-sm font-bold text-slate-800 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors">{resource.title}</h4>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                <span>{resource.duration}</span>
                <button className="text-indigo-600 hover:underline">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6">Browse by Category</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {['Risk Management', 'Technical Analysis', 'Psychology', 'Strategy', 'Discipline', 'Market News'].map((cat) => (
            <div key={cat} className="bg-white p-4 rounded-xl border border-slate-100 text-center cursor-pointer hover:border-indigo-300 hover:shadow-md transition-all">
              <div className="text-xs font-bold text-slate-700">{cat}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderReplay = () => (
    <div className="max-w-[1600px] mx-auto space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Trade Replay</h2>
          <p className="text-xs text-slate-400">Review your trade execution step-by-step.</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-600 focus:outline-none">
            <option>AAPL - 06/28/2024</option>
            <option>NVDA - 06/26/2024</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Replay Chart Area */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-bold text-slate-600 uppercase">Entry: 190.20</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-[10px] font-bold text-slate-600 uppercase">Exit: 192.10</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setReplayStep(Math.max(0, replayStep - 1))}
                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
              >
                <SkipBack size={18} />
              </button>
              <button 
                onClick={() => setIsReplaying(!isReplaying)}
                className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
              >
                {isReplaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} className="ml-1" fill="currentColor" />}
              </button>
              <button 
                onClick={() => setReplayStep(Math.min(replayData.length - 1, replayStep + 1))}
                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
              >
                <SkipForward size={18} />
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-8 relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={replayData.slice(0, replayStep + 1)}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip />
                <Area type="monotone" dataKey="price" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
            
            {/* Simulated Execution Markers */}
            {replayStep >= 2 && (
              <div className="absolute top-[40%] left-[25%] flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-sm" />
                <div className="mt-1 px-2 py-0.5 bg-emerald-500 text-white text-[8px] font-bold rounded">BUY</div>
              </div>
            )}
            {replayStep >= 7 && (
              <div className="absolute top-[20%] left-[80%] flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-rose-500 border-2 border-white shadow-sm" />
                <div className="mt-1 px-2 py-0.5 bg-rose-500 text-white text-[8px] font-bold rounded">SELL</div>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-6 overflow-x-auto">
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-400 uppercase">Current Price</span>
              <span className="text-sm font-bold text-slate-800">${replayData[replayStep].price.toFixed(2)}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-400 uppercase">Unrealized P&L</span>
              <span className={cn(
                "text-sm font-bold",
                replayStep >= 2 ? (replayData[replayStep].price > 190.20 ? "text-emerald-500" : "text-rose-500") : "text-slate-400"
              )}>
                {replayStep >= 2 ? `$${((replayData[replayStep].price - 190.20) * 500).toLocaleString()}` : '$0.00'}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-400 uppercase">Time</span>
              <span className="text-sm font-bold text-slate-800">{replayData[replayStep].time}</span>
            </div>
          </div>
        </div>

        {/* Execution Log */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-50 bg-slate-50/30">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Execution Log</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {replayData.slice(0, replayStep + 1).map((step, i) => (
              <div key={i} className={cn(
                "p-3 rounded-lg border text-xs transition-all",
                step.event ? "bg-indigo-50 border-indigo-100" : "bg-slate-50 border-slate-100 opacity-60"
              )}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-slate-800">{step.time}</span>
                  <span className="text-[10px] text-slate-400">${step.price.toFixed(2)}</span>
                </div>
                {step.event && <div className="text-indigo-600 font-bold">{step.event}</div>}
                {!step.event && <div className="text-slate-400 italic">Price movement...</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="max-w-[1600px] mx-auto space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Progress Overview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6">Activity Heatmap</h3>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: 180 }).map((_, i) => {
                const intensity = Math.floor(Math.random() * 5);
                return (
                  <div 
                    key={i} 
                    className={cn(
                      "w-3 h-3 rounded-sm",
                      intensity === 0 ? "bg-slate-50" :
                      intensity === 1 ? "bg-emerald-100" :
                      intensity === 2 ? "bg-emerald-300" :
                      intensity === 3 ? "bg-emerald-500" :
                      "bg-emerald-700"
                    )}
                    title={`Day ${i}: ${intensity} trades`}
                  />
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-400">
              <span>Less</span>
              <div className="w-2 h-2 bg-slate-50 rounded-sm" />
              <div className="w-2 h-2 bg-emerald-100 rounded-sm" />
              <div className="w-2 h-2 bg-emerald-300 rounded-sm" />
              <div className="w-2 h-2 bg-emerald-500 rounded-sm" />
              <div className="w-2 h-2 bg-emerald-700 rounded-sm" />
              <span>More</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6">Monthly Goals</h3>
            <div className="space-y-6">
              {progressMilestones.map(milestone => (
                <div key={milestone.id}>
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <div className="text-sm font-bold text-slate-800">{milestone.title}</div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">{milestone.status}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-slate-800">
                        {milestone.title.includes('$') ? `$${milestone.current.toLocaleString()}` : milestone.current} 
                        <span className="text-slate-300 font-normal mx-1">/</span> 
                        {milestone.title.includes('$') ? `$${milestone.target.toLocaleString()}` : milestone.target}
                      </div>
                      <div className="text-[10px] text-slate-400 font-bold">{Math.round((milestone.current / milestone.target) * 100)}%</div>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(milestone.current / milestone.target) * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={cn(
                        "h-full rounded-full",
                        milestone.status === 'Completed' ? "bg-emerald-500" : "bg-indigo-500"
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-6">Consistency Score</h3>
            <div className="flex flex-col items-center py-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="64" cy="64" r="58" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                  <circle 
                    cx="64" cy="64" r="58" fill="none" stroke="#6366f1" strokeWidth="8" 
                    strokeDasharray={2 * Math.PI * 58}
                    strokeDashoffset={2 * Math.PI * 58 * (1 - 0.85)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-slate-800">85</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Score</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 text-center mt-6">Your consistency is in the top 15% of traders this month. Keep it up!</p>
            </div>
          </div>

          <div className="bg-indigo-600 rounded-xl p-6 text-white shadow-lg shadow-indigo-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase opacity-70">Current Streak</div>
                <div className="text-xl font-bold">5 Green Days</div>
              </div>
            </div>
            <p className="text-xs opacity-80 leading-relaxed">You're on a roll! One more green day to beat your personal best of 6.</p>
            <button className="w-full mt-6 py-2 bg-white text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-50 transition-colors">
              View Streak History
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlaybooks = () => (
    <div className="max-w-[1600px] mx-auto space-y-6 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-800">My Playbooks</h2>
          <p className="text-xs text-slate-400">Define and track your trading setups and strategies.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2">
          <Plus size={18} />
          Create Playbook
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {playbooks.map((playbook) => (
          <div key={playbook.id} className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden flex flex-col group hover:border-indigo-200 transition-all">
            <div className="h-32 bg-slate-50 flex items-center justify-center border-b border-slate-50 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={cumulativePnLData.slice(0, 10)}>
                    <Area type="monotone" dataKey="value" stroke="#6366f1" fill="#6366f1" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <TrendingUp size={40} className="text-slate-200 group-hover:text-indigo-200 transition-colors" />
              <div className="absolute top-3 right-3">
                <span className={cn(
                  "text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                  playbook.status === 'Active' ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                )}>
                  {playbook.status}
                </span>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-base font-bold text-slate-800 mb-2">{playbook.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-6 line-clamp-2">{playbook.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mt-auto">
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="text-[9px] text-slate-400 font-bold uppercase mb-1">Win Rate</div>
                  <div className="text-sm font-bold text-slate-800">{playbook.winRate}%</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="text-[9px] text-slate-400 font-bold uppercase mb-1">Profit Factor</div>
                  <div className="text-sm font-bold text-slate-800">{playbook.profitFactor}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="text-[9px] text-slate-400 font-bold uppercase mb-1">Total Trades</div>
                  <div className="text-sm font-bold text-slate-800">{playbook.totalTrades}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3">
                  <div className="text-[9px] text-slate-400 font-bold uppercase mb-1">Avg R:R</div>
                  <div className="text-sm font-bold text-slate-800">{playbook.avgRR}</div>
                </div>
              </div>

              <button className="w-full mt-6 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                View Playbook Details
              </button>
            </div>
          </div>
        ))}

        {/* Empty State / Add New Card */}
        <div className="bg-slate-50/50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-center group cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-all">
          <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus size={24} className="text-slate-400 group-hover:text-indigo-500" />
          </div>
          <h3 className="text-sm font-bold text-slate-600 mb-1">Add New Playbook</h3>
          <p className="text-xs text-slate-400 max-w-[180px]">Define a new strategy to start tracking its performance.</p>
        </div>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="max-w-[1600px] mx-auto space-y-6 pb-12">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Total Trades</div>
          <div className="text-2xl font-bold text-slate-800">142</div>
          <div className="text-[10px] text-emerald-500 font-bold mt-1">+12% from last month</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Average Win</div>
          <div className="text-2xl font-bold text-emerald-500">$842.00</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Average Loss</div>
          <div className="text-2xl font-bold text-rose-500">-$312.00</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Expectancy</div>
          <div className="text-2xl font-bold text-indigo-600">$245.50</div>
        </div>
      </div>

      {/* Detailed Equity Curve */}
      <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Detailed Equity Growth</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-slate-50 text-[10px] font-bold text-slate-600 rounded border border-slate-100">Daily</button>
            <button className="px-3 py-1 bg-indigo-600 text-[10px] font-bold text-white rounded">Cumulative</button>
          </div>
        </div>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cumulativePnLData}>
              <defs>
                <linearGradient id="colorPnLReports" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} tickFormatter={v => `$${v}`} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorPnLReports)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Day of Week Performance */}
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-8">Performance by Day</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportsData.dayOfWeek}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip />
                <Bar dataKey="win" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="loss" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Symbol Performance */}
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-8">Top Symbols by P&L</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportsData.symbolPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} tickFormatter={v => `$${v}`} />
                <YAxis dataKey="symbol" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip />
                <Bar dataKey="pnl" radius={[0, 4, 4, 0]}>
                  {reportsData.symbolPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.pnl > 0 ? '#10b981' : '#f43f5e'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTrades = () => (
    <div className="max-w-[1600px] mx-auto space-y-6">
      {/* Filters & Search */}
      <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search by symbol, setup, or notes..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-100">Symbol</div>
          <div className="px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-100">Side</div>
          <div className="px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-100">Status</div>
          <div className="px-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-100">Setup</div>
        </div>
        <button className="ml-auto px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors">
          Export CSV
        </button>
      </div>

      {/* Trades Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400">
            <tr>
              <th className="px-6 py-4">Symbol</th>
              <th className="px-6 py-4">Side</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Entry Date</th>
              <th className="px-6 py-4">Exit Date</th>
              <th className="px-6 py-4 text-right">Entry Price</th>
              <th className="px-6 py-4 text-right">Exit Price</th>
              <th className="px-6 py-4 text-right">Net P&L</th>
              <th className="px-6 py-4 text-right">Return %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {allTrades.map((trade) => (
              <tr key={trade.id} onClick={() => setSelectedTrade(trade)} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600 group-hover:bg-white border border-transparent group-hover:border-slate-100">
                      {trade.symbol[0]}
                    </div>
                    <span className="text-sm font-bold text-slate-800">{trade.symbol}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-1 rounded",
                    trade.side === 'Long' ? "text-indigo-600 bg-indigo-50" : "text-amber-600 bg-amber-50"
                  )}>
                    {trade.side}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-1 rounded",
                    trade.status === 'Win' ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
                  )}>
                    {trade.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-slate-500">{trade.entryDate}</td>
                <td className="px-6 py-4 text-xs text-slate-500">{trade.exitDate}</td>
                <td className="px-6 py-4 text-xs font-medium text-slate-600 text-right">${trade.entryPrice.toFixed(2)}</td>
                <td className="px-6 py-4 text-xs font-medium text-slate-600 text-right">${trade.exitPrice.toFixed(2)}</td>
                <td className={cn("px-6 py-4 text-xs font-bold text-right", trade.pnl > 0 ? "text-emerald-500" : "text-rose-500")}>
                  {trade.pnl > 0 ? `+$${trade.pnl.toLocaleString()}` : `-$${Math.abs(trade.pnl).toLocaleString()}`}
                </td>
                <td className={cn("px-6 py-4 text-xs font-bold text-right", trade.returnPct > 0 ? "text-emerald-500" : "text-rose-500")}>
                  {trade.returnPct > 0 ? `+${trade.returnPct}%` : `${trade.returnPct}%`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderJournal = () => (
    <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
      {/* Calendar View */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800">June 2024</h2>
            <div className="flex gap-2">
              <button className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400"><ChevronDown className="rotate-90" size={18} /></button>
              <button className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400"><ChevronDown className="-rotate-90" size={18} /></button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-px bg-slate-100 border border-slate-100 rounded-lg overflow-hidden">
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
              <div key={day} className="bg-slate-50 py-2 text-center text-[10px] font-bold text-slate-400">{day}</div>
            ))}
            {Array.from({ length: 30 }).map((_, i) => {
              const day = i + 1;
              const dateStr = `2024-06-${day.toString().padStart(2, '0')}`;
              const isSelected = selectedDate === dateStr;
              const pnl = day === 28 ? 14742 : day % 5 === 0 ? -240 : day % 3 === 0 ? 450 : 0;
              
              return (
                <div 
                  key={i} 
                  onClick={() => setSelectedDate(dateStr)}
                  className={cn(
                    "bg-white min-h-[100px] p-2 cursor-pointer transition-all hover:bg-slate-50 relative group",
                    isSelected && "ring-2 ring-inset ring-indigo-500 z-10"
                  )}
                >
                  <span className={cn("text-xs font-bold", isSelected ? "text-indigo-600" : "text-slate-400")}>{day}</span>
                  {pnl !== 0 && (
                    <div className={cn(
                      "mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded",
                      pnl > 0 ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
                    )}>
                      {pnl > 0 ? `+$${pnl}` : `-$${Math.abs(pnl)}`}
                    </div>
                  )}
                  {day === 28 && (
                    <div className="mt-1 flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Daily Net P&L</div>
            <div className="text-2xl font-bold text-emerald-500">$14,742.00</div>
          </div>
          <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Trades Taken</div>
            <div className="text-2xl font-bold text-slate-800">3</div>
          </div>
          <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Win Rate</div>
            <div className="text-2xl font-bold text-slate-800">66.7%</div>
          </div>
        </div>
      </div>

      {/* Side Panel: Notes & Checklist */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm h-full flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-slate-800">Daily Notes</h3>
            <button className="text-indigo-600 text-xs font-bold hover:underline">Save</button>
          </div>
          
          <textarea 
            className="flex-1 w-full min-h-[200px] p-4 bg-slate-50 border border-slate-100 rounded-xl text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
            placeholder="How was your trading day? Any lessons learned?"
            defaultValue={journalEntries[selectedDate]?.notes || ""}
          />

          <div className="mt-8">
            <h3 className="text-sm font-bold text-slate-800 mb-4">Daily Checklist</h3>
            <div className="space-y-3">
              {["Pre-market prep", "Risk defined", "No revenge trading", "Journaled all trades"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 group cursor-pointer">
                  <div className={cn(
                    "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                    journalEntries[selectedDate]?.checklist.includes(item) 
                      ? "bg-indigo-600 border-indigo-600 text-white" 
                      : "border-slate-200 group-hover:border-indigo-400"
                  )}>
                    {journalEntries[selectedDate]?.checklist.includes(item) && <Plus size={14} className="rotate-45" />}
                  </div>
                  <span className={cn(
                    "text-sm",
                    journalEntries[selectedDate]?.checklist.includes(item) ? "text-slate-800 font-medium" : "text-slate-400"
                  )}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-50">
            <h3 className="text-sm font-bold text-slate-800 mb-4">Day's Trades</h3>
            <div className="space-y-3">
              {recentTrades.map((trade, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-white border border-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-800">
                      {trade.symbol[0]}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">{trade.symbol}</div>
                      <div className="text-[10px] text-slate-400">12:34 PM</div>
                    </div>
                  </div>
                  <div className={cn("text-xs font-bold", trade.pnl > 0 ? "text-emerald-500" : "text-rose-500")}>
                    {trade.pnl > 0 ? `+$${trade.pnl}` : `-$${Math.abs(trade.pnl)}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <SignedIn>
        <div className={cn("flex h-screen w-full overflow-hidden font-sans", isDarkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900")}>
          {/* Sidebar */}
          <aside className="w-64 bg-[#1a1b2e] border-r border-slate-800 flex flex-col shrink-0">
            <div className="p-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <TrendingUp size={20} className="text-white" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight uppercase">TradeZella</span>
              <button className="ml-auto text-slate-500 hover:text-white">
                <ChevronDown size={16} />
              </button>
            </div>

            <div className="px-4 mb-6">
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors font-semibold text-sm shadow-lg shadow-indigo-900/20">
                <Plus size={18} />
                Add Trade
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-2">
              <div onClick={() => setCurrentSection('dashboard')}>
                <SidebarItem icon={LayoutDashboard} label="Dashboard" active={currentSection === 'dashboard'} />
              </div>
              <div onClick={() => setCurrentSection('journal')}>
                <SidebarItem icon={BookOpen} label="Daily Journal" active={currentSection === 'journal'} />
              </div>
              <div onClick={() => setCurrentSection('trades')}>
                <SidebarItem icon={TrendingUp} label="Trades" active={currentSection === 'trades'} />
              </div>
              <div onClick={() => setCurrentSection('notebook')}>
                <SidebarItem icon={Notebook} label="Notebook" active={currentSection === 'notebook'} />
              </div>
              <div onClick={() => setCurrentSection('reports')}>
                <SidebarItem icon={FileText} label="Reports" badge="NEW" active={currentSection === 'reports'} />
              </div>
              <div onClick={() => setCurrentSection('playbooks')}>
                <SidebarItem icon={PlayCircle} label="Playbooks" badge="NEW" active={currentSection === 'playbooks'} />
              </div>
              <div className="my-4 border-t border-slate-800/50 mx-4" />
              <div onClick={() => setCurrentSection('progress')}>
                <SidebarItem icon={BarChart3} label="Progress Tracker" active={currentSection === 'progress'} />
              </div>
              <div onClick={() => setCurrentSection('replay')}>
                <SidebarItem icon={History} label="Trade Replay" active={currentSection === 'replay'} />
              </div>
              <div onClick={() => setCurrentSection('resources')}>
                <SidebarItem icon={HelpCircle} label="Resource Center" active={currentSection === 'resources'} />
              </div>
            </nav>

            <div className="p-4 mt-auto border-t border-slate-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserButton afterSignOutUrl="/" />
                <div className="flex flex-col cursor-pointer" onClick={() => setCurrentSection('settings')}>
                  <span className="text-xs font-semibold text-white">{user?.profile?.name || user?.email?.split('@')[0] || 'Trader'}</span>
                  <span className="text-[10px] text-slate-500">{user?.email || 'Free Plan'}</span>
                </div>
              </div>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 transition-colors"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
              <h1 className="text-xl font-bold text-slate-800">
                {currentSection === 'dashboard' ? 'Dashboard' : 
                 currentSection === 'journal' ? 'Daily Journal' : 
                 currentSection === 'trades' ? 'Trades' : 
                 currentSection === 'notebook' ? 'Notebook' : 
                 currentSection === 'reports' ? 'Reports' :
                 currentSection === 'playbooks' ? 'Playbooks' :
                 currentSection === 'progress' ? 'Progress Tracker' :
                 currentSection === 'replay' ? 'Trade Replay' :
                 currentSection === 'resources' ? 'Resource Center' :
                 'Settings'}
              </h1>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  <Search size={20} />
                </button>
                <div className="relative">
                  <button 
                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                    className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors relative"
                  >
                    <div className="w-2 h-2 bg-indigo-500 rounded-full absolute top-2 right-2 border-2 border-white" />
                    <HelpCircle size={20} className="rotate-180" />
                  </button>

                  <AnimatePresence>
                    {isNotificationsOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-100 shadow-xl z-50 overflow-hidden"
                      >
                        <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Notifications</h3>
                          <button className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800">Mark all as read</button>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                          {notifications.map(n => (
                            <div key={n.id} className="p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer">
                              <div className="flex justify-between items-start mb-1">
                                <span className="text-xs font-bold text-slate-800">{n.title}</span>
                                <span className="text-[10px] text-slate-400">{n.time}</span>
                              </div>
                              <p className="text-[11px] text-slate-500 leading-relaxed">{n.message}</p>
                            </div>
                          ))}
                        </div>
                        <div className="p-3 bg-slate-50 text-center">
                          <button className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider">View all notifications</button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <div className="h-8 w-[1px] bg-slate-200" />
                
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 cursor-pointer hover:bg-slate-100 transition-colors">
                  <Filter size={14} className="text-slate-500" />
                  <span className="text-xs font-medium text-slate-600">Filters</span>
                  <ChevronDown size={14} className="text-slate-400" />
                </div>
                
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 cursor-pointer hover:bg-slate-100 transition-colors">
                  <Calendar size={14} className="text-slate-500" />
                  <span className="text-xs font-medium text-slate-600">Date range</span>
                  <ChevronDown size={14} className="text-slate-400" />
                </div>

                <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-lg px-3 py-1.5 cursor-pointer hover:bg-indigo-100 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-xs font-medium text-indigo-700">Live Account</span>
                  <ChevronDown size={14} className="text-indigo-400" />
                </div>

                <div 
                  onClick={() => setCurrentSection('settings')}
                  className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center text-slate-500 border border-slate-200 cursor-pointer hover:bg-slate-200 transition-colors"
                >
                  {user?.profile?.avatar_url ? (
                    <img src={user.profile.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User size={18} />
                  )}
                </div>
              </div>
            </header>

            {/* Dashboard Grid */}
            <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
              {selectedTrade ? renderTradeDetail(selectedTrade) : (
                currentSection === 'dashboard' ? renderDashboard() : 
                currentSection === 'journal' ? renderJournal() : 
                currentSection === 'trades' ? renderTrades() : 
                currentSection === 'notebook' ? renderNotebook() :
                currentSection === 'reports' ? renderReports() :
                currentSection === 'playbooks' ? renderPlaybooks() :
                currentSection === 'progress' ? renderProgress() :
                currentSection === 'replay' ? renderReplay() :
                currentSection === 'resources' ? renderResources() :
                renderSettings()
              )}
            </div>
          </main>
          {/* Global Search Modal */}
          <AnimatePresence>
            {isSearchOpen && (
              <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
                >
                  <div className="p-4 border-b border-slate-100 flex items-center gap-4">
                    <Search size={20} className="text-slate-400" />
                    <input 
                      autoFocus
                      type="text" 
                      placeholder="Search trades, notes, playbooks..." 
                      className="flex-1 bg-transparent border-none focus:outline-none text-lg text-slate-800"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <div className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-400 uppercase">Esc</div>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto p-2">
                    {searchQuery ? (
                      <div className="p-4 text-center text-slate-400 text-sm italic">
                        Searching for "{searchQuery}"...
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Recent Searches</div>
                        <div className="p-3 hover:bg-slate-50 rounded-xl cursor-pointer flex items-center gap-3 group">
                          <History size={16} className="text-slate-300 group-hover:text-indigo-500" />
                          <span className="text-sm text-slate-600">AAPL Breakout Strategy</span>
                        </div>
                        <div className="p-3 hover:bg-slate-50 rounded-xl cursor-pointer flex items-center gap-3 group">
                          <History size={16} className="text-slate-300 group-hover:text-indigo-500" />
                          <span className="text-sm text-slate-600">NVDA Earnings Trade</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                    <div className="flex gap-4">
                      <div className="flex items-center gap-1">
                        <div className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[9px] font-bold text-slate-400">↑↓</div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Navigate</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[9px] font-bold text-slate-400">↵</div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Select</span>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">TradeZella Search</div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </SignedIn>

      <SignedOut>
        <div className="min-h-screen bg-[#080915] flex items-center justify-center p-6 relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative z-10"
          >
            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-indigo-600/20">
                <TrendingUp size={32} className="text-white" />
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">Welcome to TradeZella</h1>
              <p className="text-slate-400 text-sm leading-relaxed max-w-[280px]">
                The world's most advanced trading journal. Analyze your trades and master your mindset.
              </p>
            </div>

            <div className="space-y-4">
              <SignInButton mode="modal">
                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-12 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]">
                  Sign In to Dashboard
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="w-full bg-white/5 hover:bg-white/10 text-white h-12 rounded-xl font-bold transition-all border border-white/10 active:scale-[0.98]">
                  Create Account
                </button>
              </SignUpButton>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 text-center">
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-4">Trusted by 100k+ traders</p>
              <div className="flex justify-center gap-6 opacity-40">
                <div className="w-4 h-4 bg-white rounded-full" />
                <div className="w-12 h-4 bg-white rounded-md" />
                <div className="w-8 h-4 bg-white rounded-sm" />
              </div>
            </div>
          </motion.div>
        </div>
      </SignedOut>
    </>
  );

}
