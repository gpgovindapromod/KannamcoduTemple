import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { VAZHIPADU_DATA, VAZHIPADU_CATEGORIES, POOJA_TIMETABLE } from '../data/templeData';
import { TEMPLE_INFO } from '../utils/constants';
import { buildTelLink } from '../utils/helpers';
import PageHero from '../components/common/PageHero';
import DarshanBar from '../components/features/DarshanBar';
import SectionHeader from '../components/common/SectionHeader';
import SpotlightCard from '../components/common/reactbits/SpotlightCard';
import usePageMeta from '../hooks/usePageMeta';

const VazhipaduCalculator = lazy(() => import('../components/features/VazhipaduCalculator'));

const headingStyle = {
  fontFamily: 'var(--font-heading)',
  color: 'var(--saffron)',
  letterSpacing: '1px',
  fontSize: '0.9rem',
};

function PoojaTable({ caption, rows }) {
  return (
    <div className="pooja-table shadow-sm">
      <table>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">സമയം</th>
            <th scope="col">പൂജ</th>
            <th scope="col">വിവരണം</th>
          </tr>
        </thead>
        <tbody lang="ml">
          {rows.map((p) => (
            <tr key={`${p.time}-${p.name}`}>
              <td className="time fw-bold text-danger">{p.time}</td>
              <td>
                <strong className="text-dark">{p.name}</strong>
              </td>
              <td>{p.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Pooja() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const location = useLocation();

  usePageMeta(
    'Pooja Schedule & Vazhipadu List | Kannamcodu Sree Subrahmanya Swami Temple',
    'Explore the daily pooja timetable, morning and evening worship rituals, and complete directory of devotional offerings and vazhipadus.'
  );

  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (!el) return;
    const t = setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    return () => clearTimeout(t);
  }, [location.hash, location.pathname]);

  // Keeps each offering's real number (1..N) even when filtered
  const displayedList = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? VAZHIPADU_DATA
        : (VAZHIPADU_CATEGORIES[selectedCategory]?.items ?? []);
    const q = search.trim().toLowerCase();
    return base
      .map((item) => ({ item, no: VAZHIPADU_DATA.indexOf(item) + 1 }))
      .filter(({ item }) => !q || item.toLowerCase().includes(q));
  }, [search, selectedCategory]);

  return (
    <>
      <PageHero
        title="Pooja Schedule & Vazhipadu List"
        subtitle="നിത്യ പൂജാ ക്രമവും വഴിപാട് വിവരങ്ങളും"
        bgImage="/images/temple/temple-evening.webp"
      />

      <DarshanBar />

      <section className="py-5" style={{ background: 'var(--cream)' }}>
        <div className="container">
          {/* Section 1: Daily Pooja Chart */}
          <div id="pooja-chart" className="mb-5">
            <SectionHeader
              label="Timetable"
              title="Daily Pooja Chart"
              titleMal="നിത്യ പൂജാ ക്രമം"
            />

            <div className="row g-4 mb-5">
              <div className="col-lg-6">
                <h2 className="h5 mb-3 text-uppercase" style={headingStyle}>
                  <i className="fas fa-sun me-2 text-warning" aria-hidden="true"></i>Morning Poojas
                  / <span lang="ml">രാവിലെ പൂജകൾ</span>
                </h2>
                <PoojaTable caption="Morning poojas" rows={POOJA_TIMETABLE.morning} />
              </div>

              <div className="col-lg-6">
                <h2 className="h5 mb-3 text-uppercase" style={headingStyle}>
                  <i className="fas fa-moon me-2 text-warning" aria-hidden="true"></i>Evening
                  Poojas / <span lang="ml">വൈകുന്നേര പൂജകൾ</span>
                </h2>
                <PoojaTable caption="Evening poojas" rows={POOJA_TIMETABLE.evening} />
              </div>
            </div>
          </div>

          {/* Section 2: Offering Planner & Vazhipadu List */}
          <div id="vazhipadu">
            <Suspense fallback={<div className="text-center py-4 text-muted">വഴിപാട് കാൽക്കുലേറ്റർ ലോഡ് ചെയ്യുന്നു...</div>}>
              <VazhipaduCalculator />
            </Suspense>

            <div className="mt-5 mb-4">
              <SectionHeader
                label="Devotional Offerings"
                title="Vazhipadu Directory"
                titleMal={`വഴിപാട് വിവരങ്ങൾ (${VAZHIPADU_DATA.length} പൂജകൾ)`}
                subtitle="ഭക്തർക്ക് ക്ഷേത്രത്തിൽ സമർപ്പിക്കാവുന്ന പ്രധാന വഴിപാടുകൾ വിഭാഗം തിരിച്ച്"
              />
            </div>

            {/* Category filter pills */}
            <div className="d-flex justify-content-center gap-2 flex-wrap mb-4">
              <button
                type="button"
                aria-pressed={selectedCategory === 'all'}
                className={`btn btn-sm rounded-pill px-3 fw-bold ${selectedCategory === 'all' ? 'btn-warning text-dark' : 'btn-outline-dark'
                  }`}
                onClick={() => setSelectedCategory('all')}
              >
                <span lang="ml">എല്ലാം</span> (All {VAZHIPADU_DATA.length})
              </button>
              {Object.entries(VAZHIPADU_CATEGORIES).map(([key, cat]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selectedCategory === key}
                  lang="ml"
                  className={`btn btn-sm rounded-pill px-3 fw-bold ${selectedCategory === key ? 'btn-warning text-dark' : 'btn-outline-dark'
                    }`}
                  onClick={() => setSelectedCategory(key)}
                  style={{ fontFamily: 'var(--font-malayalam)', fontSize: '0.82rem' }}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="mb-4">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-box"
                aria-label="Search vazhipadu by name"
                placeholder="🔍 വഴിപാട് തിരയുക (Search by name)..."
              />
            </div>

            <div className="row g-3" aria-live="polite">
              {displayedList.length === 0 && (
                <p className="text-center text-muted">No matching vazhipadu found.</p>
              )}
              {displayedList.map(({ item, no }) => (
                <div key={item} className="col-sm-6 col-md-4 col-lg-3">
                  <SpotlightCard
                    className="pooja-item-card h-100"
                    spotlightColor="rgba(212, 160, 23, 0.15)"
                  >
                    <div className="pooja-num">{no}</div>
                    <div className="pooja-name" lang="ml">
                      {item}
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>

            <div
              className="mt-5 p-4 text-center rounded-4 shadow-sm"
              style={{ background: 'white', border: '2px dashed var(--gold)' }}
            >
              <h2
                className="h5"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--dark-brown)' }}
                lang="ml"
              >
                <i className="fas fa-receipt me-2 text-warning" aria-hidden="true"></i>
                വഴിപാടുകൾ ബുക്ക് ചെയ്യുന്നതിന്
              </h2>
              <p
                lang="ml"
                style={{
                  fontFamily: 'var(--font-malayalam)',
                  color: 'var(--medium-brown)',
                  lineHeight: '1.9',
                  marginBottom: '1.2rem',
                }}
              >
                പ്രത്യേക പൂജകൾ, ചോറൂൺ, വിവാഹം, തുലാഭാരം, ഉണ്ണിയപ്പം വഴിപാട് തുടങ്ങിയവ മുൻകൂട്ടി
                ബുക്ക് ചെയ്യുന്നതിനായി ക്ഷേത്ര ഓഫീസുമായി ബന്ധപ്പെടുക.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                {TEMPLE_INFO.phones.slice(0, 2).map((ph) => (
                  <a
                    key={ph.raw}
                    href={buildTelLink(ph.raw)}
                    className="btn-temple btn btn-lg text-decoration-none"
                  >
                    <i className="fas fa-phone-alt me-2" aria-hidden="true"></i>
                    {ph.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
