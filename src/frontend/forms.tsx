import { useId, useState, type FormEvent } from 'react';
import { priorities, sorts, statuses, statusLabels,
  type Project, type Settings, type Task, type Priority, type Status, type Sort } from '../shared/types.js';
import { errorMessage, request } from './api.js';
import { Icon, Modal } from './components.js';

export const sortLabels: Record<Sort, string> = {
  createdAt: 'Date created', updatedAt: 'Last updated', title: 'Title',
  dueDate: 'Due date', priority: 'Priority', status: 'Status', owner: 'Owner',
};

export const priorityLabels: Record<Priority, string> = { low: 'Low', medium: 'Medium', high: 'High' };

export function TaskForm({ task, projects, onClose, onSaved }: {
  task: Task | null; projects: Project[]; onClose: () => void; onSaved: (message: string) => void;
}) {
  const id = useId();
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [projectId, setProjectId] = useState(task?.projectId ?? '');
  const [status, setStatus] = useState<Status>(task?.status ?? 'todo');
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'medium');
  const [owner, setOwner] = useState(task?.owner ?? '');
  const [dueDate, setDueDate] = useState(task?.dueDate?.slice(0, 10) ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const assignable = projects.filter(project => !project.archived || project.id === task?.projectId);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) { setError('Enter a task title.'); return; }
    if (!projectId) { setError('Choose a project for this task.'); return; }
    setBusy(true);
    setError('');
    try {
      await request<{ task: Task }>(task ? `/tasks/${encodeURIComponent(task.id)}` : '/tasks', {
        method: task ? 'PATCH' : 'POST',
        body: JSON.stringify({
          title: title.trim(), description: description.trim(), projectId,
          status, priority, owner: owner.trim() || 'Unassigned', dueDate: dueDate || null,
        }),
      });
      onSaved(task ? 'Task updated. Nicely done.' : 'Task created. Let’s make it happen.');
    } catch (cause) {
      setError(errorMessage(cause));
      setBusy(false);
    }
  }

  return <Modal title={task ? 'Edit task' : 'New task'}
    subtitle={task ? 'Keep the details up to date.' : 'Turn your next step into a little progress.'}
    onClose={onClose} busy={busy}>
    <form onSubmit={submit}>
      <fieldset disabled={busy} className="form-fields">
        <div className="field"><label htmlFor={`${id}-title`}>Title <span aria-hidden="true">*</span></label>
          <input id={`${id}-title`} value={title} onChange={event => setTitle(event.target.value)}
            placeholder="What needs to get done?" required maxLength={200} autoFocus /></div>
        <div className="field"><label htmlFor={`${id}-description`}>Description</label>
          <textarea id={`${id}-description`} value={description}
            onChange={event => setDescription(event.target.value)} rows={3}
            maxLength={5000} placeholder="Add context, a clear outcome, or useful details…" /></div>
        <div className="field"><label htmlFor={`${id}-project`}>Project <span aria-hidden="true">*</span></label>
          <select id={`${id}-project`} value={projectId} required onChange={event => setProjectId(event.target.value)}>
            <option value="">Choose a project</option>
            {assignable.map(project => <option key={project.id} value={project.id}>
              {project.name}{project.archived ? ' (archived)' : ''}
            </option>)}
          </select>
          {!assignable.length && <small>Create an active project before adding a task.</small>}
        </div>
        <div className="form-grid">
          <div className="field"><label htmlFor={`${id}-status`}>Status</label>
            <select id={`${id}-status`} value={status} onChange={event => setStatus(event.target.value as Status)}>
              {statuses.map(value => <option key={value} value={value}>{statusLabels[value]}</option>)}
            </select></div>
          <div className="field"><label htmlFor={`${id}-priority`}>Priority</label>
            <select id={`${id}-priority`} value={priority} onChange={event => setPriority(event.target.value as Priority)}>
              {priorities.map(value => <option key={value} value={value}>{priorityLabels[value]}</option>)}
            </select></div>
          <div className="field"><label htmlFor={`${id}-owner`}>Owner</label>
            <input id={`${id}-owner`} value={owner} onChange={event => setOwner(event.target.value)}
              placeholder="e.g. Alex Morgan" maxLength={100} /></div>
          <div className="field"><label htmlFor={`${id}-date`}>Due date</label>
            <input id={`${id}-date`} type="date" value={dueDate} onChange={event => setDueDate(event.target.value)} /></div>
        </div>
      </fieldset>
      {error && <p role="alert" className="form-error">{error}</p>}
      <div className="dialog-footer"><span className="required-note">* Required fields</span>
        <button type="button" className="button secondary" disabled={busy} onClick={onClose}>Cancel</button>
        <button className="button primary" disabled={busy || !assignable.length}>
          {busy ? 'Saving…' : 'Save task'}
        </button>
      </div>
    </form>
  </Modal>;
}

export function ProjectForm({ project, onClose, onSaved }: {
  project: Project | null; onClose: () => void; onSaved: (message: string) => void;
}) {
  const id = useId();
  const [name, setName] = useState(project?.name ?? '');
  const [description, setDescription] = useState(project?.description ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) { setError('Enter a project name.'); return; }
    setBusy(true);
    setError('');
    try {
      await request<{ project: Project }>(project ? `/projects/${encodeURIComponent(project.id)}` : '/projects', {
        method: project ? 'PATCH' : 'POST',
        body: JSON.stringify({ name: name.trim(), description: description.trim() }),
      });
      onSaved(project ? 'Project updated.' : 'Your new project is ready.');
    } catch (cause) {
      setError(errorMessage(cause));
      setBusy(false);
    }
  }

  return <Modal title={project ? 'Edit project' : 'New project'}
    subtitle="A shared space for a clear outcome." busy={busy} onClose={onClose}>
    <form onSubmit={submit}>
      <fieldset disabled={busy} className="form-fields">
        <div className="field"><label htmlFor={`${id}-name`}>Name <span aria-hidden="true">*</span></label>
          <input id={`${id}-name`} value={name} onChange={event => setName(event.target.value)}
            required maxLength={120} placeholder="e.g. Website refresh" autoFocus /></div>
        <div className="field"><label htmlFor={`${id}-description`}>Description</label>
          <textarea id={`${id}-description`} value={description} onChange={event => setDescription(event.target.value)}
            maxLength={5000} rows={4} placeholder="What are we working toward?" /></div>
      </fieldset>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="dialog-footer"><span className="required-note">* Required fields</span>
        <button className="button secondary" type="button" disabled={busy} onClick={onClose}>Cancel</button>
        <button className="button primary" disabled={busy}>{busy ? 'Saving…' : 'Save project'}</button>
      </div>
    </form>
  </Modal>;
}

export function PreferencesForm({ settings, onSaved }: {
  settings: Settings; onSaved: (settings: Settings) => void;
}) {
  const [defaultSort, setDefaultSort] = useState(settings.defaultSort);
  const [showCompleted, setShowCompleted] = useState(settings.showCompleted);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const dirty = defaultSort !== settings.defaultSort || showCompleted !== settings.showCompleted;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const saved = await request<Settings>('/settings', {
        method: 'PATCH', body: JSON.stringify({ defaultSort, showCompleted }),
      });
      onSaved(saved);
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setBusy(false);
    }
  }

  return <form className="panel preferences" onSubmit={submit}>
    <div className="panel-heading"><span className="section-icon"><Icon name="settings" /></span>
      <div><h2>Make room for your way of working</h2><p>A couple of small defaults. A smoother day.</p></div></div>
    <fieldset disabled={busy} className="preferences-fields">
      <div className="preference-row"><div><label htmlFor="default-sort">Default task sorting</label>
        <p>Choose how your task list is ordered when you open it.</p></div>
        <select id="default-sort" value={defaultSort} onChange={event => setDefaultSort(event.target.value as Sort)}>
          {sorts.map(sort => <option key={sort} value={sort}>{sortLabels[sort]}</option>)}
        </select></div>
      <div className="preference-row"><div><label htmlFor="show-completed">Show completed tasks by default</label>
        <p>Keep finished work in view, or focus on what’s next.</p></div>
        <input id="show-completed" type="checkbox" checked={showCompleted}
          onChange={event => setShowCompleted(event.target.checked)} /></div>
    </fieldset>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="preferences-footer"><p>{dirty ? 'You have unsaved changes.' : 'Your preferences are up to date.'}</p>
      <button className="button primary" disabled={busy}>{busy ? 'Saving…' : 'Save preferences'}</button></div>
  </form>;
}
