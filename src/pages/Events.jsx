import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { EVENTS_DATA } from '../data/templeData';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import EventDetailCard from '../components/cards/EventDetailCard';
import usePageMeta from '../hooks/usePageMeta'; // created in the previous step

const MONTHLY_IDS = new Set(['monthly', ...EVENTS_DATA.monthly.map((m) => m.id)]);

export default function Events() {
  const [activeTab, setActiveTab] = useState('yearly');
  const location = useLocation();

  usePageMeta(
    'Temple Events & Festivals | Kannamcodu Sree Subrahmanya Swami Temple',
    'Yearly festivals including Maha Thaipooyam and Skanda Shashti, and monthly poojas at Kannamcodu Sree Subrahmanya Swami Temple, Kollam.'
  );

  // 1) Pick the tab from the hash
  useEffect(() => {
    if (!location.hash) return;
    const hash = location.hash.slice(1);
    setActiveTab(MONTHLY_IDS.has(hash) ? 'monthly' : 'yearly');
  }, [location.hash, location.pathname]);

  // 2) Scroll after that tab has rendered
  useEffect(() => {
    if (!location.hash) return;
    const hash = location.hash.slice(1);
    const raf = requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(raf);
  }, [location.hash, activeTab]);

  return (
    <>
      <PageHero
        title="Temple Events & Festivals"
        subtitle="കണ്ണംകോട് ക്ഷേത്രത്തിലെ ആട്ടവിശേഷങ്ങളും ഉത്സവങ്ങളും"
        bgImage="/images/temple/temple-hero.webp"
      />

      <div className="events-tabs-container">
        <div className="container">
          <div className="events-tabs-pill-box" role="tablist" aria-label="Event type">
            <button
              type="button"
              role="tab"
              id="tab-yearly"
              aria-selected={activeTab === 'yearly'}
              aria-controls="yearly-events-wrapper"
              className={`event-tab-btn ${activeTab === 'yearly' ? 'active' : ''}`}
              onClick={() => setActiveTab('yearly')}
            >
              <i className="fas fa-calendar-star me-2" aria-hidden="true"></i>
              <span lang="ml">വാർഷിക ഉത്സവങ്ങൾ</span> (Yearly Events)
            </button>
            <button
              type="button"
              role="tab"
              id="tab-monthly"
              aria-selected={activeTab === 'monthly'}
              aria-controls="monthly-events-wrapper"
              className={`event-tab-btn ${activeTab === 'monthly' ? 'active' : ''}`}
              onClick={() => setActiveTab('monthly')}
            >
              <i className="fas fa-moon me-2" aria-hidden="true"></i>
              <span lang="ml">മാസ പൂജകൾ</span> (Monthly Events)
            </button>
          </div>
        </div>
      </div>

      <div className="container py-3">
        {activeTab === 'yearly' && (
          <div id="yearly-events-wrapper" role="tabpanel" aria-labelledby="tab-yearly">
            <SectionHeader
              label="Annual Celebrations"
              title="Yearly Events"
              titleMal="വാർഷിക വിശേഷങ്ങൾ"
              subtitle="മഹാ തൈപ്പൂയം ഉൾപ്പെടെയുള്ള ഭക്തിസാന്ദ്രമായ ആട്ടവിശേഷങ്ങളുടെ വിശദ വിവരങ്ങൾ"
            />

            {EVENTS_DATA.yearly.map((evt, idx) => (
              <EventDetailCard
                key={evt.id}
                id={evt.id}
                title={evt.title}
                eng={evt.eng}
                badge={evt.badge}
                images={evt.images}
                paragraphs={evt.paragraphs}
                layout="horizontal"
                priority={idx === 0}
              />
            ))}
          </div>
        )}

        {activeTab === 'monthly' && (
          <div id="monthly-events-wrapper" role="tabpanel" aria-labelledby="tab-monthly">
            <SectionHeader
              label="Every Month"
              title="Monthly Events"
              titleMal="മാസ പൂജകൾ"
              subtitle="എല്ലാ മലയാള മാസവും ചിട്ടയായി നടക്കുന്ന വിശേഷാൽ പൂജകളും വഴിപാടുകളും"
            />

            <div className="row g-4">
              {EVENTS_DATA.monthly.map((m, idx) => (
                <div key={m.id} className="col-md-6 col-lg-4">
                  <EventDetailCard
                    id={m.id}
                    title={m.title}
                    eng={m.eng}
                    images={m.images}
                    desc={m.desc}
                    layout="vertical"
                    priority={idx === 0}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}