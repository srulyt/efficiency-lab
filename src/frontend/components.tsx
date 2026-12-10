import { useEffect, useId, useRef, type ReactNode } from 'react';

type IconName = 'dashboard' | 'projects' | 'tasks' | 'settings' | 'plus' | 'search'
  | 'arrow' | 'check' | 'clock' | 'alert' | 'close' | 'edit' | 'trash' | 'archive'
  | 'menu' | 'chevron' | 'spark' | 'calendar';

const paths: Record<IconName, ReactNode> = {
  dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  projects: <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10H3Z" />,
  tasks: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m8 9 1 1 2-2m2 1h3m-8 6 1 1 2-2m2 1h3" /></>,
  settings: <><path d="m10 3-.6 2.2-2 .9-2-.7-2 3.4 1.5 1.6v2.3L3.4 14l2 3.5 2-.7 2 .9L10 20h4l.6-2.3 2-.9 2 .7 2-3.5-1.5-1.3v-2.3l1.5-1.6-2-3.4-2 .7-2-.9L14 3Z" /><circle cx="12" cy="11.5" r="3" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  alert: <><path d="m12 3 10 18H2Z" /><path d="M12 9v4m0 3v1" /></>,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  edit: <><path d="m15 4 5 5M4 20l5-1L21 7l-5-5L4 14Z" /></>,
  trash: <><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" /></>,
  archive: <><path d="M4 8v12h16V8M3 3h18v5H3Zm6 9h6" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  spark: <><path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3Z" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2" /></>,
};

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true">{paths[name]}</svg>;
}

export function Loading({ label = 'Loading workspace…' }: { label?: string }) {
  return <div className="loading-state" role="status"><span className="spinner" />{label}</div>;
}

export function ErrorState({ message, retry }: { message: string; retry: () => void }) {
  return <div className="error-state" role="alert">
    <Icon name="alert" /><div><strong>We couldn’t load this view</strong><p>{message}</p></div>
    <button className="button secondary" onClick={retry}>Try again</button>
  </div>;
}

export function EmptyState({ title, children, action }: {
  title: string; children: ReactNode; action?: ReactNode;
}) {
  return <div className="empty-state">
    <span className="empty-icon"><Icon name="spark" size={28} /></span>
    <h3>{title}</h3><p>{children}</p>{action}
  </div>;
}

export function Modal({ title, subtitle, children, onClose, busy = false, compact = false }: {
  title: string; subtitle?: string; children: ReactNode;
  onClose: () => void; busy?: boolean; compact?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const subtitleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      trigger?.focus();
    };
  }, []);

  return <dialog ref={ref} aria-labelledby={titleId}
    aria-describedby={subtitle ? subtitleId : undefined}
    className={`dialog ${compact ? 'dialog-compact' : ''}`}
    onCancel={event => {
      event.preventDefault();
      if (!busy) onClose();
    }}
    onClick={event => {
      if (event.target !== event.currentTarget || busy) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right
        || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
    }}>
    <div className="dialog-heading">
      <div><h2 id={titleId}>{title}</h2>{subtitle && <p id={subtitleId}>{subtitle}</p>}</div>
      <button className="icon-button" aria-label="Close dialog" disabled={busy} onClick={onClose}>
        <Icon name="close" />
      </button>
    </div>
    {children}
  </dialog>;
}

export function Confirmation({ title, children, confirmLabel, busy, error, onConfirm, onClose }: {
  title: string; children: ReactNode; confirmLabel: string; busy: boolean; error: string;
  onConfirm: () => void; onClose: () => void;
}) {
  return <Modal title={title} onClose={onClose} busy={busy} compact>
    <div className="confirmation-body"><span className="danger-icon"><Icon name="alert" size={25} /></span>
      <p>{children}</p></div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="dialog-footer">
      <button className="button secondary" onClick={onClose} disabled={busy} autoFocus>Cancel</button>
      <button className="button danger" onClick={onConfirm} disabled={busy}>
        {busy ? 'Working…' : confirmLabel}
      </button>
    </div>
  </Modal>;
}

export function initials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase() || '—';
}

// Date-only deadlines are calendar values, not UTC timestamps.
export function formatDate(value: string | null): string {
  if (!value) return 'No due date';
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    .format(new Date(year!, month! - 1, day!));
}

export function localToday(): string {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

export function formatTimestamp(value: string): string {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  }).format(new Date(value));
}
