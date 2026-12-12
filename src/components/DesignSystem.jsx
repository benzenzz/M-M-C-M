import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { DEMO_BADGE_TEXT } from '../data/demoData';
import { Icon } from './BrandIcons';
import styles from '../styles/App.module.css';

export function DemoBadge({ text = DEMO_BADGE_TEXT, subtle = false }) {
  if (!text) return null;
  return (
    <span className={`${styles.demoBadge} ${subtle ? styles.demoBadgeSubtle : ''}`}>
      {text}
    </span>
  );
}

export function AvailabilityBadge({ isAvailable }) {
  return (
    <span className={`${styles.statusBadge} ${isAvailable ? styles.statusAvailable : styles.statusUnavailable}`}>
      {isAvailable ? 'Đang mở bán' : 'Tạm hết'}
    </span>
  );
}

/**
 * Accessible breadcrumb trail for hierarchical pages (Discovery -> Kitchen -> Dish).
 */
export function Breadcrumbs({ items }) {
  return (
    <nav className={styles.breadcrumbs} aria-label="Đường dẫn trang">
      <ol>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`}>
              {isLast || !item.to ? (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
              {!isLast && (
                <span className={styles.breadcrumbSep} aria-hidden="true">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
  secondaryLabel,
  secondaryTo,
}) {
  return (
    <div className={styles.emptyState}>
      <DemoBadge subtle />
      <h2>{title}</h2>
      <p>{description}</p>
      <div className={styles.emptyActions}>
        {actionTo && (
          <Link className={styles.primaryButton} to={actionTo}>
            {actionLabel}
          </Link>
        )}
        {onAction && (
          <button type="button" className={styles.primaryButton} onClick={onAction}>
            {actionLabel}
          </button>
        )}
        {secondaryTo && secondaryLabel && (
          <Link className={styles.secondaryButton} to={secondaryTo}>
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}

export function LoadingSkeleton({ count = 3 }) {
  return (
    <div className={styles.productGrid} aria-busy="true" aria-label="Đang dọn thực đơn">
      {Array.from({ length: count }).map((_, index) => (
        <div className={styles.skeletonCard} key={index}>
          <div className={styles.skeletonMedia} />
          <div className={styles.skeletonBody}>
            <div className={styles.skeletonLineShort} />
            <div className={styles.skeletonLineTitle} />
            <div className={styles.skeletonLineBody} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ToastBanner({ message, onDismiss, actionTo, actionLabel }) {
  if (!message) return null;
  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <span>{message}</span>
      <div className={styles.toastActions}>
        {actionTo && actionLabel && (
          <Link className={styles.toastLink} to={actionTo} onClick={onDismiss}>
            {actionLabel}
          </Link>
        )}
        <button
          type="button"
          className={styles.toastClose}
          onClick={onDismiss}
          aria-label="Đóng thông báo"
        >
          ×
        </button>
      </div>
    </div>
  );
}

/**
 * Reusable accessible modal dialog backed by native HTML <dialog>.
 * Manages focus opening, Escape key cancellation, and safe backdrop closing.
 */
/** Native modal for a form or a detail view. Escape and a backdrop click close it. */
export function Dialog({ open, title, onClose, children, id = 'dialog' }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const node = dialogRef.current;
    if (node && open && !node.open) node.showModal();
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby={`${id}-title`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className={styles.modalHeader}>
        <h2 id={`${id}-title`}>{title}</h2>
        <button type="button" className={styles.modalCloseBtn} onClick={onClose} aria-label="Đóng hộp thoại">
          <Icon name="close" size={20} />
        </button>
      </div>
      {children}
    </dialog>
  );
}

export function ConfirmDialog({
  open,
  title,
  badgeText = DEMO_BADGE_TEXT,
  description,
  confirmLabel,
  cancelLabel,
  danger = false,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const node = dialogRef.current;
    if (!node) return;
    if (open && !node.open) {
      node.showModal();
    } else if (!open && node.open) {
      node.close();
    }
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onCancel();
      }}
    >
      <div className={styles.modalHeader}>
        <DemoBadge text={badgeText} />
        <button
          type="button"
          className={styles.modalCloseBtn}
          onClick={onCancel}
          aria-label="Đóng hộp thoại"
        >
          ×
        </button>
      </div>
      <h2 id="confirm-dialog-title">{title}</h2>
      <p id="confirm-dialog-desc">{description}</p>
      <div className={styles.modalActions}>
        <button type="button" className={styles.secondaryButton} onClick={onCancel}>
          {cancelLabel}
        </button>
        <button
          type="button"
          className={danger ? styles.dangerButton : styles.primaryButton}
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
