import { motion } from 'framer-motion';
import { Zap, Twitter, Github, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  const columns = [
    { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'API'] },
    { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Partners'] },
    { title: 'Resources', links: ['Documentation', 'Tutorials', 'Community', 'Support', 'Status'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies', 'GDPR'] },
  ];

  const socials = [Twitter, Github, Linkedin, Youtube];

  return (
    <footer className="pt-20 pb-10 px-6 max-w-7xl mx-auto border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
        {/* Logo + description */}
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              <Zap size={18} className="text-white" />
            </div>
            <span className="text-lg font-black" style={{ color: 'var(--text)' }}>Nexus</span>
          </div>
          <p className="text-sm mb-4 max-w-xs" style={{ color: 'var(--text-muted)' }}>
            The all-in-one platform for building, deploying, and scaling beautiful products.
          </p>
          <div className="flex gap-2">
            {socials.map((Icon, i) => (
              <motion.a key={i} href="#"
                whileHover={{ scale: 1.15, y: -2 }}
                className="w-9 h-9 rounded-xl flex items-center justify-center glass"
                style={{ color: 'var(--text-muted)' }}>
                <Icon size={15} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {columns.map(col => (
          <div key={col.title}>
            <h4 className="text-sm font-bold mb-4" style={{ color: 'var(--text)' }}>{col.title}</h4>
            <ul className="flex flex-col gap-2">
              {col.links.map(link => (
                <li key={link}>
                  <a href="#" className="text-sm transition-colors hover:opacity-70" style={{ color: 'var(--text-muted)' }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>© 2026 Nexus Inc. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm transition-colors hover:opacity-70" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
          <a href="#" className="text-sm transition-colors hover:opacity-70" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
