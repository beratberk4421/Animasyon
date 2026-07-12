import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Trash2, CheckCircle, XCircle, AlertTriangle, Check, X, RefreshCw, Bookmark } from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const uiActionsMeta: SectionMeta = { id: 'uiactions', label: 'UI Aksiyonlar', Icon: Save, color: '#10b981' };

/* ── Save Button ── */
function SaveDemo() {
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const save = () => {
    if (state !== 'idle') return;
    setState('saving');
    const success = Math.random() > 0.3;
    setTimeout(() => {
      setState(success ? 'saved' : 'error');
      setTimeout(() => setState('idle'), 2000);
    }, 1400);
  };

  const configs = {
    idle:   { bg: 'linear-gradient(135deg, #10b981, #059669)', label: 'Kaydet', icon: <Save size={16} /> },
    saving: { bg: 'linear-gradient(135deg, #6366f1, #4f46e5)', label: 'Kaydediliyor…', icon: <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}><RefreshCw size={16} /></motion.div> },
    saved:  { bg: 'linear-gradient(135deg, #10b981, #059669)', label: 'Kaydedildi!', icon: <Check size={16} /> },
    error:  { bg: 'linear-gradient(135deg, #ef4444, #dc2626)', label: 'Hata!', icon: <X size={16} /> },
  };

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div className="w-full rounded-2xl p-4" style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2 mb-3">
          {[1,2,3].map(i => <div key={i} className="h-2 rounded flex-1" style={{ background: `rgba(255,255,255,${0.04 + i * 0.02})` }} />)}
        </div>
        <div className="h-2 w-2/3 rounded" style={{ background: 'rgba(255,255,255,0.04)' }} />
      </div>

      <motion.button
        onClick={save}
        className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white text-sm"
        style={{ background: configs[state].bg }}
        whileHover={state === 'idle' ? { scale: 1.05, boxShadow: '0 0 24px #10b98160' } : {}}
        whileTap={{ scale: 0.97 }}
        animate={{ scale: state === 'saved' ? [1, 1.08, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        <AnimatePresence mode="wait">
          <motion.span key={state} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            className="flex items-center gap-2">
            {configs[state].icon}
            {configs[state].label}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {state === 'saved' && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="text-emerald-400 text-xs font-medium flex items-center gap-1">
            <CheckCircle size={12} /> Değişiklikler başarıyla kaydedildi
          </motion.p>
        )}
        {state === 'error' && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="text-red-400 text-xs font-medium flex items-center gap-1">
            <XCircle size={12} /> Kaydetme başarısız, tekrar deneyin
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Delete Confirm ── */
function DeleteDemo() {
  const [phase, setPhase] = useState<'idle' | 'confirm' | 'deleting' | 'deleted'>('idle');
  const [items, setItems] = useState(['Belge A', 'Belge B', 'Belge C']);
  const [target, setTarget] = useState('');

  const tryDelete = (name: string) => {
    setTarget(name);
    setPhase('confirm');
  };

  const confirm = () => {
    setPhase('deleting');
    setTimeout(() => {
      setItems(prev => prev.filter(i => i !== target));
      setPhase('deleted');
      setTimeout(() => setPhase('idle'), 1200);
    }, 1000);
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <AnimatePresence>
        {items.map(item => (
          <motion.div
            key={item}
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40, scaleX: 0.9 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-between px-4 py-2.5 rounded-xl"
            style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <span className="text-white text-sm">{item}</span>
            <motion.button
              onClick={() => tryDelete(item)}
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: '#ef444415' }}
              whileHover={{ background: '#ef444430', scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Trash2 size={13} className="text-red-400" />
            </motion.button>
          </motion.div>
        ))}
      </AnimatePresence>

      {items.length === 0 && phase !== 'deleted' && (
        <motion.button
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={() => { setItems(['Belge A', 'Belge B', 'Belge C']); setPhase('idle'); }}
          className="text-xs text-emerald-400 underline text-center py-2"
        >
          Geri yükle
        </motion.button>
      )}

      {/* Confirm Modal */}
      <AnimatePresence>
        {phase === 'confirm' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="rounded-2xl p-4 flex flex-col gap-3"
            style={{ background: '#1a0a0a', border: '1px solid #ef444430' }}
          >
            <div className="flex items-center gap-2">
              <AlertTriangle size={16} className="text-red-400" />
              <p className="text-white text-sm font-bold">"{target}" silinecek</p>
            </div>
            <p className="text-slate-500 text-xs">Bu işlem geri alınamaz.</p>
            <div className="flex gap-2">
              <motion.button
                onClick={() => setPhase('idle')}
                className="flex-1 py-2 rounded-xl text-xs font-bold text-slate-400"
                style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              >
                İptal
              </motion.button>
              <motion.button
                onClick={confirm}
                className="flex-1 py-2 rounded-xl text-xs font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}
                whileHover={{ scale: 1.03, boxShadow: '0 0 16px #ef444440' }}
                whileTap={{ scale: 0.97 }}
              >
                <p className="text-white text-sm font-bold">Sil</p>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'deleted' && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="text-red-400 text-xs text-center flex items-center justify-center gap-1">
            <Trash2 size={12} /> Silindi
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Confirm / Approve ── */
function ConfirmDemo() {
  const [state, setState] = useState<'idle' | 'loading' | 'approved' | 'rejected'>('idle');

  const act = (approved: boolean) => {
    setState('loading');
    setTimeout(() => setState(approved ? 'approved' : 'rejected'), 1000);
  };

  if (state === 'approved' || state === 'rejected') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-3"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{
            background: state === 'approved' ? '#10b98120' : '#ef444420',
            border: `2px solid ${state === 'approved' ? '#10b981' : '#ef4444'}`
          }}
        >
          {state === 'approved' ? <CheckCircle size={26} className="text-emerald-400" /> : <XCircle size={26} className="text-red-400" />}
        </motion.div>
        <p className="text-white font-bold text-sm">{state === 'approved' ? 'Onaylandı!' : 'Reddedildi'}</p>
        <motion.button
          onClick={() => setState('idle')}
          className="text-xs text-slate-500 underline"
          whileHover={{ color: '#94a3b8' }}
        >
          Tekrar
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div className="w-full rounded-2xl p-4" style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-slate-400 text-xs mb-2">Talep #2847</p>
        <p className="text-white text-sm font-medium mb-1">Ödeme onayı bekleniyor</p>
        <p className="text-emerald-400 text-lg font-black">₺1.249</p>
      </div>

      {state === 'loading' ? (
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}>
          <RefreshCw size={24} className="text-slate-500" />
        </motion.div>
      ) : (
        <div className="flex gap-3 w-full">
          <motion.button
            onClick={() => act(false)}
            className="flex-1 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 text-red-400"
            style={{ background: '#ef444415', border: '1px solid #ef444430' }}
            whileHover={{ scale: 1.04, background: '#ef444425' }}
            whileTap={{ scale: 0.97 }}
          >
            <X size={16} /> Reddet
          </motion.button>
          <motion.button
            onClick={() => act(true)}
            className="flex-1 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 text-white"
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 20px #10b98150' }}
            whileTap={{ scale: 0.97 }}
          >
            <Check size={16} /> Onayla
          </motion.button>
        </div>
      )}
    </div>
  );
}

/* ── Bookmark Save ── */
function BookmarkDemo() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.button
        onClick={() => setSaved(s => !s)}
        className="relative w-20 h-20 rounded-3xl flex items-center justify-center"
        style={{
          background: saved ? '#f9731620' : '#0f0f1e',
          border: `1px solid ${saved ? '#f9731640' : 'rgba(255,255,255,0.08)'}`,
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.88 }}
        animate={{ rotate: saved ? [0, -15, 10, 0] : 0 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          animate={saved ? { scale: [1, 1.5, 1], y: [0, -4, 0] } : { scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Bookmark
            size={30}
            fill={saved ? '#f97316' : 'none'}
            className={saved ? 'text-orange-400' : 'text-slate-500'}
          />
        </motion.div>
      </motion.button>
      <AnimatePresence mode="wait">
        <motion.p
          key={saved ? 'on' : 'off'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="text-xs font-medium"
          style={{ color: saved ? '#f97316' : '#475569' }}
        >
          {saved ? 'Kaydedildi!' : 'Kaydet'}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default function UIActionsAnimations() {
  const cards = [
    { label: 'Kaydet', node: <SaveDemo /> },
    { label: 'Sil & Onayla', node: <DeleteDemo /> },
    { label: 'Onayla / Reddet', node: <ConfirmDemo /> },
    { label: 'Yer İmi Kaydet', node: <BookmarkDemo /> },
  ];
  return (
    <section id="uiactions" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="09" title="UI Aksiyon Animasyonları" description="Kaydet, sil ve onay akışlarındaki mikroetkileşimler" color="#10b981" Icon={Save} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map(c => <DemoCard key={c.label} label={c.label}>{c.node}</DemoCard>)}
      </div>
    </section>
  );
}
