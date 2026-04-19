import React, { useState } from 'react';
import {
  LayoutDashboard, Building2, CalendarDays, Wallet, Settings,
  Bell, Search, Menu, X, TrendingUp,
  CheckCircle2, Plus, Mail, ArrowRight, ToggleLeft, ToggleRight,
  Sun, Moon, ArrowUpRight, ArrowDownRight, MessageCircle, Bot,
  FileSpreadsheet, Send, FileOutput, Phone, Users,
  Filter, PieChart, BarChart2, Download, Package, AlertTriangle,
  LockKeyhole, LogOut, Trash2, ChevronLeft, ChevronRight
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// ==========================================
// TYPES & INTERFACES
// ==========================================
export interface AgentExtraction {
  type: string;
  pax: number;
  date: string;
  budget?: string;
  venueSuggestion: string;
}

export interface Inquiry {
  id: string;
  name: string;
  contact: string;
  source: string;
  time: string;
  status: string;
  rawMessage: string;
  agentExtraction: AgentExtraction;
}

export interface EventType {
  id: string;
  name: string;
  type: string;
  hall: string;
  date: string;
  time: string;
  status: string;
  pax: number;
  manager: string;
}

export interface Invoice {
  id: string;
  client: string;
  amount: string;
  status: string;
  date: string;
}

export interface InventoryItem {
  id: string;
  category: string;
  name: string;
  total: number;
  inUse: number;
}

export interface Capacity {
  banquet: number | string;
  theatre: number | string;
}

export interface Venue {
  id: string;
  name: string;
  status: string;
  bookedBy?: string;
  price: string;
  capacity: Capacity;
}

export interface NavItem {
  id: string;
  icon: LucideIcon;
  label: string;
}

// ==========================================
// INITIAL MOCK DATA
// ==========================================
const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: "INQ-901", name: "Samantha Perera", contact: "+94 77 123 4567",
    source: "WhatsApp", time: "10 mins ago", status: "New",
    rawMessage: "Hi, I'm looking to book a hall for my wedding reception. It will be around 300 guests. We are looking at December 12th. Our budget is around 2.5 Million LKR.",
    agentExtraction: { type: "Wedding Reception", pax: 300, date: "2026-12-12", budget: "LKR 2,500,000", venueSuggestion: "Grand Ballroom" }
  },
  {
    id: "INQ-902", name: "Dialog Axiata (HR)", contact: "hr.events@dialog.lk",
    source: "Web Form", time: "1 hour ago", status: "Drafting",
    rawMessage: "We need a venue for our annual corporate townhall. Morning session with lunch. Expecting 120 people. Need projector and mics.",
    agentExtraction: { type: "Corporate Townhall", pax: 120, date: "Flexible", budget: "Standard Corporate", venueSuggestion: "Lotus Pavilion" }
  }
];

const INITIAL_EVENTS: EventType[] = [
  { id: "EVT-4401", name: "Perera-Silva Wedding", type: "Wedding", hall: "Grand Ballroom", date: "May 15, 2026", time: "16:00 - 23:00", status: "Setup", pax: 450, manager: "K. Alwis" },
  { id: "EVT-4402", name: "TechCorp Annual Summit", type: "Conference", hall: "Lotus Pavilion", date: "May 15, 2026", time: "09:00 - 17:00", status: "Live", pax: 200, manager: "S. Silva" },
  { id: "EVT-4403", name: "Fernando Reception", type: "Reception", hall: "Orchid Room", date: "May 20, 2026", time: "19:00 - 00:00", status: "Planning", pax: 150, manager: "M. Perera" },
];

const INITIAL_INVOICES: Invoice[] = [
  { id: "INV-2041", client: "TechCorp Inc.", amount: "LKR 2,450,000", status: "Paid", date: "May 10" },
  { id: "INV-2042", client: "Fernando Family", amount: "LKR 1,800,000", status: "Pending", date: "May 12" },
  { id: "INV-2043", client: "Perera-Silva", amount: "LKR 3,200,000", status: "Overdue", date: "May 01" },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: "AST-001", category: "Furniture", name: "Round Tables (10 Pax)", total: 100, inUse: 65 },
  { id: "AST-002", category: "Furniture", name: "Banquet Chairs", total: 1000, inUse: 650 },
  { id: "AST-003", category: "AV Equipment", name: "4K Projectors", total: 3, inUse: 4 }, // Conflict
  { id: "AST-004", category: "AV Equipment", name: "Wireless Mics", total: 20, inUse: 18 },
  { id: "AST-005", category: "Linens", name: "Gold Chair Bows", total: 500, inUse: 450 },
];

const INITIAL_VENUES: Venue[] = [
  { id: "VEN-1", name: 'Grand Ballroom', status: 'Available', price: 'LKR 850,000 / day', capacity: { banquet: 600, theatre: 900 } },
  { id: "VEN-2", name: 'Orchid Room', status: 'Booked', bookedBy: 'Fernando Reception', price: 'LKR 350,000 / day', capacity: { banquet: 150, theatre: 250 } },
  { id: "VEN-3", name: 'Lotus Pavilion', status: 'Available', price: 'LKR 400,000 / day', capacity: { banquet: 250, theatre: 400 } }
];

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Command Center' },
  { id: 'inquiries', icon: Bot, label: 'AI Inquiries Inbox' },
  { id: 'quotations', icon: FileSpreadsheet, label: 'Quotation Builder' },
  { id: 'venues', icon: Building2, label: 'Banquet Venues' },
  { id: 'events', icon: CalendarDays, label: 'Event Master' },
  { id: 'inventory', icon: Package, label: 'Inventory & Assets' },
  { id: 'finance', icon: Wallet, label: 'Finance & Billing' },
  { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
  { id: 'settings', icon: Settings, label: 'Global Settings' },
];

// ==========================================
// SHARED COMPONENTS
// ==========================================

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

const Toast = ({ message, isVisible, onClose }: ToastProps) => {
  if (!isVisible) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-4 z-[100] border border-slate-700 dark:border-slate-200">
      <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600" />
      <span className="font-medium text-sm whitespace-nowrap">{message}</span>
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100"><X className="w-4 h-4" /></button>
    </div>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// AUTHENTICATION VIEW
// ==========================================

interface LoginViewProps {
  onLogin: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

const LoginView = ({ onLogin, isDarkMode, setIsDarkMode }: LoginViewProps) => {
  const [email, setEmail] = useState('admin@smartlife.com');
  const [password, setPassword] = useState('admin');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setTimeout(() => {
      if (email === 'admin@smartlife.com' && password === 'admin') {
        onLogin();
      } else {
        setError('Invalid credentials. Use admin@smartlife.com / admin');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-300 p-4">
      <div className="absolute top-6 right-6">
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-3 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-[2rem] shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-500">
        <div className="p-8 text-center bg-blue-600">
           <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 backdrop-blur-sm shadow-inner"><Building2 className="w-8 h-8 text-white" /></div>
           <h1 className="text-2xl font-bold text-white tracking-tight">SMARTLIFE EVENTS</h1>
           <p className="text-blue-100 text-sm mt-1.5 font-medium">Enterprise Command Center</p>
        </div>
        <div className="p-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Staff Authentication</h2>
          {error && <div className="mb-6 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 text-sm rounded-xl font-medium flex items-center gap-2"><AlertTriangle className="w-4 h-4 flex-shrink-0" /> {error}</div>}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Work Email</label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Password</label>
              </div>
              <div className="relative">
                <LockKeyhole className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              </div>
            </div>
            <button type="submit" disabled={isLoading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2">
              {isLoading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : 'Secure Log In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// ADMIN VIEWS
// ==========================================

interface CalendarWidgetProps {
  showToast: (msg: string) => void;
}

const CalendarWidget = ({ showToast }: CalendarWidgetProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 3, 1)); // Defaulting to April 2026

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const startDay = currentMonth.getDay();
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();

  // Pseudo-random availability status for demonstration
  const getStatus = (day: number) => {
    const seed = day + currentMonth.getMonth();
    if (seed % 7 === 0 || seed % 13 === 0) return 'red'; // Full
    if (seed % 4 === 0 || seed % 5 === 0) return 'orange'; // Limited
    return 'green'; // Available
  };

  const getStatusColor = (status: string) => {
    if (status === 'red') return 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]';
    if (status === 'orange') return 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]';
    return 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]';
  };

  const getStatusText = (status: string) => {
    if (status === 'red') return 'Full Capacity';
    if (status === 'orange') return 'Limited Availability';
    return 'Available Space';
  };

  const handleDayClick = (day: number, status: string) => {
    showToast(`${monthNames[currentMonth.getMonth()]} ${day}: ${getStatusText(status)}`);
  };

  const blanks = Array(startDay).fill(null);
  const dates = Array.from({length: daysInMonth}, (_, i) => i + 1);

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col h-full min-h-[350px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <div className="flex gap-2 text-slate-500 dark:text-slate-400">
          <button onClick={prevMonth} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"><ChevronLeft className="w-5 h-5" /></button>
          <button onClick={nextMonth} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_4px_rgba(16,185,129,0.6)]"></span> Available</div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_4px_rgba(245,158,11,0.6)]"></span> Limited</div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_4px_rgba(239,68,68,0.6)]"></span> Full</div>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center mb-2">
        {days.map(d => <div key={d} className="text-xs font-bold text-slate-400">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2 text-center">
        {blanks.map((_, i) => <div key={`blank-${i}`} className="aspect-square"></div>)}
        {dates.map(d => {
          const status = getStatus(d);
          return (
            <div
              key={d}
              onClick={() => handleDayClick(d, status)}
              className="relative aspect-square flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl cursor-pointer transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-600 group"
            >
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{d}</span>
              <span className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${getStatusColor(status)}`}></span>
            </div>
          )
        })}
      </div>
    </div>
  );
};

interface DashboardViewProps {
  setActiveView: (view: string) => void;
  showToast: (msg: string) => void;
}

const DashboardView = ({ setActiveView, showToast }: DashboardViewProps) => {
  const stats = [
    { title: "MTD Revenue", value: "LKR 12.4M", trend: "+14.5%", trendUp: true, icon: Wallet, colorStyle: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10" },
    { title: "Active Inquiries", value: "24", trend: "+5 New", trendUp: true, icon: Bot, colorStyle: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10" },
    { title: "Proposals Pending", value: "LKR 8.2M", trend: "-2.1%", trendUp: false, icon: FileSpreadsheet, colorStyle: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10" }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Admin Command Center</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Property overview and operational alerts.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Section: Stats & Alerts */}
        <div className="xl:col-span-2 space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className={`bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between hover:shadow-md transition-all`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl ${stat.colorStyle}`}><Icon className="w-6 h-6" /></div>
                    <span className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-md ${stat.trendUp ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10' : 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10'}`}>
                      {stat.trendUp ? <ArrowUpRight className="w-4 h-4"/> : <ArrowDownRight className="w-4 h-4"/>} {stat.trend}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">{stat.title}</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{stat.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Agent Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 dark:bg-slate-950 rounded-2xl p-6 shadow-xl relative overflow-hidden border border-slate-800 flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none"></div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2"><Bot className="w-5 h-5 text-blue-400" /> Sales Agent parsed 3 new leads</h2>
                  <p className="text-sm text-slate-400 mt-1">2 from WhatsApp, 1 from Website.</p>
                </div>
                <button onClick={() => setActiveView('inquiries')} className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg font-bold transition-colors flex items-center gap-2 text-sm whitespace-nowrap">
                  Review Inbox <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-red-50 dark:bg-red-500/10 rounded-2xl p-6 border border-red-200 dark:border-red-500/30 flex flex-col justify-center">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                <div>
                  <h2 className="text-lg font-bold text-red-800 dark:text-red-400 flex items-center gap-2"><AlertTriangle className="w-5 h-5" /> Inventory Conflict</h2>
                  <p className="text-sm text-red-600 dark:text-red-300 mt-1">May 15: 4K Projectors overbooked.</p>
                </div>
                <button onClick={() => setActiveView('inventory')} className="bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-lg font-bold transition-colors flex items-center gap-2 text-sm whitespace-nowrap">
                  Resolve <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: Interactive Calendar */}
        <div className="xl:col-span-1">
          <CalendarWidget showToast={showToast} />
        </div>
      </div>
    </div>
  );
};

interface InquiriesViewProps {
  setActiveView: (view: string) => void;
  setSelectedLead: (lead: Inquiry) => void;
  inquiries: Inquiry[];
}

const InquiriesView = ({ setActiveView, setSelectedLead, inquiries }: InquiriesViewProps) => {
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry>(inquiries[0]);

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">AI Inquiries Inbox</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Raw client messages automatically parsed into actionable data.</p>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        <div className="w-1/3 flex flex-col gap-3 overflow-y-auto pr-2">
          {inquiries.map(inq => (
            <div key={inq.id} onClick={() => setSelectedInquiry(inq)} className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedInquiry.id === inq.id ? 'bg-blue-50 border-blue-300 dark:bg-blue-900/20 dark:border-blue-700 shadow-sm' : 'bg-white border-slate-200 hover:border-blue-200 dark:bg-slate-800 dark:border-slate-700'}`}>
              <div className="flex justify-between items-start mb-2"><span className="font-bold text-slate-900 dark:text-white">{inq.name}</span><span className="text-xs font-medium text-slate-500 dark:text-slate-400">{inq.time}</span></div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mb-2">
                {inq.source === 'WhatsApp' ? <MessageCircle className="w-3 h-3 text-green-500" /> : <Mail className="w-3 h-3 text-blue-500" />} {inq.source}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{inq.rawMessage}</p>
            </div>
          ))}
        </div>

        <div className="w-2/3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col shadow-sm">
          <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 rounded-t-2xl">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedInquiry.name}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-1"><Phone className="w-4 h-4" /> {selectedInquiry.contact}</p>
            </div>
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 text-xs font-bold uppercase tracking-wider rounded-full">Status: {selectedInquiry.status}</span>
          </div>
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            <div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2"><MessageCircle className="w-4 h-4" /> Original Message</h3>
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl text-slate-700 dark:text-slate-300 text-sm leading-relaxed border border-slate-100 dark:border-slate-800">"{selectedInquiry.rawMessage}"</div>
            </div>
            <div className="relative">
              <div className="absolute -left-2 top-2 w-1 h-full bg-blue-500 rounded-full"></div>
              <div className="pl-4">
                <h3 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Bot className="w-4 h-4" /> Agent Extracted Data</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm"><p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Event Type</p><p className="font-bold text-slate-900 dark:text-white">{selectedInquiry.agentExtraction.type}</p></div>
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm"><p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Estimated Pax</p><p className="font-bold text-slate-900 dark:text-white flex items-center gap-2"><Users className="w-4 h-4 text-slate-400" /> {selectedInquiry.agentExtraction.pax}</p></div>
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm"><p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Target Date</p><p className="font-bold text-slate-900 dark:text-white flex items-center gap-2"><CalendarDays className="w-4 h-4 text-slate-400" /> {selectedInquiry.agentExtraction.date}</p></div>
                  <div className="bg-emerald-50 dark:bg-emerald-500/10 p-3 rounded-lg border border-emerald-200 dark:border-emerald-500/30"><p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mb-1">System Venue Suggestion</p><p className="font-bold text-emerald-800 dark:text-emerald-300">{selectedInquiry.agentExtraction.venueSuggestion}</p></div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-b-2xl">
            <button onClick={() => { setSelectedLead(selectedInquiry); setActiveView('quotations'); }} className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 dark:hover:bg-slate-200 flex items-center justify-center gap-2 shadow-lg"><FileSpreadsheet className="w-5 h-5" /> Generate Quotation</button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface QuotationViewProps {
  selectedLead: Inquiry | null;
  showToast: (msg: string) => void;
}

const QuotationView = ({ selectedLead, showToast }: QuotationViewProps) => {
  const [quoteState, setQuoteState] = useState(
    selectedLead ? { client: selectedLead.name, contact: selectedLead.contact, venue: selectedLead.agentExtraction.venueSuggestion, pax: selectedLead.agentExtraction.pax, packagePrice: 6500, venuePrice: 850000 } : { client: "", contact: "", venue: "Grand Ballroom", pax: 100, packagePrice: 5000, venuePrice: 500000 }
  );

  const subtotal = (quoteState.pax * quoteState.packagePrice) + quoteState.venuePrice;
  const taxes = subtotal * 0.18;
  const total = subtotal + taxes;

  const formatCurrency = (num: number) => new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR' }).format(num);

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Quotation Builder</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Draft a proposal and share directly via WhatsApp or Email.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
          <h3 className="font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">Client & Event Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Client Name</label><input type="text" value={quoteState.client} onChange={e => setQuoteState({...quoteState, client: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500" /></div>
            <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Contact Info</label><input type="text" value={quoteState.contact} onChange={e => setQuoteState({...quoteState, contact: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500" /></div>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3 pt-2">Pricing Structure</h3>
          <div className="space-y-4">
            <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Venue Rental (LKR)</label><input type="number" value={quoteState.venuePrice} onChange={e => setQuoteState({...quoteState, venuePrice: Number(e.target.value)})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Guest Pax</label><input type="number" value={quoteState.pax} onChange={e => setQuoteState({...quoteState, pax: Number(e.target.value)})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500" /></div>
              <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">F&B Per Pax (LKR)</label><input type="number" value={quoteState.packagePrice} onChange={e => setQuoteState({...quoteState, packagePrice: Number(e.target.value)})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500" /></div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center">
            <h3 className="text-center font-serif text-2xl text-slate-900 dark:text-white mb-6">Proposal Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-600 dark:text-slate-400"><span>{quoteState.venue} Rental</span><span>{formatCurrency(quoteState.venuePrice)}</span></div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400"><span>Food & Beverage ({quoteState.pax} Pax)</span><span>{formatCurrency(quoteState.pax * quoteState.packagePrice)}</span></div>
              <div className="border-t border-slate-200 dark:border-slate-700 pt-3 flex justify-between text-slate-600 dark:text-slate-400"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400"><span>Taxes & Fees (18%)</span><span>{formatCurrency(taxes)}</span></div>
              <div className="border-t-2 border-slate-900 dark:border-white pt-3 flex justify-between font-bold text-lg text-slate-900 dark:text-white"><span>Grand Total</span><span>{formatCurrency(total)}</span></div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
             <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2"><Send className="w-4 h-4"/> Share with Client</h3>
             <div className="flex flex-col gap-3">
               <button onClick={() => showToast(`Proposal sent via WhatsApp!`)} className="w-full bg-[#25D366] hover:bg-[#1ebd5c] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all"><MessageCircle className="w-5 h-5" /> Send via WhatsApp</button>
               <button onClick={() => showToast(`Proposal sent via Email!`)} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all"><Mail className="w-5 h-5" /> Send via Email</button>
               <button className="w-full bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"><FileOutput className="w-5 h-5" /> Download PDF Preview</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface VenuesViewProps {
  venues: Venue[];
  setVenues: (venues: Venue[]) => void;
  showToast: (msg: string) => void;
}

const VenuesView = ({ venues, setVenues, showToast }: VenuesViewProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newVenue, setNewVenue] = useState({ name: '', price: '', banquet: '', theatre: '' });

  const handleAddVenue = (e: React.FormEvent) => {
    e.preventDefault();
    const venueObj: Venue = {
      id: `VEN-${Date.now()}`,
      name: newVenue.name,
      status: 'Available',
      price: `LKR ${newVenue.price} / day`,
      capacity: { banquet: Number(newVenue.banquet), theatre: Number(newVenue.theatre) }
    };
    setVenues([...venues, venueObj]);
    setIsModalOpen(false);
    setNewVenue({ name: '', price: '', banquet: '', theatre: '' });
    showToast("New Venue added successfully!");
  };

  const handleDelete = (id: string) => {
    setVenues(venues.filter(v => v.id !== id));
    showToast("Venue removed from inventory.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Banquet Venues Inventory</h1>
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-bold transition-colors flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add New Venue
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {venues.map((venue) => (
          <div key={venue.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col relative group">
            <button onClick={() => handleDelete(venue.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" title="Delete Venue"><Trash2 className="w-4 h-4" /></button>
            <h3 className="font-bold text-xl text-slate-900 dark:text-white pr-6">{venue.name}</h3>
            <p className="text-blue-600 dark:text-blue-400 font-bold text-sm mt-1">{venue.price}</p>
            <div className="mt-4 flex gap-4 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1"><Users className="w-4 h-4"/> Banquet: {venue.capacity.banquet}</span>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${venue.status === 'Available' ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400'}`}>
                {venue.status} {venue.bookedBy && `- ${venue.bookedBy}`}
              </span>
            </div>
          </div>
        ))}
        {venues.length === 0 && <div className="col-span-3 text-center py-12 text-slate-500">No venues found. Add a venue to get started.</div>}
      </div>

      {/* Add Venue Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Banquet Venue">
        <form onSubmit={handleAddVenue} className="space-y-4">
          <div><label className="block text-xs font-bold text-slate-500 mb-1">Venue Name</label><input required type="text" value={newVenue.name} onChange={e=>setNewVenue({...newVenue, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" /></div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1">Price per Day (LKR)</label><input required type="number" value={newVenue.price} onChange={e=>setNewVenue({...newVenue, price: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold text-slate-500 mb-1">Banquet Pax</label><input required type="number" value={newVenue.banquet} onChange={e=>setNewVenue({...newVenue, banquet: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" /></div>
            <div><label className="block text-xs font-bold text-slate-500 mb-1">Theatre Pax</label><input required type="number" value={newVenue.theatre} onChange={e=>setNewVenue({...newVenue, theatre: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" /></div>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg mt-4 transition-colors">Save Venue</button>
        </form>
      </Modal>
    </div>
  );
};

interface EventMasterViewProps {
  events: EventType[];
  showToast: (msg: string) => void;
}

const EventMasterView = ({ events, showToast }: EventMasterViewProps) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Event Master</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Comprehensive list of all upcoming and active events.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm text-sm"><Filter className="w-4 h-4" /> Filter</button>
          <button onClick={() => showToast("BEO Generator Opened")} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-bold transition-colors flex items-center gap-2 shadow-sm text-sm"><Plus className="w-4 h-4" /> Create BEO</button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Event Name & ID</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Date & Venue</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Pax & Type</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Status</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {events.map(event => (
                <tr key={event.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4"><p className="font-bold text-slate-900 dark:text-white">{event.name}</p><p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{event.id}</p></td>
                  <td className="p-4"><p className="text-slate-700 dark:text-slate-300 font-medium">{event.date}</p><p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{event.hall} ({event.time})</p></td>
                  <td className="p-4"><p className="text-slate-700 dark:text-slate-300 font-medium">{event.pax} Guests</p><p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{event.type}</p></td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      event.status === 'Live' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' :
                      event.status === 'Setup' ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800' :
                      'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}>{event.status}</span>
                  </td>
                  <td className="p-4 text-right"><button onClick={() => showToast(`Opening BEO for ${event.id}`)} className="text-blue-600 dark:text-blue-400 hover:underline font-medium text-sm">View BEO</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

interface InventoryViewProps {
  inventory: InventoryItem[];
  setInventory: (items: InventoryItem[]) => void;
  showToast: (msg: string) => void;
}

const InventoryView = ({ inventory, setInventory, showToast }: InventoryViewProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', category: 'Furniture', total: '' });

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const itemObj: InventoryItem = {
      id: `AST-00${inventory.length + 1}`,
      category: newItem.category,
      name: newItem.name,
      total: Number(newItem.total),
      inUse: 0,
    };
    setInventory([...inventory, itemObj]);
    setIsModalOpen(false);
    setNewItem({ name: '', category: 'Furniture', total: '' });
    showToast("Asset added to inventory!");
  };

  const handleDelete = (id: string) => {
    setInventory(inventory.filter(i => i.id !== id));
    showToast("Asset deleted permanently.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Inventory & Asset Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Live tracking of physical assets against booked BEOs.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-bold transition-colors flex items-center gap-2 shadow-sm text-sm">
          <Plus className="w-4 h-4" /> Add Asset
        </button>
      </div>

      {inventory.some(i => (i.total - i.inUse) < 0) && (
        <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 p-4 rounded-xl flex items-start gap-3 shadow-sm">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-sm font-bold text-red-800 dark:text-red-300">Operations Agent Warning</h4>
            <p className="text-sm text-red-700 dark:text-red-400 mt-1">You have overbooked items causing a conflict across multiple events. Review the highlighted items below.</p>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Asset Name</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Category</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Total Owned</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Reserved</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Status</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {inventory.map(item => {
                const availability = item.total - item.inUse;
                let status = 'Healthy';
                if (availability < 0) status = 'Conflict';
                else if (availability <= 2) status = 'Low Stock';

                return (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{item.name} <span className="block text-xs font-normal text-slate-400">{item.id}</span></td>
                    <td className="p-4 text-slate-700 dark:text-slate-300 font-medium">{item.category}</td>
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{item.total}</td>
                    <td className="p-4">
                      <span className={`font-bold ${availability < 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-white'}`}>{item.inUse}</span>
                      <span className="text-slate-500 dark:text-slate-400 text-xs ml-1">assigned</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                        status === 'Healthy' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' :
                        status === 'Conflict' ? 'bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800' :
                        'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                      }`}>{status}</span>
                    </td>
                    <td className="p-4">
                       <button onClick={() => handleDelete(item.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                );
              })}
              {inventory.length === 0 && <tr><td colSpan={6} className="text-center p-8 text-slate-500">No assets in inventory.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Asset Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Inventory Asset">
        <form onSubmit={handleAddItem} className="space-y-4">
          <div><label className="block text-xs font-bold text-slate-500 mb-1">Asset Name</label><input required type="text" value={newItem.name} onChange={e=>setNewItem({...newItem, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" placeholder="e.g. Stage Lights" /></div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1">Category</label>
            <select value={newItem.category} onChange={e=>setNewItem({...newItem, category: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500">
              <option>Furniture</option><option>AV Equipment</option><option>Linens</option><option>Decor</option>
            </select>
          </div>
          <div><label className="block text-xs font-bold text-slate-500 mb-1">Total Quantity Owned</label><input required type="number" value={newItem.total} onChange={e=>setNewItem({...newItem, total: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" min="1" /></div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg mt-4 transition-colors">Add to Inventory</button>
        </form>
      </Modal>
    </div>
  );
};

interface FinanceViewProps {
  invoices: Invoice[];
  showToast: (msg: string) => void;
}

const FinanceView = ({ invoices, showToast }: FinanceViewProps) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Finance & Billing</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Track invoices, deposits, and outstanding balances.</p>
        </div>
        <button onClick={() => showToast("Invoice Generator Opened")} className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold transition-colors flex items-center gap-2 shadow-sm text-sm"><Plus className="w-4 h-4" /> Create Invoice</button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Invoice ID</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Client / Event</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Amount</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Due Date</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Status</th>
                <th className="p-4 font-bold text-slate-600 dark:text-slate-300 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {invoices.map(inv => (
                <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{inv.id}</td>
                  <td className="p-4 text-slate-700 dark:text-slate-300 font-medium">{inv.client}</td>
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{inv.amount}</td>
                  <td className="p-4 text-slate-500 dark:text-slate-400">{inv.date}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      inv.status === 'Paid' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' :
                      inv.status === 'Pending' ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800' :
                      'bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800'
                    }`}>{inv.status}</span>
                  </td>
                  <td className="p-4 flex justify-end gap-3">
                    <button onClick={() => showToast(`Reminder sent to ${inv.client}`)} className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400"><Mail className="w-4 h-4" /></button>
                    <button onClick={() => showToast(`Downloading PDF for ${inv.id}`)} className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400"><Download className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AnalyticsView = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Business Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">High-level performance metrics for the property.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-2 mb-6"><PieChart className="w-5 h-5 text-blue-500" /><h3 className="font-bold text-slate-900 dark:text-white">Venue Utilization (MTD)</h3></div>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-1.5"><span className="text-slate-600 dark:text-slate-300 font-medium">Grand Ballroom</span><span className="font-bold text-slate-900 dark:text-white">85%</span></div>
              <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-blue-600 rounded-full" style={{width: '85%'}}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1.5"><span className="text-slate-600 dark:text-slate-300 font-medium">Lotus Pavilion</span><span className="font-bold text-slate-900 dark:text-white">62%</span></div>
              <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{width: '62%'}}></div></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1.5"><span className="text-slate-600 dark:text-slate-300 font-medium">Orchid Room</span><span className="font-bold text-slate-900 dark:text-white">40%</span></div>
              <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-blue-400 rounded-full" style={{width: '40%'}}></div></div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-6"><BarChart2 className="w-5 h-5 text-emerald-500" /><h3 className="font-bold text-slate-900 dark:text-white">Revenue by Segment</h3></div>
          <div className="flex-1 flex items-end gap-4 mt-4 px-4 pb-2">
            <div className="flex-1 bg-slate-50 dark:bg-slate-900/50 rounded-t-xl relative flex justify-center group h-[180px]"><div className="absolute bottom-0 w-full bg-emerald-500 rounded-t-xl transition-all group-hover:opacity-90" style={{height: '80%'}}></div><span className="absolute -bottom-6 text-xs font-bold text-slate-500 dark:text-slate-400">Weddings</span><span className="absolute top-2 text-xs font-bold text-emerald-900 dark:text-emerald-100">8.5M</span></div>
            <div className="flex-1 bg-slate-50 dark:bg-slate-900/50 rounded-t-xl relative flex justify-center group h-[180px]"><div className="absolute bottom-0 w-full bg-emerald-400 rounded-t-xl transition-all group-hover:opacity-90" style={{height: '60%'}}></div><span className="absolute -bottom-6 text-xs font-bold text-slate-500 dark:text-slate-400">Corporate</span><span className="absolute top-10 text-xs font-bold text-emerald-900 dark:text-emerald-100">6.2M</span></div>
            <div className="flex-1 bg-slate-50 dark:bg-slate-900/50 rounded-t-xl relative flex justify-center group h-[180px]"><div className="absolute bottom-0 w-full bg-emerald-300 rounded-t-xl transition-all group-hover:opacity-90" style={{height: '35%'}}></div><span className="absolute -bottom-6 text-xs font-bold text-slate-500 dark:text-slate-400">Social</span><span className="absolute top-24 text-xs font-bold text-emerald-900 dark:text-emerald-100">2.1M</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SettingsViewProps {
  showToast: (msg: string) => void;
}

const SettingsView = ({ showToast }: SettingsViewProps) => {
  const [toggles, setToggles] = useState<Record<string, boolean>>({ vat: true, svc: true, ai: true, autoReminder: false });
  const handleToggle = (key: string) => {
    setToggles({...toggles, [key]: !toggles[key]});
    showToast(`Setting ${!toggles[key] ? 'enabled' : 'disabled'} successfully.`);
  };

  return (
    <div className="max-w-3xl space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Global Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage platform configuration and agent rules.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50"><h2 className="font-bold text-slate-800 dark:text-white">Financial & Taxes</h2></div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between"><div><p className="font-bold text-slate-900 dark:text-white text-sm">Apply VAT (18%)</p><p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Automatically add VAT to all generated invoices.</p></div><button onClick={() => handleToggle('vat')}>{toggles.vat ? <ToggleRight className="w-10 h-10 text-blue-600" /> : <ToggleLeft className="w-10 h-10 text-slate-300 dark:text-slate-600" />}</button></div>
          <div className="flex items-center justify-between"><div><p className="font-bold text-slate-900 dark:text-white text-sm">Apply Service Charge (10%)</p><p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Add mandatory service charge to F&B packages.</p></div><button onClick={() => handleToggle('svc')}>{toggles.svc ? <ToggleRight className="w-10 h-10 text-blue-600" /> : <ToggleLeft className="w-10 h-10 text-slate-300 dark:text-slate-600" />}</button></div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// SHELL COMPONENTS (Sidebar & Header)
// ==========================================

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  activeView: string;
  setActiveView: (val: string) => void;
  onLogout: () => void;
}

const Sidebar = ({ isOpen, setIsOpen, activeView, setActiveView, onLogout }: SidebarProps) => (
  <>
    {isOpen && <div className="fixed inset-0 bg-slate-900/80 z-40 lg:hidden" onClick={() => setIsOpen(false)} />}
    <div className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 dark:bg-slate-950 text-slate-300 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} flex flex-col h-screen border-r border-transparent dark:border-slate-800`}>
      <div className="flex items-center justify-between p-5 border-b border-slate-800">
        <div className="flex items-center gap-2"><div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"><Building2 className="text-white w-5 h-5" /></div><span className="text-xl font-bold text-white tracking-tight">SMARTLIFE</span></div>
        <button onClick={() => setIsOpen(false)} className="lg:hidden"><X className="w-6 h-6" /></button>
      </div>
      <div className="px-5 py-3 border-b border-slate-800"><span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Admin Workspace</span></div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <li key={item.id}>
                <button onClick={() => { setActiveView(item.id); setIsOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm ${isActive ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800 dark:hover:bg-slate-800/50 hover:text-white font-medium text-slate-400'}`}>
                  <Icon className="w-4 h-4" /> {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="p-5 border-t border-slate-800 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold text-sm">AM</div>
            <div className="flex flex-col"><span className="text-sm font-bold text-white leading-tight">Admin User</span><span className="text-[10px] text-slate-400 uppercase tracking-wider">Property Manager</span></div>
          </div>
          <button onClick={onLogout} className="p-2 text-slate-500 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"><LogOut className="w-5 h-5" /></button>
      </div>
    </div>
  </>
);

interface HeaderProps {
  setIsOpen: (val: boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  showToast: (msg: string) => void;
}

const Header = ({ setIsOpen, isDarkMode, setIsDarkMode, showToast }: HeaderProps) => (
  <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-16 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 transition-colors">
    <div className="flex items-center gap-4">
      <button onClick={() => setIsOpen(true)} className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"><Menu className="w-6 h-6" /></button>
      <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-lg w-96 transition-colors">
        <Search className="w-5 h-5 text-slate-400" />
        <input type="text" placeholder="Search inquiries, inventory, events..." className="bg-transparent border-none outline-none ml-2 w-full text-sm text-slate-900 dark:text-white placeholder-slate-400" />
      </div>
    </div>
    <div className="flex items-center gap-3">
      <button onClick={() => { setIsDarkMode(!isDarkMode); showToast(isDarkMode ? "Light Mode enabled" : "Dark Mode enabled"); }} className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
        {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
      <button className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors relative">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
      </button>
    </div>
  </header>
);

// ==========================================
// MAIN APP
// ==========================================

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Data States
  const [inquiries] = useState<Inquiry[]>(INITIAL_INQUIRIES);
  const [selectedLead, setSelectedLead] = useState<Inquiry | null>(null);
  const [events] = useState<EventType[]>(INITIAL_EVENTS);
  const [invoices] = useState<Invoice[]>(INITIAL_INVOICES);

  // Customization Tool States (Fully CRUD operational)
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [venues, setVenues] = useState<Venue[]>(INITIAL_VENUES);

  const [toast, setToast] = useState({ visible: false, message: '' });
  const showToast = (message: string) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 3000);
  };

  const renderAdminView = () => {
    switch (activeView) {
      case 'dashboard': return <DashboardView setActiveView={setActiveView} showToast={showToast} />;
      case 'inquiries': return <InquiriesView inquiries={inquiries} setActiveView={setActiveView} setSelectedLead={setSelectedLead} />;
      case 'quotations': return <QuotationView selectedLead={selectedLead} showToast={showToast} />;
      case 'venues': return <VenuesView venues={venues} setVenues={setVenues} showToast={showToast} />;
      case 'events': return <EventMasterView events={events} showToast={showToast} />;
      case 'inventory': return <InventoryView inventory={inventory} setInventory={setInventory} showToast={showToast} />;
      case 'finance': return <FinanceView invoices={invoices} showToast={showToast} />;
      case 'analytics': return <AnalyticsView />;
      case 'settings': return <SettingsView showToast={showToast} />;
      default: return <div className="text-center p-10 dark:text-white">Module Not Found</div>;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className={`${isDarkMode ? 'dark' : ''}`}>
        <LoginView onLogin={() => { setIsAuthenticated(true); showToast("Logged in successfully. Welcome back!"); }} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        <Toast message={toast.message} isVisible={toast.visible} onClose={() => setToast({ ...toast, visible: false })} />
      </div>
    );
  }

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} activeView={activeView} setActiveView={setActiveView} onLogout={() => { setIsAuthenticated(false); showToast("You have been securely logged out."); }} />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          <Header setIsOpen={setIsSidebarOpen} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} showToast={showToast} />
          <main className="flex-1 overflow-y-auto p-4 lg:p-8">
            {renderAdminView()}
          </main>
          <Toast message={toast.message} isVisible={toast.visible} onClose={() => setToast({ ...toast, visible: false })} />
        </div>
      </div>
    </div>
  );
}
