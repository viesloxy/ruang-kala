import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useApp } from '../context/AppContext';
import { fmtRp, scopeChipLabel, fmtDate } from '../utils';
import { Search, SlidersHorizontal, Lock, MapPin, ShieldCheck, CalendarDays } from 'lucide-react';

export function CatalogView() {
  const { equipment, clusterOn, toggleCluster, kampus, cluster, role } = useApp();
  const isAdmin = role === 'ADMIN';
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Semua');
  const [start, setStart] = useState('2026-11-14');
  const [end, setEnd] = useState('2026-11-16');
  const [showFilters, setShowFilters] = useState(false);
  const fmtLong = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  const cats = useMemo(() => ['Semua', ...new Set(equipment.map(e => e.category))], [equipment]);
  const filtered = equipment.filter(e => {
    const okQ = (e.name + e.category + e.ownerName).toLowerCase().includes(q.toLowerCase());
    const okC = cat === 'Semua' || e.category === cat;
    return okQ && okC;
  });

  return <DashboardLayout nav="katalog">
    <div className="page-title">{isAdmin ? 'Katalog Platform' : 'Katalog Perlengkapan'}</div>
    <div className="page-sub">{isAdmin
      ? 'Moderasi seluruh perlengkapan lintas kampus: pemilik, lingkup akses, tarif, dan status ketersediaan.'
      : `Cari & kunci tanggal barang di ${kampus}${clusterOn ? ` + klaster ${cluster}` : ''} untuk acara 1–3 hari.`}</div>

    <div className="card-sm catalog-filter" style={{ marginBottom: 16 }}>
      <div className="filter-grid">
        <div className="search-pill"><Search size={16} color="#6B7485" /><input placeholder="Cari pompa balon, HT, proyektor..." value={q} onChange={e => setQ(e.target.value)} /><button className="filter-btn" onClick={() => setShowFilters(v => !v)} aria-label="Buka filter"><SlidersHorizontal size={15} /></button></div>
        {!isAdmin && <div className="date-range">
          <label className="date-field"><span>Mulai</span>
            <div className="date-control"><CalendarDays size={15} color="var(--muted)" /><span className="date-text">{fmtLong(start)}</span><input className="date-native" type="date" value={start} onChange={e => setStart(e.target.value)} aria-label="Tanggal mulai" /></div>
          </label>
          <label className="date-field"><span>Selesai</span>
            <div className="date-control"><CalendarDays size={15} color="var(--muted)" /><span className="date-text">{fmtLong(end)}</span><input className="date-native" type="date" value={end} onChange={e => setEnd(e.target.value)} aria-label="Tanggal selesai" /></div>
          </label>
        </div>}
        {!isAdmin && <button className={`btn ${clusterOn ? 'btn-primary' : 'btn-ghost'} btn-sm cluster-btn`} onClick={toggleCluster}>{clusterOn ? 'Klaster Aktif' : 'Hanya Kampus Saya'}</button>}
      </div>
      <div className="pill-row" style={{ marginTop: 10 }}>{cats.map(c => <button key={c} className={`pill ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>)}</div>
      {showFilters && <div className="filter-panel">
        <div className="field"><label>Kategori</label><select className="select" value={cat} onChange={e => setCat(e.target.value)}>{cats.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
        {!isAdmin && <div className="field"><label>Lingkup pencarian</label><button className={`btn ${clusterOn ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={toggleCluster}>{clusterOn ? 'Klaster kampus terdekat' : 'Hanya kampus saya'}</button></div>}
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-primary btn-sm" onClick={() => setShowFilters(false)}>Terapkan</button>
          <button className="btn btn-ghost btn-sm" onClick={() => { setQ(''); setCat('Semua'); setStart('2026-11-14'); setEnd('2026-11-16'); setShowFilters(false); }}>Reset</button>
        </div>
      </div>}
    </div>

    {isAdmin && <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
          <thead><tr style={{ borderBottom: '1px solid var(--divider)' }}>
            {['Barang', 'Pemilik', 'Lingkup', 'Tarif', 'Kondisi', 'Lokasi', 'Status'].map(h => <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: 11, fontWeight: 400, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.04em' }}>{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map(e => <tr key={e.id} style={{ borderTop: '1px solid var(--divider)' }}>
              <td style={{ padding: '12px 16px' }}><div className="row" style={{ gap: 10 }}><img className="sq" src={e.img} alt="" style={{ width: 40, height: 40 }} /><div><div style={{ fontSize: 13.5 }}>{e.name}</div><div className="caption">{e.category}</div></div></div></td>
              <td style={{ padding: '12px 16px' }}><div style={{ fontSize: 13 }}>{e.ownerName}</div><div className="caption mono">{e.ownerNim && e.ownerNim !== '-' ? e.ownerNim : e.ownerOrg}</div></td>
              <td style={{ padding: '12px 16px' }}><span className="chip-light">{scopeChipLabel(e.scope)}</span></td>
              <td style={{ padding: '12px 16px' }}>{e.dailyRate === 0 ? <span className="badge-ok">Gratis</span> : fmtRp(e.dailyRate)}</td>
              <td style={{ padding: '12px 16px' }}>{e.condition}%</td>
              <td style={{ padding: '12px 16px' }}><span className="caption">{e.location}</span></td>
              <td style={{ padding: '12px 16px' }}>{e.scope === 'SCOPE_INTERNAL' ? <span className="lock-badge"><Lock size={10} /> Internal</span> : e.lockedDates.length ? <span className="badge-warn">{e.lockedDates.length} hari terkunci</span> : <span className="badge-ok">Tersedia</span>}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </div>}
    <div className="grid g3" style={isAdmin ? { display: 'none' } : undefined}>
      {filtered.map(e => {
        const locked = e.scope === 'SCOPE_INTERNAL';
        return <div key={e.id} className="eq-card card-hover" onClick={() => nav(`/katalog/${e.id}`)} style={{ cursor: 'pointer' }}>
          <div style={{ position: 'relative' }}>
            <img className="eq-img" src={e.img} alt={e.name} />
            <span style={{ position: 'absolute', top: 10, left: 10 }}>{e.dailyRate === 0 ? <span className="badge-ok">Gratis</span> : <span className="chip-light">{fmtRp(e.dailyRate)}/hari</span>}</span>
            {locked && <span className="lock-badge" style={{ position: 'absolute', top: 10, right: 10 }}><Lock size={11} /> Internal</span>}
          </div>
          <div className="eq-body">
            <div className="eq-title">{e.name}</div>
            <div className="caption"><ShieldCheck size={11} style={{ display: 'inline', verticalAlign: '-1px' }} /> {e.ownerName} · {e.ownerOrg}</div>
            <div className="row wrap" style={{ gap: 4 }}>
              <span className="chip-light">{e.category}</span>
              <span className="chip-light">{scopeChipLabel(e.scope)}</span>
              <span className="chip-light">Kondisi {e.condition}%</span>
            </div>
            <div className="divider" style={{ margin: '2px 0' }} />
            <div className="between">
              <span className="caption"><MapPin size={11} style={{ display: 'inline', verticalAlign: '-1px' }} /> {e.location}</span>
              {locked
                ? <button className="btn btn-ghost btn-sm" disabled style={{ opacity: .5 }}>Tidak Tersedia</button>
                : <span className="btn btn-primary btn-sm">Kunci Tanggal</span>}
            </div>
          </div>
        </div>;
      })}
    </div>
    {!filtered.length && <div className="empty">
      {isAdmin ? 'Tidak ada barang yang cocok dengan pencarian.' : <>Belum ada barang yang cocok di kampus ini.<br /><br /><button className="btn btn-primary" onClick={toggleCluster}>Perluas ke Klaster Kampus Terdekat</button></>}
    </div>}
  </DashboardLayout>;
}