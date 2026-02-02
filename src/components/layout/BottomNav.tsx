'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store';
import { Home, Receipt, PieChart, Users, Plus, type LucideIcon } from '@/components/ui';

interface NavItemConfig {
  href: string;
  icon: LucideIcon;
  label: string;
}

const navItems: NavItemConfig[] = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/expenses', icon: Receipt, label: 'Expenses' },
  { href: '/budgets', icon: PieChart, label: 'Budget' },
  { href: '/split', icon: Users, label: 'Split' },
];

export function BottomNav() {
  const pathname = usePathname();
  const { setQuickAddOpen } = useStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-bg-secondary/90 backdrop-blur-xl border-t border-[var(--glass-border)] safe-bottom">
      <div className="flex items-center justify-around px-2 py-1.5 max-w-lg mx-auto">
        {navItems.slice(0, 2).map((item) => (
          <NavItem
            key={item.href}
            {...item}
            isActive={pathname === item.href}
          />
        ))}

        {/* Quick Add Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setQuickAddOpen(true)}
          className="relative -mt-5 w-14 h-14 rounded-2xl bg-accent flex items-center justify-center shadow-lg"
          style={{
            boxShadow: '0 0 30px rgba(94, 234, 212, 0.4), 0 4px 20px rgba(0, 0, 0, 0.3)',
          }}
        >
          <Plus size={26} strokeWidth={2.5} className="text-bg-primary" />
        </motion.button>

        {navItems.slice(2).map((item) => (
          <NavItem
            key={item.href}
            {...item}
            isActive={pathname === item.href}
          />
        ))}
      </div>
    </nav>
  );
}

function NavItem({
  href,
  icon: Icon,
  label,
  isActive,
}: NavItemConfig & { isActive: boolean }) {
  return (
    <Link href={href} className="flex-1">
      <motion.div
        whileTap={{ scale: 0.92 }}
        className="flex flex-col items-center gap-1 py-2 px-2"
      >
        <div className="relative">
          <Icon
            size={22}
            strokeWidth={isActive ? 2.5 : 2}
            className={`transition-colors duration-200 ${
              isActive ? 'text-accent' : 'text-text-tertiary'
            }`}
          />
          {isActive && (
            <motion.div
              layoutId="nav-indicator"
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            />
          )}
        </div>
        <span
          className={`text-[10px] font-medium transition-colors duration-200 ${
            isActive ? 'text-accent' : 'text-text-tertiary'
          }`}
        >
          {label}
        </span>
      </motion.div>
    </Link>
  );
}
