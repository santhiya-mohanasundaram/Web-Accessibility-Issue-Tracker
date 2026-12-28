import { CheckCircle2, ExternalLink } from 'lucide-react';

export function DemoWebsiteCard({ demo, isSelected, onSelect }) {
  return (
    <article className={`demo-site-card ${isSelected ? 'selected' : ''}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <div>
          <h4>{demo.name}</h4>
          <span className="badge badge-indigo" style={{ marginTop: 4 }}>{demo.category}</span>
        </div>
        {isSelected && <CheckCircle2 size={18} color="#6D4AFF" aria-label="Selected" />}
      </div>
      <a
        href={demo.url}
        target="_blank"
        rel="noreferrer"
        className="demo-site-url"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
      >
        {demo.url} <ExternalLink size={12} />
      </a>
      <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)', flex: 1 }}>
        {demo.description}
      </p>
      <div style={{ marginTop: 4 }}>
        <button
          type="button"
          className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => onSelect(demo)}
        >
          {isSelected ? 'Selected' : 'Select Website'}
        </button>
      </div>
    </article>
  );
}
