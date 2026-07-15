import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import {
  Users, Zap, DollarSign, TrendingUp,
  ArrowUpRight, ArrowDownRight, Activity, Server, AlertCircle,
  CheckCircle, GitMerge, MessageSquare, Rocket, FilePlus,
} from 'lucide-react';
import { activityFeed, revenueData, trafficData, serverStatuses, taskList } from '../../data/mockData';
import type { ActivityItem, TaskItem } from '../../types';
import { useToast } from '../../context/ToastContext';

const activityIcons: Record<ActivityItem['type'], typeof Zap> = {
  deploy: Rocket, comment: MessageSquare, merge: GitMerge, alert: AlertCircle, create: FilePlus,
};
const activityColors: Record<ActivityItem['type'], string> = {
  deploy: '#6366f1', comment: '#06b6d4', merge: '#10b981', alert: '#ef4444', create: '#f59e0b',
};

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let frame: number; let start: number | null = null;
    const duration = 1500;
    const animate = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setDisplay(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  const formatted = value >= 1000 ? Math.floor(display).toLocaleString() : display.toFixed(value % 1 === 0 ? 0 : 2);
  return <span ref={ref}>{prefix}{formatted}{suffix}</span>;
}

function StatCard({ icon: Icon, label, value, prefix, suffix, trend, delay }: {
  icon: typeof Zap; label: string; value: number; prefix?: string; suffix?: string; trend: number; delay: number;
}) {
  const up = trend >= 0;
  return (
    <motion.div
      className="glass rounded-2xl p-5 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'var(--primary)20' }}>
          <Icon size={20} style={{ color: 'var(--primary)' }} />
        </div>
        <div className="flex items-center gap-1 text-xs font-bold" style={{ color: up ? 'var(--success)' : 'var(--error)' }}>
          {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(trend)}%
        </div>
      </div>
      <p className="text-3xl font-black mb-1" style={{ color: 'var(--text)' }}>
        <AnimatedNumber value={value} prefix={prefix} suffix={suffix} />
      </p>
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{label}</p>
    </motion.div>
  );
}

function MiniBarChart({ data, color = 'var(--primary)' }: { data: typeof revenueData; color?: string }) {
  const maxVal = Math.max(...data.map(d => d.value));
  return (
    <div className="flex items-end gap-1.5 h-32">
      {data.map((d, i) => (
        <motion.div
          key={d.label}
          className="flex-1 rounded-t-md relative group"
          style={{ background: color, originY: 1, height: `${(d.value / maxVal) * 100}%` }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ filter: 'brightness(1.3)' }}
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold whitespace-nowrap" style={{ color: 'var(--text)' }}>
            {d.value}k
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function LineChart({ data }: { data: typeof trafficData }) {
  const w = 280, h = 100;
  const maxVal = Math.max(...data.map(d => d.value));
  const path = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${(i / (data.length - 1)) * w} ${h - (d.value / maxVal) * h}`).join(' ');
  const areaPath = `${path} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-32">
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={areaPath} fill="url(#lineGrad)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} />
      <motion.path d={path} fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />
      {data.map((d, i) => (
        <motion.circle key={i} cx={(i / (data.length - 1)) * w} cy={h - (d.value / maxVal) * h} r="3" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="2"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 + i * 0.08, type: 'spring', stiffness: 300 }} />
      ))}
    </svg>
  );
}

function TaskRow({ task, onToggle }: { task: TaskItem; onToggle: (id: number) => void }) {
  const priorityColors = { low: 'var(--success)', medium: 'var(--warning)', high: 'var(--error)' };
  return (
    <motion.div layout className="flex items-center gap-3 py-2.5" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
      <button onClick={() => onToggle(task.id)} className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all"
        style={{ background: task.done ? 'var(--success)' : 'transparent', border: `2px solid ${task.done ? 'var(--success)' : 'var(--border)'}` }}>
        {task.done && <CheckCircle size={14} className="text-white" />}
      </button>
      <span className={`text-sm flex-1 ${task.done ? 'line-through opacity-50' : ''}`} style={{ color: 'var(--text)' }}>{task.title}</span>
      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md" style={{ background: priorityColors[task.priority] + '20', color: priorityColors[task.priority] }}>{task.priority}</span>
      <span className="text-xs w-16 text-right" style={{ color: 'var(--text-muted)' }}>{task.due}</span>
    </motion.div>
  );
}

export function OverviewModule() {
  const [tasks, setTasks] = useState(taskList);
  const { show } = useToast();

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
    show('success', 'Task updated');
  };

  const statusColors: Record<string, string> = { online: 'var(--success)', degraded: 'var(--warning)', offline: 'var(--error)' };

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Active Users" value={284000} suffix="+" trend={12.4} delay={0} />
        <StatCard icon={DollarSign} label="Monthly Revenue" value={84200} prefix="$" trend={8.2} delay={0.08} />
        <StatCard icon={Zap} label="API Calls / Day" value={48} suffix="M" trend={-3.1} delay={0.16} />
        <StatCard icon={TrendingUp} label="Conversion Rate" value={4.82} suffix="%" trend={1.6} delay={0.24} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div className="glass rounded-2xl p-5 lg:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>Revenue Overview</h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Monthly revenue (in thousands)</p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--success)' }}>
              <TrendingUp size={14} /> +24.8%
            </div>
          </div>
          <MiniBarChart data={revenueData} />
          <div className="flex justify-between mt-2">
            {revenueData.map(d => <span key={d.label} className="text-[9px]" style={{ color: 'var(--text-muted)' }}>{d.label}</span>)}
          </div>
        </motion.div>

        <motion.div className="glass rounded-2xl p-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38 }}>
          <h3 className="font-bold text-base mb-1" style={{ color: 'var(--text)' }}>Weekly Traffic</h3>
          <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>Visitors per day</p>
          <LineChart data={trafficData} />
          <div className="flex justify-between mt-2">
            {trafficData.map(d => <span key={d.label} className="text-[9px]" style={{ color: 'var(--text-muted)' }}>{d.label}</span>)}
          </div>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Activity feed */}
        <motion.div className="glass rounded-2xl p-5 lg:col-span-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}>
          <div className="flex items-center gap-2 mb-4">
            <Activity size={16} style={{ color: 'var(--primary)' }} />
            <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>Recent Activity</h3>
          </div>
          <div className="flex flex-col gap-1">
            {activityFeed.map((item, i) => {
              const Icon = activityIcons[item.type];
              return (
                <motion.div key={item.id} className="flex items-center gap-3 py-2.5 group"
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.06 }}>
                  {item.avatar ? (
                    <img src={item.avatar} alt="" className="w-8 h-8 rounded-full object-cover shrink-0" loading="lazy" />
                  ) : (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: activityColors[item.type] + '20' }}>
                      <Icon size={14} style={{ color: activityColors[item.type] }} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm" style={{ color: 'var(--text)' }}>
                      <span className="font-bold">{item.user}</span> <span style={{ color: 'var(--text-muted)' }}>{item.action}</span>
                    </p>
                  </div>
                  <span className="text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>{item.time}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Tasks + servers */}
        <div className="flex flex-col gap-4">
          <motion.div className="glass rounded-2xl p-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.46 }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>Tasks</h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md" style={{ background: 'var(--primary)20', color: 'var(--primary)' }}>
                {tasks.filter(t => !t.done).length} open
              </span>
            </div>
            <div className="flex flex-col divide-y" style={{ borderColor: 'var(--border)' }}>
              {tasks.slice(0, 5).map(task => <TaskRow key={task.id} task={task} onToggle={toggleTask} />)}
            </div>
          </motion.div>

          <motion.div className="glass rounded-2xl p-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <div className="flex items-center gap-2 mb-3">
              <Server size={16} style={{ color: 'var(--primary)' }} />
              <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>Server Status</h3>
            </div>
            <div className="flex flex-col gap-2">
              {serverStatuses.map((s, i) => (
                <motion.div key={s.name} className="flex items-center gap-3 py-1.5"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 + i * 0.05 }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: statusColors[s.status] }} />
                  <span className="text-sm font-mono flex-1" style={{ color: 'var(--text)' }}>{s.name}</span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.region}</span>
                  <span className="text-xs font-bold w-12 text-right" style={{ color: s.status === 'offline' ? 'var(--error)' : 'var(--text-muted)' }}>
                    {s.status === 'offline' ? '—' : `${s.latency}ms`}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
