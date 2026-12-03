import React from 'react';
import { Plus, Search } from 'lucide-react';
import {
  MONTHS,
  MemberRecord,
  PaymentRecord,
  VALIDATION_RULES,
} from '../types';

interface MembersTabProps {
  dataLoading: boolean;
  sortedMembers: MemberRecord[];
  payments: PaymentRecord[];
  yearFilteredPayments: PaymentRecord[];
  memberMonthMatrix: Record<string, Record<string, boolean>>;
  selectedYear: string;
  activePaymentYear: string;
  availableYears: string[];
  onYearFilterChange: (year: string) => void;
  newMemberName: string;
  onChangeNewMemberName: (val: string) => void;
  isAddingMember: boolean;
  onAddMember: (e: React.FormEvent) => void;
  memberSearch: string;
  onChangeMemberSearch: (q: string) => void;
  editingMemberId: string | null;
  editMemberNameInput: string;
  onChangeEditMemberNameInput: (val: string) => void;
  onStartRenameMember: (member: MemberRecord) => void;
  onSaveRenameMember: (member: MemberRecord) => void;
  onCancelRenameMember: () => void;
  deletingMemberId: string | null;
  onSetDeletingMemberId: (id: string | null) => void;
  onConfirmDeleteMember: (member: MemberRecord) => void;
  onRecordFeeForMember: (memberId: string) => void;
}

export const MembersTab: React.FC<MembersTabProps> = ({
  dataLoading,
  sortedMembers,
  payments,
  yearFilteredPayments,
  memberMonthMatrix,
  selectedYear,
  activePaymentYear,
  availableYears,
  onYearFilterChange,
  newMemberName,
  onChangeNewMemberName,
  isAddingMember,
  onAddMember,
  memberSearch,
  onChangeMemberSearch,
  editingMemberId,
  editMemberNameInput,
  onChangeEditMemberNameInput,
  onStartRenameMember,
  onSaveRenameMember,
  onCancelRenameMember,
  deletingMemberId,
  onSetDeletingMemberId,
  onConfirmDeleteMember,
  onRecordFeeForMember,
}) => {
  const filteredMembers = sortedMembers.filter((m) =>
    !memberSearch.trim()
      ? true
      : m.memberName.toUpperCase().includes(memberSearch.trim().toUpperCase())
  );

  return (
    <section className="theme-surface border rounded-xl p-6 sm:p-8">
      <div className="pb-6 mb-6 border-b theme-border">
        <h2 className="font-display text-xl font-bold theme-text-primary">
          Manage Club Members
        </h2>
        <p className="text-sm theme-text-secondary mt-1">
          Add new members to the directory or review annual dues coverage per member.
        </p>
      </div>

      {/* Add Member Form */}
      <form
        onSubmit={onAddMember}
        className="pb-8 mb-8 border-b theme-border"
      >
        <label
          htmlFor="newMemberName"
          className="block text-xs font-semibold theme-text-secondary mb-2"
        >
          Add New Member
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="newMemberName"
            type="text"
            maxLength={VALIDATION_RULES.MEMBER_NAME_MAX_LEN}
            value={newMemberName}
            onChange={(e) => onChangeNewMemberName(e.target.value.toUpperCase())}
            placeholder="ENTER MEMBER FULL NAME"
            className="flex-1 px-4 py-2.5 border rounded-lg text-sm uppercase theme-input"
            required
          />
          <button
            type="submit"
            disabled={isAddingMember}
            className="px-6 py-2.5 theme-btn-primary disabled:opacity-50 font-semibold rounded-lg text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {isAddingMember ? 'Adding...' : 'Add Member'}
          </button>
        </div>
      </form>

      {/* Current Members Directory */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-bold theme-text-primary">
            Current Members ({sortedMembers.length})
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedYear}
              onChange={(e) => onYearFilterChange(e.target.value)}
              aria-label="Filter member payment stats by year"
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
              <Search className="w-3.5 h-3.5 theme-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={memberSearch}
                onChange={(e) =>
                  onChangeMemberSearch(e.target.value.toUpperCase())
                }
                placeholder="Search member name..."
                className="w-full pl-8 pr-3 py-2 border rounded-lg text-xs theme-input"
              />
            </div>
          </div>
        </div>

        {dataLoading ? (
          <div className="space-y-3 animate-pulse">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-14 rounded-lg theme-subtle" />
            ))}
          </div>
        ) : sortedMembers.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm theme-text-muted">
              No members added yet. Add your first member above or click &ldquo;Load Sample Data&rdquo;.
            </p>
          </div>
        ) : filteredMembers.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm theme-text-muted">
              No members match &ldquo;{memberSearch}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-color)] border-t border-b theme-border">
            {filteredMembers.map((member) => {
              const memberPayments = yearFilteredPayments.filter(
                (p) =>
                  p.memberId === member.id ||
                  p.memberName.toUpperCase() ===
                    member.memberName.toUpperCase()
              );
              const allTimeMemberPayments = payments.filter(
                (p) =>
                  p.memberId === member.id ||
                  p.memberName.toUpperCase() ===
                    member.memberName.toUpperCase()
              );
              const totalPaid = memberPayments.reduce(
                (sum, p) => sum + Number(p.feeAmount || 0),
                0
              );
              const monthsCoveredCount = MONTHS.filter(
                (m) => memberMonthMatrix[member.id]?.[m]
              ).length;
              const pct = Math.round(
                (monthsCoveredCount / MONTHS.length) * 100
              );

              const isRenaming = editingMemberId === member.id;
              const isDeleting = deletingMemberId === member.id;

              return (
                <div key={member.id} className="py-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-sm sm:text-base theme-text-primary truncate">
                        {member.memberName}
                      </h4>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs theme-text-muted font-mono tabular-nums">
                        <span>
                          {memberPayments.length} payment(s) (
                          {selectedYear === 'all' ? 'All Years' : selectedYear})
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {monthsCoveredCount}/12 months ({activePaymentYear})
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold theme-accent-text">
                          ${totalPaid.toFixed(2)}
                        </span>
                      </div>
                      <div className="mt-2 max-w-xs h-1.5 rounded-full theme-subtle overflow-hidden">
                        <div
                          className="h-full bg-[var(--accent-primary)] transition-all duration-200"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onRecordFeeForMember(member.id)}
                        className="px-3 py-1.5 text-xs font-semibold theme-btn-soft border rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Record Fee
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartRenameMember(member)}
                        className="px-3 py-1.5 text-xs font-semibold theme-subtle border rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Rename
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetDeletingMemberId(member.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-red-700 dark:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {isRenaming && (
                    <div className="mt-3 p-4 theme-subtle border rounded-lg flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <input
                        type="text"
                        value={editMemberNameInput}
                        onChange={(e) =>
                          onChangeEditMemberNameInput(
                            e.target.value.toUpperCase()
                          )
                        }
                        maxLength={VALIDATION_RULES.MEMBER_NAME_MAX_LEN}
                        className="flex-1 px-3 py-2 border rounded-lg text-xs uppercase theme-input"
                      />
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSaveRenameMember(member)}
                          className="px-3.5 py-2 text-xs font-semibold theme-btn-primary rounded-lg transition-colors cursor-pointer"
                        >
                          Save Name
                        </button>
                        <button
                          type="button"
                          onClick={onCancelRenameMember}
                          className="px-3.5 py-2 text-xs font-semibold theme-surface border rounded-lg transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {isDeleting && (
                    <div className="mt-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                        This will delete {member.memberName} and all{' '}
                        {allTimeMemberPayments.length} of their payment records. Are you sure?
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onConfirmDeleteMember(member)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer"
                        >
                          Yes, Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetDeletingMemberId(null)}
                          className="px-3.5 py-1.5 text-xs font-semibold theme-surface border rounded-lg transition-colors cursor-pointer"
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
      </div>
    </section>
  );
};
