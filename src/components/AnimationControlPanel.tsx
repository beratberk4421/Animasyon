import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, Zap, Download, Upload, RotateCcw } from 'lucide-react';
import { useAnimationContext } from '../context/AnimationContext';
import { AnimationTheme, AnimationSpeed } from '../utils/animationConfig';

const THEMES: { id: AnimationTheme; label: string; icon: string }[] = [
  { id: 'minimal', label: 'Minimal', icon: '⬜' },
  { id: 'playful', label: 'Playful', icon: '🎨' },
  { id: 'corporate', label: 'Corporate', icon: '💼' },
  { id: 'cyberpunk', label: 'Cyberpunk', icon: '⚡' },
  { id: 'glassmorphism', label: 'Glass', icon: '🔮' },
];

const SPEEDS: { id: AnimationSpeed; label: string }[] = [
  { id: 'slow', label: 'Slow' },
  { id: 'normal', label: 'Normal' },
  { id: 'fast', label: 'Fast' },
  { id: 'custom', label: 'Custom' },
];

export function AnimationControlPanel() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { config, updateConfig, exportConfig, importConfig } = useAnimationContext();

  const handleExport = useCallback(() => {
    const json = exportConfig();
    navigator.clipboard.writeText(json).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [exportConfig]);

  const handleImport = useCallback(() => {
    const json = prompt('Paste JSON config:');
    if (json) importConfig(json);
  }, [importConfig]);

  const handleReset = useCallback(() => {
    updateConfig({
      enabled: true,
      speed: 'normal',
      theme: 'playful',
      reducedMotion: false,
    });
  }, [updateConfig]);

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full shadow-2xl"
        style={{ width: 52, height: 52, background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
        whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(59,130,246,0.6)' }}
        whileTap={{ scale: 0.95 }}
        title="Animation Settings"
      >
        <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.3 }}>
          {open ? <X size={20} className="text-white" /> : <Settings size={20} className="text-white" />}
        </motion.div>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-20 right-6 z-50 w-72 rounded-2xl shadow-2xl overflow-hidden"
            style={{
              background: 'rgba(16,16,26,0.96)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8">
              <Zap size={16} className="text-blue-400" />
              <h3 className="text-sm font-semibold text-white">Animation Controls</h3>
              <div className="ml-auto flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${config.enabled ? 'bg-green-400' : 'bg-slate-500'}`} />
                <span className="text-xs text-slate-400">{config.enabled ? 'Active' : 'Off'}</span>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Global Enable */}
              <Row label="Animations">
                <Toggle value={config.enabled} onChange={v => updateConfig({ enabled: v })} />
              </Row>

              {/* Reduced Motion */}
              <Row label="Reduced Motion">
                <Toggle value={config.reducedMotion} onChange={v => updateConfig({ reducedMotion: v })} color="#f59e0b" />
              </Row>

              {/* Speed */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Speed</label>
                <div className="grid grid-cols-4 gap-1">
                  {SPEEDS.map(s => (
                    <button
                      key={s.id}
                      onClick={() => updateConfig({ speed: s.id })}
                      className={`px-2 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        config.speed === s.id
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                          : 'bg-white/5 text-slate-400 border border-transparent hover:bg-white/10'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                {config.speed === 'custom' && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Custom Duration</span>
                      <span>{config.customSpeedMs}ms</span>
                    </div>
                    <input
                      type="range" min={50} max={2000} step={50}
                      value={config.customSpeedMs}
                      onChange={e => updateConfig({ customSpeedMs: Number(e.target.value) })}
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                  </div>
                )}
              </div>

              {/* Theme */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Theme</label>
                <div className="grid grid-cols-5 gap-1">
                  {THEMES.map(t => (
                    <button
                      key={t.id}
                      onClick={() => updateConfig({ theme: t.id })}
                      className={`flex flex-col items-center gap-1 py-2 rounded-lg text-xs transition-all ${
                        config.theme === t.id
                          ? 'bg-blue-500/20 border border-blue-500/40'
                          : 'bg-white/5 border border-transparent hover:bg-white/10'
                      }`}
                      title={t.label}
                    >
                      <span className="text-base">{t.icon}</span>
                      <span className="text-slate-400 text-[10px]">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <ActionButton icon={<Download size={13} />} label={copied ? 'Copied!' : 'Export'} onClick={handleExport} />
                <ActionButton icon={<Upload size={13} />} label="Import" onClick={handleImport} />
                <ActionButton icon={<RotateCcw size={13} />} label="Reset" onClick={handleReset} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-300">{label}</span>
      {children}
    </div>
  );
}

function Toggle({ value, onChange, color = '#3b82f6' }: { value: boolean; onChange: (v: boolean) => void; color?: string }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="relative rounded-full transition-all shrink-0"
      style={{
        width: 42, height: 24,
        background: value ? color : 'rgba(255,255,255,0.1)',
        transition: 'background 0.25s ease',
      }}
    >
      <motion.div
        className="absolute top-1 rounded-full bg-white shadow-md"
        style={{ width: 16, height: 16 }}
        animate={{ left: value ? 22 : 4 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

function ActionButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className="flex flex-col items-center gap-1 py-2 rounded-xl bg-white/5 border border-white/8 hover:bg-white/10 transition-colors"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="text-slate-400">{icon}</span>
      <span className="text-slate-400 text-[10px]">{label}</span>
    </motion.button>
  );
}
