import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { teamMembers } from '../../data/mockData';

export function Team() {
  return (
    <section id="team" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Meet the <span className="gradient-text">team</span>
        </h2>
        <p className="text-lg max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          Talented people building the future of developer tools.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member, i) => (
          <motion.div
            key={member.name}
            className="group glass rounded-3xl p-6 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -8 }}
          >
            <div className="relative inline-block mb-4">
              <motion.img
                src={member.avatar}
                alt={member.name}
                className="w-24 h-24 rounded-full object-cover"
                loading="lazy"
                whileHover={{ scale: 1.05 }}
              />
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ border: '2px solid var(--primary)' }}
                initial={{ scale: 1, opacity: 0 }}
                whileHover={{ scale: 1.1, opacity: 1 }}
              />
            </div>
            <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>{member.name}</h3>
            <p className="text-sm mb-4" style={{ color: 'var(--primary)' }}>{member.role}</p>
            <div className="flex items-center justify-center gap-3">
              {member.socials.twitter && (
                <motion.a href={member.socials.twitter} whileHover={{ scale: 1.2, y: -2 }} className="w-9 h-9 rounded-xl flex items-center justify-center glass" style={{ color: 'var(--text-muted)' }}>
                  <Twitter size={15} />
                </motion.a>
              )}
              {member.socials.github && (
                <motion.a href={member.socials.github} whileHover={{ scale: 1.2, y: -2 }} className="w-9 h-9 rounded-xl flex items-center justify-center glass" style={{ color: 'var(--text-muted)' }}>
                  <Github size={15} />
                </motion.a>
              )}
              {member.socials.linkedin && (
                <motion.a href={member.socials.linkedin} whileHover={{ scale: 1.2, y: -2 }} className="w-9 h-9 rounded-xl flex items-center justify-center glass" style={{ color: 'var(--text-muted)' }}>
                  <Linkedin size={15} />
                </motion.a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
