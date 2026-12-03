import React from 'react';

interface TreasurySummaryStripProps {
  loading: boolean;
  selectedYear: string;
  activePaymentYear: string;
  currentBalance: number;
  paymentIncome: number;
  transactionIncome: number;
  totalIncome: number;
  totalExpenses: number;
  paidSlotsCount: number;
  totalSlotsCount: number;
}

export const TreasurySummaryStrip: React.FC<TreasurySummaryStripProps> = ({
  loading,
  selectedYear,
  activePaymentYear,
  currentBalance,
  paymentIncome,
  transactionIncome,
  totalIncome,
  totalExpenses,
  paidSlotsCount,
  totalSlotsCount,
}) => {
  const yearLabel = selectedYear === 'all' ? 'All Years' : selectedYear;
  const coveragePct =
    totalSlotsCount > 0 ? Math.round((paidSlotsCount / totalSlotsCount) * 100) : 0;

  if (loading) {
    return (
      <div
        aria-label="Loading financial summary"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="theme-surface border rounded-xl p-5 animate-pulse"
          >
            <div className="h-3 w-24 rounded theme-subtle mb-3" />
            <div className="h-7 w-32 rounded theme-subtle mb-2" />
            <div className="h-3 w-36 rounded theme-subtle" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <section
      aria-label="Treasury overview"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
    >
      <div className="theme-surface border rounded-xl p-5">
        <p className="text-xs font-medium theme-text-secondary">
          Net Treasury Balance
        </p>
        <p
          className={`mt-2 font-mono tabular-nums text-2xl font-bold tracking-tight ${
            currentBalance >= 0
              ? 'theme-text-primary'
              : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          ${currentBalance.toFixed(2)}
        </p>
        <p className="mt-1.5 text-xs theme-text-muted font-mono tabular-nums">
          {yearLabel} · Expenses: -${totalExpenses.toFixed(2)}
        </p>
      </div>

      <div className="theme-surface border rounded-xl p-5">
        <p className="text-xs font-medium theme-text-secondary">
          Membership Fees
        </p>
        <p className="mt-2 font-mono tabular-nums text-2xl font-bold tracking-tight theme-accent-text">
          ${paymentIncome.toFixed(2)}
        </p>
        <p className="mt-1.5 text-xs theme-text-muted font-mono tabular-nums">
          {yearLabel} · Dues collected
        </p>
      </div>

      <div className="theme-surface border rounded-xl p-5">
        <p className="text-xs font-medium theme-text-secondary">
          Total Club Income
        </p>
        <p className="mt-2 font-mono tabular-nums text-2xl font-bold tracking-tight text-emerald-700 dark:text-emerald-400">
          +${totalIncome.toFixed(2)}
        </p>
        <p className="mt-1.5 text-xs theme-text-muted font-mono tabular-nums">
          Other income: ${transactionIncome.toFixed(2)}
        </p>
      </div>

      <div className="theme-surface border rounded-xl p-5">
        <p className="text-xs font-medium theme-text-secondary">
          {activePaymentYear} Dues Coverage
        </p>
        <p className="mt-2 font-mono tabular-nums text-2xl font-bold tracking-tight theme-text-primary">
          {coveragePct}%
        </p>
        <div className="mt-2 flex items-center gap-2.5">
          <div className="flex-1 h-1.5 rounded-full theme-subtle overflow-hidden">
            <div
              className="h-full bg-[var(--accent-primary)] transition-all duration-200"
              style={{ width: `${coveragePct}%` }}
            />
          </div>
          <span className="text-xs theme-text-muted font-mono tabular-nums shrink-0">
            {paidSlotsCount}/{totalSlotsCount}
          </span>
        </div>
      </div>
    </section>
  );
};
