import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Mail, User, MessageSquare, Send, Check, Phone, MapPin } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface FormState { name: string; email: string; subject: string; message: string; }
type Errors = Partial<Record<keyof FormState, string>>;

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { show } = useToast();

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.length < 10) e.message = 'Message must be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) { show('error', 'Please fix the errors'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      show('success', 'Message sent successfully!');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 3000);
    }, 1500);
  };

  const fieldClass = (name: keyof FormState) => ({
    background: 'var(--bg-elevated)',
    border: `1px solid ${errors[name] ? 'var(--error)' : 'var(--border)'}`,
    color: 'var(--text)',
  });

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Info */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
            Get in <span className="gradient-text">touch</span>
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--text-muted)' }}>
            Have questions? We'd love to hear from you. Send us a message and we'll respond within 24 hours.
          </p>
          <div className="flex flex-col gap-4">
            {[
              { icon: Mail, label: 'Email', value: 'hello@nexus.com' },
              { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
              { icon: MapPin, label: 'Address', value: '123 Innovation Dr, San Francisco, CA' },
            ].map(item => (
              <motion.div key={item.label} className="flex items-center gap-4 glass rounded-2xl p-4" whileHover={{ x: 4 }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--primary)' + '20' }}>
                  <item.icon size={18} style={{ color: 'var(--primary)' }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                  <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="glass rounded-3xl p-8 flex flex-col gap-4"
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
        >
          <div>
            <div className="relative">
              <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Your name" className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none"
                style={fieldClass('name')}
              />
            </div>
            <AnimatePresence>
              {errors.name && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs mt-1" style={{ color: 'var(--error)' }}>{errors.name}</motion.p>}
            </AnimatePresence>
          </div>

          <div>
            <div className="relative">
              <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="Your email" type="email" className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none"
                style={fieldClass('email')}
              />
            </div>
            <AnimatePresence>
              {errors.email && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs mt-1" style={{ color: 'var(--error)' }}>{errors.email}</motion.p>}
            </AnimatePresence>
          </div>

          <div>
            <input
              value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
              placeholder="Subject" className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={fieldClass('subject')}
            />
            <AnimatePresence>
              {errors.subject && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs mt-1" style={{ color: 'var(--error)' }}>{errors.subject}</motion.p>}
            </AnimatePresence>
          </div>

          <div>
            <div className="relative">
              <MessageSquare size={15} className="absolute left-3 top-4" style={{ color: 'var(--text-muted)' }} />
              <textarea
                value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Your message" rows={4} className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none resize-none"
                style={fieldClass('message')}
              />
            </div>
            <AnimatePresence>
              {errors.message && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs mt-1" style={{ color: 'var(--error)' }}>{errors.message}</motion.p>}
            </AnimatePresence>
          </div>

          <motion.button
            type="submit" disabled={loading || sent}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white"
            style={{ background: sent ? 'var(--success)' : 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
          >
            {sent ? <><Check size={16} /> Sent!</> : loading ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}><Send size={16} /></motion.div> : <><Send size={16} /> Send Message</>}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
