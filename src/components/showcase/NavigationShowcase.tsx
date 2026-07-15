import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Compass } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import { accordionExpand, dropdownItem, bottomSheet } from '../../animations/variants/special';
import { springs } from '../../animations/utils/springs';

const meta = { id: 'navigation', label: 'Navigation', Icon: Compass, number: '09' };

function TabIndicatorDemo() {
  const { theme } = useTheme();
  const [active, setActive] = useState(0);
  const tabs = ['Home', 'Profile', 'Settings'];
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="flex rounded-2xl p-1" style={{ background: theme.bgCard }}>
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setActive(i)} className="relative px-4 py-2 text-xs font-semibold z-10"
            style={{ color: active === i ? theme.bg : theme.textMuted }}>
            {active === i && (
              <motion.div layoutId="tab-pill" className="absolute inset-0 rounded-xl" style={{ background: theme.primary }}
                transition={springs.snappy} />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function AccordionDemo() {
  const { theme } = useTheme();
  const [open, setOpen] = useState<number | null>(0);
  const items = ['What is Framer Motion?', 'How does whileInView work?', 'Can I use custom springs?'];
  return (
    <div className="w-full flex flex-col gap-2">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${theme.border}` }}>
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-semibold"
            style={{ background: theme.bgCard, color: theme.text }}>
            {item}
            <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>▾</motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div variants={accordionExpand} initial="collapsed" animate="expanded" exit="collapsed"
                className="overflow-hidden">
                <p className="px-3 py-2.5 text-[11px]" style={{ color: theme.textMuted, background: theme.bg }}>
                  Framer Motion is a production-ready motion library for React that powers animations across web and mobile platforms.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

function SidebarDemo() {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div className="relative w-full h-32 rounded-xl overflow-hidden" style={{ background: theme.bgCard }}>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={springs.snappy}
              className="absolute inset-y-0 left-0 w-32 flex flex-col gap-2 p-3"
              style={{ background: theme.bg, borderRight: `1px solid ${theme.border}` }}>
              {['Home', 'About', 'Contact'].map(s => (
                <div key={s} className="px-3 py-2 rounded-lg text-xs font-semibold" style={{ color: theme.text, background: theme.bgCard }}>{s}</div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        {open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOpen(false)} className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.4)' }} />}
      </div>
      <button onClick={() => setOpen(o => !o)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        {open ? 'Close Sidebar' : 'Open Sidebar'}
      </button>
    </div>
  );
}

function DropdownDemo() {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const items = ['Profile', 'Settings', 'Help', 'Logout'];
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="relative w-full">
        <button onClick={() => setOpen(o => !o)} className="w-full px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between"
          style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}>
          Menu
          <motion.span animate={{ rotate: open ? 180 : 0 }}>▾</motion.span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="absolute top-full left-0 right-0 mt-1 rounded-xl overflow-hidden z-20"
              style={{ background: theme.bgCard, border: `1px solid ${theme.border}` }}>
              {items.map((item, i) => (
                <motion.div key={item} custom={i} variants={dropdownItem} initial="hidden" animate="visible" exit="exit"
                  className="px-4 py-2 text-xs font-medium cursor-pointer hover:opacity-80"
                  style={{ color: theme.text, borderBottom: i < items.length - 1 ? `1px solid ${theme.border}` : 'none' }}>
                  {item}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function BreadcrumbDemo() {
  const { theme } = useTheme();
  const [level, setLevel] = useState(0);
  const crumbs = ['Home', 'Products', 'Electronics', 'Phones'];
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="flex items-center gap-1 flex-wrap justify-center">
        {crumbs.map((crumb, i) => (
          <div key={crumb} className="flex items-center gap-1">
            <AnimatePresence>
              {i <= level && (
                <motion.button initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                  onClick={() => setLevel(i)} className="text-xs font-semibold px-2 py-1 rounded-lg"
                  style={{ color: i === level ? theme.primary : theme.textMuted }}>
                  {crumb}
                </motion.button>
              )}
            </AnimatePresence>
            {i < level && <span className="text-xs" style={{ color: theme.textMuted }}>/</span>}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={() => setLevel(l => Math.max(0, l - 1))} className="px-3 py-1.5 rounded-lg text-xs font-bold"
          style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}>← Back</button>
        <button onClick={() => setLevel(l => Math.min(crumbs.length - 1, l + 1))} className="px-3 py-1.5 rounded-lg text-xs font-bold"
          style={{ background: theme.bgCard, color: theme.text, border: `1px solid ${theme.border}` }}>Next →</button>
      </div>
    </div>
  );
}

function BottomSheetDemo() {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="relative w-full h-32 rounded-xl overflow-hidden" style={{ background: theme.bgCard }}>
        <AnimatePresence>
          {open && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setOpen(false)} className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} />
              <motion.div variants={bottomSheet} initial="hidden" animate="visible" exit="exit"
                className="absolute bottom-0 left-0 right-0 rounded-t-2xl p-4"
                style={{ background: theme.bg, borderTop: `1px solid ${theme.border}` }}>
                <div className="w-10 h-1 rounded-full mx-auto mb-3" style={{ background: theme.textMuted }} />
                <p className="text-xs font-semibold mb-2" style={{ color: theme.text }}>Bottom Sheet</p>
                <p className="text-[10px]" style={{ color: theme.textMuted }}>Swipe up from bottom with spring physics</p>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
      <button onClick={() => setOpen(o => !o)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        {open ? 'Close Sheet' : 'Open Sheet'}
      </button>
    </div>
  );
}

export default function NavigationShowcase() {
  const demos = [
    { label: 'Tab Indicator Slide', node: <TabIndicatorDemo /> },
    { label: 'Accordion Expand', node: <AccordionDemo /> },
    { label: 'Sidebar + Overlay', node: <SidebarDemo /> },
    { label: 'Dropdown Cascade', node: <DropdownDemo /> },
    { label: 'Breadcrumb Transition', node: <BreadcrumbDemo /> },
    { label: 'Mobile Bottom Sheet', node: <BottomSheetDemo /> },
  ];

  return (
    <section id="navigation" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Navigation Animations" description="Tab indicators, accordions, sidebars, dropdowns, breadcrumbs, and bottom sheets" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="layoutId tab indicator" code={`{active === i && (
  <motion.div
    layoutId="tab-pill"
    className="absolute inset-0 rounded-xl"
    style={{ background: theme.primary }}
    transition={springs.snappy}
  />
)}`} />
    </section>
  );
}
