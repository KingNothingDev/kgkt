import React from 'react';
import { Check, AlertTriangle, ArrowRight } from 'lucide-react';
import {
  MONTHS,
  MemberRecord,
  PaymentRecord,
  VALIDATION_RULES,
} from '../types';

interface PaymentsTabProps {
  dataLoading: boolean;
  sortedMembers: MemberRecord[];
  payments: PaymentRecord[];
  selectedMemberId: string;
  onSelectMemberId: (id: string) => void;
  selectedMemberRecord: MemberRecord | null;
  activePaymentYear: string;
  availableYears: string[];
  onYearFilterChange: (year: string) => void;
  paymentDateInput: string;
  onChangePaymentDate: (date: string) => void;
  selectedMonths: string[];
  paidMonthsForSelectedMember: Set<string>;
  memberMonthMatrix: Record<string, Record<string, boolean>>;
  duplicateMonthsWarning: string[];
  feeAmountInput: string;
  onChangeFeeAmount: (val: string) => void;
  isSavingPayment: boolean;
  submitButtonLabel: string;
  onToggleMonth: (month: string) => void;
  onSelectAllMonths: () => void;
  onClearAllMonths: () => void;
  onSubmitPayment: (e: React.FormEvent) => void;
  onGoToMembers: () => void;
  onGoToStatus: () => void;
}

export const PaymentsTab: React.FC<PaymentsTabProps> = ({
  dataLoading,
  sortedMembers,
  payments,
  selectedMemberId,
  onSelectMemberId,
  selectedMemberRecord,
  activePaymentYear,
  availableYears,
  onYearFilterChange,
  paymentDateInput,
  onChangePaymentDate,
  selectedMonths,
  paidMonthsForSelectedMember,
  memberMonthMatrix,
  duplicateMonthsWarning,
  feeAmountInput,
  onChangeFeeAmount,
  isSavingPayment,
  submitButtonLabel,
  onToggleMonth,
  onSelectAllMonths,
  onClearAllMonths,
  onSubmitPayment,
  onGoToMembers,
  onGoToStatus,
}) => {
  const parsedFee = parseFloat(feeAmountInput);
  const perMonthRate =
    !isNaN(parsedFee) && parsedFee > 0 && selectedMonths.length > 0
      ? parsedFee / selectedMonths.length
      : null;

  const selectedMemberYearTotal = selectedMemberRecord
    ? payments
        .filter(
          (p) =>
            p.paymentDate?.startsWith(activePaymentYear) &&
            (p.memberId === selectedMemberRecord.id ||
              p.memberName.toUpperCase() ===
                selectedMemberRecord.memberName.toUpperCase())
        )
        .reduce((sum, p) => sum + Number(p.feeAmount || 0), 0)
    : 0;

  const unpaidMonthsList = MONTHS.filter(
    (m) => !paidMonthsForSelectedMember.has(m)
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Primary Form Panel */}
      <section className="lg:col-span-7 xl:col-span-8 theme-surface border rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b theme-border">
          <div>
            <h2 className="font-display text-xl font-bold theme-text-primary">
              Record Membership Payment
            </h2>
            <p className="text-sm theme-text-secondary mt-1">
              Select a member and check the months covered by their dues. Completed months are locked automatically.
            </p>
          </div>
          {sortedMembers.length === 0 && !dataLoading && (
            <button
              type="button"
              onClick={onGoToMembers}
              className="px-4 py-2 text-xs font-semibold theme-btn-soft border rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add Members First
            </button>
          )}
        </div>

        <form onSubmit={onSubmitPayment} className="space-y-6">
          {/* Member, Year, Date */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="memberSelect"
                className="block text-xs font-semibold theme-text-secondary mb-2"
              >
                Member
              </label>
              <select
                id="memberSelect"
                value={selectedMemberId}
                onChange={(e) => onSelectMemberId(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-lg text-sm theme-input transition-colors"
                required
              >
                <option value="">Choose a member...</option>
                {sortedMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.memberName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="recordPaymentYearSelect"
                className="block text-xs font-semibold theme-text-secondary mb-2"
              >
                Dues Year
              </label>
              <select
                id="recordPaymentYearSelect"
                value={activePaymentYear}
                onChange={(e) => onYearFilterChange(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-lg text-sm font-mono tabular-nums font-semibold theme-input transition-colors"
              >
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="paymentDateInput"
                className="block text-xs font-semibold theme-text-secondary mb-2"
              >
                Payment Date
              </label>
              <input
                id="paymentDateInput"
                type="date"
                value={paymentDateInput}
                onChange={(e) => onChangePaymentDate(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-lg text-sm font-mono tabular-nums theme-input transition-colors"
                required
              />
            </div>
          </div>

          {/* 12-Month Selection Grid */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold theme-text-secondary">
                  Months Covered ({activePaymentYear})
                </span>
                {selectedMemberRecord && (
                  <span className="text-xs theme-text-muted font-mono tabular-nums">
                    · {paidMonthsForSelectedMember.size}/12 paid
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onSelectAllMonths}
                  disabled={paidMonthsForSelectedMember.size === MONTHS.length}
                  className="px-3 py-1.5 text-xs font-semibold theme-btn-soft border disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Select All Unpaid
                </button>
                <button
                  type="button"
                  onClick={onClearAllMonths}
                  className="px-3 py-1.5 text-xs font-semibold theme-subtle border rounded-lg hover:opacity-80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {MONTHS.map((month) => {
                const isAlreadyPaid = paidMonthsForSelectedMember.has(month);
                const isChecked = !isAlreadyPaid && selectedMonths.includes(month);

                return (
                  <label
                    key={month}
                    aria-disabled={isAlreadyPaid}
                    className={`flex items-center justify-between px-3.5 py-2.5 min-h-[44px] border rounded-lg transition-colors duration-150 select-none ${
                      isAlreadyPaid
                        ? 'border-emerald-500/30 bg-emerald-500/10 opacity-65 cursor-not-allowed'
                        : isChecked
                        ? 'theme-btn-soft ring-1 ring-[var(--accent-primary)] cursor-pointer'
                        : 'theme-surface hover:border-[var(--accent-primary)] cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled={isAlreadyPaid}
                        onChange={() => onToggleMonth(month)}
                        className="w-4 h-4 accent-[var(--accent-primary)] rounded disabled:opacity-40 disabled:cursor-not-allowed"
                      />
                      <span
                        className={`text-sm font-medium ${
                          isAlreadyPaid
                            ? 'text-emerald-700 dark:text-emerald-400 line-through'
                            : 'theme-text-primary'
                        }`}
                      >
                        {month}
                      </span>
                    </div>
                    {isAlreadyPaid && (
                      <span
                        title="Payment already completed for this month"
                        className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-0.5 shrink-0"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Paid
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>

          {duplicateMonthsWarning.length > 0 && (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-semibold text-sm mb-1">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  {selectedMemberRecord?.memberName} already has recorded payments for:
                </span>
              </div>
              <p className="text-xs text-amber-700 dark:text-amber-300 font-mono pl-6">
                {duplicateMonthsWarning.join(' · ')}
              </p>
            </div>
          )}

          {/* Fee Amount */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="feeAmount"
                className="block text-xs font-semibold theme-text-secondary"
              >
                Total Fee Amount ($)
              </label>
              <div className="flex items-center gap-3 text-xs theme-text-muted font-mono tabular-nums">
                {selectedMonths.length > 0 && (
                  <span>{selectedMonths.length} month(s) selected</span>
                )}
                {perMonthRate !== null && (
                  <span>· ${perMonthRate.toFixed(2)} / month</span>
                )}
              </div>
            </div>
            <input
              id="feeAmount"
              type="number"
              step="0.01"
              min="0"
              max={VALIDATION_RULES.MAX_FEE_AMOUNT}
              value={feeAmountInput}
              onChange={(e) => onChangeFeeAmount(e.target.value)}
              placeholder="Enter total fee amount (e.g. 20.00)"
              className="w-full px-3.5 py-2.5 border rounded-lg text-sm font-mono tabular-nums theme-input transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            disabled={
              isSavingPayment ||
              (selectedMemberRecord !== null &&
                paidMonthsForSelectedMember.size === MONTHS.length)
            }
            className="w-full py-3 px-6 theme-btn-primary disabled:opacity-50 disabled:cursor-not-allowed font-semibold rounded-lg transition-colors duration-150 text-sm cursor-pointer"
          >
            {isSavingPayment
              ? 'Saving Payment...'
              : selectedMemberRecord &&
                paidMonthsForSelectedMember.size === MONTHS.length
              ? 'All 12 Months Paid for Selected Member'
              : submitButtonLabel}
          </button>
        </form>
      </section>

      {/* Secondary Live Ledger Context Panel */}
      <aside className="lg:col-span-5 xl:col-span-4 theme-surface border rounded-xl p-6 space-y-6">
        {selectedMemberRecord ? (
          <>
            <div className="pb-4 border-b theme-border">
              <p className="text-xs font-medium theme-text-muted">
                Selected Member · {activePaymentYear}
              </p>
              <h3 className="font-display text-lg font-bold theme-text-primary mt-1">
                {selectedMemberRecord.memberName}
              </h3>
              <div className="mt-3 flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="theme-text-secondary">
                  {paidMonthsForSelectedMember.size} of 12 months paid
                </span>
                <span className="font-bold theme-accent-text">
                  ${selectedMemberYearTotal.toFixed(2)}
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full theme-subtle overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-primary)] transition-all duration-200"
                  style={{
                    width: `${Math.round(
                      (paidMonthsForSelectedMember.size / MONTHS.length) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold theme-text-secondary mb-2.5">
                Remaining Unpaid Months ({unpaidMonthsList.length})
              </p>
              {unpaidMonthsList.length === 0 ? (
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  All 12 months are settled for {activePaymentYear}.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {unpaidMonthsList.map((m) => {
                    const isPicked = selectedMonths.includes(m);
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onToggleMonth(m)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                          isPicked
                            ? 'theme-btn-primary border-transparent'
                            : 'theme-subtle theme-text-secondary hover:theme-text-primary'
                        }`}
                      >
                        {m.slice(0, 3)}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-4 border-t theme-border space-y-2">
              <p className="text-xs font-semibold theme-text-secondary">
                Pending Entry Preview
              </p>
              <div className="flex items-center justify-between text-xs theme-text-muted">
                <span>Selected months</span>
                <span className="font-mono tabular-nums theme-text-primary font-medium">
                  {selectedMonths.length > 0
                    ? `${selectedMonths.length} (${selectedMonths
                        .map((m) => m.slice(0, 3))
                        .join(', ')})`
                    : 'None'}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs theme-text-muted">
                <span>Amount to record</span>
                <span className="font-mono tabular-nums theme-accent-text font-bold">
                  ${!isNaN(parsedFee) && parsedFee >= 0 ? parsedFee.toFixed(2) : '0.00'}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="pb-4 border-b theme-border">
              <h3 className="font-display text-base font-bold theme-text-primary">
                Quick Member Select ({activePaymentYear})
              </h3>
              <p className="text-xs theme-text-secondary mt-1">
                Pick a member below to inspect their unpaid months and record fees.
              </p>
            </div>

            {dataLoading ? (
              <div className="space-y-2.5 animate-pulse">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-10 rounded-lg theme-subtle" />
                ))}
              </div>
            ) : sortedMembers.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-xs theme-text-muted mb-3">
                  No members registered yet.
                </p>
                <button
                  type="button"
                  onClick={onGoToMembers}
                  className="px-4 py-2 text-xs font-semibold theme-btn-primary rounded-lg cursor-pointer"
                >
                  Add First Member
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--border-color)] max-h-[380px] overflow-y-auto">
                {sortedMembers.map((member) => {
                  const paidCount = MONTHS.filter(
                    (m) => memberMonthMatrix[member.id]?.[m]
                  ).length;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => onSelectMemberId(member.id)}
                      className="w-full py-2.5 px-2 flex items-center justify-between gap-3 text-left theme-row-hover rounded-md transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-semibold theme-text-primary truncate">
                        {member.memberName}
                      </span>
                      <span className="text-xs font-mono tabular-nums theme-text-muted shrink-0">
                        {paidCount}/12
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}

        <div className="pt-4 border-t theme-border">
          <button
            type="button"
            onClick={onGoToStatus}
            className="w-full py-2 px-3 text-xs font-semibold theme-subtle border rounded-lg hover:opacity-85 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            View Full {activePaymentYear} Matrix
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  );
};
