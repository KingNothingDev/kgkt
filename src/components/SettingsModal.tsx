import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  clubTitleInput: string;
  onChangeClubTitle: (val: string) => void;
  pageTitleInput: string;
  onChangePageTitle: (val: string) => void;
  buttonTextInput: string;
  onChangeButtonText: (val: string) => void;
  isSaving: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  clubTitleInput,
  onChangeClubTitle,
  pageTitleInput,
  onChangePageTitle,
  buttonTextInput,
  onChangeButtonText,
  isSaving,
  onSubmit,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="theme-surface border rounded-xl max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 mb-4 border-b theme-border">
          <h2
            id="settings-modal-title"
            className="font-display text-lg font-bold theme-text-primary"
          >
            Customize Workspace
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 theme-text-muted hover:theme-text-primary rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="configClubTitle"
              className="block text-xs font-semibold theme-text-secondary mb-1.5"
            >
              Club / Organization Title
            </label>
            <input
              id="configClubTitle"
              type="text"
              maxLength={100}
              value={clubTitleInput}
              onChange={(e) => onChangeClubTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 border rounded-lg text-sm theme-input"
              required
            />
          </div>
          <div>
            <label
              htmlFor="configPageTitle"
              className="block text-xs font-semibold theme-text-secondary mb-1.5"
            >
              Page Subtitle
            </label>
            <input
              id="configPageTitle"
              type="text"
              maxLength={150}
              value={pageTitleInput}
              onChange={(e) => onChangePageTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 border rounded-lg text-sm theme-input"
              required
            />
          </div>
          <div>
            <label
              htmlFor="configButtonText"
              className="block text-xs font-semibold theme-text-secondary mb-1.5"
            >
              Payment Submit Button Text
            </label>
            <input
              id="configButtonText"
              type="text"
              maxLength={60}
              value={buttonTextInput}
              onChange={(e) => onChangeButtonText(e.target.value)}
              className="w-full px-3.5 py-2.5 border rounded-lg text-sm theme-input"
              required
            />
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold theme-surface border rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-4 py-2 text-xs font-semibold theme-btn-primary rounded-lg cursor-pointer"
            >
              {isSaving ? 'Saving...' : 'Save Configuration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
