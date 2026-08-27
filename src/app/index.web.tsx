'use client';

import React, { useMemo, useState, useCallback } from 'react';
import {
  Bookmark,
  Folder,
  Grid2X2,
  List,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { GrabItem, GrabViewMode } from '@/lib/types/grab';
import { FILTERS, INITIAL_GRABS } from '@/lib/data/sample-grabs';
import { GrabCard } from '@/components/web/GrabCard';
import { GrabDetailModal } from '@/components/web/GrabDetailModal';
import { NewGrabModal } from '@/components/web/NewGrabModal';

export default function Page() {
  const [grabs, setGrabs] = useState<GrabItem[]>(INITIAL_GRABS);
  const [activeFilter, setActiveFilter] = useState<string>('All grabs');
  const [query, setQuery] = useState<string>('');
  const [view, setView] = useState<GrabViewMode>('grid');

  // Interactive state
  const [selectedGrab, setSelectedGrab] = useState<GrabItem | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  }, []);

  const handleDeleteGrab = useCallback((id: string) => {
    setGrabs((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const handleToggleTask = useCallback((id: string) => {
    setGrabs((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
    );
  }, []);

  const handleAddGrab = useCallback((newGrab: GrabItem) => {
    setGrabs((prev) => [newGrab, ...prev]);
  }, []);

  const visibleGrabs = useMemo(() => {
    return grabs.filter((grab) => {
      const matchesFilter =
        activeFilter === 'All grabs' ||
        grab.type === activeFilter.slice(0, -1).toUpperCase() ||
        (activeFilter === 'Code' && grab.type === 'CODE') ||
        (activeFilter === 'Links' && grab.type === 'LINK') ||
        (activeFilter === 'Notes' && grab.type === 'NOTE') ||
        (activeFilter === 'Tasks' && grab.type === 'TASK');

      const fullSearchText = `${grab.title} ${grab.detail} ${grab.tag} ${grab.source} ${grab.type}`.toLowerCase();
      const matchesQuery = fullSearchText.includes(query.toLowerCase().trim());
      return matchesFilter && matchesQuery;
    });
  }, [grabs, activeFilter, query]);

  return (
    <main className="grab-shell">
      {/* Topbar Navigation Header */}
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Grab home">
          <span className="wordmark-mark">+</span> grab<span className="wordmark-dot">.</span>
        </a>
        <div className="topbar-right">
          <button
            className="new-grab-btn"
            onClick={() => setIsNewModalOpen(true)}
            aria-label="Add new grab"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>New Grab</span>
          </button>
          <span className="status-pill">
            <span className="status-dot" /> all synced
          </span>
          <button className="avatar" aria-label="Open profile">
            JD
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="content" id="top">
        {/* Collection Controls Header */}
        <section className="collection-head" aria-label="Grab collection controls">
          <div className="collection-title">
            <Folder size={21} strokeWidth={2.5} />
            <h2>YOUR GRABS</h2>
            <span className="count">{grabs.length}</span>
          </div>

          <div className="toolbar">
            <label className="search-box">
              <Search size={17} />
              <span className="sr-only">Search grabs</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your grabs..."
              />
              {query.length > 0 && (
                <button
                  className="search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </label>

            <div className="view-toggle" aria-label="Change view">
              <button
                className={view === 'grid' ? 'selected' : ''}
                onClick={() => setView('grid')}
                aria-label="Grid view"
              >
                <Grid2X2 size={17} />
              </button>
              <button
                className={view === 'list' ? 'selected' : ''}
                onClick={() => setView('list')}
                aria-label="List view"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* Filter Row Navigation */}
        <nav className="filter-row" aria-label="Filter grabs">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? 'active' : ''}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </nav>

        {/* Grab Cards Grid / List */}
        <section
          className={`grab-grid ${view === 'list' ? 'list-view' : ''}`}
          aria-live="polite"
        >
          {visibleGrabs.map((grab) => (
            <GrabCard
              key={grab.id || grab.title}
              grab={grab}
              view={view}
              onInspect={setSelectedGrab}
              onDelete={handleDeleteGrab}
              onToggleTask={handleToggleTask}
              onToast={showToast}
            />
          ))}
        </section>

        {/* Empty State */}
        {visibleGrabs.length === 0 && (
          <div className="empty-state">
            <Bookmark size={32} />
            <h3>Nothing here yet.</h3>
            <p>
              {query || activeFilter !== 'All grabs'
                ? 'Try adjusting your search or switching filters.'
                : 'Your collection is empty. Grabs from your device will appear here.'}
            </p>
            {(query || activeFilter !== 'All grabs') && (
              <button
                onClick={() => {
                  setQuery('');
                  setActiveFilter('All grabs');
                }}
              >
                Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Bottom Note & Manifesto */}
        <footer className="bottom-note">
          <span className="mini-mark">+</span>
          <span>GRAB IT. GET ON WITH IT.</span>
          <span className="line" />
          <span>{visibleGrabs.length} things worth keeping</span>
        </footer>
      </div>

      {/* Detail Inspection Modal */}
      <GrabDetailModal
        grab={selectedGrab}
        onClose={() => setSelectedGrab(null)}
        onToast={showToast}
        onToggleTask={handleToggleTask}
      />

      {/* New Grab Creation Modal */}
      <NewGrabModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onAdd={handleAddGrab}
        onToast={showToast}
      />

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="toast-container" role="status">
          <Sparkles size={15} color="var(--accent-primary)" />
          <span>{toastMessage}</span>
        </div>
      )}
    </main>
  );
}
