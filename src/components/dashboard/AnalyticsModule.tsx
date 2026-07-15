import { motion } from 'framer-motion';
import { useState } from 'react';
import { BarChart3, TrendingUp, Download, Filter, Globe } from 'lucide-react';
import { revenueData, trafficData, donutData } from '../../data/mockData';
import { useToast } from '../../context/ToastContext';

function BarChart({ data }: { data: typeof revenueData }) {
  return (
    <div className="flex items-end gap-2 h-48">
      {data.map((d, i) => (
        <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
          <motion.div
            className="w-full rounded-t-lg relative group cursor-pointer"
            style={{ background: 'linear-gradient(180deg, var(--primary), var(--secondary))', originY: 1 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }} viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ filter: 'brightness(1.2)' }}
          >
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold whitespace-nowrap px-1.5 py-0.5 rounded-md" style={{ background: 'var(--bg-elevated)', color: 'var(--text)' }}>
              ${d.value}k
            </div>
          </motion.div>
          <span className="text-[9px]" style={{ color: 'var(--text-muted)' }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function LineChartFull({ data }: { data: typeof trafficData }) {
  const w = 500, h = 160;
  const maxVal = Math.max(...data.map(d => d.value));
  const path = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${(i / (data.length - 1)) * w} ${h - (d.value / maxVal) * h}`).join(' ');
  const areaPath = `${path} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-48">
      <defs>
        <linearGradient id="lineGradFull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={areaPath} fill="url(#lineGradFull)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} />
      <motion.path d={path} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }} />
      {data.map((d, i) => (
        <motion.circle key={i} cx={(i / (data.length - 1)) * w} cy={h - (d.value / maxVal) * h} r="4" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="2.5"
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.08, type: 'spring', stiffness: 300 }} />
      ))}
    </svg>
  );
}

function DonutChart() {
  const [hover, setHover] = useState<number | null>(null);
  const total = donutData.reduce((s, d) => s + d.value, 0);
  const radius = 60, circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex items-center gap-6">
      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="var(--border)" strokeWidth="14" />
        {donutData.map((seg, i) => {
          const dash = (seg.value / total) * circumference;
          const circle = (
            <motion.circle
              key={i} cx="80" cy="80" r={radius} fill="none" stroke={seg.color} strokeWidth={hover === i ? 18 : 14}
              strokeLinecap="round" transform="rotate(-90 80 80)"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              initial={{ strokeDasharray: `0 ${circumference}` }}
              whileInView={{ strokeDasharray: `${dash} ${circumference - dash}` }} viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              style={{ cursor: 'pointer' }}
            />
          );
          offset += dash;
          return circle;
        })}
        <text x="80" y="76" textAnchor="middle" fontSize="24" fontWeight="bold" fill="var(--text)">
          {hover !== null ? `${donutData[hover].value}%` : '100%'}
        </text>
        <text x="80" y="94" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
          {hover !== null ? donutData[hover].label : 'Total'}
        </text>
      </svg>
      <div className="flex flex-col gap-2">
        {donutData.map((seg, i) => (
          <motion.div key={seg.label} className="flex items-center gap-2 cursor-pointer" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
            animate={{ opacity: hover === null || hover === i ? 1 : 0.4 }}>
            <div className="w-3 h-3 rounded-full" style={{ background: seg.color }} />
            <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{seg.label}</span>
            <span className="text-sm font-bold ml-auto" style={{ color: 'var(--text-muted)' }}>{seg.value}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Heatmap() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weeks = 12;
  return (
    <div>
      <div className="flex gap-1 mb-1 ml-8">
        {Array.from({ length: weeks }).map((_, i) => (
          <div key={i} className="flex-1 text-[8px] text-center" style={{ color: 'var(--text-muted)' }}>{i + 1}</div>
        ))}
      </div>
      {days.map((day, di) => (
        <div key={day} className="flex items-center gap-1 mb-1">
          <span className="text-[9px] w-7" style={{ color: 'var(--text-muted)' }}>{day}</span>
          {Array.from({ length: weeks }).map((_, wi) => {
            const intensity = Math.random();
            return (
              <motion.div
                key={wi}
                className="flex-1 aspect-square rounded-sm"
                style={{ background: `var(--primary)` + Math.floor(intensity * 255).toString(16).padStart(2, '0') }}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: (di * weeks + wi) * 0.005, duration: 0.2 }}
                whileHover={{ scale: 1.3, zIndex: 10 }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function AnalyticsModule() {
  const { show } = useToast();
  const [range, setRange] = useState('12M');
  const ranges = ['7D', '30D', '3M', '12M'];

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <motion.div className="flex items-center justify-between flex-wrap gap-3"
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <h2 className="text-2xl font-black" style={{ color: 'var(--text)' }}>Analytics</h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Track key metrics and performance indicators</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 p-1 rounded-xl glass">
            {ranges.map(r => (
              <button key={r} onClick={() => setRange(r)} className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                style={{ background: range === r ? 'var(--primary)' : 'transparent', color: range === r ? '#fff' : 'var(--text-muted)' }}>
                {r}
              </button>
            ))}
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => show('success', 'Report exported!')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold glass" style={{ color: 'var(--text)' }}>
            <Download size={14} /> Export
          </motion.button>
        </div>
      </motion.div>

      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Page Views', value: '1.2M', change: '+14%' },
          { label: 'Bounce Rate', value: '42.3%', change: '-3.2%' },
          { label: 'Avg Session', value: '4m 12s', change: '+8%' },
          { label: 'New Users', value: '8,247', change: '+22%' },
        ].map((s, i) => (
          <motion.div key={s.label} className="glass rounded-2xl p-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            whileHover={{ y: -3 }}>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            <p className="text-2xl font-black mt-1" style={{ color: 'var(--text)' }}>{s.value}</p>
            <p className="text-xs font-bold mt-1" style={{ color: s.change.startsWith('+') ? 'var(--success)' : 'var(--error)' }}>{s.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div className="glass rounded-2xl p-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 size={16} style={{ color: 'var(--primary)' }} />
              <h3 className="font-bold" style={{ color: 'var(--text)' }}>Revenue by Month</h3>
            </div>
            <span className="text-xs font-bold" style={{ color: 'var(--success)' }}>+24.8%</span>
          </div>
          <BarChart data={revenueData} />
        </motion.div>

        <motion.div className="glass rounded-2xl p-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} style={{ color: 'var(--primary)' }} />
              <h3 className="font-bold" style={{ color: 'var(--text)' }}>Weekly Traffic</h3>
            </div>
            <span className="text-xs font-bold" style={{ color: 'var(--success)' }}>+12.4%</span>
          </div>
          <LineChartFull data={trafficData} />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div className="glass rounded-2xl p-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }}>
          <div className="flex items-center gap-2 mb-4">
            <Globe size={16} style={{ color: 'var(--primary)' }} />
            <h3 className="font-bold" style={{ color: 'var(--text)' }}>Traffic Sources</h3>
          </div>
          <DonutChart />
        </motion.div>

        <motion.div className="glass rounded-2xl p-5 lg:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div className="flex items-center gap-2 mb-4">
            <Filter size={16} style={{ color: 'var(--primary)' }} />
            <h3 className="font-bold" style={{ color: 'var(--text)' }}>Activity Heatmap</h3>
          </div>
          <Heatmap />
        </motion.div>
      </div>
    </div>
  );
}
