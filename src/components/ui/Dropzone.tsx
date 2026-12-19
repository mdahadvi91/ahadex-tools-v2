/**
 * Accessible file dropzone.
 *
 * Supports:
 * - Native keyboard-accessible browse button
 * - Screen-reader accessible name
 * - Drag and drop
 * - Optional accessible hint
 *
 * File validation remains the responsibility of the caller.
 */

import { useId, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';

interface DropzoneProps {
  accept?: string;
  multiple?: boolean;
  onChange: (files: File[]) => void;
  disabled?: boolean;
  hint?: string;
  className?: string;
}

export default function Dropzone({
  accept,
  multiple = false,
  onChange,
  disabled = false,
  hint,
  className = '',
}: DropzoneProps) {
  const { locale } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].fileUi;

  const inputRef = useRef<HTMLInputElement>(null);
  const hintId = useId();
  const [dragging, setDragging] = useState(false);

  const handleFiles = (list: FileList | null): void => {
    if (!list || list.length === 0) return;

    onChange(Array.from(list));
  };

  const onInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    handleFiles(event.currentTarget.files);

    // Allows selecting the same file again.
    event.currentTarget.value = '';
  };

  const onDragOver = (event: DragEvent<HTMLButtonElement>): void => {
    event.preventDefault();

    if (!disabled) {
      event.dataTransfer.dropEffect = 'copy';
      setDragging(true);
    }
  };

  const onDragLeave = (event: DragEvent<HTMLButtonElement>): void => {
    event.preventDefault();

    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setDragging(false);
    }
  };

  const onDrop = (event: DragEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    setDragging(false);

    if (disabled) return;

    handleFiles(event.dataTransfer.files);
  };

  const openBrowser = (): void => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  return (
    <div className="w-full">
      <button
        type="button"
        disabled={disabled}
        aria-describedby={hint ? hintId : undefined}
        onClick={openBrowser}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`group flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-10 text-center backdrop-blur-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 ${
          dragging
            ? 'scale-[1.01] border-brand-500 bg-brand-50/80 shadow-md'
            : 'border-slate-300/90 bg-white/75 hover:border-sky-400 hover:bg-white/92 hover:shadow-sm'
        } ${disabled ? 'cursor-not-allowed opacity-60' : ''} ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
          className="text-brand-600 transition-transform duration-200 group-hover:-translate-y-0.5"
        >
          <path
            d="M12 16V4m0 0L7 9m5-5l5 5M4 20h16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span className="text-sm font-medium text-gray-900">
          {multiple ? t.dropMultiple : t.dropSingle}
        </span>

        {hint && (
          <span id={hintId} className="text-xs text-slate-600">
            {hint}
          </span>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        aria-label={multiple ? t.chooseMultipleAria : t.chooseSingleAria}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={onInputChange}
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />
    </div>
  );
}
