import { motion } from 'framer-motion';
import { useState } from 'react';
import { User, Bell, Palette, Shield, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { Modal } from './ui/Modal';
import { Tabs } from './ui/Tabs';

export function SettingsPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const { show } = useToast();
  const [notifications, setNotifications] = useState({ email: true, push: false, sms: false });
  const [accentColor, setAccentColor] = useState('#6366f1');

  const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings" maxWidth="max-w-xl">
      <Tabs
        tabs={[
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'notif', label: 'Notifications', icon: Bell },
          { id: 'appearance', label: 'Appearance', icon: Palette },
          { id: 'security', label: 'Security', icon: Shield },
        ]}
      >
        {/* Profile */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black text-white" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>A</div>
            <div>
              <p className="font-bold" style={{ color: 'var(--text)' }}>Alex Morgan</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>alex@nexus.com</p>
            </div>
          </div>
          <input defaultValue="Alex Morgan" placeholder="Full name" className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          <input defaultValue="alex@nexus.com" placeholder="Email" className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          <motion.button onClick={() => show('success', 'Profile updated!')} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="py-3 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            Save Changes
          </motion.button>
        </div>

        {/* Notifications */}
        <div className="flex flex-col gap-4">
          {Object.entries(notifications).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between glass rounded-2xl p-4">
              <div>
                <p className="font-semibold text-sm capitalize" style={{ color: 'var(--text)' }}>{key} Notifications</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Receive {key} notifications about updates</p>
              </div>
              <button onClick={() => setNotifications(prev => ({ ...prev, [key]: !prev }))} className="relative w-12 h-6 rounded-full transition-colors" style={{ background: val ? 'var(--primary)' : 'var(--bg-elevated)' }}>
                <motion.div layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className="absolute top-0.5 w-5 h-5 rounded-full" style={{ left: val ? 'calc(100% - 22px)' : '2px', background: val ? '#fff' : 'var(--text-muted)' }} />
              </button>
            </div>
          ))}
        </div>

        {/* Appearance */}
        <div className="flex flex-col gap-6">
          <div className="glass rounded-2xl p-4">
            <p className="font-semibold text-sm mb-3" style={{ color: 'var(--text)' }}>Theme</p>
            <div className="flex gap-3">
              <button onClick={() => theme === 'light' && toggleTheme()} className="flex-1 py-3 rounded-xl text-sm font-bold transition-all" style={{ background: theme === 'dark' ? 'var(--primary)' : 'var(--bg-elevated)', color: theme === 'dark' ? '#fff' : 'var(--text)', border: '1px solid var(--border)' }}>Dark</button>
              <button onClick={() => theme === 'dark' && toggleTheme()} className="flex-1 py-3 rounded-xl text-sm font-bold transition-all" style={{ background: theme === 'light' ? 'var(--primary)' : 'var(--bg-elevated)', color: theme === 'light' ? '#fff' : 'var(--text)', border: '1px solid var(--border)' }}>Light</button>
            </div>
          </div>
          <div className="glass rounded-2xl p-4">
            <p className="font-semibold text-sm mb-3" style={{ color: 'var(--text)' }}>Accent Color</p>
            <div className="flex flex-wrap gap-2">
              {colors.map(c => (
                <motion.button key={c} onClick={() => setAccentColor(c)} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: c, border: accentColor === c ? '2px solid var(--text)' : 'none' }}>
                  {accentColor === c && <Check size={14} className="text-white" />}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="flex flex-col gap-4">
          <input type="password" placeholder="Current password" className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          <input type="password" placeholder="New password" className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          <input type="password" placeholder="Confirm new password" className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
          <motion.button onClick={() => show('success', 'Password updated!')} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="py-3 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            Update Password
          </motion.button>
          <div className="glass rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Two-Factor Auth</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Add an extra layer of security</p>
            </div>
            <button onClick={() => show('info', '2FA setup coming soon!')} className="px-4 py-2 rounded-xl text-xs font-bold glass" style={{ color: 'var(--text)' }}>Enable</button>
          </div>
        </div>
      </Tabs>
    </Modal>
  );
}
