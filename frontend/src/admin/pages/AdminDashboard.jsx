import React from "react";
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { clearToken, fetchMessages, fetchStats, updateMessageStatus } from '../../services/api';

const STATUS = {
  NEW: { label: 'جديدة', bg: '#e8f1ff', fg: '#1d4ed8' },
  REVIEWED: { label: 'تمت المراجعة', bg: '#fff4d6', fg: '#8a6100' },
  IN_PROGRESS: { label: 'قيد المتابعة', bg: '#efe7ff', fg: '#6d28d9' },
  COMPLETED: { label: 'مكتملة', bg: '#dff6e8', fg: '#17703f' },
};
const fmt = (d) => new Date(d).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
const Badge = ({ s }) => (
  <span className="kn-badge" style={{ '--b-bg': STATUS[s].bg, '--b-fg': STATUS[s].fg }}>{STATUS[s].label}</span>
);

export default function AdminDashboard({ admin, onLogout }) {
  const [stats, setStats] = useState(null);
  const [data, setData] = useState({ items: [], pages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [s, m] = await Promise.all([fetchStats(), fetchMessages({ search, status, page, limit: 10 })]);
      setStats(s); setData(m);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, [search, status, page]);

  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  const logout = () => { clearToken(); onLogout(); };

  const changeStatus = async (id, next) => {
    try {
      const updated = await updateMessageStatus(id, next);
      setSelected(updated); load();
    } catch (e) { setError(e.message); }
  };

  const cards = stats && [
    ['إجمالي الرسائل', stats.total, 'var(--kn-primary)'],
    ['الرسائل الجديدة', stats.NEW, STATUS.NEW.fg],
    ['تمت مراجعتها', stats.REVIEWED, STATUS.REVIEWED.fg],
    ['قيد المتابعة', stats.IN_PROGRESS, STATUS.IN_PROGRESS.fg],
    ['مكتملة', stats.COMPLETED, STATUS.COMPLETED.fg],
  ];

  return (
    <>
      <header className="kn-top">
        <h1>لوحة تحكم خيرات النيل</h1>
        <div><span>{admin?.name}</span><button className="kn-btn kn-btn--ghost" onClick={logout}>تسجيل الخروج</button></div>
      </header>

      <main className="kn-main">
        {error && <div className="kn-error" role="alert">{error}</div>}

        <div className="kn-stats">
          {cards?.map(([label, n, c], i) => (
            <motion.div key={label} className="kn-stat" style={{ '--c': c }}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <b>{n}</b><small>{label}</small>
            </motion.div>
          ))}
        </div>

        <div className="kn-toolbar">
          <input className="kn-input" placeholder="بحث بالاسم أو الهاتف أو الرسالة…" value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          <select className="kn-select" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">كل الحالات</option>
            {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>

        <div className="kn-list">
          {!loading && data.items.length === 0 && <div className="kn-empty">لا توجد رسائل مطابقة</div>}
          <AnimatePresence mode="popLayout">
            {data.items.map((m) => (
              <motion.div key={m.id} layout className="kn-row" onClick={() => setSelected(m)}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <strong>{m.name} <span className="kn-row__meta" dir="ltr">· {m.phone}</span></strong>
                <Badge s={m.status} />
                <p>{m.comment}</p>
                <span className="kn-row__meta">{fmt(m.createdAt)}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {data.pages > 1 && (
          <div className="kn-pager">
            <button className="kn-btn kn-btn--ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>السابق</button>
            <span>{page} / {data.pages}</span>
            <button className="kn-btn kn-btn--ghost" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>التالي</button>
          </div>
        )}
      </main>

      <AnimatePresence>
        {selected && (
          <>
            <motion.div className="kn-overlay" onClick={() => setSelected(null)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside className="kn-drawer" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}>
              <h2>تفاصيل الرسالة</h2>
              <Badge s={selected.status} />
              <dl>
                <dt>الاسم</dt><dd>{selected.name}</dd>
                <dt>رقم الهاتف</dt><dd dir="ltr" style={{ textAlign: 'right' }}>{selected.phone}</dd>
                <dt>تاريخ الإرسال</dt><dd>{fmt(selected.createdAt)}</dd>
                <dt>الرسالة</dt><dd>{selected.comment}</dd>
              </dl>
              <label className="kn-field">تغيير الحالة
                <select className="kn-select" value={selected.status} onChange={(e) => changeStatus(selected.id, e.target.value)}>
                  {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </label>
              <button className="kn-btn kn-btn--ghost" onClick={() => setSelected(null)}>إغلاق</button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
