import React from 'react';
import { Download } from 'lucide-react';

export type ActiveTab = 'payments' | 'status' | 'budget' | 'members';

interface HeaderProps {
  clubTitle: string;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onExportCsv: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'payments', label: 'Record Payments' },
  { id: 'status', label: 'Payment Status' },
  { id: 'budget', label: 'Budget' },
  { id: 'members', label: 'Manage Members' },
];

export const Header: React.FC<HeaderProps> = ({
  clubTitle,
  activeTab,
  onSelectTab,
  onExportCsv,
}) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-8 px-5 sm:px-8 lg:px-10 h-16 theme-surface border-b">
      {/* Zone 1: Single text element wordmark */}
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          onSelectTab('payments');
        }}
        className="font-display text-base sm:text-lg font-bold tracking-tight theme-accent-text whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)] rounded-sm"
      >
        {clubTitle}
      </a>

      {/* Zone 2: 4 concise single-line navigation links */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:flex items-center gap-7 text-sm font-medium"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative py-5 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                isActive
                  ? 'theme-text-primary font-semibold'
                  : 'theme-text-secondary hover:theme-text-primary'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent-primary)]"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Single primary action */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onExportCsv}
          className="px-4 py-2 text-xs font-semibold theme-btn-primary rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          Export CSV
        </button>
      </div>
    </header>
  );
};
