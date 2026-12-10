import type { Dashboard as DashboardData } from '../shared/types.js';
import { useResource } from './api.js';
import { EmptyState, ErrorState, formatTimestamp, Icon, Loading } from './components.js';

export function Dashboard({ revision, onTasks, onNewTask, onProjects }: {
  revision: number; onTasks: () => void; onNewTask: () => void; onProjects: () => void;
}) {
  const resource = useResource<DashboardData>('/dashboard', revision);
  if (resource.error) return <ErrorState message={resource.error} retry={resource.retry} />;
  if (!resource.data) return <Loading label="Bringing your workspace into focus…" />;
  const data = resource.data;
  const completion = data.total ? Math.round(data.completed / data.total * 100) : 0;
  const todo = Math.max(0, data.total - data.completed - data.inProgress);
  const metrics = [
    { label: 'Total tasks', value: data.total, icon: 'tasks' as const, detail: 'Everything in your workspace', className: 'total' },
    { label: 'In progress', value: data.inProgress, icon: 'clock' as const, detail: 'Moving the important things forward', className: 'progress' },
    { label: 'Completed', value: data.completed, icon: 'check' as const, detail: 'Small wins that add up', className: 'complete' },
    { label: 'Overdue', value: data.overdue, icon: 'alert' as const, detail: data.overdue ? 'A little attention goes a long way' : 'Looking good. Keep your momentum.', className: 'late' },
  ];

  return <>
    <header className="page-heading"><div><p className="eyebrow">YOUR WORKSPACE, AT A GLANCE</p>
      <h1>Your work, in focus<span className="accent">.</span></h1>
      <p>A little clarity for everything you’re moving forward.</p></div>
      <button className="button primary" onClick={onNewTask}><Icon name="plus" size={18} />New task</button>
    </header>
    <section className="overview-banner">
      <div className="banner-copy"><span className="banner-kicker"><span className="live-dot" />Room to do your best work</span>
        <h2>Less noise.<br />More forward motion.</h2><p>Keep your team aligned and your next step clear.<br className="hide-mobile" /> It all starts with a little focus.</p>
        <button className="text-button" onClick={onTasks}>Find your next step <Icon name="arrow" size={18} /></button></div>
      <div className="focus-art" aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="art-note art-note-back"><span className="art-line" /><span className="art-line short" /><div className="art-pill" /></div>
        <div className="art-note art-note-front"><span className="art-check"><Icon name="check" size={22} /></span>
          <span className="art-line" /><span className="art-line short" /><div className="art-bottom"><span /><span /><span /></div></div>
        <span className="art-spark"><Icon name="spark" size={27} /></span>
      </div>
    </section>
    <section className="metrics-grid" aria-label="Workspace statistics">
      {metrics.map(metric => <article className={`panel metric metric-${metric.className}`} key={metric.label}>
        <div className="metric-top"><span>{metric.label}</span><span className="metric-icon"><Icon name={metric.icon} size={19} /></span></div>
        <strong>{metric.value}</strong><p>{metric.detail}</p>
      </article>)}
    </section>
    <div className="dashboard-columns">
      <section className="panel progress-panel"><div className="panel-heading"><div><h2>A sense of progress</h2>
        <p>Every completed task is a step forward.</p></div><Icon name="spark" /></div>
        <div className="progress-overview"><div className="completion-value">{completion}<span>%</span></div>
          <div><strong>of the work, done</strong><p>{data.completed} of {data.total} tasks completed</p></div></div>
        <div className="progress-track" role="progressbar" aria-label="Tasks completed" aria-valuenow={completion} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${completion}%` }} /></div>
        <div className="progress-legend"><span><i className="legend-dot completed" />Completed <strong>{data.completed}</strong></span>
          <span><i className="legend-dot in-progress" />In progress <strong>{data.inProgress}</strong></span>
          <span><i className="legend-dot todo" />To do <strong>{todo}</strong></span></div>
        <div className="section-divider" />
        <div className="subsection-heading"><h3>Across your projects</h3><button className="text-button" onClick={onProjects}>View projects <Icon name="arrow" size={15} /></button></div>
        {data.byProject.length ? <div className="project-breakdown">{data.byProject.map(project =>
          <div key={project.projectId} className="breakdown-row">
            <span className="breakdown-icon"><Icon name="projects" size={17} /></span><span>{project.name}</span>
            <div className="mini-track"><span style={{ width: `${data.total ? project.count / data.total * 100 : 0}%` }} /></div>
            <strong>{project.count}</strong>
          </div>)}</div> : <p className="subtle-empty">Your project overview will take shape as you add work.</p>}
      </section>
      <section className="panel activity-panel"><div className="panel-heading"><div><h2>The latest, together</h2><p>A little pulse on your workspace.</p></div>
        <span className="live-dot" /></div>
        {data.recentActivity.length ? <ol className="activity-list">{data.recentActivity.map(activity =>
          <li key={activity.id}><span className="activity-marker"><Icon name={activity.action.toLowerCase().includes('delet') ? 'trash'
            : activity.action.toLowerCase().includes('creat') ? 'plus' : 'edit'} size={15} /></span>
            <div><p><strong>{activity.title}</strong></p><span className="activity-action">{activity.action.replaceAll('_', ' ')}</span>
              <time dateTime={activity.createdAt}>{formatTimestamp(activity.createdAt)}</time></div></li>)}</ol>
          : <EmptyState title="A fresh beginning">Your team’s updates will appear here as work gets going.</EmptyState>}
        <div className="activity-footer"><button className="text-button" onClick={onTasks}>See all tasks <Icon name="arrow" size={16} /></button></div>
      </section>
    </div>
    <p className="workspace-footnote"><Icon name="spark" size={14} />A calmer workspace. A more focused team.</p>
  </>;
}
