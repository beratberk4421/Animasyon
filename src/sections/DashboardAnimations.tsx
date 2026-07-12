import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, ShoppingBag, TrendingUp, Settings,
  Bell,
  ArrowUpRight, ArrowDownRight,
  Package, DollarSign, BarChart3, Activity, Menu, X
} from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const dashboardMeta: SectionMeta = { id: 'dashboard', label: 'Paneller', Icon: LayoutDashboard, color: '#8b5cf6' };

/* ── Admin Panel ── */
function AdminPanelDemo() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Panel', icon: LayoutDashboard },
    { id: 'orders', label: 'Siparişler', icon: ShoppingBag },
    { id: 'users', label: 'Kullanıcılar', icon: Users },
    { id: 'products', label: 'Ürünler', icon: Package },
    { id: 'settings', label: 'Ayarlar', icon: Settings },
  ];

  const stats = [
    { label: 'Gelir', value: '₺48.2K', change: +12.5, icon: DollarSign, color: '#10b981' },
    { label: 'Siparişler', value: '1,284', change: +8.2, icon: ShoppingBag, color: '#6366f1' },
    { label: 'Kullanıcılar', value: '9,420', change: +3.1, icon: Users, color: '#f97316' },
    { label: 'Dönüşüm', value: '%3.8', change: -0.5, icon: TrendingUp, color: '#ec4899' },
  ];

  return (
    <div className="w-full rounded-2xl overflow-hidden" style={{ background: '#060612', border: '1px solid rgba(255,255,255,0.06)', minHeight: 320 }}>
      {/* Topbar */}
      <div className="flex items-center justify-between px-4 py-3" style={{ background: '#0a0a18', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => setMenuOpen(m => !m)}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <AnimatePresence mode="wait">
              {menuOpen
                ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}><X size={16} /></motion.div>
                : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}><Menu size={16} /></motion.div>
              }
            </AnimatePresence>
          </motion.button>
          <span className="text-white font-black text-xs">Admin Panel</span>
        </div>
        <div className="flex items-center gap-2">
          <motion.button whileHover={{ scale: 1.1 }} className="relative text-slate-500">
            <Bell size={15} />
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full flex items-center justify-center text-[8px] font-black text-white" style={{ background: '#ef4444' }}>3</span>
          </motion.button>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>A</div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 120, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden shrink-0"
              style={{ background: '#0a0a18', borderRight: '1px solid rgba(255,255,255,0.04)' }}
            >
              <div className="flex flex-col gap-1 p-2">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => setActiveNav(item.id)}
                    className="flex items-center gap-2 px-2 py-2 rounded-xl text-left w-full transition-colors"
                    style={{
                      background: activeNav === item.id ? '#8b5cf620' : 'transparent',
                      color: activeNav === item.id ? '#a78bfa' : '#475569',
                    }}
                    whileHover={{ x: 2 }}
                  >
                    <item.icon size={13} />
                    <span className="text-[10px] font-semibold whitespace-nowrap">{item.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content */}
        <div className="flex-1 p-3 overflow-hidden">
          <div className="grid grid-cols-2 gap-2">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-xl p-3"
                style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.05)' }}
                whileHover={{ y: -2, borderColor: `${s.color}30` }}
              >
                <div className="flex items-center justify-between mb-1">
                  <s.icon size={12} style={{ color: s.color }} />
                  <div className={`flex items-center gap-0.5 text-[9px] font-bold ${s.change > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {s.change > 0 ? <ArrowUpRight size={9} /> : <ArrowDownRight size={9} />}
                    {Math.abs(s.change)}%
                  </div>
                </div>
                <p className="text-white font-black text-sm">{s.value}</p>
                <p className="text-slate-600 text-[9px]">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Order Screen ── */
function OrderScreenDemo() {
  const orders = [
    { id: '#1024', product: 'Sneaker Pro', amount: '₺599', status: 'Teslim edildi', statusColor: '#10b981' },
    { id: '#1025', product: 'Ceket XL', amount: '₺1.299', status: 'Kargoda', statusColor: '#f97316' },
    { id: '#1026', product: 'Saat Classic', amount: '₺2.499', status: 'Hazırlanıyor', statusColor: '#6366f1' },
    { id: '#1027', product: 'Çanta Deri', amount: '₺849', status: 'İptal', statusColor: '#ef4444' },
  ];

  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="w-full flex flex-col gap-2">
      <AnimatePresence>
        {orders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => setSelected(selected === order.id ? null : order.id)}
            className="rounded-xl overflow-hidden cursor-pointer"
            style={{ border: `1px solid ${selected === order.id ? `${order.statusColor}40` : 'rgba(255,255,255,0.05)'}` }}
            whileHover={{ scale: 1.01 }}
          >
            <div className="flex items-center justify-between px-3 py-2.5" style={{ background: '#0f0f1e' }}>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${order.statusColor}15` }}>
                  <Package size={11} style={{ color: order.statusColor }} />
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">{order.product}</p>
                  <p className="text-slate-600 text-[10px]">{order.id}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white text-xs font-bold">{order.amount}</p>
                <p className="text-[10px] font-semibold" style={{ color: order.statusColor }}>{order.status}</p>
              </div>
            </div>
            <AnimatePresence>
              {selected === order.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden px-3 py-2"
                  style={{ background: '#0a0a14', borderTop: '1px solid rgba(255,255,255,0.04)' }}
                >
                  <div className="flex gap-4 text-[10px] text-slate-500">
                    <span>Teslimat: 3-5 gün</span>
                    <span>Kargo: Ücretsiz</span>
                    <span>İade: 14 gün</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* ── Sales Screen ── */
function SalesScreenDemo() {
  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'];
  const data = [45, 72, 58, 89, 64, 95];
  const max = Math.max(...data);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="w-full flex flex-col gap-4">
      {/* KPI row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Bugün', value: '₺2.4K', up: true },
          { label: 'Bu Ay', value: '₺48K', up: true },
          { label: 'YTD', value: '₺284K', up: false },
        ].map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="rounded-xl p-3 text-center"
            style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <p className="text-white font-black text-sm">{kpi.value}</p>
            <div className="flex items-center justify-center gap-0.5">
              {kpi.up ? <ArrowUpRight size={9} className="text-emerald-400" /> : <ArrowDownRight size={9} className="text-red-400" />}
              <p className="text-slate-600 text-[9px]">{kpi.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="rounded-xl p-3" style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 size={12} className="text-violet-400" />
          <span className="text-slate-400 text-[10px] font-semibold">Aylık Satış</span>
        </div>
        <div className="flex items-end gap-2 h-20">
          {data.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                className="w-full rounded-t-lg relative cursor-pointer"
                style={{ height: `${(val / max) * 72}px`, background: hoveredIdx === i ? '#8b5cf6' : '#6366f130' }}
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ background: '#8b5cf6' }}
              >
                <AnimatePresence>
                  {hoveredIdx === i && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: -20 }}
                      exit={{ opacity: 0 }}
                      className="absolute left-1/2 -translate-x-1/2 top-0 text-[9px] font-black text-white whitespace-nowrap px-1.5 py-0.5 rounded"
                      style={{ background: '#6366f1' }}
                    >
                      {val}K
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
              <span className="text-slate-700 text-[8px]">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── User Panel ── */
function UserPanelDemo() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profil', icon: Users },
    { id: 'orders', label: 'Siparişler', icon: ShoppingBag },
    { id: 'activity', label: 'Aktivite', icon: Activity },
  ];

  const tabContent: Record<string, React.ReactNode> = {
    profile: (
      <motion.div key="profile" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-black text-white" style={{ background: 'linear-gradient(135deg, #6366f1, #ec4899)' }}>A</div>
          <div>
            <p className="text-white font-bold text-sm">Ahmet Yılmaz</p>
            <p className="text-slate-500 text-xs">ahmet@email.com</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[{ label: 'Sipariş', val: '24' }, { label: 'Favori', val: '47' }, { label: 'Puan', val: '2.4K' }].map(s => (
            <div key={s.label} className="rounded-xl p-2 text-center" style={{ background: '#0a0a14' }}>
              <p className="text-white font-black text-sm">{s.val}</p>
              <p className="text-slate-600 text-[10px]">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    ),
    orders: (
      <motion.div key="orders" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-2">
        {['Son sipariş: ₺599', 'Kargoda: ₺1.299', 'Teslim: ₺2.499'].map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="flex items-center gap-2 p-2 rounded-xl" style={{ background: '#0a0a14' }}>
            <ShoppingBag size={12} className="text-violet-400" />
            <span className="text-slate-400 text-xs">{t}</span>
          </motion.div>
        ))}
      </motion.div>
    ),
    activity: (
      <motion.div key="activity" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-2">
        {['Giriş yapıldı', 'Ürün incelendi', 'Yoruma beğeni'].map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="flex items-center gap-2 p-2 rounded-xl" style={{ background: '#0a0a14' }}>
            <Activity size={12} className="text-emerald-400" />
            <span className="text-slate-400 text-xs">{t}</span>
            <span className="ml-auto text-slate-700 text-[10px]">{['2dk', '15dk', '1sa'][i]} önce</span>
          </motion.div>
        ))}
      </motion.div>
    ),
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden" style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Tabs */}
      <div className="flex" style={{ background: '#0a0a18', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-semibold relative"
            style={{ color: activeTab === tab.id ? '#a78bfa' : '#475569' }}
          >
            {activeTab === tab.id && (
              <motion.div layoutId="user-tab" className="absolute inset-0" style={{ background: '#8b5cf615', borderBottom: '2px solid #8b5cf6' }} transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
            )}
            <tab.icon size={11} />
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="p-4">
        <AnimatePresence mode="wait">
          <React.Fragment key={activeTab}>
            {tabContent[activeTab]}
          </React.Fragment>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function DashboardAnimations() {
  const cards = [
    { label: 'Admin Paneli', node: <AdminPanelDemo /> },
    { label: 'Sipariş Ekranı', node: <OrderScreenDemo /> },
    { label: 'Satış Ekranı', node: <SalesScreenDemo /> },
    { label: 'Kullanıcı Paneli', node: <UserPanelDemo /> },
  ];
  return (
    <section id="dashboard" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="10" title="Panel & Ekran Animasyonları" description="Admin paneli, sipariş, satış ve kullanıcı arayüzü animasyonları" color="#8b5cf6" Icon={LayoutDashboard} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map(c => <DemoCard key={c.label} label={c.label}>{c.node}</DemoCard>)}
      </div>
    </section>
  );
}
