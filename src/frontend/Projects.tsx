import { useState } from 'react';
import type { Project } from '../shared/types.js';
import { errorMessage, request } from './api.js';
import { Confirmation, EmptyState, formatTimestamp, Icon } from './components.js';
import { ProjectForm } from './forms.js';

export function Projects({ projects, onChanged }: { projects: Project[]; onChanged: (message: string) => void }) {
  const [editor, setEditor] = useState<Project | null | undefined>();
  const [archiving, setArchiving] = useState<Project | null>(null);
  const [showArchived, setShowArchived] = useState('active');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const activeCount = projects.filter(project => !project.archived).length;
  const visible = projects.filter(project => showArchived === '' || (showArchived === 'archived' ? project.archived : !project.archived));

  async function archive() {
    if (!archiving) return;
    setBusy(true);
    setError('');
    try {
      await request<{ project: Project }>(`/projects/${encodeURIComponent(archiving.id)}`, {
        method: 'PATCH', body: JSON.stringify({ archived: true }),
      });
      setArchiving(null);
      onChanged('Project archived. Its tasks and history are preserved.');
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setBusy(false);
    }
  }

  return <>
    <header className="page-heading"><div><p className="eyebrow">BIG PICTURE. CLEAR DIRECTION.</p>
      <h1>Projects</h1><p>A home for your team’s next great outcome.</p></div>
      <button className="button primary" onClick={() => setEditor(null)}><Icon name="plus" size={18} />New project</button>
    </header>
    <div className="project-toolbar"><p><strong>{activeCount}</strong> active {activeCount === 1 ? 'project' : 'projects'}<span className="toolbar-divider">/</span>
      {projects.length - activeCount} archived</p>
      <select aria-label="Project visibility" value={showArchived} onChange={event => setShowArchived(event.target.value)}>
        <option value="active">Active projects</option><option value="archived">Archived projects</option>
        <option value="">All projects</option>
      </select>
    </div>
    {visible.length ? <div className="project-grid">
      {visible.map((project, index) => <article className={`panel project-card ${project.archived ? 'archived-card' : ''}`} key={project.id}>
        <div className="project-card-top"><span className={`project-emblem emblem-${index % 3}`}><Icon name="projects" size={25} /></span>
          <span className={`badge ${project.archived ? 'neutral' : 'active'}`}>{project.archived ? 'Archived' : 'Active'}</span></div>
        <h2>{project.name}</h2><p className="project-description">{project.description || 'A fresh space for your team’s work. Add a description to share the direction.'}</p>
        <div className="project-card-meta"><Icon name="calendar" size={15} /><span>Created {formatTimestamp(project.createdAt)}</span></div>
        <div className="project-card-footer">
          <button className="text-button" aria-label={`Edit ${project.name}`} onClick={() => setEditor(project)}><Icon name="edit" size={16} />Edit project</button>
          {!project.archived && <button className="icon-button" aria-label={`Archive ${project.name}`} title={`Archive ${project.name}`}
            onClick={() => { setArchiving(project); setError(''); }}><Icon name="archive" size={18} /></button>}
        </div>
      </article>)}
      {showArchived !== 'archived' && <button className="new-project-card" onClick={() => setEditor(null)}>
        <span className="empty-icon"><Icon name="plus" size={25} /></span>
        <strong>Make space for what’s next</strong><span>Create another project</span>
      </button>}
    </div> : <section className="panel"><EmptyState
      title={showArchived === 'archived' ? 'Nothing in the archive' : 'Every great outcome starts somewhere'}
      action={showArchived !== 'archived' ? <button className="button primary" onClick={() => setEditor(null)}><Icon name="plus" size={17} />Create your first project</button> : undefined}>
      {showArchived === 'archived' ? 'Archived projects will appear here. Their tasks stay safely in your workspace.'
        : 'Create your first project and give your team a place to focus.'}
    </EmptyState></section>}
    <div className="inline-note"><Icon name="archive" size={18} /><p>A project’s work is worth keeping. Archive it when it’s done; its tasks stay available.</p></div>
    {editor !== undefined && <ProjectForm project={editor} onClose={() => setEditor(undefined)}
      onSaved={message => { setEditor(undefined); onChanged(message); }} />}
    {archiving && <Confirmation title="Archive project?" confirmLabel="Archive project" busy={busy} error={error}
      onClose={() => setArchiving(null)} onConfirm={() => void archive()}>
      “{archiving.name}” will move to the archive. Existing tasks will be preserved and can still be edited,
      but new tasks can’t be assigned to this project.
    </Confirmation>}
  </>;
}
