import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { MONTHS } from '../../utils/getMonthName';

type Props = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

function parseDate(value: string) {
  if (!value) return new Date();
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function toDatabaseDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function toDisplayDate(value: string) {
  if (!value) return '';
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
}

export function CustomDatePicker({ label, value, onChange, disabled = false }: Props) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const selectedDate = useMemo(() => parseDate(value), [value]);
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(selectedDate);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
    const startDate = new Date(firstDay);
    startDate.setDate(firstDay.getDate() - firstDay.getDay());

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + index);
      return date;
    });
  }, [viewDate]);

  function changeMonth(direction: number) {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + direction, 1));
  }

  return (
    <div ref={rootRef} className={`relative grid gap-2 text-sm font-medium text-secondary ${isOpen ? 'z-[1000]' : 'z-10'}`}>
      {label && <span id={`${id}-label`}>{label}</span>}
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => {
          setViewDate(selectedDate);
          setIsOpen((current) => !current);
        }}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-labelledby={label ? `${id}-label ${id}` : undefined}
        className="glass-input flex h-11 w-full items-center justify-between gap-3 px-3 text-left outline-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className={value ? 'text-primary' : 'text-faint'}>{toDisplayDate(value) || 'Selecione uma data'}</span>
        <CalendarDays size={16} />
      </button>

      {isOpen && (
        <div className="glass-modal glass-popover absolute left-0 top-[calc(100%+0.35rem)] z-[1001] w-[min(21rem,calc(100vw-2rem))] rounded-2xl p-3">
          <div className="mb-3 flex items-center justify-between gap-3">
            <button type="button" onClick={() => changeMonth(-1)} className="glass-button-secondary grid h-9 w-9 place-items-center" aria-label="Mês anterior">
              <ChevronLeft size={16} />
            </button>
            <div className="text-center">
              <strong className="block text-sm text-primary">{MONTHS[viewDate.getMonth()]}</strong>
              <span className="text-xs text-secondary">{viewDate.getFullYear()}</span>
            </div>
            <button type="button" onClick={() => changeMonth(1)} className="glass-button-secondary grid h-9 w-9 place-items-center" aria-label="Próximo mês">
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-faint">
            {WEEKDAYS.map((weekday) => (
              <span key={weekday} className="py-1">
                {weekday}
              </span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {calendarDays.map((date) => {
              const databaseDate = toDatabaseDate(date);
              const isSelected = databaseDate === value;
              const isCurrentMonth = date.getMonth() === viewDate.getMonth();

              return (
                <button
                  key={databaseDate}
                  type="button"
                  onClick={() => {
                    onChange(databaseDate);
                    setIsOpen(false);
                  }}
                  className={`h-9 rounded-xl text-sm transition ${
                    isSelected
                      ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[color-mix(in_srgb,var(--color-primary),transparent_74%)]'
                      : isCurrentMonth
                        ? 'text-primary hover:bg-[color-mix(in_srgb,var(--color-primary),transparent_88%)]'
                        : 'text-faint opacity-50 hover:bg-[var(--color-surface-soft)]'
                  }`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
