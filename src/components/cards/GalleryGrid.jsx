import React, { useState } from 'react';
import { GALLERY_DATA, GALLERY_CATEGORIES } from '../../data/templeData';
import Lightbox from '../common/Lightbox';

export default function GalleryGrid({ limit = 0, showFilters = true }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);

  const items =
    activeFilter === 'all'
      ? limit > 0
        ? GALLERY_DATA.slice(0, limit)
        : GALLERY_DATA
      : limit > 0
        ? GALLERY_DATA.filter((item) => item.category === activeFilter).slice(0, limit)
        : GALLERY_DATA.filter((item) => item.category === activeFilter);

  return (
    <>
      {showFilters && (
        <div className="gallery-filters">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="gallery-grid">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="gallery-item"
            role="button"
            tabIndex={0}
            onClick={() => setLightboxImg(item)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxImg(item);
              }
            }}
            aria-label={`View photo: ${item.captionEng || item.caption}`}
          >
            <div className="gallery-img-wrap">
              <img
                src={item.url}
                alt={item.captionEng || item.caption}
                loading={limit === 0 && idx < 4 ? 'eager' : 'lazy'}
                decoding="async"
                width="600"
                height="450"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="gallery-overlay">
              <span className="gallery-overlay-text">{item.caption}</span>
            </div>
            <i className="fas fa-search-plus gallery-overlay-icon" aria-hidden="true"></i>
          </div>
        ))}
      </div>

      <Lightbox image={lightboxImg} onClose={() => setLightboxImg(null)} />
    </>
  );
}
