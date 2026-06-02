import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

export type SelectOption = {
  label: string;
  value: string;
};

type Props = {
  label?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
};

export function CustomSelect({ label, value, options, onChange, placeholder = 'Selecione', disabled = false, error }: Props) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen((current) => !current);
      return;
    }

    const currentIndex = Math.max(
      options.findIndex((option) => option.value === value),
      0,
    );

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = (currentIndex + direction + options.length) % options.length;
      onChange(options[nextIndex].value);
    }

    if (event.key === 'Escape') setIsOpen(false);
  }

  return (
    <div ref={rootRef} className={`relative grid gap-2 text-sm font-medium text-secondary ${isOpen ? 'z-[1000]' : 'z-10'}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((current) => !current)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        className="glass-input flex h-11 w-full items-center justify-between gap-3 px-3 text-left outline-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className={selectedOption ? 'truncate text-primary' : 'truncate text-faint'}>{selectedOption?.label ?? placeholder}</span>
        <ChevronDown size={16} className={`shrink-0 transition ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {error && <span className="text-xs font-medium text-danger">{error}</span>}

      {isOpen && (
        <div
          id={`${id}-listbox`}
          role="listbox"
          aria-labelledby={id}
          className="glass-modal glass-popover absolute left-0 right-0 top-[calc(100%+0.35rem)] z-[1001] max-h-64 overflow-auto rounded-2xl p-1"
        >
          {options.map((option) => {
            const isSelected = option.value === value;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm ${
                  isSelected ? 'bg-[color-mix(in_srgb,var(--color-primary),transparent_85%)] text-primary' : 'text-secondary hover:bg-[var(--color-surface-soft)]'
                }`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && <Check size={15} className="text-success" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
