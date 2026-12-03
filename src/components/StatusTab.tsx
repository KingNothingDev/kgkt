import React from 'react';
import { Check, X, Search, Edit3, Trash2, Calendar } from 'lucide-react';
import { MONTHS, MemberRecord, PaymentRecord } from '../types';

interface StatusTabProps {
  dataLoading: boolean;
  sortedMembers: MemberRecord[];
  payments: PaymentRecord[];
  sortedPayments: PaymentRecord[];
  memberMonthMatrix: Record<string, Record<string, boolean>>;
  activePaymentYear: string;
  selectedYear: string;
  availableYears: string[];
  onYearFilterChange: (year: string) => void;
  statusSearch: string;
  onChangeStatusSearch: (q: string) => void;
  editingPaymentId: string | null;
  editPaymentMemberId: string;
  editPaymentMonths: string;
  editPaymentAmount: string;
  editPaymentDate: string;
  onChangeEditPaymentMemberId: (id: string) => void;
  onChangeEditPaymentMonths: (months: string) => void;
  onChangeEditPaymentAmount: (amt: string) => void;
  onChangeEditPaymentDate: (dt: string) => void;
  onStartEditPayment: (payment: PaymentRecord) => void;
  onSaveEditPayment: (payment: PaymentRecord) => void;
  onCancelEditPayment: () => void;
  deletingPaymentId: string | null;
  onSetDeletingPaymentId: (id: string | null) => void;
  onConfirmDeletePayment: (id: string) => void;
  onQuickRecordMonth: (memberId: string, month: string) => void;
  onGoToMembers: () => void;
  onGoToPayments: () => void;
}

export const StatusTab: React.FC<StatusTabProps> = ({
  dataLoading,
  sortedMembers,
  payments,
  sortedPayments,
  memberMonthMatrix,
  activePaymentYear,
  selectedYear,
  availableYears,
  onYearFilterChange,
  statusSearch,
  onChangeStatusSearch,
  editingPaymentId,
  editPaymentMemberId,
  editPaymentMonths,
  editPaymentAmount,
  editPaymentDate,
  onChangeEditPaymentMemberId,
  onChangeEditPaymentMonths,
  onChangeEditPaymentAmount,
  onChangeEditPaymentDate,
  onStartEditPayment,
  onSaveEditPayment,
  onCancelEditPayment,
  deletingPaymentId,
  onSetDeletingPaymentId,
  onConfirmDeletePayment,
  onQuickRecordMonth,
  onGoToMembers,
  onGoToPayments,
}) => {
  return (
    <div className="space-y-8">
      {/* Payment Status Matrix */}
      <section className="theme-surface border rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b theme-border">
          <div>
            <h2 className="font-display text-xl font-bold theme-text-primary">
              {activePaymentYear} Payment Status Matrix
            </h2>
            <p className="text-sm theme-text-secondary mt-1">
              Monthly completion across all registered members. Click any unpaid cell to record that month directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 theme-subtle border rounded-lg">
              <Calendar className="w-3.5 h-3.5 theme-accent-text shrink-0" />
              <label
                htmlFor="matrixYearSelect"
                className="text-xs font-semibold theme-text-secondary whitespace-nowrap"
              >
                Matrix Year
              </label>
              <select
                id="matrixYearSelect"
                value={activePaymentYear}
                onChange={(e) => onYearFilterChange(e.target.value)}
                className="text-xs font-mono font-bold theme-text-primary bg-transparent focus:outline-none cursor-pointer"
              >
                {availableYears.map((yr) => (
                  <option
                    key={yr}
                    value={yr}
                    className="theme-surface theme-text-primary"
                  >
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold theme-text-secondary">
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded bg-emerald-600 text-white inline-flex items-center justify-center">
                  <Check className="w-3 h-3" aria-hidden="true" />
                </span>
                <span>Paid</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded bg-rose-600 text-white inline-flex items-center justify-center">
                  <X className="w-3 h-3" aria-hidden="true" />
                </span>
                <span>Unpaid</span>
              </div>
            </div>
          </div>
        </div>

        {dataLoading ? (
          <div className="space-y-2 animate-pulse">
            {[0, 1, 2, 3, 4].map((row) => (
              <div key={row} className="h-10 rounded-lg theme-subtle" />
            ))}
          </div>
        ) : sortedMembers.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm theme-text-muted mb-4">
              No members added yet. Add members to view the 12-month payment status matrix.
            </p>
            <button
              type="button"
              onClick={onGoToMembers}
              className="px-4 py-2 text-xs font-semibold theme-btn-primary rounded-lg transition-colors cursor-pointer"
            >
              Go to Manage Members
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto border theme-border rounded-xl">
            <table className="min-w-full border-collapse text-sm">
              <thead>
                <tr className="theme-subtle border-b theme-border">
                  <th className="sticky left-0 z-10 theme-subtle px-4 py-3 text-left font-semibold theme-text-primary border-r theme-border">
                    Member
                  </th>
                  {MONTHS.map((month) => (
                    <th
                      key={month}
                      className="px-2.5 py-3 text-center font-semibold theme-text-secondary text-xs border-r theme-border whitespace-nowrap"
                    >
                      {month.substring(0, 3)}
                    </th>
                  ))}
                  <th className="px-3 py-3 text-center font-semibold theme-text-secondary text-xs border-r theme-border whitespace-nowrap">
                    Progress
                  </th>
                  <th className="px-4 py-3 text-right font-semibold theme-text-primary text-xs whitespace-nowrap">
                    Total Paid
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {sortedMembers.map((member) => {
                  const memberTotal = payments
                    .filter(
                      (p) =>
                        p.paymentDate?.startsWith(activePaymentYear) &&
                        (p.memberId === member.id ||
                          p.memberName.toUpperCase() ===
                            member.memberName.toUpperCase())
                    )
                    .reduce((sum, p) => sum + Number(p.feeAmount || 0), 0);

                  const paidMonthsCount = MONTHS.filter(
                    (m) => memberMonthMatrix[member.id]?.[m]
                  ).length;

                  return (
                    <tr key={member.id} className="theme-row-hover transition-colors">
                      <td className="sticky left-0 z-10 theme-surface px-4 py-2.5 font-semibold text-xs sm:text-sm theme-text-primary border-r theme-border whitespace-nowrap">
                        {member.memberName}
                      </td>
                      {MONTHS.map((month) => {
                        const isPaid =
                          memberMonthMatrix[member.id]?.[month] ?? false;
                        return (
                          <td
                            key={month}
                            className={`p-1 text-center border-r theme-border ${
                              isPaid
                                ? 'bg-emerald-600 text-white'
                                : 'bg-rose-600/90 text-white'
                            }`}
                          >
                            {isPaid ? (
                              <span
                                title={`${member.memberName} · ${month} ${activePaymentYear}: Paid`}
                                aria-label={`${member.memberName} ${month} Paid`}
                                className="inline-flex items-center justify-center w-full h-7 font-bold text-xs"
                              >
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onQuickRecordMonth(member.id, month)}
                                title={`Record ${month} ${activePaymentYear} payment for ${member.memberName}`}
                                aria-label={`Record unpaid ${month} for ${member.memberName}`}
                                className="inline-flex items-center justify-center w-full h-7 font-bold text-xs hover:bg-black/15 rounded transition-colors cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-3 py-2.5 text-center font-mono tabular-nums text-xs theme-text-secondary border-r theme-border whitespace-nowrap">
                        {paidMonthsCount}/12
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums font-semibold theme-text-primary whitespace-nowrap">
                        ${memberTotal.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Payment History */}
      <section className="theme-surface border rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b theme-border">
          <div>
            <h2 className="font-display text-xl font-bold theme-text-primary">
              Payment History ({selectedYear === 'all' ? 'All Years' : selectedYear})
            </h2>
            <p className="text-sm theme-text-secondary mt-1">
              Chronological log of recorded member fee payments with inline editing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedYear}
              onChange={(e) => onYearFilterChange(e.target.value)}
              aria-label="Filter payment history by year"
              className="px-3 py-2 border rounded-lg text-xs font-mono font-semibold theme-input"
            >
              <option value="all">All Years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  Year: {yr}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 theme-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={statusSearch}
                onChange={(e) => onChangeStatusSearch(e.target.value.toUpperCase())}
                placeholder="Filter member or month..."
                className="w-full pl-9 pr-3.5 py-2 border rounded-lg text-xs theme-input"
              />
            </div>
          </div>
        </div>

        {dataLoading ? (
          <div className="space-y-3 animate-pulse">
            {[0, 1, 2].map((r) => (
              <div key={r} className="h-14 rounded-lg theme-subtle" />
            ))}
          </div>
        ) : sortedPayments.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm theme-text-muted mb-4">
              No payments recorded for this period yet.
            </p>
            <button
              type="button"
              onClick={onGoToPayments}
              className="px-4 py-2 text-xs font-semibold theme-btn-primary rounded-lg transition-colors cursor-pointer"
            >
              Record First Payment
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-color)] border-t border-b theme-border">
            {sortedPayments.map((payment) => {
              const isEditing = editingPaymentId === payment.id;
              const isDeleting = deletingPaymentId === payment.id;

              return (
                <div key={payment.id} className="py-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base theme-text-primary">
                        {payment.memberName}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs theme-text-muted">
                        <span>Months: {payment.months}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {payment.paymentDate}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono tabular-nums text-base font-bold theme-accent-text">
                        ${Number(payment.feeAmount).toFixed(2)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onStartEditPayment(payment)}
                          className="px-3 py-1.5 text-xs font-semibold theme-subtle border rounded-lg hover:opacity-80 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetDeletingPaymentId(payment.id)}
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
                        Delete this payment record for {payment.memberName}?
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onConfirmDeletePayment(payment.id)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer"
                        >
                          Yes, Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetDeletingPaymentId(null)}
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
                        Edit Payment Record
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold theme-text-secondary mb-1">
                            Member
                          </label>
                          <select
                            value={editPaymentMemberId}
                            onChange={(e) =>
                              onChangeEditPaymentMemberId(e.target.value)
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs theme-input"
                          >
                            {sortedMembers.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.memberName}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold theme-text-secondary mb-1">
                            Months (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={editPaymentMonths}
                            onChange={(e) =>
                              onChangeEditPaymentMonths(
                                e.target.value.toUpperCase()
                              )
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs theme-input uppercase"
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
                            value={editPaymentAmount}
                            onChange={(e) =>
                              onChangeEditPaymentAmount(e.target.value)
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs font-mono tabular-nums theme-input"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold theme-text-secondary mb-1">
                            Date
                          </label>
                          <input
                            type="date"
                            value={editPaymentDate}
                            onChange={(e) =>
                              onChangeEditPaymentDate(e.target.value)
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs font-mono tabular-nums theme-input"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSaveEditPayment(payment)}
                          className="px-4 py-2 text-xs font-semibold theme-btn-primary rounded-lg transition-colors cursor-pointer"
                        >
                          Save Changes
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEditPayment}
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
