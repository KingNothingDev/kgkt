import React, { useMemo } from 'react';
import {
  Search,
  Edit3,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  TransactionRecord,
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES,
  VALIDATION_RULES,
} from '../types';

interface BudgetTabProps {
  selectedYear: string;
  availableYears: string[];
  onYearFilterChange: (year: string) => void;
  financialSummary: {
    paymentIncome: number;
    transactionIncome: number;
    totalIncome: number;
    totalExpenses: number;
    currentBalance: number;
  };
  yearFilteredTransactions: TransactionRecord[];
  filteredTransactions: TransactionRecord[];
  availableCategories: string[];
  txType: 'income' | 'expense';
  onChangeTxType: (type: 'income' | 'expense') => void;
  txCategory: string;
  onChangeTxCategory: (cat: string) => void;
  txAmount: string;
  onChangeTxAmount: (amt: string) => void;
  txDescription: string;
  onChangeTxDescription: (desc: string) => void;
  txDate: string;
  onChangeTxDate: (dt: string) => void;
  isSavingTx: boolean;
  onAddTransaction: (e: React.FormEvent) => void;
  filterType: 'all' | 'income' | 'expense';
  onChangeFilterType: (t: 'all' | 'income' | 'expense') => void;
  filterCategory: string;
  onChangeFilterCategory: (c: string) => void;
  txSearch: string;
  onChangeTxSearch: (q: string) => void;
  editingTxId: string | null;
  editTxType: 'income' | 'expense';
  editTxCategory: string;
  editTxAmount: string;
  editTxDescription: string;
  editTxDate: string;
  onChangeEditTxType: (t: 'income' | 'expense') => void;
  onChangeEditTxCategory: (c: string) => void;
  onChangeEditTxAmount: (a: string) => void;
  onChangeEditTxDescription: (d: string) => void;
  onChangeEditTxDate: (dt: string) => void;
  onStartEditTx: (tx: TransactionRecord) => void;
  onSaveEditTx: (tx: TransactionRecord) => void;
  onCancelEditTx: () => void;
  deletingTxId: string | null;
  onSetDeletingTxId: (id: string | null) => void;
  onConfirmDeleteTx: (id: string) => void;
}

export const BudgetTab: React.FC<BudgetTabProps> = ({
  selectedYear,
  availableYears,
  onYearFilterChange,
  financialSummary,
  yearFilteredTransactions,
  filteredTransactions,
  availableCategories,
  txType,
  onChangeTxType,
  txCategory,
  onChangeTxCategory,
  txAmount,
  onChangeTxAmount,
  txDescription,
  onChangeTxDescription,
  txDate,
  onChangeTxDate,
  isSavingTx,
  onAddTransaction,
  filterType,
  onChangeFilterType,
  filterCategory,
  onChangeFilterCategory,
  txSearch,
  onChangeTxSearch,
  editingTxId,
  editTxType,
  editTxCategory,
  editTxAmount,
  editTxDescription,
  editTxDate,
  onChangeEditTxType,
  onChangeEditTxCategory,
  onChangeEditTxAmount,
  onChangeEditTxDescription,
  onChangeEditTxDate,
  onStartEditTx,
  onSaveEditTx,
  onCancelEditTx,
  deletingTxId,
  onSetDeletingTxId,
  onConfirmDeleteTx,
}) => {
  const totalVolume =
    financialSummary.totalIncome + financialSummary.totalExpenses;
  const incomePct =
    totalVolume > 0
      ? Math.round((financialSummary.totalIncome / totalVolume) * 100)
      : 50;
  const expensePct = totalVolume > 0 ? 100 - incomePct : 50;

  const topCategories = useMemo(() => {
    const map = new Map<string, { amount: number; type: 'income' | 'expense' }>();
    if (financialSummary.paymentIncome > 0) {
      map.set('MEMBERSHIP FEES', {
        amount: financialSummary.paymentIncome,
        type: 'income',
      });
    }
    yearFilteredTransactions.forEach((t) => {
      const key = t.category.toUpperCase();
      const prev = map.get(key);
      map.set(key, {
        amount: (prev?.amount ?? 0) + Number(t.amount || 0),
        type: t.transactionType,
      });
    });
    return Array.from(map.entries())
      .sort((a, b) => b[1].amount - a[1].amount)
      .slice(0, 5);
  }, [yearFilteredTransactions, financialSummary.paymentIncome]);

  return (
    <div className="space-y-8">
      {/* Cashflow & Category Analytics */}
      <section className="theme-surface border rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b theme-border">
          <div>
            <h2 className="font-display text-lg font-bold theme-text-primary">
              Cashflow & Category Breakdown ({selectedYear === 'all' ? 'All Years' : selectedYear})
            </h2>
            <p className="text-xs theme-text-secondary mt-0.5">
              Income vs. operating expenses across membership dues and ledger entries.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
              Inflow {incomePct}% (+${financialSummary.totalIncome.toFixed(2)})
            </span>
            <span aria-hidden="true" className="theme-text-muted">
              ·
            </span>
            <span className="text-rose-700 dark:text-rose-400 font-semibold">
              Outflow {expensePct}% (-${financialSummary.totalExpenses.toFixed(2)})
            </span>
          </div>
        </div>

        <div className="h-2.5 w-full rounded-full theme-subtle overflow-hidden flex">
          <div
            className="h-full bg-emerald-600 transition-all duration-200"
            style={{ width: `${incomePct}%` }}
          />
          <div
            className="h-full bg-rose-600 transition-all duration-200"
            style={{ width: `${expensePct}%` }}
          />
        </div>

        {topCategories.length > 0 && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-5 border-t theme-border">
            {topCategories.map(([cat, info]) => (
              <div key={cat}>
                <p className="text-xs theme-text-muted truncate" title={cat}>
                  {cat}
                </p>
                <p
                  className={`mt-1 font-mono tabular-nums text-base font-bold ${
                    info.type === 'income'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  {info.type === 'income' ? '+' : '-'}${info.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Add Transaction Form */}
      <section className="theme-surface border rounded-xl p-6 sm:p-8">
        <div className="pb-6 mb-6 border-b theme-border">
          <h2 className="font-display text-xl font-bold theme-text-primary">
            Add Budget Transaction
          </h2>
          <p className="text-sm theme-text-secondary mt-1">
            Log additional club income or operating expenses into the treasury ledger.
          </p>
        </div>

        <form onSubmit={onAddTransaction} className="space-y-6">
          <div>
            <span className="block text-xs font-semibold theme-text-secondary mb-2">
              Transaction Type
            </span>
            <div className="inline-flex p-1 theme-tab-rail rounded-lg">
              <button
                type="button"
                onClick={() => {
                  onChangeTxType('income');
                  onChangeTxCategory('');
                }}
                className={`px-5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  txType === 'income'
                    ? 'theme-surface text-emerald-700 dark:text-emerald-400 shadow-xs'
                    : 'theme-text-secondary'
                }`}
              >
                Income
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeTxType('expense');
                  onChangeTxCategory('');
                }}
                className={`px-5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  txType === 'expense'
                    ? 'theme-surface text-rose-700 dark:text-rose-400 shadow-xs'
                    : 'theme-text-secondary'
                }`}
              >
                Expense
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="budgetCategory"
                className="block text-xs font-semibold theme-text-secondary mb-2"
              >
                Category
              </label>
              <select
                id="budgetCategory"
                value={txCategory}
                onChange={(e) => onChangeTxCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-lg text-sm theme-input"
                required
              >
                <option value="">Choose a category...</option>
                {(txType === 'income'
                  ? INCOME_CATEGORIES
                  : EXPENSE_CATEGORIES
                ).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="budgetAmount"
                className="block text-xs font-semibold theme-text-secondary mb-2"
              >
                Amount ($)
              </label>
              <input
                id="budgetAmount"
                type="number"
                step="0.01"
                min="0"
                max={VALIDATION_RULES.MAX_TX_AMOUNT}
                value={txAmount}
                onChange={(e) => onChangeTxAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-3.5 py-2.5 border rounded-lg text-sm font-mono tabular-nums theme-input"
                required
              />
            </div>

            <div>
              <label
                htmlFor="budgetDate"
                className="block text-xs font-semibold theme-text-secondary mb-2"
              >
                Date
              </label>
              <input
                id="budgetDate"
                type="date"
                value={txDate}
                onChange={(e) => onChangeTxDate(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-lg text-sm font-mono tabular-nums theme-input"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="budgetDescription"
              className="block text-xs font-semibold theme-text-secondary mb-2"
            >
              Description
            </label>
            <input
              id="budgetDescription"
              type="text"
              maxLength={VALIDATION_RULES.DESCRIPTION_MAX_LEN}
              value={txDescription}
              onChange={(e) =>
                onChangeTxDescription(e.target.value.toUpperCase())
              }
              placeholder="ENTER TRANSACTION DESCRIPTION"
              className="w-full px-3.5 py-2.5 border rounded-lg text-sm uppercase theme-input"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSavingTx}
            className="w-full py-3 px-6 theme-btn-primary disabled:opacity-50 font-semibold rounded-lg transition-colors text-sm cursor-pointer"
          >
            {isSavingTx ? 'Adding Transaction...' : 'Add Transaction'}
          </button>
        </form>
      </section>

      {/* Transaction History */}
      <section className="theme-surface border rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b theme-border">
          <div>
            <h2 className="font-display text-xl font-bold theme-text-primary">
              Transaction History
            </h2>
            <p className="text-sm theme-text-secondary mt-1">
              Filter and audit all recorded budget income and expense entries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 theme-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={txSearch}
                onChange={(e) => onChangeTxSearch(e.target.value.toUpperCase())}
                placeholder="Search description..."
                className="pl-8 pr-3 py-2 border rounded-lg text-xs theme-input"
              />
            </div>

            <select
              value={selectedYear}
              onChange={(e) => onYearFilterChange(e.target.value)}
              aria-label="Filter transactions by year"
              className="px-3 py-2 border rounded-lg text-xs font-mono font-semibold theme-input"
            >
              <option value="all">All Years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  Year: {yr}
                </option>
              ))}
            </select>

            <select
              value={filterType}
              onChange={(e) =>
                onChangeFilterType(
                  e.target.value as 'all' | 'income' | 'expense'
                )
              }
              className="px-3 py-2 border rounded-lg text-xs font-semibold theme-input"
            >
              <option value="all">All Transactions</option>
              <option value="income">Income Only</option>
              <option value="expense">Expenses Only</option>
            </select>

            <select
              value={filterCategory}
              onChange={(e) => onChangeFilterCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg text-xs font-semibold theme-input"
            >
              <option value="all">All Categories</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm theme-text-muted">
              No transactions match your current filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-color)] border-t border-b theme-border">
            {filteredTransactions.map((tx) => {
              const isIncome = tx.transactionType === 'income';
              const isEditing = editingTxId === tx.id;
              const isDeleting = deletingTxId === tx.id;

              return (
                <div key={tx.id} className="py-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 w-7 h-7 rounded-lg inline-flex items-center justify-center shrink-0 ${
                          isIncome
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                            : 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isIncome ? (
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base theme-text-primary">
                          {tx.description}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs theme-text-muted">
                          <span>{tx.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="capitalize">{tx.transactionType}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {tx.transactionDate}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono tabular-nums text-base font-bold ${
                          isIncome
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isIncome ? '+' : '-'}${Number(tx.amount).toFixed(2)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onStartEditTx(tx)}
                          className="px-3 py-1.5 text-xs font-semibold theme-subtle border rounded-lg hover:opacity-80 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetDeletingTxId(tx.id)}
                          className="px-3 py-1.5 text-xs font-semibold text-red-700 dark:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>

                  {isDeleting && (
                    <div className="mt-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                        Delete transaction ({tx.description})?
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onConfirmDeleteTx(tx.id)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer"
                        >
                          Yes, Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetDeletingTxId(null)}
                          className="px-3.5 py-1.5 text-xs font-semibold theme-surface border rounded-lg transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {isEditing && (
                    <div className="mt-4 p-4 theme-subtle border rounded-lg space-y-4">
                      <h4 className="text-xs font-bold theme-text-secondary">
                        Edit Transaction
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold theme-text-secondary mb-1">
                            Type
                          </label>
                          <select
                            value={editTxType}
                            onChange={(e) =>
                              onChangeEditTxType(
                                e.target.value as 'income' | 'expense'
                              )
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs theme-input"
                          >
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold theme-text-secondary mb-1">
                            Category
                          </label>
                          <input
                            type="text"
                            value={editTxCategory}
                            onChange={(e) =>
                              onChangeEditTxCategory(
                                e.target.value.toUpperCase()
                              )
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs uppercase theme-input"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold theme-text-secondary mb-1">
                            Amount ($)
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={editTxAmount}
                            onChange={(e) =>
                              onChangeEditTxAmount(e.target.value)
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs font-mono tabular-nums theme-input"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold theme-text-secondary mb-1">
                            Description
                          </label>
                          <input
                            type="text"
                            value={editTxDescription}
                            onChange={(e) =>
                              onChangeEditTxDescription(
                                e.target.value.toUpperCase()
                              )
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs uppercase theme-input"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold theme-text-secondary mb-1">
                            Date
                          </label>
                          <input
                            type="date"
                            value={editTxDate}
                            onChange={(e) => onChangeEditTxDate(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg text-xs font-mono tabular-nums theme-input"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSaveEditTx(tx)}
                          className="px-4 py-2 text-xs font-semibold theme-btn-primary rounded-lg transition-colors cursor-pointer"
                        >
                          Save Changes
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEditTx}
                          className="px-4 py-2 text-xs font-semibold theme-surface border rounded-lg transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
