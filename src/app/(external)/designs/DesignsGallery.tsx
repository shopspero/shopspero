'use client';

import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { designList, type DesignCategory } from './design-data';
import DesignCard from './DesignCard';

const categories: Array<'All' | DesignCategory> = [
  'All',
  'Outerwear',
  'Shirts',
  'Stickers',
];

export default function DesignsGallery() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | DesignCategory>('All');
  const search = query.trim().toLowerCase();
  const visibleDesigns = designList.filter(
    (design) =>
      (category === 'All' || design.category === category) &&
      [design.name, design.verse, design.colorway, design.category]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(search)
  );

  function resetFilters() {
    setQuery('');
    setCategory('All');
  }

  return (
    <main className="designs-page">
      <header className="designs-header">
        <h1 className="designs-pagetitle">Designs</h1>
      </header>
      <div className="designs-toolbar">
        <label className="designs-search">
          <FiSearch aria-hidden="true" />
          <span className="designs-sr-only">Search designs</span>
          <input
            type="search"
            placeholder="Search designs"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-controls="designs-results"
          />
        </label>
        <div
          className="designs-filters"
          role="group"
          aria-label="Filter designs by category"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              aria-controls="designs-results"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p
        className="designs-result-count"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {visibleDesigns.length}{' '}
        {visibleDesigns.length === 1 ? 'design' : 'designs'}
      </p>
      <div id="designs-results" className="designs-grid">
        {visibleDesigns.map((design, index) => (
          <DesignCard key={design.id} design={design} eager={index < 4} />
        ))}
      </div>
      {visibleDesigns.length === 0 && (
        <div className="designs-empty">
          <h2>No designs found</h2>
          <p>Try another search or category.</p>
          <button type="button" onClick={resetFilters}>
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}
