import { useEffect, useMemo, useState } from 'react';
import {
  Activity, BriefcaseBusiness, CalendarDays, Check, ChevronDown,
  Download, LayoutDashboard, ListFilter, Menu, Moon, Plus, Search, Settings,
  Sun, Target, TrendingUp, X, Pencil, Trash2,
  ExternalLink, Github, Sparkles, ArrowUpRight,
} from 'lucide-react';

type Status = 'Wishlist' | 'Applied' | 'Interview' | 'Offer' | 'Rejected';
type Job = {
  id: string; company: string; role: string; location: string; type: string;
  status: Status; date: string; salary: string; url: string; notes: string;
  interviewDate: string;
};
const STORAGE_KEY = 'applyflow.jobs.v1';
const THEME_KEY = 'applyflow.theme.v1';
const statuses: Status[] = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];
const seedJobs: Job[] = [
  { id: '1', company: 'Linear', role: 'Frontend Developer', location: 'Remote', type: 'Full-time', status: 'Interview', date: '2026-12-15', salary: '$90k–$120k', url: 'https://linear.app', notes: 'Prepare React and product thinking examples.', interviewDate: '2026-12-23' },
  { id: '2', company: 'Vercel', role: 'Junior Software Engineer', location: 'Remote', type: 'Full-time', status: 'Applied', date: '2026-12-13', salary: '$75k–$95k', url: 'https://vercel.com', notes: 'Applied through careers page.', interviewDate: '' },
  { id: '3', company: 'Notion', role: 'Product Support Specialist', location: 'New York / Remote', type: 'Full-time', status: 'Wishlist', date: '2026-12-12', salary: '$65k–$80k', url: 'https://notion.so', notes: 'Check role requirements before applying.', interviewDate: '' },
  { id: '4', company: 'Figma', role: 'Customer Success Associate', location: 'Remote', type: 'Full-time', status: 'Rejected', date: '2026-12-08', salary: '$60k–$75k', url: 'https://figma.com', notes: 'Keep for future opportunities.', interviewDate: '' },
  { id: '5', company: 'Stripe', role: 'Technical Support Engineer', location: 'Dublin', type: 'Hybrid', status: 'Offer', date: '2026-12-02', salary: '€55k–€70k', url: 'https://stripe.com', notes: 'Review offer and benefits.', interviewDate: '' },
];
const emptyJob = (): Job => ({ id: crypto.randomUUID(), company: '', role: '', location: '', type: 'Full-time', status: 'Applied', date: new Date().toISOString().slice(0, 10), salary: '', url: '', notes: '', interviewDate: '' });
const initials = (name: string) => name.split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase();
const colors = ['#6d5ce8', '#0e9f83', '#e58a39', '#3984d8', '#d15b84'];

export default function App() {
  const [jobs, setJobs] = useState<Job[]>(() => {
    try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) as Job[] : seedJobs; }
    catch { return seedJobs; }
  });
  const [dark, setDark] = useState(() => localStorage.getItem(THEME_KEY) === 'dark');
  const [activePage, setActivePage] = useState('Overview');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All statuses');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Job | null>(null);
  const [form, setForm] = useState<Job>(emptyJob());
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs)); }, [jobs]);
  useEffect(() => { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(''), 2600); return () => window.clearTimeout(timer); }, [toast]);

  const stats = useMemo(() => ({
    total: jobs.length,
    applied: jobs.filter(j => j.status === 'Applied').length,
    interviews: jobs.filter(j => j.status === 'Interview').length,
    offers: jobs.filter(j => j.status === 'Offer').length,
    rejected: jobs.filter(j => j.status === 'Rejected').length,
  }), [jobs]);
  const visibleJobs = useMemo(() => jobs.filter(j => {
    const q = query.toLowerCase();
    return (filter === 'All statuses' || j.status === filter) && `${j.company} ${j.role} ${j.location}`.toLowerCase().includes(q);
  }).sort((a, b) => b.date.localeCompare(a.date)), [jobs, query, filter]);
  const upcoming = jobs.filter(j => j.status === 'Interview' && j.interviewDate).sort((a, b) => a.interviewDate.localeCompare(b.interviewDate));
  const rate = stats.total ? Math.round((stats.interviews + stats.offers) / stats.total * 100) : 0;

  function openAdd() { setEditing(null); setForm(emptyJob()); setModalOpen(true); }
  function openEdit(job: Job) { setEditing(job); setForm({ ...job }); setModalOpen(true); }
  function saveJob(e: React.FormEvent) {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;
    setJobs(old => editing ? old.map(j => j.id === editing.id ? form : j) : [form, ...old]);
    setModalOpen(false); setToast(editing ? 'Application updated' : 'Application added');
  }
  function removeJob(id: string) {
    if (!window.confirm('Delete this application? This cannot be undone.')) return;
    setJobs(old => old.filter(j => j.id !== id)); setToast('Application deleted');
  }
  function exportCsv() {
    const headers = ['Company', 'Role', 'Location', 'Type', 'Status', 'Applied date', 'Salary', 'Job URL', 'Interview date', 'Notes'];
    const rows = jobs.map(j => [j.company, j.role, j.location, j.type, j.status, j.date, j.salary, j.url, j.interviewDate, j.notes]);
    const csv = [headers, ...rows].map(row => row.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' }); const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'applyflow-applications.csv'; a.click(); URL.revokeObjectURL(url); setToast('CSV exported');
  }
  function changeStatus(job: Job, status: Status) { setJobs(old => old.map(j => j.id === job.id ? { ...j, status } : j)); }

  const nav = [
    { name: 'Overview', icon: LayoutDashboard }, { name: 'Applications', icon: BriefcaseBusiness },
    { name: 'Interviews', icon: CalendarDays },
  ];
  const pageTitle = activePage === 'Overview' ? 'Overview' : activePage;

  return <div className={`app-shell ${dark ? 'dark' : ''}`}>
    <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Activity size={21}/></div><span>apply<span className="brand-light">flow</span></span></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.name} className={`nav-item ${activePage === item.name ? 'active' : ''}`} onClick={() => { setActivePage(item.name); setMobileNav(false); }}><item.icon size={18}/><span>{item.name}</span>{item.name === 'Applications' && <span className="nav-count">{jobs.length}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="tip-card"><div className="tip-icon"><Sparkles size={16}/></div><strong>Keep your momentum</strong><p>Small steps every day add up to big career moves.</p><button onClick={() => { setActivePage('Applications'); setMobileNav(false); }}>View applications <ArrowUpRight size={14}/></button></div><div className="profile"><div className="avatar profile-avatar">JD</div><div className="profile-info"><strong>Job Seeker</strong><span>Personal workspace</span></div><button className="icon-button profile-more" aria-label="Settings"><Settings size={17}/></button></div></div>
    </aside>
    {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)}/>}
    <main className="main-content">
      <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{pageTitle}</strong></div></div><div className="top-actions"><span className="today-label">{new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span><button className="icon-button theme-toggle" onClick={() => setDark(v => !v)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="primary-button top-add" onClick={openAdd}><Plus size={17}/> Add application</button></div></header>
      <div className="page-wrap">
        {activePage === 'Overview' && <>
          <div className="page-heading"><div><div className="eyebrow">YOUR CAREER, IN FOCUS</div><h1>Good afternoon, Job Seeker <span className="wave">✦</span></h1><p>Here's what's happening with your job search today.</p></div><button className="secondary-button" onClick={exportCsv}><Download size={16}/> Export data</button></div>
          <section className="stats-grid">
            <StatCard label="Total applications" value={stats.total} note="Across all your opportunities" icon={<BriefcaseBusiness size={19}/>} tone="purple" trend="Your pipeline" />
            <StatCard label="Interviews" value={stats.interviews} note="Keep preparing and showing up" icon={<CalendarDays size={19}/>} tone="blue" trend="In progress" />
            <StatCard label="Offers received" value={stats.offers} note="Opportunities turning into offers" icon={<Target size={19}/>} tone="green" trend="Great progress" />
            <StatCard label="Response rate" value={`${rate}%`} note="Interviews + offers / applications" icon={<TrendingUp size={19}/>} tone="orange" trend="Pipeline health" />
          </section>
          <section className="content-grid">
            <div className="panel applications-panel"><div className="panel-heading"><div><h2>Recent applications</h2><p>Your latest job opportunities</p></div><button className="text-button" onClick={() => setActivePage('Applications')}>View all <ArrowUpRight size={15}/></button></div><JobTable jobs={visibleJobs.slice(0, 5)} onEdit={openEdit} onDelete={removeJob} onStatus={changeStatus}/>{jobs.length === 0 && <EmptyState onAdd={openAdd}/>}</div>
            <div className="right-column"><div className="panel pipeline-panel"><div className="panel-heading"><div><h2>Application pipeline</h2><p>Where things stand</p></div><span className="subtle-icon"><Activity size={17}/></span></div><div className="pipeline-total"><strong>{stats.total}</strong><span>applications tracked</span></div><div className="pipeline-bar">{statuses.map((s, i) => <div key={s} style={{ width: `${stats.total ? jobs.filter(j => j.status === s).length / stats.total * 100 : 0}%`, background: ['#aaa3f6','#6d5ce8','#4595e8','#21a783','#e87979'][i] }}/>)}</div><div className="pipeline-legend">{statuses.map((s, i) => <div key={s}><span className="legend-dot" style={{ background: ['#aaa3f6','#6d5ce8','#4595e8','#21a783','#e87979'][i] }}/><span>{s}</span><strong>{jobs.filter(j => j.status === s).length}</strong></div>)}</div></div>
              <div className="panel upcoming-panel"><div className="panel-heading"><div><h2>Upcoming interviews</h2><p>Get ready for what's next</p></div><CalendarDays size={18} className="muted-icon"/></div>{upcoming.length ? upcoming.slice(0, 3).map(j => <div className="upcoming-item" key={j.id}><div className="date-tile"><strong>{new Date(`${j.interviewDate}T12:00:00`).getDate()}</strong><span>{new Date(`${j.interviewDate}T12:00:00`).toLocaleDateString(undefined, { month: 'short' })}</span></div><div className="upcoming-info"><strong>{j.role}</strong><span>{j.company}</span></div><span className="upcoming-arrow"><ArrowUpRight size={15}/></span></div>) : <div className="empty-interviews"><div className="empty-calendar"><CalendarDays size={20}/></div><strong>No interviews scheduled</strong><span>Interviews you add will appear here.</span></div>}</div>
            </div>
          </section>
          <div className="bottom-note"><div className="note-icon"><Sparkles size={17}/></div><div><strong>Consistency beats intensity.</strong><span>Keep your applications organised and follow up thoughtfully. You've got this.</span></div></div>
        </>}
        {activePage === 'Applications' && <><div className="page-heading"><div><div className="eyebrow">YOUR OPPORTUNITIES</div><h1>Applications</h1><p>Manage every opportunity from first click to final offer.</p></div><button className="primary-button" onClick={openAdd}><Plus size={17}/> Add application</button></div><div className="panel full-table-panel"><div className="table-toolbar"><div><h2>All applications <span className="count-pill">{jobs.length}</span></h2><p>Search, filter and update your job pipeline.</p></div><div className="table-controls"><div className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search applications..."/></div><div className="filter-box"><ListFilter size={15}/><select value={filter} onChange={e => setFilter(e.target.value)}><option>All statuses</option>{statuses.map(s => <option key={s}>{s}</option>)}</select><ChevronDown size={14}/></div></div></div><JobTable jobs={visibleJobs} onEdit={openEdit} onDelete={removeJob} onStatus={changeStatus}/>{visibleJobs.length === 0 && <EmptyState onAdd={openAdd} filtered={jobs.length > 0}/>}</div></>}
        {activePage === 'Interviews' && <><div className="page-heading"><div><div className="eyebrow">BE READY FOR THE NEXT STEP</div><h1>Interviews</h1><p>Your scheduled conversations and interview preparation.</p></div><button className="primary-button" onClick={() => { setActivePage('Applications'); setFilter('Interview'); }}><CalendarDays size={17}/> Manage interviews</button></div><div className="panel interviews-page-panel"><div className="panel-heading"><div><h2>Scheduled interviews</h2><p>Applications currently marked as Interview</p></div></div>{upcoming.length ? upcoming.map(j => <div className="interview-row" key={j.id}><div className="date-tile"><strong>{new Date(`${j.interviewDate}T12:00:00`).getDate()}</strong><span>{new Date(`${j.interviewDate}T12:00:00`).toLocaleDateString(undefined, { month: 'short' })}</span></div><div className="interview-main"><strong>{j.role}</strong><span>{j.company} · {j.location || 'Location not specified'}</span>{j.notes && <p>{j.notes}</p>}</div><button className="secondary-button small-button" onClick={() => openEdit(j)}><Pencil size={14}/> Edit</button></div>) : <div className="empty-large"><div className="empty-calendar"><CalendarDays size={24}/></div><h3>Your calendar is clear</h3><p>When an application moves to Interview, add its interview date and it will show up here.</p><button className="primary-button" onClick={() => { setActivePage('Applications'); setFilter('All statuses'); }}>View applications</button></div>}</div></>}
        <footer className="footer"><span>© 2026 ApplyFlow · Made for the next step in your career.</span><a href="https://github.com" target="_blank" rel="noreferrer"><Github size={15}/> Open source <ExternalLink size={12}/></a></footer>
      </div>
    </main>
    {modalOpen && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModalOpen(false); }}><form className="job-modal" onSubmit={saveJob}><div className="modal-heading"><div><div className="eyebrow">YOUR NEXT OPPORTUNITY</div><h2>{editing ? 'Edit application' : 'Add application'}</h2><p>Keep the important details in one place.</p></div><button type="button" className="icon-button" onClick={() => setModalOpen(false)} aria-label="Close"><X size={19}/></button></div><div className="form-grid"><label className="field full-field">Company name *<input autoFocus required value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="e.g. Acme Inc."/></label><label className="field full-field">Job title *<input required value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="e.g. Product Designer"/></label><label className="field">Location<input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Remote, New York..."/></label><label className="field">Employment type<select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option><option>Freelance</option></select></label><label className="field">Application status<select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Status })}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label><label className="field">Date applied<input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}/></label><label className="field">Salary range<input value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} placeholder="e.g. $70k–$90k"/></label><label className="field">Interview date<input type="date" value={form.interviewDate} onChange={e => setForm({ ...form, interviewDate: e.target.value })}/></label><label className="field full-field">Job posting URL<input type="url" value={form.url} onChange={e => setForm({ ...form, url: e.target.value })} placeholder="https://..."/></label><label className="field full-field">Notes<textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Recruiter details, follow-up reminders, interview prep..."/></label></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="primary-button"><Check size={16}/>{editing ? 'Save changes' : 'Add application'}</button></div></form></div>}
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}

function StatCard({ label, value, note, icon, tone, trend }: { label: string; value: string | number; note: string; icon: React.ReactNode; tone: string; trend: string }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className={`stat-icon ${tone}`}>{icon}</div></div><div className="stat-value">{value}</div><div className="stat-bottom"><span>{note}</span><span className={`stat-tag ${tone}`}>{trend}</span></div></div>;
}
function JobTable({ jobs, onEdit, onDelete, onStatus }: { jobs: Job[]; onEdit: (j: Job) => void; onDelete: (id: string) => void; onStatus: (j: Job, s: Status) => void }) {
  return <div className="table-scroll"><table className="job-table"><thead><tr><th>COMPANY & ROLE</th><th>DATE APPLIED</th><th>STATUS</th><th>SALARY</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{jobs.map((j, i) => <tr key={j.id}><td><div className="company-cell"><div className="company-logo" style={{ background: colors[i % colors.length] }}>{initials(j.company)}</div><div className="company-details"><strong>{j.company}</strong><span>{j.role}</span></div></div></td><td><span className="date-cell">{j.date ? new Date(`${j.date}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}</span></td><td><select aria-label={`Status for ${j.company}`} className={`status-select status-${j.status.toLowerCase()}`} value={j.status} onChange={e => onStatus(j, e.target.value as Status)}>{statuses.map(s => <option key={s}>{s}</option>)}</select></td><td><span className="salary-cell">{j.salary || '—'}</span></td><td><div className="row-actions"><button className="icon-button mini-action" onClick={() => onEdit(j)} aria-label={`Edit ${j.company}`}><Pencil size={15}/></button><button className="icon-button mini-action delete-action" onClick={() => onDelete(j.id)} aria-label={`Delete ${j.company}`}><Trash2 size={15}/></button></div></td></tr>)}</tbody></table></div>;
}
function EmptyState({ onAdd, filtered = false }: { onAdd: () => void; filtered?: boolean }) { return <div className="empty-large"><div className="empty-calendar"><BriefcaseBusiness size={23}/></div><h3>{filtered ? 'No matching applications' : 'Your job tracker is ready'}</h3><p>{filtered ? 'Try changing your search or status filter.' : 'Add your first opportunity and start building your pipeline.'}</p>{!filtered && <button className="primary-button" onClick={onAdd}><Plus size={16}/> Add your first application</button>}</div>; }
