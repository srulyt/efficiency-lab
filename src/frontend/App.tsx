import { useEffect, useRef, useState } from 'react';
import type { Project, Settings } from '../shared/types.js';
import { useResource } from './api.js';
import { ErrorState, Icon, Loading } from './components.js';
import { Dashboard } from './Dashboard.js';
import { PreferencesForm, TaskForm } from './forms.js';
import { Projects } from './Projects.js';
import { Tasks } from './Tasks.js';

const pages = [
  { name: 'Dashboard', icon: 'dashboard' },
  { name: 'Projects', icon: 'projects' },
  { name: 'Tasks', icon: 'tasks' },
  { name: 'Settings', icon: 'settings' },
] as const;
type Page = typeof pages[number]['name'];

export default function App() {
  const [page, setPage] = useState<Page>('Dashboard');
  const [revision, setRevision] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [notice, setNotice] = useState<{ message: string; kind: 'success' | 'error'; id: number } | null>(null);
  const [savedSettings, setSavedSettings] = useState<Settings>();
  const projectResource = useResource<{ projects: Project[] }>('/projects', revision);
  const settingsResource = useResource<Settings>('/settings');
  const settings = savedSettings ?? settingsResource.data;
  const projects = projectResource.data?.projects ?? [];
  const mainRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const noticeSequence = useRef(0);

  useEffect(() => {
    document.title = `${page} · FlowDesk`;
  }, [page]);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)');
    const update = () => {
      setIsMobile(media.matches);
      if (!media.matches) setSidebarOpen(false);
    };
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!notice || notice.kind === 'error') return;
    const timer = window.setTimeout(() => setNotice(null), 5500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!sidebarOpen || !isMobile) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const sidebar = sidebarRef.current;
    sidebar?.querySelector<HTMLButtonElement>('button')?.focus();
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
        navRef.current?.focus();
      }
      if (event.key !== 'Tab' || !sidebar) return;
      const focusable = Array.from(sidebar.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first?.focus();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [sidebarOpen, isMobile]);

  function navigate(next: Page) {
    setPage(next);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.setTimeout(() => mainRef.current?.focus(), 0);
  }

  function notify(message: string, kind: 'success' | 'error' = 'success') {
    setNotice({ message, kind, id: ++noticeSequence.current });
  }

  function changed(message: string) {
    setRevision(value => value + 1);
    notify(message);
  }

  const bootError = !projectResource.data ? projectResource.error
    : !settings ? settingsResource.error : '';
  const ready = Boolean(projectResource.data && settings);

  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    {sidebarOpen && <div className="sidebar-backdrop" onClick={() => {
      setSidebarOpen(false);
      navRef.current?.focus();
    }} />}
    <aside id="workspace-sidebar" ref={sidebarRef} className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}
      inert={isMobile && !sidebarOpen} role={isMobile && sidebarOpen ? 'dialog' : undefined}
      aria-modal={isMobile && sidebarOpen ? true : undefined} aria-label="Workspace navigation">
      <div className="brand"><span className="brand-symbol"><span /><span /><span /></span>
        <span>flowdesk<span className="brand-period">.</span></span>
        <button className="icon-button close-sidebar" aria-label="Close navigation" onClick={() => {
          setSidebarOpen(false); navRef.current?.focus();
        }}><Icon name="close" /></button></div>
      <div className="workspace-switch"><span className="workspace-avatar">F</span><div><strong>Team workspace</strong><span>Make good things happen</span></div></div>
      <p className="navigation-label">WORKSPACE</p>
      <nav aria-label="Main navigation">
        {pages.map(item => <button key={item.name} className={`nav-item ${page === item.name ? 'active' : ''}`}
          aria-current={page === item.name ? 'page' : undefined} onClick={() => navigate(item.name)}>
          <Icon name={item.icon} size={19} /><span>{item.name}</span>
          {page === item.name && <span className="nav-active-dot" />}
        </button>)}
      </nav>
      <div className="sidebar-bottom"><div className="sidebar-note"><Icon name="spark" size={22} />
        <strong>A little more focus.</strong><p>A little less busywork.<br />You’ve got this.</p></div>
        <div className="workspace-profile"><span className="avatar profile-avatar">TW</span>
          <div><strong>Team workspace</strong><span>Your shared space</span></div><span className="profile-dot" /></div>
      </div>
    </aside>
    <div className="workspace-main" inert={isMobile && sidebarOpen}>
      <header className="topbar"><div className="breadcrumb">
        <button ref={navRef} className="icon-button menu-button" aria-label="Open navigation"
          aria-expanded={sidebarOpen} aria-controls="workspace-sidebar" onClick={() => setSidebarOpen(true)}><Icon name="menu" /></button>
        <span className="breadcrumb-workspace">Workspace</span><Icon name="chevron" size={13} /><strong>{page}</strong></div>
        <div className="topbar-right"><span className="today-label"><Icon name="calendar" size={16} />
          {new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date())}</span>
          <span className="topbar-divider" /><span className="avatar header-avatar" aria-label="Team workspace">TW</span></div></header>
      <main id="main-content" ref={mainRef} tabIndex={-1} className="main-content">
        {bootError ? <ErrorState message={bootError} retry={() => { projectResource.retry(); settingsResource.retry(); }} />
          : !ready ? <Loading />
          : <>
            {projectResource.error && <div className="refresh-error" role="alert"><span>Project updates couldn’t be loaded: {projectResource.error}</span>
              <button className="text-button" onClick={projectResource.retry}>Retry</button></div>}
            {page === 'Dashboard' && <Dashboard revision={revision} onTasks={() => navigate('Tasks')}
              onProjects={() => navigate('Projects')} onNewTask={() => setNewTaskOpen(true)} />}
            {page === 'Projects' && <Projects projects={projects} onChanged={changed} />}
            {page === 'Tasks' && <Tasks projects={projects} settings={settings!} revision={revision}
              onChanged={changed} onProjects={() => navigate('Projects')} notifyError={message => notify(message, 'error')} />}
            {page === 'Settings' && <>
              <header className="page-heading"><div><p className="eyebrow">THE LITTLE THINGS, YOUR WAY</p>
                <h1>Settings</h1><p>A workspace that feels a little more like you.</p></div></header>
              <PreferencesForm settings={settings!} onSaved={value => {
                setSavedSettings(value); notify('Preferences saved. Your next task view will use these defaults.');
              }} />
              <div className="settings-note"><Icon name="tasks" size={20} /><div><strong>Defaults, not limits</strong>
                <p>You can always change filters and sorting in Tasks without changing your preferences.</p></div></div>
            </>}
          </>}
      </main>
      <footer className="app-footer"><span>FlowDesk <span className="footer-dot">·</span> A little more in flow.</span><span>Built for better workdays.</span></footer>
    </div>
    {notice && <div key={notice.id} className={`toast toast-${notice.kind}`} role={notice.kind === 'error' ? 'alert' : 'status'}>
      <span className="toast-icon"><Icon name={notice.kind === 'error' ? 'alert' : 'check'} size={19} /></span>
      <p>{notice.message}</p><button className="icon-button" aria-label="Dismiss notification" onClick={() => setNotice(null)}><Icon name="close" size={17} /></button>
    </div>}
    {newTaskOpen && <TaskForm task={null} projects={projects} onClose={() => setNewTaskOpen(false)}
      onSaved={message => { setNewTaskOpen(false); changed(message); }} />}
  </div>;
}
