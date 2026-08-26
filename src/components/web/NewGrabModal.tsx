import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import type { GrabColor, GrabItem, GrabObjectType } from '@/lib/types/grab';
import { GRAB_TYPE_ICONS } from '@/lib/data/sample-grabs';

interface NewGrabModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newGrab: GrabItem) => void;
  onToast: (msg: string) => void;
}

export function NewGrabModal({
  isOpen,
  onClose,
  onAdd,
  onToast,
}: NewGrabModalProps) {
  const [type, setType] = useState<GrabObjectType>('NOTE');
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [source, setSource] = useState('Web capture');
  const [tag, setTag] = useState('Ideas');
  const [color, setColor] = useState<GrabColor>('blue');
  const [url, setUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      onToast('Please enter a title for the Grab');
      return;
    }

    const newGrab: GrabItem = {
      id: `grab-${Date.now()}`,
      type,
      icon: GRAB_TYPE_ICONS[type],
      title: title.trim(),
      detail: detail.trim() || 'No additional details provided.',
      source: source.trim() || 'Manual grab',
      time: 'Just now',
      timestamp: Date.now(),
      color,
      tag: tag.trim() || 'General',
      url: type === 'LINK' ? (url.trim() || undefined) : undefined,
      completed: false,
    };

    onAdd(newGrab);
    onToast('New Grab created!');
    onClose();

    // Reset fields
    setTitle('');
    setDetail('');
    setUrl('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="type-label" style={{ background: 'var(--accent-soft)', color: 'var(--accent-primary)', alignSelf: 'flex-start' }}>
              <Sparkles size={14} /> New Grab
            </span>
            <h3>Capture & Understand</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label htmlFor="grab-type">Object Type</label>
            <select
              id="grab-type"
              value={type}
              onChange={(e) => {
                const newType = e.target.value as GrabObjectType;
                setType(newType);
                if (newType === 'LINK') {
                  setColor('lime');
                  setTag('Read later');
                } else if (newType === 'TASK') {
                  setColor('coral');
                  setTag('To do');
                } else if (newType === 'NOTE') {
                  setColor('blue');
                  setTag('Work');
                }
              }}
            >
              <option value="NOTE">NOTE - Note or Thought</option>
              <option value="LINK">LINK - Web Link or Article</option>
              <option value="TASK">TASK - Actionable Item</option>
              <option value="EVENT">EVENT - Calendar Event</option>
              <option value="PLACE">PLACE - Location or Map</option>
              <option value="CODE">CODE - Snippet or Command</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="grab-title">Title / Headline</label>
            <input
              id="grab-title"
              type="text"
              placeholder="e.g. Design meeting key takeaways"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="grab-detail">Detail / Semantic Content</label>
            <textarea
              id="grab-detail"
              rows={3}
              placeholder="Structured notes, extracted text, or summary..."
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
            />
          </div>

          {type === 'LINK' && (
            <div className="form-group">
              <label htmlFor="grab-url">URL</label>
              <input
                id="grab-url"
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label htmlFor="grab-source">Source</label>
              <input
                id="grab-source"
                type="text"
                placeholder="e.g. read.cv, Slack"
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="grab-tag">Tag / Folder</label>
              <input
                id="grab-tag"
                type="text"
                placeholder="e.g. Work, Inspo"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Color Theme</label>
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              {(['lime', 'blue', 'coral', 'yellow', 'pink', 'lavender'] as GrabColor[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`card-${c}`}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    border: color === c ? '2px solid var(--text-primary)' : '1px solid var(--border-default)',
                    boxShadow: color === c ? '0 0 0 2px var(--accent-soft)' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                  aria-label={`Select ${c} color`}
                />
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Grab
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
