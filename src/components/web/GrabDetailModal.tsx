import {
  Check,
  Copy,
  ExternalLink,
  Share2,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import type { GrabItem } from '@/lib/types/grab';
import { GRAB_TYPE_ICONS } from '@/lib/data/sample-grabs';

interface GrabDetailModalProps {
  grab: GrabItem | null;
  onClose: () => void;
  onToast: (msg: string) => void;
  onToggleTask?: (id: string) => void;
}

export function GrabDetailModal({
  grab,
  onClose,
  onToast,
  onToggleTask,
}: GrabDetailModalProps) {
  if (!grab) return null;

  const Icon = grab.icon || GRAB_TYPE_ICONS[grab.type] || Sparkles;

  const handleCopy = () => {
    const textToCopy = grab.url || `${grab.title}\n\n${grab.detail}\n\nTag: ${grab.tag}\nSource: ${grab.source}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
      onToast('Structured Grab copied');
    }
  };

  const handleOpenUrl = () => {
    if (grab.url && typeof window !== 'undefined') {
      window.open(grab.url, '_blank', 'noopener,noreferrer');
      onToast(`Opened ${grab.source}`);
    }
  };

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({
        title: grab.title,
        text: grab.detail,
        url: grab.url || window.location.href,
      }).catch(() => {});
    } else {
      handleCopy();
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className={`type-label card-${grab.color}`} style={{ alignSelf: 'flex-start' }}>
              <Icon size={14} strokeWidth={2.5} /> {grab.type}
            </span>
            <h3>{grab.title}</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: '15px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
            {grab.detail}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              padding: '14px',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-base)',
              border: '1px solid var(--border-default)',
              fontSize: '13px',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Tag size={14} color="var(--text-muted)" />
              <strong>Tag:</strong> {grab.tag}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <strong>Source:</strong> {grab.source}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <strong>Captured:</strong> {grab.time}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Deterministic Actions
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {grab.url && (
                <button
                  className="btn-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  onClick={handleOpenUrl}
                >
                  <ExternalLink size={14} /> Open URL
                </button>
              )}
              {grab.type === 'TASK' && onToggleTask && (
                <button
                  className="btn-primary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: grab.completed ? 'var(--text-secondary)' : 'var(--accent-primary)',
                  }}
                  onClick={() => {
                    onToggleTask(grab.id);
                    onToast(grab.completed ? 'Task reopened' : 'Task completed');
                  }}
                >
                  <Check size={14} /> {grab.completed ? 'Mark Pending' : 'Mark Completed'}
                </button>
              )}
              <button
                className="btn-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                onClick={handleCopy}
              >
                <Copy size={14} /> Copy Object
              </button>
              <button
                className="btn-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                onClick={handleShare}
              >
                <Share2 size={14} /> Share
              </button>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
