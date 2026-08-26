import React, { useState } from 'react';
import {
  Check,
  Circle,
  Copy,
  ExternalLink,
  MoreHorizontal,
  Sparkles,
  Tag,
  Trash2,
} from 'lucide-react';
import type { GrabItem } from '@/lib/types/grab';
import { GRAB_TYPE_ICONS } from '@/lib/data/sample-grabs';

interface GrabCardProps {
  grab: GrabItem;
  view: 'grid' | 'list';
  onInspect: (grab: GrabItem) => void;
  onDelete: (id: string) => void;
  onToggleTask?: (id: string) => void;
  onToast: (msg: string) => void;
}

export function GrabCard({
  grab,
  view,
  onInspect,
  onDelete,
  onToggleTask,
  onToast,
}: GrabCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const Icon = grab.icon || GRAB_TYPE_ICONS[grab.type] || Sparkles;

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const textToCopy = grab.url || `${grab.title}\n${grab.detail}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
      onToast('Copied to clipboard');
    }
    setMenuOpen(false);
  };

  const handleOpenUrl = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (grab.url && typeof window !== 'undefined') {
      window.open(grab.url, '_blank', 'noopener,noreferrer');
      onToast(`Opened ${grab.source}`);
    }
    setMenuOpen(false);
  };

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleTask) {
      onToggleTask(grab.id);
      onToast(grab.completed ? 'Task reopened' : 'Task completed');
    }
    setMenuOpen(false);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(grab.id);
    onToast('Grab removed');
    setMenuOpen(false);
  };

  return (
    <article
      className={`grab-card card-${grab.color} ${grab.completed ? 'completed' : ''}`}
      onClick={() => onInspect(grab)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${grab.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onInspect(grab);
        }
      }}
    >
      <div className="card-top">
        <span className="type-label">
          <Icon size={14} strokeWidth={2.5} />
          {grab.type}
        </span>

        <div className="menu-container" onClick={(e) => e.stopPropagation()}>
          <button
            aria-label={`More options for ${grab.title}`}
            aria-expanded={menuOpen}
            className="more"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MoreHorizontal size={19} />
          </button>

          {menuOpen && (
            <div className="menu-popover" onMouseLeave={() => setMenuOpen(false)}>
              {grab.url && (
                <button className="menu-item" onClick={handleOpenUrl}>
                  <ExternalLink size={14} /> Open link
                </button>
              )}
              {grab.type === 'TASK' && (
                <button className="menu-item" onClick={handleToggle}>
                  <Check size={14} /> {grab.completed ? 'Mark pending' : 'Mark done'}
                </button>
              )}
              <button className="menu-item" onClick={handleCopy}>
                <Copy size={14} /> Copy info
              </button>
              <button className="menu-item danger" onClick={handleDelete}>
                <Trash2 size={14} /> Delete grab
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="card-content">
        <h3 style={{ textDecoration: grab.completed ? 'line-through' : 'none', opacity: grab.completed ? 0.65 : 1 }}>
          {grab.title}
        </h3>
        <p>{grab.detail}</p>
      </div>

      <div className="card-footer">
        <span>
          <Circle size={8} fill="currentColor" /> {grab.source}
        </span>
        <time>{grab.time}</time>
      </div>

      <div className="card-tag">
        <Tag size={12} /> {grab.tag}
      </div>
    </article>
  );
}
