import { useState, useMemo, useCallback, useId } from 'react';
import { MALAYALAM_STARS } from '../../utils/constants';
import { buildWhatsAppLink } from '../../utils/helpers';

const POPULAR_OFFERINGS = [
  { name: 'അഷ്ടദ്രവ്യ മഹാഗണപതിഹോമം', category: 'ഹോമം' },
  { name: 'പഞ്ചാമൃത അഭിഷേകം', category: 'അഭിഷേകം' },
  { name: 'പുഷ്പാഞ്ജലി', category: 'അർച്ചന' },
  { name: 'പാൽപായസം', category: 'നിവേദ്യം' },
  { name: 'നൂറും പാലും (സർപ്പപൂജ)', category: 'സർപ്പപൂജ' },
  { name: 'ഷഷ്ഠി നേർച്ച', category: 'വ്രതം' },
  { name: 'ശക്തിവേൽ ശരവണപൂജ', category: 'വിശേഷാൽ' },
  { name: 'തുലാഭാരം', category: 'നേർച്ച' },
];

const labelStyle = { fontFamily: 'var(--font-malayalam)', color: 'var(--dark-brown)' };

export default function VazhipaduCalculator() {
  const [selectedItems, setSelectedItems] = useState({});
  const [devoteeName, setDevoteeName] = useState('');
  const [star, setStar] = useState(MALAYALAM_STARS[0]);
  const [date, setDate] = useState('');

  const uid = useId();
  const nameId = `${uid}-name`;
  const starId = `${uid}-star`;
  const dateId = `${uid}-date`;

  const today = new Date().toISOString().split('T')[0];

  const toggleOffering = useCallback((name) => {
    setSelectedItems((prev) => {
      const copy = { ...prev };
      if (copy[name]) delete copy[name];
      else copy[name] = 1;
      return copy;
    });
  }, []);

  const selectedList = useMemo(() => Object.keys(selectedItems), [selectedItems]);

  const whatsAppUrl = useMemo(() => {
    if (selectedList.length === 0) return '#';
    const message =
      `നമസ്കാരം, കണ്ണംകോട് ക്ഷേത്രത്തിൽ വഴിപാട് വിവരങ്ങൾ അറിയുവാൻ ആഗ്രഹിക്കുന്നു:\n` +
      `പേര്: ${devoteeName || 'ഭക്തൻ'}\n` +
      `നക്ഷത്രം: ${star}\n` +
      `തീയതി: ${date || 'ഉടൻ'}\n` +
      `വഴിപാടുകൾ:\n` +
      selectedList.map((item, i) => `${i + 1}. ${item}`).join('\n');
    return buildWhatsAppLink(message);
  }, [selectedList, devoteeName, star, date]);

  return (
    <div
      className="vazhipadu-planner-card p-4 p-md-5 rounded-4 shadow-lg my-5 bg-white border"
      style={{ borderColor: 'var(--border-gold)' }}
    >
      <div className="text-center mb-4">
        <span className="section-label">Interactive Offering Planner</span>
        <h3
          className="section-title"
          lang="ml"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '1.9rem' }}
        >
          വഴിപാട് തിരഞ്ഞെടുപ്പും അന്വേഷണവും
        </h3>
        <p className="section-subtitle" lang="ml">
          നിങ്ങളുടെ പേരും നക്ഷത്രവും നൽകി ആവശ്യമായ വഴിപാടുകൾ തിരഞ്ഞെടുത്ത് ഒറ്റ ക്ലിക്കിൽ
          ക്ഷേത്രത്തിലേക്ക് സന്ദേശം അയക്കാം
        </p>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <label htmlFor={nameId} className="form-label fw-bold" style={labelStyle}>
            <span lang="ml">ഭക്തന്റെ പേര്</span> (Devotee Name)
          </label>
          <input
            id={nameId}
            type="text"
            autoComplete="name"
            className="form-control rounded-pill px-3 py-2"
            placeholder="പേര് നൽകുക..."
            value={devoteeName}
            onChange={(e) => setDevoteeName(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <label htmlFor={starId} className="form-label fw-bold" style={labelStyle}>
            <span lang="ml">ജന്മ നക്ഷത്രം</span> (Birth Star)
          </label>
          <select
            id={starId}
            className="form-select rounded-pill px-3 py-2"
            value={star}
            onChange={(e) => setStar(e.target.value)}
          >
            {MALAYALAM_STARS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <label htmlFor={dateId} className="form-label fw-bold" style={labelStyle}>
            <span lang="ml">പൂജ തീയതി</span> (Preferred Date)
          </label>
          <input
            id={dateId}
            type="date"
            min={today}
            className="form-control rounded-pill px-3 py-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      {/* Quick Select Offerings */}
      <div className="mb-4">
        <p
          className="fw-bold mb-3 h6"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--saffron)' }}
        >
          <i className="fas fa-hand-holding-heart me-2" aria-hidden="true"></i>
          <span lang="ml">പ്രധാന വഴിപാടുകൾ തിരഞ്ഞെടുക്കുക</span> (Click to select):
        </p>
        <div className="d-flex flex-wrap gap-2">
          {POPULAR_OFFERINGS.map((po) => {
            const isSelected = !!selectedItems[po.name];
            return (
              <button
                key={po.name}
                type="button"
                lang="ml"
                onClick={() => toggleOffering(po.name)}
                className={`btn btn-sm rounded-pill px-3 py-2 offering-chip ${isSelected ? 'selected' : ''}`}
                aria-pressed={isSelected}
              >
                {isSelected ? '✓ ' : '+ '}
                {po.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Summary Card */}
      {selectedList.length > 0 && (
        <div
          className="p-3 rounded-4 mb-4"
          style={{ background: 'var(--cream-dark)', border: '1px solid var(--border-gold)' }}
          aria-live="polite"
        >
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div lang="ml">
              <strong style={{ fontFamily: 'var(--font-malayalam)' }}>
                തിരഞ്ഞെടുത്ത വഴിപാടുകൾ ({selectedList.length}):
              </strong>
              <div className="small text-muted mt-1">{selectedList.join(', ')}</div>
            </div>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success rounded-pill px-4 py-2 fw-bold"
            >
              <i className="fab fa-whatsapp me-2" aria-hidden="true"></i>
              <span lang="ml">വാട്ട്‌സ്ആപ്പിൽ അന്വേഷിക്കുക</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}