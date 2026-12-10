import { useState } from 'react';
import { priorities, sorts, statuses, statusLabels,
  type Project, type Settings, type Task, type Sort, type Status } from '../shared/types.js';
import { errorMessage, request, useDebounced, useResource } from './api.js';
import { Confirmation, EmptyState, ErrorState, formatDate, Icon, initials, Loading, localToday } from './components.js';
import { priorityLabels, sortLabels, TaskForm } from './forms.js';

interface Props {
  projects: Project[];
  settings: Settings;
  revision: number;
  onChanged: (message: string) => void;
  onProjects: () => void;
  notifyError: (message: string) => void;
}

export function Tasks({ projects, settings, revision, onChanged, onProjects, notifyError }: Props) {
  const [search, setSearch] = useState('');
  const [projectId, setProjectId] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [sort, setSort] = useState<Sort>(settings.defaultSort);
  const [order, setOrder] = useState('desc');
  const [showCompleted, setShowCompleted] = useState(settings.showCompleted);
  const [editor, setEditor] = useState<Task | null | undefined>();
  const [deleting, setDeleting] = useState<Task | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [updating, setUpdating] = useState<Set<string>>(new Set());
  const debouncedSearch = useDebounced(search);
  const query = new URLSearchParams({
    sort, order, showCompleted: String(showCompleted),
  });
  if (debouncedSearch.trim()) query.set('search', debouncedSearch.trim());
  if (projectId) query.set('projectId', projectId);
  if (status) query.set('status', status);
  if (priority) query.set('priority', priority);
  const resource = useResource<{ tasks: Task[] }>(`/tasks?${query}`, revision);
  const tasks = resource.data?.tasks ?? [];
  const projectNames = new Map(projects.map(project => [project.id, project.name]));
  const filtered = Boolean(search || projectId || status || priority || showCompleted !== settings.showCompleted);
  const today = localToday();
  const activeProjects = projects.filter(project => !project.archived);

  function resetFilters() {
    setSearch('');
    setProjectId('');
    setStatus('');
    setPriority('');
    setShowCompleted(settings.showCompleted);
  }

  async function changeStatus(task: Task, nextStatus: Status) {
    setUpdating(previous => new Set(previous).add(task.id));
    try {
      await request<{ task: Task }>(`/tasks/${encodeURIComponent(task.id)}`, {
        method: 'PATCH', body: JSON.stringify({ status: nextStatus }),
      });
      onChanged(`“${task.title}” moved to ${statusLabels[nextStatus].toLowerCase()}.`);
    } catch (cause) {
      notifyError(errorMessage(cause));
    } finally {
      setUpdating(previous => {
        const next = new Set(previous);
        next.delete(task.id);
        return next;
      });
    }
  }

  async function deleteTask() {
    if (!deleting) return;
    setDeleteBusy(true);
    setDeleteError('');
    try {
      await request<void>(`/tasks/${encodeURIComponent(deleting.id)}`, { method: 'DELETE' });
      setDeleting(null);
      onChanged('Task deleted.');
    } catch (cause) {
      setDeleteError(errorMessage(cause));
    } finally {
      setDeleteBusy(false);
    }
  }

  return <>
    <header className="page-heading">
      <div><p className="eyebrow">A LITTLE PROGRESS, EVERY DAY</p><h1>Tasks</h1>
        <p>Clear priorities. Shared ownership. Work that moves forward.</p></div>
      <button className="button primary" onClick={() => setEditor(null)}><Icon name="plus" size={18} />New task</button>
    </header>
    <section className="panel task-panel" aria-label="Task workspace">
      <div className="task-toolbar">
        <div className="search-field"><Icon name="search" size={18} />
          <input type="search" aria-label="Search tasks" placeholder="Search tasks…"
            value={search} maxLength={200} onChange={event => setSearch(event.target.value)} /></div>
        <div className="sort-controls">
          <label htmlFor="sort-tasks">Sort by</label>
          <select id="sort-tasks" aria-label="Sort tasks" value={sort}
            onChange={event => setSort(event.target.value as Sort)}>
            {sorts.map(value => <option value={value} key={value}>{sortLabels[value]}</option>)}
          </select>
          <select aria-label="Sort direction" value={order} onChange={event => setOrder(event.target.value)}>
            <option value="desc">Descending</option><option value="asc">Ascending</option>
          </select>
        </div>
      </div>
      <div className="filter-toolbar">
        <div className="filter-control"><label htmlFor="filter-project">Project</label>
          <select id="filter-project" aria-label="Filter project" value={projectId}
            onChange={event => setProjectId(event.target.value)}>
            <option value="">All projects</option>
            {projects.map(project => <option value={project.id} key={project.id}>
              {project.name}{project.archived ? ' (archived)' : ''}
            </option>)}
          </select></div>
        <div className="filter-control"><label htmlFor="filter-status">Status</label>
          <select id="filter-status" aria-label="Filter status" value={status}
            onChange={event => {
              const next = event.target.value;
              setStatus(next);
              if (next === 'completed') setShowCompleted(true);
            }}>
            <option value="">All statuses</option>
            {statuses.map(value => <option value={value} key={value}>{statusLabels[value]}</option>)}
          </select></div>
        <div className="filter-control"><label htmlFor="filter-priority">Priority</label>
          <select id="filter-priority" aria-label="Filter priority" value={priority}
            onChange={event => setPriority(event.target.value)}>
            <option value="">All priorities</option>
            {priorities.map(value => <option value={value} key={value}>{priorityLabels[value]}</option>)}
          </select></div>
        <div className="filter-control"><label htmlFor="task-visibility">Visibility</label>
          <select id="task-visibility" aria-label="Task visibility" value={String(showCompleted)}
            onChange={event => {
              const include = event.target.value === 'true';
              setShowCompleted(include);
              if (!include && status === 'completed') setStatus('');
            }}>
            <option value="false">Open tasks</option><option value="true">Include completed</option>
          </select></div>
        {filtered && <button className="text-button clear-filters" onClick={resetFilters}>Clear filters</button>}
      </div>
      <div className="list-summary" aria-live="polite">
        <span>{resource.loading ? 'Updating tasks…' : resource.error ? 'Tasks unavailable' : `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`}
          {!resource.loading && !resource.error && filtered ? ' match your view' : ''}</span>
        <span className="muted hide-mobile">Small steps. Meaningful outcomes.</span>
      </div>
      {resource.error ? <ErrorState message={resource.error} retry={resource.retry} />
        : resource.loading && !resource.data ? <Loading label="Loading your tasks…" />
        : <>
          <div className={`table-scroll ${resource.loading ? 'is-loading' : ''}`} aria-busy={resource.loading}>
            <table aria-label="Tasks">
              <thead><tr><th scope="col">Task</th><th scope="col">Project</th><th scope="col">Status</th>
                <th scope="col">Priority</th><th scope="col">Owner</th><th scope="col">Due date</th>
                <th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>{tasks.map(task => {
                const overdue = task.status !== 'completed' && Boolean(task.dueDate && task.dueDate < today);
                const busy = updating.has(task.id) || resource.loading;
                return <tr key={task.id}>
                  <td className="task-name-cell"><span className={`task-symbol ${task.status}`}><Icon name={task.status === 'completed' ? 'check' : task.status === 'in_progress' ? 'clock' : 'tasks'} size={16} /></span>
                    <div><span className={`task-title ${task.status === 'completed' ? 'is-completed' : ''}`}>{task.title}</span>
                      {task.description && <span className="task-description" title={task.description}>{task.description}</span>}</div></td>
                  <td><span className="project-tag"><span className="project-dot" />{projectNames.get(task.projectId) ?? 'Unknown project'}</span></td>
                  <td><select className={`status-select ${task.status}`} aria-label={`Status for ${task.title}`}
                    value={task.status} disabled={busy}
                    onChange={event => void changeStatus(task, event.target.value as Status)}>
                    {statuses.map(value => <option key={value} value={value}>{statusLabels[value]}</option>)}
                  </select></td>
                  <td><span className={`priority priority-${task.priority}`}><span className="priority-bars" aria-hidden="true">
                    <i /><i /><i /></span>{priorityLabels[task.priority]}</span></td>
                  <td><span className="owner"><span className={`avatar ${!task.owner ? 'unassigned' : ''}`}>{initials(task.owner)}</span>
                    <span>{task.owner || 'Unassigned'}</span></span></td>
                  <td><span className={`due-date ${overdue ? 'overdue' : ''}`}>
                    {overdue && <Icon name="alert" size={14} />}{formatDate(task.dueDate)}
                    {overdue && <span className="sr-only"> (overdue)</span>}</span></td>
                  <td><div className="row-actions">
                    <button className="icon-button" aria-label={`Edit ${task.title}`} title={`Edit ${task.title}`}
                      disabled={busy} onClick={() => setEditor(task)}><Icon name="edit" size={17} /></button>
                    <button className="icon-button delete-action" aria-label={`Delete ${task.title}`} title={`Delete ${task.title}`}
                      disabled={busy} onClick={() => { setDeleting(task); setDeleteError(''); }}><Icon name="trash" size={17} /></button>
                  </div></td>
                </tr>;
              })}</tbody>
            </table>
          </div>
          {!tasks.length && !resource.loading && <EmptyState
            title={filtered ? 'A clean slate for this view' : 'Good work starts with a first step'}
            action={filtered ? <button className="button secondary" onClick={resetFilters}>Clear filters</button>
              : <button className="button primary" onClick={() => setEditor(null)}><Icon name="plus" size={17} />Create your first task</button>}>
            {filtered ? 'No tasks match these filters. Try another search or broaden your view.'
              : 'Add a task, give it an owner, and move something meaningful forward.'}
          </EmptyState>}
        </>}
    </section>
    {!activeProjects.length && <div className="inline-note"><Icon name="projects" size={18} />
      <p>You’ll need an active project to create new tasks.</p><button className="text-button" onClick={onProjects}>Go to projects <Icon name="arrow" size={16} /></button></div>}
    {editor !== undefined && <TaskForm task={editor} projects={projects} onClose={() => setEditor(undefined)}
      onSaved={message => { setEditor(undefined); onChanged(message); }} />}
    {deleting && <Confirmation title="Delete task?" confirmLabel="Delete task" busy={deleteBusy}
      error={deleteError} onClose={() => setDeleting(null)} onConfirm={() => void deleteTask()}>
      “{deleting.title}” will be permanently deleted. This can’t be undone.
    </Confirmation>}
  </>;
}
